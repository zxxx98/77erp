import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { compactRequests } from '../server/compact-requests.js';
import { operationRequest, saveOperationRequest } from '../server/operations.js';
import { createResponseStorage } from '../server/operation-responses.js';

function fixture(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec('CREATE TABLE operation_requests (id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, response TEXT NOT NULL)');
  return db;
}

const request = id => ({ user: { id: 1 }, warehouse: { id: 2 }, method: 'POST',
  path: '/api/production-orders/1/operations/report', body: { request_id: id, version: 1 } });
const result = { id: 1, version: 2, batches: Array.from({ length: 3000 }, (_, id) =>
  ({ id, quantity: id + 1, name: '物料 📦 Vật tư', note: '报工' })) };
const count = db => db.prepare('SELECT count(*) AS n FROM operation_response_chunks').get().n;

test('similar production responses share chunks and replay the exact original even after subsequent changes', t => {
  const db = fixture(t);
  createResponseStorage(db);
  const first = request('first'), second = request('second');
  saveOperationRequest(db, operationRequest(db, first), result);
  const before = count(db);
  assert.ok(before > 5);
  const changed = { ...result, version: 12345, batches: [{ id: 9999 }, ...result.batches] };
  saveOperationRequest(db, operationRequest(db, second), changed);
  assert.ok(count(db) < before * 1.5);
  assert.deepEqual(operationRequest(db, first).previous, result);
  assert.deepEqual(operationRequest(db, second).previous, changed);
  assert.throws(() => operationRequest(db, { ...first, body: { ...first.body, version: 2 } }), /操作标识重复/);
  db.exec('DELETE FROM operation_response_chunks');
  assert.throws(() => operationRequest(db, first), /勿重复提交/); // never treat a damaged receipt as a new write
});

test('offline compaction preserves legacy responses, small results and fingerprints, and can run again', t => {
  const db = fixture(t);
  for (const [id, value] of [['first', result], ['small', { ok: true }]]) {
    const req = operationRequest(db, request(id));
    db.prepare('INSERT INTO operation_requests VALUES (?,?,?)').run(req.id, req.fingerprint, JSON.stringify(value));
  }
  assert.deepEqual(operationRequest(db, request('first')).previous, result);
  assert.equal(compactRequests(db), 1);
  assert.equal(compactRequests(db), 0);
  assert.deepEqual(operationRequest(db, request('first')).previous, result);
  assert.deepEqual(operationRequest(db, request('small')).previous, { ok: true });
  assert.ok(db.prepare('SELECT max(length(response)) n FROM operation_requests').get().n < 2048);
});

test('failed compaction rolls back all writes', t => {
  const db = fixture(t);
  db.prepare('INSERT INTO operation_requests VALUES (?,?,?)').run('1', 'key', JSON.stringify(result));
  db.exec("CREATE TRIGGER reject_update BEFORE UPDATE ON operation_requests BEGIN SELECT RAISE(ABORT, 'test rollback'); END;");
  assert.throws(() => compactRequests(db), /test rollback/);
  assert.equal(db.prepare('SELECT response FROM operation_requests').get().response, JSON.stringify(result));
  assert.equal(db.isTransaction, false);
});
