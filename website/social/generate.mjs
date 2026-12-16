import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { load } from 'cheerio';
import { chromium } from 'playwright-core';
import { readSite, site } from './pages.mjs';

const folder = import.meta.dirname;
const generated = path.join(folder, 'generated');
const preview = process.argv.includes('--preview');
const template = readFileSync(path.join(folder, 'card.html'), 'utf8');
const { cards } = await readSite();

// Word counts before each line break. Unlisted short titles use one word per line.
const breaks = {
  handbook: [2, 1],
  algorithms: [1, 3],
  'build-front-end-user-interfaces': [2, 1],
  'front-end-system-design': [2],
  'front-end-system-design-ui-components': [1],
  'blog/javascript-object-vs-map': [3, 3],
  'blog/front-end-vs-back-end-system-design-interviews': [3, 2, 2],
  'blog/front-end-career-questions': [2, 1],
  'blog/a-glimpse-into-front-end-interviews': [3, 2],
  'blog/are-front-end-development-skills-enough-for-a-career': [3, 1, 2],
  'tl/css-questions': [1, 1],
};

function linesFor(key, card) {
  const title = card.home
    ? card.title.replace(/^The Official | \d{4}$/g, '')
    : card.title;
  const words = title.split(/\s+/);
  if (card.logo && title.endsWith(' Front End Interview Questions')) {
    const name = words.slice(0, -4).join(' ');
    return [
      ...(name.length <= 7 ? [name + ' Front End'] : [name, 'Front End']),
      'Interview',
      'Questions',
    ];
  }
  if (card.lang !== 'en' && !breaks[key] && words.length > 1) {
    const last = words.length - 1;
    return /^(HTML|CSS|JS|JavaScript)$/.test(words[last])
      ? [words.slice(0, last).join(' '), words[last]]
      : [words[0], words.slice(1).join(' ')];
  }
  if (!breaks[key]) return words;
  const lines = breaks[key].map((count) => words.splice(0, count).join(' '));
  return [...lines, words.join(' ')].filter(Boolean);
}

// Inline the original vector paths and the font so each exported file can
// be opened or edited on its own, with no web server or network access.
function renderSource(key, card) {
  const $ = load(template);
  $('html').attr('lang', card.lang);
  $('title').text(card.title);
  $('#headline text').remove();
  for (const line of linesFor(key, card)) {
    $('#headline').append('\n        ', $('<text>').text(line));
  }
  $('#headline').append('\n      ');
  if (card.home) {
    $('#brand').remove();
    $('#edition')
      .removeAttr('display')
      .find('text')
      .text(`OFFICIAL ${card.title.slice(-4)} EDITION`);
  } else {
    $('#edition').remove();
  }
  $('#illustration').attr('href', '../static' + card.art);
  if (card.logo) {
    $('#badge')
      .removeAttr('display')
      .find('image')
      .attr('href', '../static' + card.logo);
  } else {
    $('#badge').remove();
  }
  for (const node of $('#card image')) {
    const { href, ...position } = $(node).attr();
    const file = path.resolve(folder, href);
    if (file.endsWith('.webp')) {
      $(node).attr(
        'href',
        'data:image/webp;base64,' + readFileSync(file, 'base64'),
      );
      continue;
    }
    const art = load(readFileSync(file, 'utf8'), { xml: true })('svg');
    // The logo's dark-mode media query is for the website only.
    if (href.endsWith('/logo.svg')) art.find('style').remove();
    $(node).replaceWith(art.attr(position));
  }
  return $.html().replace(/url\(['"]?([^'")]+\.woff2)['"]?\)/, (_, font) => {
    const file = path.resolve(folder, font);
    const license = readFileSync(path.resolve(file, '../../LICENSE'), 'utf8');
    return `/* ${license} */url(data:font/woff2;base64,${readFileSync(file, 'base64')})`;
  });
}

async function save(file, content) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

const browser = await chromium.launch({ channel: 'chrome' });
const outputs = new Map();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    colorScheme: 'light',
  });
  await page.route(/^https?:/, (route) => route.abort());
  for (const [key, card] of cards) {
    const html = renderSource(key, card);
    await page.setContent(html);
    const svg = await page.evaluate(async () => {
      await window.ready;
      return new XMLSerializer().serializeToString(
        document.querySelector('#card'),
      );
    });
    outputs.set(key, {
      html,
      svg,
      png: preview ? null : await page.screenshot(),
    });
  }
} finally {
  await browser.close();
}

// Don't touch published images until every title and illustration fits.
for (const [key, { html, svg, png }] of outputs) {
  await save(path.join(generated, key + '.html'), html);
  await save(path.join(generated, key + '.svg'), svg);
  if (png) await save(path.join(site, 'static/social', key + '.png'), png);
}

const gallery = load(readFileSync(path.join(folder, 'gallery.html'), 'utf8'));
for (const [key, { title }] of cards) {
  const item = gallery('<article></article>');
  item.append(
    gallery('<img width="1200" height="630" />').attr({
      src: key + '.svg',
      alt: title,
    }),
  );
  item.append(gallery('<span></span>').text(key));
  for (const ext of ['html', 'svg']) {
    item.append(
      gallery('<a></a>')
        .attr('href', key + '.' + ext)
        .text(ext.toUpperCase()),
    );
  }
  if (key === 'handbook') gallery('main').prepend(item);
  else gallery('main').append(item);
}
await save(path.join(generated, 'index.html'), gallery.html());
console.info(
  `Rendered ${cards.size} cards. Open ${generated}/index.html to review them.`,
);
