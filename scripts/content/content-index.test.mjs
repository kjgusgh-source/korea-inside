#!/usr/bin/env node
/**
 * Tests for the site search index and the home page's "Recently published"
 * list (offline; no network, no API calls).
 *
 *   node --test scripts/content/content-index.test.mjs
 *
 * - lib/searchIndex.ts: every public English page in the sitemap can be
 *   found, except the pages listed in NOT_SEARCHED; nothing outside the
 *   sitemap (unpublished or noindex pages) is searchable; one result per URL.
 * - lib/recentlyPublished.ts: every article either has a verified
 *   publication time or is listed as unverified, and the home list is
 *   newest first.
 *
 * Node 22 strips TypeScript types natively; .tsx files are compiled here with
 * the project's own TypeScript, as in scripts/i18n. Repository files are only
 * read.
 */
import { register } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TYPESCRIPT = pathToFileURL(path.join(REPO, 'node_modules/typescript/lib/typescript.js')).href;

register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
let ts;
export async function resolve(specifier, context, next) {
  if (specifier === 'server-only') return { url: 'data:text/javascript,export {}', shortCircuit: true };
  try {
    return await next(specifier, context);
  } catch (error) {
    if (/^next\\/[a-z-]+$/.test(specifier)) return next(specifier + '.js', context);
    if (!/^\\.\\.?\\//.test(specifier) || /\\.[cm]?[jt]sx?$/.test(specifier)) throw error;
    try { return await next(specifier + '.ts', context); } catch { return next(specifier + '.tsx', context); }
  }
}
export async function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.tsx')) {
    ts ??= (await import(${JSON.stringify(TYPESCRIPT)})).default;
    const source = readFileSync(fileURLToPath(url), 'utf8');
    const { outputText } = ts.transpileModule(source, {
      fileName: fileURLToPath(url),
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    });
    return { format: 'module', source: outputText, shortCircuit: true };
  }
  if (url.startsWith('file:') && url.endsWith('.json')) return { ...(await next(url, { ...context, importAttributes: { type: 'json' } })), shortCircuit: true };
  return next(url, context);
}`));

const { default: sitemap } = await import('../../app/sitemap.ts');
const { getSearchIndex, searchItems } = await import('../../lib/searchIndex.ts');
const {
  ARTICLE_PUBLISHED_AT,
  ARTICLES_WITHOUT_VERIFIED_DATE,
  formatPublishedDate,
  getArticles,
  getRecentlyPublished,
} = await import('../../lib/recentlyPublished.ts');

const BASE = 'https://haemilkorea.com';

// Navigation and site pages: reachable from the header and footer, not
// search results.
const NOT_SEARCHED = ['/', '/kpop', '/food', '/travel', '/dramas', '/lifestyle', '/about', '/contact', '/privacy'];

const englishSitemapPaths = () =>
  sitemap()
    .map((entry) => entry.url.slice(BASE.length) || '/')
    .filter((p) => !p.startsWith('/ja/'));

const hrefsFor = (query) => searchItems(query).map((item) => item.href);

test('search index has one entry per URL', () => {
  const hrefs = getSearchIndex().map((item) => item.href);
  const duplicates = hrefs.filter((href, i) => hrefs.indexOf(href) !== i);
  assert.deepEqual(duplicates, []);
});

test('every searchable page is a public page in the sitemap', () => {
  const sitemapPaths = new Set(englishSitemapPaths());
  const outside = getSearchIndex().map((item) => item.href).filter((href) => !sitemapPaths.has(href));
  assert.deepEqual(outside, [], 'searchable pages missing from the sitemap (unpublished or noindex?)');
});

test('every public English page is searchable, except navigation pages', () => {
  const searchable = new Set(getSearchIndex().map((item) => item.href));
  const missing = englishSitemapPaths().filter((p) => !searchable.has(p) && !NOT_SEARCHED.includes(p));
  assert.deepEqual(missing, [], 'add these pages to lib/searchIndex.ts (or its sources)');
  for (const p of NOT_SEARCHED) assert.ok(!searchable.has(p), `${p} should stay out of search`);
});

test('travel, food, and K-pop searches find the right pages', () => {
  assert.equal(hrefsFor('ktx')[0], '/travel/how-to-book-ktx-tickets-in-korea');
  assert.equal(hrefsFor('kimchi')[0], '/food/what-is-kimchi');
  assert.equal(hrefsFor('esim')[0], '/travel/korea-sim-esim-wifi-guide-first-time');
  assert.equal(hrefsFor('subway')[0], '/travel/how-to-use-korean-subway');
  assert.equal(hrefsFor('jennie')[0], '/kpop/jennie');
  assert.equal(hrefsFor('jisoo')[0], '/kpop/jisoo');
  assert.deepEqual(hrefsFor('t-money').slice(0, 2), [
    '/travel/how-to-use-t-money-card-in-korea',
    '/travel/how-to-refund-a-t-money-card-in-korea',
  ]);
  const gangneung = hrefsFor('gangneung');
  assert.ok(gangneung.includes('/travel/3-days-in-gangneung'));
  assert.ok(gangneung.includes('/travel/gangneung-travel-guide-first-time'));
  assert.ok(hrefsFor('stray kids').includes('/kpop/stray-kids'));
  assert.ok(hrefsFor('chuu').includes('/kpop/chuu'));
  assert.ok(hrefsFor('chaebol').includes('/dramas/what-is-a-chaebol'));
  assert.ok(hrefsFor('seoul').includes('/travel/seoul'));
});

test('the tax refund guide is found by tax refund searches', () => {
  const guide = '/travel/korea-tax-refund-guide-for-tourists';
  assert.equal(hrefsFor('tax refund')[0], guide);
  assert.equal(hrefsFor('tax free')[0], guide);
  assert.equal(hrefsFor('airport refund')[0], guide);
});

test('the sitemap lists each URL once', () => {
  const urls = sitemap().map((entry) => entry.url);
  const duplicates = urls.filter((url, i) => urls.indexOf(url) !== i);
  assert.deepEqual(duplicates, []);
});

test('every article has a verified publication time or is listed as unverified', () => {
  const articles = getArticles().map((article) => article.href);
  const unverified = new Set(ARTICLES_WITHOUT_VERIFIED_DATE);
  const undated = articles.filter((href) => !ARTICLE_PUBLISHED_AT[href] && !unverified.has(href));
  assert.deepEqual(undated, [], 'add the Production deployment time to ARTICLE_PUBLISHED_AT');
  const both = ARTICLES_WITHOUT_VERIFIED_DATE.filter((href) => ARTICLE_PUBLISHED_AT[href]);
  assert.deepEqual(both, []);
  const unknown = [...Object.keys(ARTICLE_PUBLISHED_AT), ...ARTICLES_WITHOUT_VERIFIED_DATE].filter(
    (href) => !articles.includes(href)
  );
  assert.deepEqual(unknown, [], 'entries for pages that are not articles');
});

test('publication times are Korea-time timestamps', () => {
  for (const [href, value] of Object.entries(ARTICLE_PUBLISHED_AT)) {
    assert.match(value, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+09:00$/, href);
    assert.ok(!Number.isNaN(Date.parse(value)), href);
  }
});

test('recently published lists the newest verified articles first', () => {
  const recent = getRecentlyPublished(4);
  assert.equal(recent.length, 4);
  const times = recent.map((article) => Date.parse(article.publishedAt));
  assert.deepEqual(times, [...times].sort((a, b) => b - a));
  const newest = Math.max(...Object.values(ARTICLE_PUBLISHED_AT).map((value) => Date.parse(value)));
  assert.equal(times[0], newest);
  for (const article of recent) assert.ok(!ARTICLES_WITHOUT_VERIFIED_DATE.includes(article.href));
});

test('dates are shown as the Korea-time calendar date', () => {
  assert.equal(formatPublishedDate('2026-12-03T14:14:04+09:00'), 'Dec 3, 2026');
  assert.equal(formatPublishedDate('2026-11-28T23:59:17+09:00'), 'Nov 28, 2026');
});
