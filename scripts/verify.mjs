import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const origin = 'https://gronka.pl';
const read = path => readFileSync('dist/' + path, 'utf8');
const listed = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const pages = new Map();
const titles = new Set();
const descriptions = new Set();

for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('index.html') && file !== '404.html') continue;
  const url = new URL(file.replace(/index\.html$/, ''), origin).href;
  const html = read(file);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  if (html.includes('noindex')) {
    assert(!listed.includes(url), url);
    continue;
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1] || '{}')['@graph'];
  assert(graph?.some(node => node['@type'] === 'WebPage' && node.url === url), 'WebPage: ' + url);
  if (url === origin + '/') assert(graph.some(node => node['@type'] === 'WebSite'), 'Missing site name');
  if (process.argv.includes('--live') && (url === origin + '/' || url === origin + '/en/')) {
    assert(html.includes('action="https://formspree.io/f/mrevbrqw"'), 'Test form: ' + url);
  }
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), 'Title: ' + url);
  assert(description && !descriptions.has(description), 'Description: ' + url);
  const text = [title, description, html]
    .join(' ').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<[^>]+>/g, ' ')
    .replace(/(?:&nbsp;|\s)+/g, ' ');
  for (const match of text.matchAll(/\d+ zł(?!\p{L})|PLN \d[\d,]*(?:–[\d,]+)?/gu)) {
    const label = lang === 'en' ? ' excl. VAT' : ' netto';
    const rest = text.slice(match.index + match[0].length);
    assert(rest.startsWith(label) && !rest.startsWith(label + label), 'Check net price: ' + match[0] + ' on ' + url);
  }
  titles.add(title);
  descriptions.add(description);
  assert(html.includes('rel="canonical" href="' + url + '"'), 'Canonical: ' + url);
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert(image && existsSync('dist' + new URL(image).pathname), 'Image: ' + url);
  const versions = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]]));
  assert.equal(versions[lang], url);
  assert.equal(versions['x-default'], versions.pl);
  assert(versions.pl && versions.en && versions.pl !== versions.en, 'Languages: ' + url);
  pages.set(url, versions);
}
assert.deepEqual(listed.sort(), [...pages.keys()].sort(), 'Map and indexable pages differ');
for (const [url, versions] of pages) {
  for (const language of ['pl', 'en']) {
    assert.deepEqual(pages.get(versions[language]), versions, 'Return links: ' + url);
  }
}
assert(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
assert.equal(read('CNAME').trim(), new URL(origin).hostname);
assert(pages.has(origin + '/') && pages.has(origin + '/en/'));
console.log('Verified metadata, images, sitemap and reciprocal alternate links for ' + pages.size + ' pages.');
