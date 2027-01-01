// Vérifie que le jeu se charge et démarre sans erreur.
// node outils/test.js        : teste ce dossier
// node outils/test.js <url>  : teste un site en ligne
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const racine = path.join(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.json': 'application/json', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.mp3': 'audio/mpeg' };

(async () => {
  let url = process.argv[2], serveur;
  if (!url) {
    serveur = http.createServer((q, r) => {
      // servi dans un sous-dossier, comme sur GitHub Pages
      const n = decodeURIComponent(q.url.split('?')[0]).replace(/^\/notre-jeu\//, '') || 'index.html';
      const f = path.join(racine, n);
      if (!f.startsWith(racine + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); }
      r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream');
      fs.createReadStream(f).pipe(r);
    });
    await new Promise(ok => serveur.listen(0, '127.0.0.1', ok));
    url = `http://127.0.0.1:${serveur.address().port}/notre-jeu/`;
  }
  const erreurs = [], recus = new Set();
  const nav = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const page = await nav.newPage({ viewport: { width: 640, height: 400 } });
    page.on('pageerror', e => erreurs.push('erreur du jeu : ' + e.message));
    page.on('response', r => {
      if (!r.url().startsWith(new URL(url).origin)) return;
      if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) erreurs.push(r.status() + ' ' + r.url());
      else recus.add(new URL(r.url()).pathname.split('/').slice(-2)[0]);
    });
    if (module.exports.preparer) await module.exports.preparer(page);
    await page.goto(url, { waitUntil: 'commit' });
    await page.waitForFunction(() => { const b = document.querySelector('#jouer'); return b && !b.disabled; }, null, { timeout: 180000 });
    console.log('chargé');
    await page.evaluate(() => document.querySelector('#jouer').click());
    await page.waitForTimeout(3000);
    fs.mkdirSync(path.join(racine, 'captures'), { recursive: true });
    await page.screenshot({ path: path.join(racine, 'captures', 'test.png'), timeout: 120000 });
    console.log('dossiers reçus :', [...recus].join(', '));
  } catch (e) { erreurs.push(e.message); }
  await nav.close();
  if (serveur) serveur.close();
  console.log(erreurs.length ? 'ÉCHEC\n' + erreurs.join('\n') : 'OK : le jeu démarre sans erreur');
  process.exit(erreurs.length ? 1 : 0);
})();
