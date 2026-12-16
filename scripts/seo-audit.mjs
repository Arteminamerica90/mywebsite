import {
  pages, caseMeta, serviceMeta, serviceSeo, sitemapEntries, redirectPaths, SITE_URL,
} from '../src/data/seo.js';
import { detailServices } from '../src/data/services/index.js';

const rows = [];
const add = (path, title, description) => rows.push({ path, title, description });

for (const [path, [title, description]] of Object.entries(pages)) {
  if (!redirectPaths.has(path)) add(path, title, description);
}
for (const [id, [title, description]] of Object.entries(caseMeta)) add(`/cases/${id}`, title, description);
for (const [path, [title, description]] of Object.entries(serviceMeta)) add(path, title, description);
for (const [slug, [title, description]] of Object.entries(serviceSeo)) add(`/services/${slug}`, title, description);

const metaProblems = [];
for (const service of detailServices) {
  const meta = serviceSeo[service.slug];
  if (!meta) {
    metaProblems.push(`${service.slug}: no SEO metadata`);
    continue;
  }
  if (meta[0] !== service.seoTitle || meta[1] !== service.seoDescription) {
    metaProblems.push(`${service.slug}: meta in serviceSeo.js is out of sync with service data`);
  }
}

const seenTitles = new Map();
const seenDescriptions = new Map();
const metaPaths = new Set(rows.map((row) => row.path));

for (const row of rows) {
  const fullTitle = `${row.title} | adcparium`;
  row.fullTitle = fullTitle;
  row.titleLength = fullTitle.length;
  row.descriptionLength = row.description.length;
  row.inSitemap = sitemapEntries.some((entry) => entry.path === row.path);
  row.titleFlag = fullTitle.length < 30 ? 'short' : fullTitle.length > 60 ? 'long' : 'ok';
  row.descriptionFlag = row.description.length < 110 ? 'short' : row.description.length > 165 ? 'long' : 'ok';
  seenTitles.set(row.title, (seenTitles.get(row.title) || 0) + 1);
  seenDescriptions.set(row.description, (seenDescriptions.get(row.description) || 0) + 1);
}

const problems = [];
problems.push(...metaProblems);

const dupTitles = [...seenTitles].filter(([, count]) => count > 1);
const dupDescriptions = [...seenDescriptions].filter(([, count]) => count > 1);
if (dupTitles.length) problems.push(`duplicate titles: ${dupTitles.map(([title]) => title).join(', ')}`);
if (dupDescriptions.length) problems.push(`duplicate descriptions: ${dupDescriptions.map(([description]) => description.slice(0, 48)).join(' | ')}`);

for (const row of rows) {
  if (!row.inSitemap) problems.push(`${row.path}: indexable page is missing from sitemap`);
  if (row.titleFlag !== 'ok') problems.push(`${row.path}: title is too ${row.titleFlag} (${row.titleLength})`);
  if (row.descriptionFlag !== 'ok') problems.push(`${row.path}: description is too ${row.descriptionFlag} (${row.descriptionLength})`);
}

const sitemapPaths = new Set();
for (const entry of sitemapEntries) {
  if (sitemapPaths.has(entry.path)) problems.push(`sitemap: duplicate URL ${entry.path}`);
  sitemapPaths.add(entry.path);
  if (redirectPaths.has(entry.path)) problems.push(`sitemap: redirect path must not be included ${entry.path}`);
  if (!metaPaths.has(entry.path)) problems.push(`sitemap: no title/description metadata for ${entry.path}`);
}

console.log(`SEO audit for ${SITE_URL}: ${rows.length} indexable pages, ${sitemapEntries.length} sitemap URLs\n`);
console.log('path'.padEnd(28), 'title'.padEnd(7), 'desc'.padEnd(7), 'sitemap', 'status');
console.log('-'.repeat(72));
for (const row of rows) {
  const status = row.titleFlag === 'ok' && row.descriptionFlag === 'ok' ? 'ok' : `${row.titleFlag}/${row.descriptionFlag}`;
  console.log(
    row.path.padEnd(28),
    String(row.titleLength).padEnd(7),
    String(row.descriptionLength).padEnd(7),
    String(row.inSitemap).padEnd(7),
    status,
  );
}

if (problems.length) {
  console.log('\nProblems:');
  for (const problem of problems) console.log(`- ${problem}`);
  process.exitCode = 1;
} else {
  console.log('\nOK: unique titles/descriptions, valid lengths, sitemap matches indexable pages.');
}
