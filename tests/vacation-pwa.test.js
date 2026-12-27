import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';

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
    assert.equal(manifest.start_url, route + '?app=vacation');
    assert.ok(manifest.icons.every(icon => icon.src.startsWith(route)));
    assert.equal(manifest.scope, route);
    assert.equal(manifest.display, 'standalone');
    assert.ok(html.includes('rel="manifest" href="' + route + 'manifest.webmanifest"'));
    assert.ok(html.includes('rel="apple-touch-icon" href="' + route + 'icon-180.png"'));
    assert.ok(html.includes('script src="' + route + 'pwa.js"')); 
    const registration = await readFile(join(target, 'pwa.js'), 'utf8');
    assert.ok(registration.includes("navigator.serviceWorker.register(scope + 'sw.js', { scope"));
    assert.ok(registration.includes("location.replace(canonical.href)"));
    for (const path of [route, route.slice(0,-1), route + 'index.html']) {
      assert.equal(new URL(route + 'manifest.webmanifest', 'https://www.rahjreed.com' + path).pathname, route + 'manifest.webmanifest');
    }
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

test('noncanonical game URLs redirect before registration, canonical route registers only its own worker', async () => {
  const js = await readFile(new URL('pwa.js', source), 'utf8');
  const redirected = [];
  const origin = 'https://www.rahjreed.com';
  for (const path of [route.slice(0,-1), route + 'index.html']) {
    runInNewContext(js, {
      URL, location: { origin, pathname: path, search: '?x=1', hash: '#title', replace: url => redirected.push(url) },
    });
  }
  assert.deepEqual(redirected, [origin + route + '?x=1#title', origin + route + '?x=1#title']);
  const listeners = {};
  const registrations = [];
  let ready;
  runInNewContext(js, {
    URL, URLSearchParams,
    location: { origin, pathname: route, search: '', hash: '' },
    navigator: { serviceWorker: { register(path, options) { registrations.push([path, options.scope]); return Promise.resolve(null); } } },
    matchMedia: () => ({ matches: false }),
    window: { addEventListener: (name, cb) => { listeners[name] = cb; } },
    document: { readyState: 'loading', addEventListener: (name, cb) => { if (name === 'DOMContentLoaded') ready = cb; } },
  });
  assert.deepEqual(registrations, [[route + 'sw.js', route]]);
  assert.equal(typeof ready, 'function');
  let prevented = false;
  listeners.beforeinstallprompt({ preventDefault: () => { prevented = true; } });
  assert.equal(prevented, true);
});
