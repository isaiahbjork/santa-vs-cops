// npm start : serves this folder so the films can load their code
import http from 'http'; import fs from 'fs'; import path from 'path';
const D = import.meta.dirname, M = { '.html': 'text/html', '.js': 'text/javascript', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' }, port = process.env.PORT || 4174;
http.createServer((q, r) => { let f = path.join(D, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep)) f += 'index.html'; if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': M[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r); }).listen(port, '127.0.0.1', () => console.log(`open http://localhost:${port}`));
