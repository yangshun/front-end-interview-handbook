import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { readSite, site } from './pages.mjs';

const { cards, pages } = await readSite();
const images = new Map();
const hashes = new Set();
for (const key of cards.keys()) {
  const png = await readFile(path.join(site, 'static/social', key + '.png'));
  assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a', key);
  assert.equal(png.readUInt32BE(16), 1200, key);
  assert.equal(png.readUInt32BE(20), 630, key);
  const hash = createHash('sha256').update(png).digest('hex');
  assert.ok(!hashes.has(hash), `Duplicate PNG for ${key}`);
  hashes.add(hash);
  images.set(key + '.png', png);
}

// Check the exact file each crawler will request, including locale prefixes.
for (const [file, pathname] of pages) {
  const published = await readFile(path.join(site, 'build', pathname));
  const source = images.get(pathname.split('/social/')[1]);
  assert.ok(
    source && published.equals(source),
    `Missing or stale ${pathname} on ${file}`,
  );
}
console.info(
  `Verified ${cards.size} unique social images on ${pages.size} pages.`,
);
