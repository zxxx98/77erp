import { createHash } from 'node:crypto';
import { deflateSync, inflateSync } from 'node:zlib';

const prefix = 'chunks-v1:';
const minBytes = 2048;
const maxBytes = 16384;
const digest = bytes => createHash('sha256').update(bytes).digest();

export const responseLifetime = 7 * 24 * 60 * 60 * 1000;

export function createResponseStorage(db, now = Date.now()) {
  db.exec(`CREATE TABLE IF NOT EXISTS operation_response_chunks (
    id INTEGER PRIMARY KEY, digest BLOB NOT NULL UNIQUE, compressed BLOB NOT NULL
  );
  CREATE TABLE IF NOT EXISTS operation_requests (
    id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, response TEXT NOT NULL
  )`);
  // Existing rows have no submission timestamp. A constant default gives them
  // one grace period without rewriting every old response during startup.
  const legacy = !db.prepare('PRAGMA table_info(operation_requests)').all().some(row => row.name === 'response_expires_at');
  if (legacy) db.exec(`ALTER TABLE operation_requests ADD COLUMN response_expires_at INTEGER NOT NULL DEFAULT ${now + responseLifetime}`);
  db.exec(`CREATE INDEX IF NOT EXISTS operation_response_expiry
    ON operation_requests(response_expires_at) WHERE response <> ''`);
  return legacy;
}

// Keep the request ID and fingerprint even after the result is gone. Mark
// expired rows and collect unreferenced chunks in the same write transaction.
export function pruneOperationResponses(db, now = Date.now()) {
  const due = "response <> '' AND response_expires_at <= ?";
  if (!db.prepare(`SELECT 1 FROM operation_requests WHERE ${due} LIMIT 1`).get(now)) return 0;
  const secureDelete = db.prepare('PRAGMA secure_delete').get().secure_delete;
  db.exec('BEGIN IMMEDIATE');
  try {
    // Zero discarded content so it cannot ride along in free SQLite backup pages.
    db.exec('PRAGMA secure_delete=ON');
    const { changes } = db.prepare(`UPDATE operation_requests SET response='' WHERE ${due}`).run(now);
    db.prepare(`DELETE FROM operation_response_chunks WHERE id NOT IN (
      SELECT part.value FROM operation_requests AS r,
        json_each(substr(r.response, ?), '$.ids') AS part
      WHERE r.response <> '' AND r.response GLOB ?
    )`).run(prefix.length + 1, prefix + '*');
    db.exec('COMMIT');
    return changes;
  } catch (error) {
    if (db.isTransaction) db.exec('ROLLBACK');
    throw error;
  } finally {
    db.exec(`PRAGMA secure_delete=${secureDelete}`);
  }
}

// Content-defined boundaries (Gear rolling hash) resynchronize after insertions
// into an order, even when earlier fields or arrays change length. The rolling
// hash only selects boundaries. SHA-256 identifies the actual chunk contents.
const gear = Uint32Array.from({ length: 256 }, (_, i) => digest(Buffer.from([i])).readUInt32LE());
function* chunks(bytes) {
  let start = 0;
  while (start < bytes.length) {
    const limit = Math.min(start + maxBytes, bytes.length);
    const earliest = Math.min(start + minBytes, limit);
    let end = limit;
    let hash = 0;
    // Only the last 32 bytes can affect the rolling hash.
    for (let i = Math.max(start, earliest - 32); i < limit; i++) {
      hash = (hash << 1) + gear[bytes[i]];
      if (i + 1 >= earliest && (hash & 4095) === 0) {
        end = i + 1;
        break;
      }
    }
    yield bytes.subarray(start, end);
    start = end;
  }
}

export function storeResponse(db, json) {
  if (Buffer.byteLength(json) < minBytes) return json;
  const bytes = Buffer.from(json);
  const find = db.prepare('SELECT id FROM operation_response_chunks WHERE digest=?');
  const insert = db.prepare('INSERT INTO operation_response_chunks(digest,compressed) VALUES (?,?)');
  const ids = [];
  for (const chunk of chunks(bytes)) {
    const key = digest(chunk);
    ids.push(find.get(key)?.id ?? insert.run(key, deflateSync(chunk)).lastInsertRowid);
  }
  return prefix + JSON.stringify({ sha256: digest(bytes).toString('hex'), ids });
}

export function readResponse(db, stored) {
  if (!stored.startsWith(prefix)) return stored;
  const { sha256, ids } = JSON.parse(stored.slice(prefix.length));
  const find = db.prepare('SELECT compressed FROM operation_response_chunks WHERE id=?');
  const bytes = Buffer.concat(ids.map(id => inflateSync(find.get(id).compressed, { maxOutputLength: maxBytes })));
  if (digest(bytes).toString('hex') !== sha256) throw new Error('Operation response checksum mismatch');
  return bytes.toString();
}
