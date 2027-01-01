import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const ROOT = new URL('../', import.meta.url);
const list = (dir) =>
  readdirSync(new URL(dir, ROOT), { recursive: true })
    .map((name) => name.replaceAll('\\', '/'))
    .filter((name) => statSync(new URL(dir + name, ROOT)).isFile());

const photos = list('public/photos/');
const code = [...list('src/').map((f) => `src/${f}`), 'index.html', 'scripts/prerender.js']
  .map((f) => readFileSync(new URL(f, ROOT), 'utf8'))
  .join('\n');

// A name counts only when it is whole: "tabang.png" must not match "home-tabang.png".
const names = [...code.matchAll(/[\w./-]+\.(?:jpe?g|png|webp|svg)/g)].map(([name]) => name.replace(/^.*photos\//, '').replace(/^\/+/, ''));
const used = (file) => names.includes(file) || (file.startsWith('members/') && names.includes(file.slice(8)));

test('every photo is used', () => {
  assert.deepEqual(photos.filter((f) => !used(f)), []);
});

test('no two photos are equal', () => {
  const byHash = Map.groupBy(photos, (f) => createHash('sha256').update(readFileSync(new URL(`public/photos/${f}`, ROOT))).digest('hex'));
  assert.deepEqual([...byHash.values()].filter((group) => group.length > 1), []);
});

test('every photo in the code exists', () => {
  const everything = list('public/');
  // The ID card names its own download, which is not a file of the site.
  const missing = names.filter((name) => /\.(jpe?g|png|webp)$/.test(name) && !name.startsWith('.') && name !== 'asu-devguild-guest-card.png')
    .filter((name) => !everything.some((f) => f === name || f.endsWith(`/${name}`)));
  assert.deepEqual(missing, []);
});

test('photos in use are 200 KB or less', () => {
  const large = photos.filter((f) => used(f) && statSync(new URL(`public/photos/${f}`, ROOT)).size > 200 * 1024);
  assert.deepEqual(large, []);
});
