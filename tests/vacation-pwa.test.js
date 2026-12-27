import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const route = '/kai-maya-bahamas-vacation/';
const source = new URL('public' + route, root);

test('vacation PWA builds with dedicated identity, valid icon dimensions, and intact game code', async () => {
  const tmp = await mkdtemp(join(tmpdir(), 'vacation-pwa-'));
  try {
    const target = join(tmp, 'dist', route);
    await cp(source, target, { recursive: true });
    const original = await readFile(new URL('index.html', source), 'utf8');
    execFileSync(process.execPath, [fileURLToPath(new URL('scripts/build-vacation-pwa.mjs', root))], { cwd: tmp });
    const html = await readFile(join(target, 'index.html'), 'utf8');
    const manifest = JSON.parse(await readFile(join(target, 'manifest.webmanifest'), 'utf8'));
    const sw = await readFile(join(target, 'sw.js'), 'utf8');
    assert.equal(manifest.id, route);
    assert.equal(manifest.start_url, route);
    assert.equal(manifest.scope, route);
    assert.equal(manifest.display, 'standalone');
    assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/);
    assert.match(html, /rel="apple-touch-icon" href="\.\/icon-180\.png"/);
    assert.match(html, /script defer src="\.\/pwa\.js"/);
    assert.equal(html.replace(/^  <!-- vacation-pwa -->[\s\S]*?(?=<\/head>)/m, ''), original);
    assert.match(sw, /r2g2-kai-maya-vacation-/);
    assert.doesNotMatch(sw, /__VACATION_REVISION__/);
    assert.match(sw, /const CACHE = PREFIX \+ '[a-f0-9]{20}'/);
    for (const size of [180, 192, 512]) {
      const png = await readFile(join(target, 'icon-' + size + '.png'));
      assert.equal(png.readUInt32BE(16), size);
      assert.equal(png.readUInt32BE(20), size);
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});
