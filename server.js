'use strict';
// Servidor opcional do Fut SG Sports: serve o site e guarda o estado compartilhado em um arquivo.
// Sem dependências. Variáveis: PORT, SITE_PASSWORD (senha de acesso), DATA_KEY (criptografia em repouso).
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const PORT = +process.env.PORT || 3000;
const PUB = path.join(__dirname, 'public');
const DATA = path.join(process.env.DATA_DIR || path.join(__dirname, 'data'), 'state.bin');
const PASS = process.env.SITE_PASSWORD || '';
const KEY = process.env.DATA_KEY ? crypto.createHash('sha256').update(process.env.DATA_KEY).digest() : null;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const HEAD = {
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'"
};
const sha = s => crypto.createHash('sha256').update(s).digest();

function authorized(req) {
  if (!PASS) return true;
  const h = req.headers.authorization || '';
  if (!h.startsWith('Basic ')) return false;
  const s = Buffer.from(h.slice(6), 'base64').toString();
  return crypto.timingSafeEqual(sha(s.slice(s.indexOf(':') + 1)), sha(PASS));
}
function read() {
  if (!fs.existsSync(DATA)) return { rev: 0, state: null };
  let b = fs.readFileSync(DATA);
  if (KEY) { // iv(12) + tag(16) + dados; se a chave estiver errada, lança erro e NÃO sobrescreve o arquivo
    const d = crypto.createDecipheriv('aes-256-gcm', KEY, b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    b = Buffer.concat([d.update(b.subarray(28)), d.final()]);
  }
  return JSON.parse(b);
}
function write(o) {
  let b = Buffer.from(JSON.stringify(o));
  if (KEY) {
    const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', KEY, iv);
    const e = Buffer.concat([c.update(b), c.final()]);
    b = Buffer.concat([iv, c.getAuthTag(), e]);
  }
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  fs.writeFileSync(DATA + '.tmp', b, { mode: 0o600 });
  fs.renameSync(DATA + '.tmp', DATA);
}
function send(res, code, body, type, extra) {
  res.writeHead(code, { ...HEAD, 'Content-Type': type || 'text/plain; charset=utf-8', ...extra });
  res.end(body);
}

http.createServer((req, res) => {
  try {
    if (!authorized(req)) return send(res, 401, 'Acesso restrito', 0, { 'WWW-Authenticate': 'Basic realm="Fut SG Sports"' });
    const u = new URL(req.url, 'http://x');
    if (u.pathname === '/api/state') {
      if (req.method === 'GET') return send(res, 200, JSON.stringify(read()), 'application/json', { 'Cache-Control': 'no-store' });
      if (req.method === 'PUT') {
        const parts = []; let n = 0;
        req.on('data', c => { n += c.length; if (n > 12e6) req.destroy(); else parts.push(c); });
        req.on('end', () => {
          try {
            const cur = read();
            if (String(cur.rev) !== String(req.headers['if-match'])) return send(res, 409, JSON.stringify(cur), 'application/json');
            const st = JSON.parse(Buffer.concat(parts));
            if (!st || !Array.isArray(st.players) || !st.t) return send(res, 400, 'Dados inválidos');
            write({ rev: cur.rev + 1, state: st });
            send(res, 200, JSON.stringify({ rev: cur.rev + 1 }), 'application/json');
          } catch (e) { send(res, 500, 'Erro ao salvar'); }
        });
        return;
      }
      return send(res, 405, 'Método não permitido');
    }
    const f = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname.slice(1));
    const full = path.join(PUB, f);
    if (!full.startsWith(PUB + path.sep) || !fs.existsSync(full) || !fs.statSync(full).isFile()) return send(res, 404, 'Não encontrado');
    send(res, 200, fs.readFileSync(full), MIME[path.extname(full)] || 'application/octet-stream', { 'Cache-Control': f.startsWith('assets/') ? 'public, max-age=86400' : 'no-cache' });
  } catch (e) { send(res, 500, 'Erro interno'); }
}).listen(PORT, () => console.log('Fut SG Sports em http://localhost:' + PORT + (PASS ? ' (com senha)' : ' (sem senha)') + (KEY ? ' (dados criptografados)' : '')));
