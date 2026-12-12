import { once } from 'node:events';

// Some Windows hosts allocate low ephemeral ports that fetch rejects.
const blocked = new Set([1719, 1720, 1723, 2049, 3659, 4045, 4190, 5060, 5061, 6000, 6566, 6665, 6666, 6667, 6668, 6669, 6697, 10080]);

export async function listenForFetch(app) {
  for (let attempt = 0; attempt < 32; attempt++) {
    const server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { port } = server.address();
    if (port >= 1024 && !blocked.has(port)) return server;
    await new Promise(resolve => server.close(resolve));
  }
  throw new Error('Could not allocate a local port usable by fetch');
}
