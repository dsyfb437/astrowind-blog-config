import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { load } from 'js-yaml';
const root = path.resolve('dist');
const { site: config, apps } = load(readFileSync('site/config.yaml', 'utf8'));
const prefix = '/' + (config.base || '').split('/').filter(Boolean).join('/');
const base = prefix === '/' ? '' : prefix;
const origin = new URL(config.site).origin;
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
function localFile(pathname) {
  assert.ok(!base || pathname === base || pathname.startsWith(base + '/'), '链接缺少部署前缀 ' + pathname);
  const file = path.resolve(root, '.' + decodeURIComponent(pathname.slice(base.length) || '/'));
  assert.ok(file === root || file.startsWith(root + path.sep));
  if (existsSync(file) && statSync(file).isDirectory()) return path.join(file, 'index.html');
  return file;
}
const htmlFiles = walk(root).filter((f) => f.endsWith('.html'));
let checked = 0;
for (const file of htmlFiles) {
  const rel = path
    .relative(root, file)
    .split(path.sep)
    .join('/')
    .replace(/index\.html$/, '');
  const page = new URL(base + '/' + rel, origin);
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/<(?:a|link|img|script|iframe|source)\b[^>]*?\s(?:href|src)="([^"]+)"/gi)) {
    const url = new URL(match[1].replaceAll('&amp;', '&'), page);
    if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) continue;
    assert.ok(existsSync(localFile(url.pathname)), rel + ' → ' + url.pathname);
    checked++;
  }
}
for (const file of [
  'rss.xml',
  'atom.xml',
  'sitemap-index.xml',
  'llms.txt',
  'pagefind/pagefind.js',
  'api/site-stats.json',
  'api/allPostMeta.json',
]) {
  assert.ok(existsSync(path.join(root, file)), file);
}
for (const [setting, directory] of [
  ['category', 'categories'],
  ['tag', 'tags'],
]) {
  const enabled = apps?.blog?.[setting]?.isEnabled ?? true;
  assert.equal(existsSync(path.join(root, directory, 'index.html')), enabled, '索引页开关 ' + setting);
}
const searchDir = path.join(root, 'pagefind');
const searchEngines = readdirSync(searchDir).filter((name) => /^wasm\..+\.pagefind$/.test(name));
assert.ok(searchEngines.length, 'Missing Pagefind search engine');
for (const name of searchEngines) {
  assert.doesNotThrow(() => gunzipSync(readFileSync(path.join(searchDir, name))), 'Incomplete search engine: ' + name);
}
const stats = JSON.parse(readFileSync(path.join(root, 'api/site-stats.json'), 'utf8'));
const meta = JSON.parse(readFileSync(path.join(root, 'api/allPostMeta.json'), 'utf8'));
assert.equal(stats.posts, meta.filter((p) => !p.password).length);
assert.ok(Number.isInteger(stats.characters) && stats.characters >= 0);
const sealed = path.join(root, 'posts/sealed/index.html');
if (existsSync(sealed)) {
  const privateText = '为自己的文章设置口令';
  for (const file of [...htmlFiles, ...['atom.xml', 'rss.xml', 'llms.txt'].map((f) => path.join(root, f))]) {
    assert.ok(!readFileSync(file, 'utf8').includes(privateText), file);
  }
  assert.ok(readFileSync(sealed, 'utf8').includes('data-cipher='));
}
console.log(
  htmlFiles.length + ' HTML pages, ' + checked + ' local references, feeds, search index and article totals passed.'
);
