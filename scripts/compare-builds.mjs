/** Bandingkan dua hasil build statis rute per rute: title, teks h1–h3, jumlah <a>/<img>, dan himpunan id. */
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const entities = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
};
const text = html =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#a-z0-9]+;/gi, e => entities[e] ?? e)
    .replace(/\s+/g, ' ')
    .trim();

async function htmlFiles(dir, root = dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!entry.name.startsWith('_')) files.push(...(await htmlFiles(path, root)));
    } else if (entry.name.endsWith('.html')) files.push(relative(root, path).split(sep).join('/'));
  }
  return files;
}

const route = file => '/' + file.replace(/(^|\/)index\.html$/, '$1');

export function summarize(html) {
  const body = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<template\b[\s\S]*?<\/template>/gi, '');
  return {
    title: text(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''),
    headings: [...body.matchAll(/<h([1-3])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => `h${m[1]}:${text(m[2])}`),
    links: (body.match(/<a\b/gi) ?? []).length,
    images: (body.match(/<img\b/gi) ?? []).length,
    ids: [...body.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]).sort(),
  };
}

export async function compareBuilds(expectedDir, actualDir) {
  const diffs = [];
  const actualFiles = new Set(await htmlFiles(actualDir));
  for (const file of await htmlFiles(expectedDir)) {
    if (!actualFiles.has(file)) {
      diffs.push(`${route(file)} missing in ${actualDir}`);
      continue;
    }
    const [a, b] = await Promise.all(
      [expectedDir, actualDir].map(async d => summarize(await readFile(join(d, file), 'utf8'))),
    );
    const changed = Object.keys(a).filter(key => JSON.stringify(a[key]) !== JSON.stringify(b[key]));
    if (changed.length)
      diffs.push(
        `${route(file)} differs: ${changed.map(key => `${key} ${JSON.stringify(a[key])} → ${JSON.stringify(b[key])}`).join('; ')}`,
      );
  }
  return diffs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [expected, actual] = process.argv.slice(2);
  if (!expected || !actual) {
    console.error('Usage: node scripts/compare-builds.mjs <astroDistDir> <nextOutDir>');
    process.exit(2);
  }
  const diffs = await compareBuilds(expected, actual);
  for (const line of diffs) console.log(line);
  console.log(diffs.length ? `${diffs.length} route(s) differ.` : 'No differences.');
  process.exit(diffs.length ? 1 : 0);
}
