#!/usr/bin/env node
// Checks internal links in the built site (dist/). Exit code 1 if any link points nowhere.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const DIST = resolve(import.meta.dirname, '../dist');
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } };
walk(DIST);

const broken = new Map();
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let url = m[1];
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    url = decodeURI(url.split('#')[0].split('?')[0]);
    if (!url) continue;
    const target = join(DIST, url);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) broken.set(url, [...(broken.get(url) ?? []), file.replace(DIST, '')]);
  }
}
if (broken.size) {
  for (const [url, from] of broken) console.error(`broken: ${url}  (from ${[...new Set(from)].slice(0, 3).join(', ')}${from.length > 3 ? ', …' : ''})`);
  console.error(`${broken.size} broken internal link(s) in ${files.length} pages`);
  process.exit(1);
}
console.log(`internal links ok (${files.length} pages)`);
