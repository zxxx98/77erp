import { pruneOperationResponses } from './operation-responses.js';
import { createApp } from "./app.js";
const publicOrigins = (process.env.PUBLIC_ORIGIN || "").split(",")
  .map((value) => value.trim().replace(/\/+$/, "").toLowerCase())
  .filter((value) => /^https?:\/\/[^/?#]+$/.test(value));
// Only explicitly configured proxy addresses may supply client IP and scheme.
const trustProxy = (process.env.TRUST_PROXY || '').split(',').map(value => value.trim()).filter(Boolean);
const { app, db, notifications, r2Backup } = createApp(process.env.DB_PATH, { publicOrigins, trustProxy });
function cleanResponses() {
  try { pruneOperationResponses(db); }
  catch (error) { console.error('Operation response cleanup failed', error.code); }
}
cleanResponses();
const responseTimer = setInterval(cleanResponses, 60 * 60 * 1000);
responseTimer.unref();
const port = Number(process.env.PORT || 3001);
const server = app.listen(port, "0.0.0.0", () =>
  console.log(`77 ERP API: http://localhost:${port}`),
);
notifications.start();
r2Backup.start();
for (const signal of ["SIGTERM", "SIGINT"])
  process.on(signal, () => {
    clearInterval(responseTimer);
    server.close(async () => {
      await r2Backup.stop();
      await notifications.stop();
      db.close();
      process.exit(0);
    });
  });
