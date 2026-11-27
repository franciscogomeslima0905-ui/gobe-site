// Servidor Node.js opcional (sem dependências) para servir a versão final do site.
// Uso: npm run build && npm start  →  http://localhost:3000
// Em hospedagens como Vercel ou Netlify este arquivo não é necessário.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const PASTA = fileURLToPath(new URL('../dist', import.meta.url));
const PORTA = process.env.PORT || 3000;

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

createServer(async (req, res) => {
  try {
    const caminhoUrl = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let arquivo = normalize(join(PASTA, caminhoUrl));
    if (!arquivo.startsWith(PASTA)) {
      res.writeHead(403).end();
      return;
    }
    const info = await stat(arquivo).catch(() => null);
    if (!info || info.isDirectory()) arquivo = join(PASTA, 'index.html');

    const conteudo = await readFile(arquivo);
    const ext = extname(arquivo);
    res.writeHead(200, {
      'Content-Type': TIPOS[ext] || 'application/octet-stream',
      // Arquivos do build (/assets) têm nome único; fotos podem ser trocadas, então cache curto.
      'Cache-Control': caminhoUrl.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : ext === '.html'
          ? 'no-cache'
          : 'public, max-age=3600',
    });
    res.end(conteudo);
  } catch {
    res.writeHead(500).end('Erro ao carregar o site. Rode "npm run build" antes de "npm start".');
  }
}).listen(PORTA, () => {
  console.log(`GOBÊ Confeitaria rodando em http://localhost:${PORTA}`);
});
