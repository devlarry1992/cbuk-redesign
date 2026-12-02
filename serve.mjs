// static server for the preview: node serve.mjs [port]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'site');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain', '.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };
const port = +process.argv[2] || 4610;
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404, { 'content-type': 'text/html' }); return res.end('<h1>Sorry, we couldn’t find that page</h1><p><a href="/">Back to home</a> or call us on 0800 02 888 40.</p>'); }
  const type = types[path.extname(f)] || 'application/octet-stream', len = fs.statSync(f).size;
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (m) { // ranges, so video can seek and loop without refetching the whole file
    const a = m[1] ? +m[1] : len - +m[2], b = m[1] && m[2] ? Math.min(+m[2], len - 1) : len - 1;
    res.writeHead(206, { 'content-type': type, 'content-range': `bytes ${a}-${b}/${len}`, 'accept-ranges': 'bytes', 'content-length': b - a + 1, 'cache-control': 'max-age=3600' });
    return fs.createReadStream(f, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'content-type': type, 'content-length': len, 'accept-ranges': 'bytes', 'cache-control': 'no-cache' });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('serving on http://localhost:' + port));
