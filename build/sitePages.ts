import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { Plugin } from 'vite';
import { SITE_NAME } from '../src/site/config';
import {
  CATEGORY_PAGES,
  HOME_PAGE,
  INDEXED_PAGES,
  NOT_FOUND_TITLE,
  type SitePage,
} from '../src/site/pages';

/**
 * Writes one real HTML file per page, plus the files a host and a search engine
 * look for: `404.html`, `sitemap.xml`, `robots.txt` and, for a custom domain,
 * `CNAME`.
 *
 * The app is one bundle and one router, but GitHub Pages only serves files. A
 * folder with an `index.html` is what makes `/sorting/` load directly, and its
 * own title and description are what make it a separate search result.
 */

export interface SitePagesOptions {
  /** Public address of the live site, ending in a slash. */
  siteUrl: string;
  /** Base path of this build, starting and ending in a slash. */
  base: string;
  /** Set when the live site has its own domain, e.g. `algoviz.example`. */
  customDomain?: string;
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** `/sorting` -> `sorting/`. The slash is the address GitHub Pages settles on. */
const toUrlPath = (path: string) => (path === '/' ? '' : `${path.slice(1)}/`);

/** Route name -> the view file that page opens with. */
const PAGE_VIEWS: Record<string, string> = {
  '/': 'LandingView',
  '/about': 'AboutView',
  '/cheat-sheet': 'CheatSheetView',
  '/sorting': 'SortingView',
  '/searching': 'SearchView',
  '/dp': 'DpView',
  '/pathfinding': 'PathfindingView',
  '/bst': 'BstView',
  '/heap': 'HeapView',
  '/graph': 'GraphView',
  '/mst': 'MstView',
  '/hashing': 'HashTableView',
  '/concurrency': 'ConcurrencyView',
  '/sandbox': 'SandboxView',
};

/** The part of a built chunk this file needs. */
export interface BuiltChunk {
  fileName: string;
  facadeModuleId: string | null;
  isEntry: boolean;
  imports: string[];
}

/**
 * Every script a page needs, so the browser fetches them side by side instead of
 * finding each one inside the last.
 */
export function chunksForPage(path: string, chunks: readonly BuiltChunk[]): string[] {
  const byFile = new Map(chunks.map((chunk) => [chunk.fileName, chunk]));
  const category = path.replace(/^\/embed/, '');
  const views = [PAGE_VIEWS[category], ...(category === path ? [] : ['EmbedView'])].map((name) => {
    const chunk = chunks.find((c) => c.facadeModuleId?.endsWith(`/${name}.vue`));
    // A renamed view would only make its page a little slower, which nobody would
    // notice, so say so here.
    if (!chunk) throw new Error(`no built chunk for the page ${path}`);
    return chunk;
  });

  const needed = new Set<string>();
  const visit = (file: string) => {
    const chunk = byFile.get(file);
    // The entry is already a script tag in the shell.
    if (!chunk || chunk.isEntry || needed.has(file)) return;
    needed.add(file);
    chunk.imports.forEach(visit);
  };
  views.forEach((view) => visit(view.fileName));
  return [...needed];
}

interface HeadOptions {
  title: string;
  description: string;
  /** Left out where the page should not be listed. */
  canonical?: string;
  siteUrl: string;
  indexed: boolean;
  /** Addresses of scripts to start fetching at once. */
  preload?: string[];
}

/** The part of `<head>` that differs between pages. */
export function renderHead(options: HeadOptions) {
  const { title, description, canonical, siteUrl, indexed, preload = [] } = options;
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const image = `${siteUrl}og-image.png`;
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    indexed ? '' : '<meta name="robots" content="noindex" />',
    canonical ? `<link rel="canonical" href="${canonical}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    canonical ? `<meta property="og:url" content="${canonical}" />` : '',
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...preload.map((href) => `<link rel="modulepreload" crossorigin href="${href}" />`),
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** What a reader without JavaScript gets instead of an empty page. */
export function renderNoscript(page: SitePage, base: string) {
  const links = Object.values(CATEGORY_PAGES)
    .map((p) => `<li><a href="${base}${toUrlPath(p.path)}">${escapeHtml(p.heading)}</a></li>`)
    .join('');
  const text = [page.description, ...page.about].map((p) => `<p>${escapeHtml(p)}</p>`).join('');
  return `<noscript><h1>${escapeHtml(page.heading)}</h1>${text}<p>The visualizers need JavaScript to run.</p><ul>${links}</ul></noscript>`;
}

const HEAD_SLOT = /<!-- page-head -->[\s\S]*?<!-- \/page-head -->/;
const BODY_SLOT = '<div id="app"></div>';

export function renderPage(shell: string, head: string, noscript = '') {
  // Both slots missing means index.html changed shape. Shipping every page
  // with the home page's title would look fine and be wrong, so stop instead.
  if (!HEAD_SLOT.test(shell) || !shell.includes(BODY_SLOT)) {
    throw new Error('index.html has lost its page-head markers or its #app element');
  }
  return shell.replace(HEAD_SLOT, () => head).replace(BODY_SLOT, () => BODY_SLOT + noscript);
}

export function renderSitemap(siteUrl: string) {
  const urls = INDEXED_PAGES.map((p) => `  <url><loc>${siteUrl}${toUrlPath(p.path)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

/** Every file to write, keyed by its path inside the build folder. */
export function buildSiteFiles(
  shell: string,
  options: SitePagesOptions,
  chunks: readonly BuiltChunk[] = [],
): Map<string, string> {
  const { siteUrl, base, customDomain } = options;
  // A branch preview is a copy of the site. Listing it would compete with the
  // real one, so only the live build may be indexed.
  const isPreview = base.includes('/preview/');
  const files = new Map<string, string>();
  const preloadFor = (path: string) =>
    chunks.length ? chunksForPage(path, chunks).map((file) => base + file) : [];

  for (const page of INDEXED_PAGES) {
    const head = renderHead({
      title: page.title,
      description: page.description,
      canonical: siteUrl + toUrlPath(page.path),
      siteUrl,
      indexed: !isPreview,
      preload: preloadFor(page.path),
    });
    files.set(
      `${toUrlPath(page.path)}index.html`,
      renderPage(shell, head, renderNoscript(page, base)),
    );
  }

  for (const [name, page] of Object.entries(CATEGORY_PAGES)) {
    const head = renderHead({
      ...page,
      siteUrl,
      indexed: false,
      preload: preloadFor(`/embed${page.path}`),
    });
    files.set(`embed/${name}/index.html`, renderPage(shell, head));
  }

  files.set(
    '404.html',
    renderPage(
      shell,
      renderHead({
        title: NOT_FOUND_TITLE,
        description: HOME_PAGE.description,
        siteUrl,
        indexed: false,
      }),
    ),
  );

  if (!isPreview) {
    files.set('sitemap.xml', renderSitemap(siteUrl));
    // A crawler reads this only at the root of a host, so on github.io it does
    // nothing. It starts to count the day the site has its own domain.
    files.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);
    // The publish step replaces the whole site root, so a CNAME added by hand
    // in GitHub's settings would vanish with the next deploy.
    if (customDomain) files.set('CNAME', `${customDomain}\n`);
  }
  return files;
}

export function sitePages(options: SitePagesOptions): Plugin {
  let outDir = 'dist';
  let chunks: BuiltChunk[] = [];
  return {
    name: 'algoviz-site-pages',
    apply: 'build',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    writeBundle(_, bundle) {
      chunks = Object.values(bundle).filter((file) => file.type === 'chunk');
    },
    async closeBundle() {
      const shell = await readFile(join(outDir, 'index.html'), 'utf8');
      for (const [path, content] of buildSiteFiles(shell, options, chunks)) {
        const file = join(outDir, path);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, content);
      }
    },
  };
}
