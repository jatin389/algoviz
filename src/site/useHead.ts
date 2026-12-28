import type { RouteLocationNormalized, Router } from 'vue-router';
import { ABOUT_PAGE, CATEGORY_PAGES, CHEAT_SHEET_PAGE, HOME_PAGE, NOT_FOUND_TITLE } from './pages';
import type { SitePage } from './pages';

/** The page a route shows, or null for one that is not a page of its own. */
export function pageFor(route: Pick<RouteLocationNormalized, 'name' | 'params'>): SitePage | null {
  if (route.name === 'landing') return HOME_PAGE;
  if (route.name === 'about') return ABOUT_PAGE;
  if (route.name === 'cheat-sheet') return CHEAT_SHEET_PAGE;
  const category = route.name === 'embed' ? route.params.category : route.name;
  return CATEGORY_PAGES[String(category ?? '')] ?? null;
}

/**
 * Keeps the tab title, description and canonical link in step with the page.
 *
 * The build already writes these into each page's own file. This covers what
 * happens after that: moving between pages without a reload.
 */
export function syncHead(router: Router) {
  router.afterEach((to, from) => {
    // Settings write themselves into the query on every change.
    if (from.matched.length && to.name === from.name) return;
    const page = pageFor(to);
    document.title = page?.title ?? NOT_FOUND_TITLE;
    if (!page) return;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', __SITE_URL__ + (page.path === '/' ? '' : `${page.path.slice(1)}/`));
  });
}
