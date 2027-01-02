import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { games } from '../src/data/games.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const routes = [...read('src/App.jsx').matchAll(/<Route path="([^"]+)"/g)]
  .map(match => match[1]).filter(path => path !== '*');
const { rewrites } = JSON.parse(read('vercel.json'));
const matches = (source, path) => {
  const pattern = source.replace(/:[a-zA-Z]+/g, '[^/]+');
  return new RegExp('^' + pattern + '$').test(path);
};
const rewritten = path => rewrites.find(rule => matches(rule.source, new URL(path, 'https://example.com').pathname));

test('each declared application route supports direct loads, refreshes and history restoration', () => {
  for (const route of routes) {
    const paths = route.includes(':slug')
      ? games.map(game => '/' + route.replace(':slug', game.slug))
      : ['/' + route];
    for (const path of paths) {
      for (const url of [path, path + '/', path + '?from=arcade', path + '/?from=arcade']) {
        assert.equal(rewritten(url)?.destination, '/index.html', url);
      }
    }
  }
});

test('standalone game PWAs, service workers and static assets bypass SPA rewrites', () => {
  const paths = ['/', '/assets/index-example.js', '/images/r2g2-icon.svg', '/missing-page'];
  for (const game of games.filter(game => game.playUrl?.startsWith('/'))) {
    paths.push(game.playUrl, game.playUrl.slice(0, -1));
    for (const file of ['index.html', 'sw.js', 'manifest.webmanifest', 'pwa.js', 'icon-192.png']) {
      paths.push(game.playUrl + file);
    }
  }
  for (const path of paths) assert.equal(rewritten(path), undefined, path);
});
