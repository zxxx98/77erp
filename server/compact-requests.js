// Run on an offline database copy. Only publish the copy after all checks pass.
import { DatabaseSync } from 'node:sqlite';
import { statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createResponseStorage, readResponse, storeResponse } from './operation-responses.js';

export function compactRequests(db) {
  db.exec('BEGIN IMMEDIATE');
  let changed = 0;
  try {
    createResponseStorage(db);
    const rows = db.prepare('SELECT id FROM operation_requests').all();
    const select = db.prepare('SELECT response FROM operation_requests WHERE id=?');
    const update = db.prepare('UPDATE operation_requests SET response=? WHERE id=?');
    for (const { id } of rows) {
      const { response } = select.get(id);
      const json = readResponse(db, response);
      if (json !== response) continue; // already compressed and verified
      const stored = storeResponse(db, json);
      if (stored === json) continue;
      if (readResponse(db, stored) !== json) throw new Error('Operation response verification failed');
      update.run(stored, id);
      changed++;
    }
    db.exec('COMMIT');
  } catch (error) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw error;
  }
  db.exec('VACUUM');
  if (db.prepare('PRAGMA integrity_check').get().integrity_check !== 'ok' ||
      db.prepare('PRAGMA foreign_key_check').get()) throw new Error('SQLite consistency check failed');
  return changed;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = process.argv[2];
  if (!path || !statSync(path).isFile()) throw new Error('Usage: node server/compact-requests.js <offline-copy.sqlite>');
  const db = new DatabaseSync(path);
  try {
    console.log('Compacted responses:', compactRequests(db));
  } finally {
    db.close();
  }
}
