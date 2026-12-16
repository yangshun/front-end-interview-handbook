import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';

export const site = path.resolve(import.meta.dirname, '..');
const build = path.join(site, 'build');

// Use the published heading (often shorter than the SEO title), illustration
// and company logo. No second list of page titles or artwork to maintain.
export async function readSite() {
  const cards = new Map();
  const pages = new Map();
  const files = await readdir(build, { recursive: true });
  for (const file of files.filter((name) => name.endsWith('.html')).sort()) {
    const $ = load(await readFile(path.join(build, file), 'utf8'));
    if ($('meta[http-equiv="refresh"]').length) continue;

    const og = $('meta[property="og:image"]');
    const twitter = $('meta[name="twitter:image"]');
    assert.equal(og.length, 1, file);
    assert.equal(twitter.length, 1, file);
    assert.equal(og.attr('content'), twitter.attr('content'), file);
    assert.equal(
      $('meta[name="twitter:card"]').attr('content'),
      'summary_large_image',
      file,
    );
    const image = new URL(og.attr('content'));
    const url = new URL($('meta[property="og:url"]').attr('content'));
    assert.equal(image.origin, url.origin, file);
    const lang = $('html').attr('lang');
    const prefix = `/${lang}/`;
    const localPath = (src) =>
      src?.startsWith(prefix) ? src.slice(prefix.length - 1) : src;
    const imagePath = localPath(image.pathname);
    assert.match(imagePath, /^\/social\/[a-zA-Z0-9/-]+\.png$/, file);
    pages.set(file, image.pathname);

    // Translated routes without their own source use the original card.
    const key = imagePath.slice('/social/'.length, -'.png'.length);
    if (lang !== 'en' && !key.startsWith(`${lang}/`)) continue;
    const home = file === 'index.html';
    const blog = file === 'blog.html';
    if (!home && !blog && !$('html').is('.docs-doc-page, .blog-post-page')) {
      continue;
    }
    const title = $('h1').first().text().trim();
    const art = home
      ? '/img/logo.svg'
      : blog
        ? '/img/notes/note.svg'
        : localPath($('.chapter-art img').first().attr('src'));
    const logo = localPath($('.chapter-brand').attr('src'));
    assert.ok(title && art, `Missing heading or artwork in ${file}`);
    assert.match(art, /^\/img\/[a-z0-9/-]+\.svg$/, file);
    if (logo)
      assert.match(logo, /^\/img\/companies\/[a-z0-9-]+\.(svg|webp)$/, file);
    if (file.startsWith('companies/')) assert.ok(logo, file);
    assert.ok(!cards.has(key), `Duplicate social image for ${file}: ${key}`);
    cards.set(key, { title, lang, art, logo, home });
  }
  assert.ok(cards.has('handbook'), 'Build the English site first.');
  return { cards, pages };
}
