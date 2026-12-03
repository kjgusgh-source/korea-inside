#!/usr/bin/env node
/**
 * Tests for the Travel hub sections (offline; no network, no API calls).
 *
 *   node --test scripts/content/travel-hub.test.mjs
 *
 * lib/travelHubSections.ts places every travel guide (lib/standaloneGuides.ts
 * and the travel posts in lib/posts.ts) in exactly one section of /travel.
 * The hub still shows a guide that is not placed, under "More travel guides";
 * these tests make sure that fallback stays empty.
 *
 * layoutTravelHub (what /travel renders) shows every guide exactly once: the
 * first real travel story as the large card, any further stories as regular
 * cards, and every other guide in its listed group and order.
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

const { TRAVEL_HUB_SECTIONS, FEATURED_SECTION_ID, layoutTravelHub } = await import('../../lib/travelHubSections.ts');
const { STANDALONE_TRAVEL_GUIDES } = await import('../../lib/standaloneGuides.ts');
const { getPostsByCategory } = await import('../../lib/posts.ts');

const travelGuideHrefs = [
  ...STANDALONE_TRAVEL_GUIDES.map((guide) => guide.href),
  ...getPostsByCategory('travel').map((post) => `/${post.categorySlug}/${post.slug}`),
];
const placedHrefs = TRAVEL_HUB_SECTIONS.flatMap((section) => section.groups.flatMap((group) => group.hrefs));

test('every travel guide is placed in a section', () => {
  const missing = travelGuideHrefs.filter((href) => !placedHrefs.includes(href));
  assert.deepEqual(missing, [], 'add these guides to lib/travelHubSections.ts');
});

test('no guide is placed twice', () => {
  const duplicates = placedHrefs.filter((href, i) => placedHrefs.indexOf(href) !== i);
  assert.deepEqual(duplicates, []);
});

test('sections only place existing travel guides', () => {
  const unknown = placedHrefs.filter((href) => !travelGuideHrefs.includes(href));
  assert.deepEqual(unknown, []);
});

test('the hub keeps all 36 travel guides', () => {
  assert.equal(new Set(travelGuideHrefs).size, 36);
  assert.equal(placedHrefs.length, 36);
});

test('section ids are unique anchors and the real travel story is first', () => {
  const ids = TRAVEL_HUB_SECTIONS.map((section) => section.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z]+(-[a-z]+)*$/);
  assert.deepEqual(ids, ['real-travel-stories', 'travel-essentials', 'plan-your-trip', 'places-to-go']);
  assert.deepEqual(TRAVEL_HUB_SECTIONS[0].groups.flatMap((group) => group.hrefs), ['/travel/3-days-in-gangneung']);
});

const guides = travelGuideHrefs.map((href) => ({ href }));

// Every href the hub would render, in page order.
const renderedHrefs = (layout) => [
  ...layout.sections.flatMap((section) => [
    ...(section.featured ? [section.featured.href] : []),
    ...section.groups.flatMap((group) => group.guides.map((guide) => guide.href)),
  ]),
  ...layout.unplaced.map((guide) => guide.href),
];

test('the hub renders every travel guide exactly once, in the listed order', () => {
  const layout = layoutTravelHub(guides);
  const rendered = renderedHrefs(layout);
  assert.equal(rendered.length, 36);
  assert.equal(new Set(rendered).size, 36);
  assert.deepEqual(layout.unplaced, []);
  assert.deepEqual(rendered, placedHrefs);
  assert.deepEqual(
    layout.sections.map((section) => [section.id, section.count]),
    [['real-travel-stories', 1], ['travel-essentials', 16], ['plan-your-trip', 7], ['places-to-go', 12]]
  );
});

test('one real travel story is shown as the large card only', () => {
  const story = layoutTravelHub(guides).sections.find((section) => section.id === FEATURED_SECTION_ID);
  assert.equal(story.featured.href, '/travel/3-days-in-gangneung');
  assert.deepEqual(story.groups, []);
});

test('a second real travel story is shown as a regular card, not dropped', () => {
  const second = '/travel/gangneung-travel-guide-first-time';
  const sections = structuredClone(TRAVEL_HUB_SECTIONS);
  const storySection = sections.find((section) => section.id === FEATURED_SECTION_ID);
  storySection.groups[0].hrefs.push(second);
  for (const section of sections) {
    if (section.id === FEATURED_SECTION_ID) continue;
    for (const group of section.groups) group.hrefs = group.hrefs.filter((href) => href !== second);
  }

  const layout = layoutTravelHub(guides, sections);
  const story = layout.sections.find((section) => section.id === FEATURED_SECTION_ID);
  assert.equal(story.featured.href, '/travel/3-days-in-gangneung');
  assert.deepEqual(story.groups.flatMap((group) => group.guides.map((guide) => guide.href)), [second]);
  assert.equal(story.count, 2);
  const rendered = renderedHrefs(layout);
  assert.equal(rendered.length, 36);
  assert.equal(new Set(rendered).size, 36);
});

test('a guide listed twice is rendered once, and an unlisted guide is not lost', () => {
  const sections = structuredClone(TRAVEL_HUB_SECTIONS);
  const essentials = sections.find((section) => section.id === 'travel-essentials');
  essentials.groups[0].hrefs.push('/travel/3-days-in-gangneung');
  const extra = { href: '/travel/not-yet-placed' };

  const layout = layoutTravelHub([...guides, extra], sections);
  const rendered = renderedHrefs(layout);
  assert.equal(rendered.filter((href) => href === '/travel/3-days-in-gangneung').length, 1);
  assert.deepEqual(layout.unplaced.map((guide) => guide.href), ['/travel/not-yet-placed']);
  assert.equal(new Set(rendered).size, rendered.length);
});
