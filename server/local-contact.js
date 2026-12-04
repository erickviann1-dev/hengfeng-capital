import { mkdir, readFile, appendFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { Readable } from 'node:stream';
import { handleContact } from './contact-handler.js';

export function localContactApi() {
  const file = resolve('.local-data/contact-submissions.jsonl');
  let queue = Promise.resolve();
  function saveRecord(record) {
    const work = queue.then(async () => {
      await mkdir(dirname(file), { recursive: true });
      let existing = '';
      try { existing = await readFile(file, 'utf8'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      if (!existing.split('\n').filter(Boolean).some(line => JSON.parse(line).id === record.id)) await appendFile(file, JSON.stringify(record) + '\n', { encoding: 'utf8', mode: 0o600 });
    });
    queue = work.catch(() => {});
    return work;
  }
  async function middleware(req, res, next) {
    if (req.url?.split('?')[0] !== '/api/contact') return next();
    try {
      const method = req.method || 'GET';
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) if (typeof value === 'string') headers.set(key, value);
      const request = new Request(`http://${req.headers.host}/api/contact`, { method, headers, ...(['GET','HEAD'].includes(method) ? {} : { body: Readable.toWeb(req), duplex: 'half' }) });
      const response = await handleContact(request, saveRecord);
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch { res.statusCode = 503; res.setHeader('Content-Type','application/json'); res.end('{"ok":false,"error":"unavailable"}'); }
  }
  return { name: 'local-contact-storage', configureServer(server) { server.middlewares.use(middleware); }, configurePreviewServer(server) { server.middlewares.use(middleware); } };
}
