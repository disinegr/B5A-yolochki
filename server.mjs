import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFile } from 'node:child_process';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  if (searchParams.has('_rsc')) {
    res.writeHead(204).end();
    return;
  }
  if (/^\/(about|cases|products)(\/|$)/.test(pathname)) {
    res.writeHead(302, { Location: 'https://b5a.ru' + pathname }).end();
    return;
  }
  const file = pathname === '/' ? '/index.html' : pathname;
  if (!['GET', 'HEAD'].includes(req.method) || !(file === '/index.html' || file === '/site-header.js' || file === '/homepage.js' || file === '/holiday.css' || /^\/(elki|images|_next\/static)\/[\w./~-]+$/.test(file))) {
    res.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile(join(root, file));
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(process.argv.includes('--open') ? 0 : 4173, '127.0.0.1', () => {
  const address = 'http://127.0.0.1:' + server.address().port + '/';
  console.log(address);
  if (process.argv.includes('--open')) execFile('rundll32.exe', ['url.dll,FileProtocolHandler', address]);
});

