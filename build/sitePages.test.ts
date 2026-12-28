import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildSiteFiles, renderPage } from './sitePages';
import type { BuiltChunk } from './sitePages';
import { CATEGORY_PAGES, INDEXED_PAGES } from '../src/site/pages';

const shell = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const live = { siteUrl: 'https://site.example/algoviz/', base: '/algoviz/' };

describe('site pages', () => {
  const files = buildSiteFiles(shell, live);

  it('writes a file for every page, each with its own title and address', () => {
    const titles = INDEXED_PAGES.map((page) => {
      const html = files.get(`${page.path === '/' ? '' : `${page.path.slice(1)}/`}index.html`)!;
      expect(html).toContain('<script type="module"');
      expect(html).not.toContain('noindex');
      expect(html.match(/<title>/g)).toHaveLength(1);
      return html.match(/<title>(.*?)<\/title>/)![1];
    });
    expect(new Set(titles).size).toBe(INDEXED_PAGES.length);
    expect(files.get('sorting/index.html')).toContain(
      '<link rel="canonical" href="https://site.example/algoviz/sorting/" />',
    );
  });

  it('keeps descriptions within what a search result shows', () => {
    for (const page of INDEXED_PAGES) {
      expect(page.description.length, page.path).toBeGreaterThan(50);
      expect(page.description.length, page.path).toBeLessThanOrEqual(170);
    }
  });

  it('writes an embed page per category and keeps them out of search', () => {
    for (const name of Object.keys(CATEGORY_PAGES)) {
      expect(files.get(`embed/${name}/index.html`)).toContain('noindex');
    }
    expect(files.get('404.html')).toContain('noindex');
  });

  it('lists exactly the indexed pages in the sitemap', () => {
    const locs = files.get('sitemap.xml')!.match(/<loc>/g);
    expect(locs).toHaveLength(INDEXED_PAGES.length);
  });

  it('hides a branch preview from search and points it at the live site', () => {
    const preview = buildSiteFiles(shell, { ...live, base: '/algoviz/preview/x/' });
    expect(preview.get('index.html')).toContain('noindex');
    expect(preview.get('index.html')).toContain('href="https://site.example/algoviz/"');
    expect(preview.has('sitemap.xml')).toBe(false);
    expect(preview.has('CNAME')).toBe(false);
  });

  it('writes a CNAME only for a site with its own domain', () => {
    expect(files.has('CNAME')).toBe(false);
    const owned = { siteUrl: 'https://viz.example/', base: '/', customDomain: 'viz.example' };
    expect(buildSiteFiles(shell, owned).get('CNAME')).toBe('viz.example\n');
  });

  it('refuses a shell it cannot fill in', () => {
    expect(() => renderPage('<html></html>', '')).toThrow();
  });
});

describe('script preloads', () => {
  const chunk = (name: string, imports: string[] = [], isEntry = false): BuiltChunk => ({
    fileName: `${name}.js`,
    facadeModuleId: name.endsWith('View') ? `/repo/src/views/${name}.vue` : null,
    isEntry,
    imports: imports.map((file) => `${file}.js`),
  });
  const views = readdirSync('src/views').filter((file) => file.endsWith('View.vue'));
  const chunks = [
    chunk('entry', [], true),
    chunk('shared', ['entry']),
    chunk('canvas', ['shared']),
    ...views.map((file) => chunk(file.replace('.vue', ''), ['shared', 'entry'])),
  ];
  chunks.find((c) => c.fileName === 'HeapView.js')!.imports.push('canvas.js');
  const files = buildSiteFiles(shell, live, chunks);
  const preloaded = (file: string) =>
    [...files.get(file)!.matchAll(/modulepreload" crossorigin href="([^"]+)"/g)].map((m) => m[1]);

  it("names a page's own scripts and nobody else's", () => {
    expect(preloaded('heap/index.html').sort()).toEqual([
      '/algoviz/HeapView.js',
      '/algoviz/canvas.js',
      '/algoviz/shared.js',
    ]);
    expect(preloaded('bst/index.html')).not.toContain('/algoviz/canvas.js');
  });

  it('adds the frame around an embedded page', () => {
    expect(preloaded('embed/heap/index.html')).toContain('/algoviz/EmbedView.js');
  });

  it('fails the build when a page has no view', () => {
    expect(() => buildSiteFiles(shell, live, [chunk('entry', [], true)])).toThrow(/no built chunk/);
  });
});
