import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const target = 'dist/kai-maya-bahamas-vacation';
const htmlFile = target + '/index.html';
let html = await readFile(htmlFile, 'utf8');
const marker = '<!-- vacation-pwa -->';
const scope = '/kai-maya-bahamas-vacation/';
if (!html.includes(marker)) {
  if (!html.includes('</head>') || !html.includes('id="titleScreen"')) {
    throw new Error('Vacation PWA: game layout not found; check integration before release.');
  }
  const head = [
    marker,
    '<meta name="theme-color" content="#08131d">',
    '<meta name="apple-mobile-web-app-capable" content="yes">',
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
    '<meta name="apple-mobile-web-app-title" content="Kai &amp; Maya">',
    '<link rel="canonical" href="/kai-maya-bahamas-vacation/">',
    '<link rel="manifest" href="' + scope + 'manifest.webmanifest">',
    '<link rel="icon" type="image/png" href="' + scope + 'icon-192.png">',
    '<link rel="apple-touch-icon" href="' + scope + 'icon-180.png">',
    '<link rel="stylesheet" href="' + scope + 'pwa.css">',
    '<script src="' + scope + 'pwa.js"></script>',
  ].join('\n  ');
  html = html.replace('</head>', '  ' + head + '\n</head>');
  await writeFile(htmlFile, html);
}

const swFile = target + '/sw.js';
const swTemplate = await readFile(swFile, 'utf8');
if (!swTemplate.includes('__VACATION_REVISION__')) {
  throw new Error('Vacation PWA: cache revision placeholder missing.');
}
const hash = createHash('sha256');
for (const file of (await readdir(target)).sort()) {
  hash.update(file);
  hash.update(await readFile(target + '/' + file));
}
await writeFile(swFile, swTemplate.replace('__VACATION_REVISION__', hash.digest('hex').slice(0, 20)));
