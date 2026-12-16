// node portal/build.mjs : the web-portal copies of the game, in dist/ (not committed).
//   dist/crazygames/  + .zip  for CrazyGames: their SDK, cloud save, optional ads.
//   dist/plain/       + .zip  for sites without an SDK (itch.io and the like): no ads, a local save.
// Both leave out what only the phone and iOS apps need (offline copy, home-screen manifest and icons).
import { mkdirSync, rmSync, readFileSync, writeFileSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SDK = '<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>';
const SCRIPTS = ['data/map.js', 'data/game-data.js', 'data/portraits.js', 'game.js', 'ui.js', 'street.js'];
const files = ['ui.js', 'game.js', 'street.js', 'icon.png', 'data', 'fonts', 'crests', 'portraits', 'art']; // as tools/www.js, less the home-screen files

function page(withSdk) {
  let html = readFileSync(join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const cut = (re) => { if (!re.test(html)) throw new Error('index.html changed: ' + re); html = html.replace(re, ''); };
  cut(/<link rel="manifest"[^>]*>\n/);
  cut(/<link rel="apple-touch-icon"[^>]*>\n/);
  cut(/<meta name="(apple-)?mobile-web-app-[^>]*>\n/g);
  cut(/<script>\nif \('serviceWorker'[^\n]*\n<\/script>\n/);
  cut(new RegExp(SCRIPTS.map((s) => `<script src="${s.replace('.', '\\.')}"></script>\n`).join('')));
  html = html.replace('</head>', (withSdk ? SDK + '\n' : '') + '</head>').replace('</body>', '<script src="crazygames.js"></script>\n</body>');
  if (!html.includes('crazygames.js')) throw new Error('no </body>');
  return html;
}

// Windows' own tar writes zip files; the one in Git Bash does not.
const tar = 'C:\\Windows\\System32\\tar.exe';
for (const [name, withSdk] of [['crazygames', true], ['plain', false]]) {
  const out = join(root, 'dist', name);
  if (existsSync(out)) for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true }); // empty it, keep the folder (a server may be running in it)
  mkdirSync(out, { recursive: true });
  for (const f of files) cpSync(join(root, f), join(out, f), { recursive: true });
  cpSync(join(root, 'portal', 'crazygames.js'), join(out, 'crazygames.js'));
  writeFileSync(join(out, 'index.html'), page(withSdk));
  const zip = join(root, 'dist', `tenka-${name}.zip`);
  rmSync(zip, { force: true });
  if (existsSync(tar)) execFileSync(tar, ['-a', '-c', '-f', zip, '-C', out, 'index.html', 'crazygames.js', ...files]);
  console.log(name, existsSync(zip) ? zip : out + ' (no zip: Windows tar not found)');
}
