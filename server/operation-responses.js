import { createHash } from 'node:crypto';
import { deflateSync, inflateSync } from 'node:zlib';

const prefix = 'chunks-v1:';
const minBytes = 2048;
const maxBytes = 16384;
const digest = bytes => createHash('sha256').update(bytes).digest();

export function createResponseStorage(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS operation_response_chunks (
    id INTEGER PRIMARY KEY, digest BLOB NOT NULL UNIQUE, compressed BLOB NOT NULL
  )`);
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
