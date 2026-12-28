import { createRouter } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { createSiteHistory } from './history';
import { ALGORITHM_COUNTS } from '@/site/counts';

// Every route carries the label the nav renders, so the tab bar is derived
// from this array rather than duplicating it. `pitch` and `count` extend that
// same principle to the landing grid: adding a category to `navRoutes` is the
// only edit needed for it to appear on both the tab bar and the front door.
//
// `count` is optional because it is not universally meaningful — BST and Heap
// are operation-driven views with no algorithm registry to count.
//
// `embed` marks the minimal-chrome variant. It is read by `App.vue` to drop the
// header/nav/footer, and by the views that render a prose guide. A flag on the
// route rather than an embed-only special case, so presenter mode (backlog 0028)
// can reuse the same bare shell.
export type CategoryGroup = 'Algorithms' | 'Data structures' | 'Systems and sandbox';

declare module 'vue-router' {
  interface RouteMeta {
    label: string;
    pitch: string;
    /** Which heading the landing page files this category under. */
    group?: CategoryGroup;
    count?: number;
    embed?: boolean;
  }
}

/**
 * Each view is its own chunk, so opening one page does not download the other
 * eleven, along with every algorithm and the source text of each one. The extra
 * round trip that usually costs is avoided twice: a page's own HTML names its
 * chunk up front (`build/sitePages.ts`), and the tab bar starts loading a view
 * when a pointer reaches its tab.
 *
 * Declaration order is the tab order — `App.vue` iterates this array directly
 * rather than `router.getRoutes()`, whose ordering is not guaranteed to match.
 */
export const navRoutes: RouteRecordRaw[] = [
  {
    path: '/sorting',
    name: 'sorting',
    component: () => import('@/views/SortingView.vue'),
    meta: {
      label: 'Sorting',
      pitch: 'Watch bars compare and swap their way into order.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.sorting,
    },
  },
  {
    path: '/searching',
    name: 'searching',
    component: () => import('@/views/SearchView.vue'),
    meta: {
      label: 'Searching',
      pitch: 'Narrow down a target and see how many probes it takes.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.searching,
    },
  },
  {
    path: '/dp',
    name: 'dp',
    component: () => import('@/views/DpView.vue'),
    meta: {
      label: 'DP',
      pitch: 'Fill a table cell by cell and trace the answer back out of it.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.dp,
    },
  },
  {
    path: '/pathfinding',
    name: 'pathfinding',
    component: () => import('@/views/PathfindingView.vue'),
    meta: {
      label: 'Pathfinding',
      pitch: 'Paint walls on a grid and race algorithms to the exit.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.pathfinding,
    },
  },
  {
    path: '/bst',
    name: 'bst',
    component: () => import('@/views/BstView.vue'),
    meta: {
      label: 'BST',
      pitch: 'Insert, search and delete nodes in a binary search tree.',
      group: 'Data structures',
    },
  },
  {
    path: '/heap',
    name: 'heap',
    component: () => import('@/views/HeapView.vue'),
    meta: {
      label: 'Heap',
      pitch: 'Sift values up and down to keep the heap property.',
      group: 'Data structures',
    },
  },
  {
    path: '/graph',
    name: 'graph',
    component: () => import('@/views/GraphView.vue'),
    meta: {
      label: 'Graph',
      pitch: 'Traverse nodes and edges breadth- or depth-first.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.graph,
    },
  },
  {
    path: '/mst',
    name: 'mst',
    component: () => import('@/views/MstView.vue'),
    meta: {
      label: 'Union-Find & MST',
      pitch: 'Merge disjoint sets, then grow a minimum spanning tree from them.',
      group: 'Algorithms',
      count: ALGORITHM_COUNTS.mst,
    },
  },
  {
    path: '/hashing',
    name: 'hashing',
    component: () => import('@/views/HashTableView.vue'),
    meta: {
      label: 'Hashing',
      pitch: 'Watch keys collide, probe, and rehash as the table fills up.',
      group: 'Data structures',
      count: ALGORITHM_COUNTS.hashing,
    },
  },
  {
    path: '/concurrency',
    name: 'concurrency',
    component: () => import('@/views/ConcurrencyView.vue'),
    meta: {
      label: 'Concurrency',
      pitch: 'Find the exact thread interleaving that breaks the invariant.',
      group: 'Systems and sandbox',
      count: ALGORITHM_COUNTS.concurrency,
    },
  },
  {
    path: '/sandbox',
    name: 'sandbox',
    component: () => import('@/views/SandboxView.vue'),
    meta: {
      label: 'Sandbox',
      pitch: 'Write your own algorithm and watch it run, safely isolated.',
      group: 'Systems and sandbox',
    },
  },
];

/**
 * The complete route set: the nav routes plus a catch-all. Kept separate from
 * `navRoutes` so the tab bar is a plain array the nav renders directly — no
 * runtime filtering on `meta.label`, and no way for a non-navigable route to
 * leak into the tab bar.
 */
/**
 * Categories that can be embedded, derived from `navRoutes` rather than listed
 * again — a new category becomes embeddable by existing, not by a second edit.
 */
export const embeddableRoutes: RouteRecordRaw[] = navRoutes;

export const routes: RouteRecordRaw[] = [
  // The front door. Deliberately not part of `navRoutes` — it is reached via the
  // header logo, not a tab, and it is not a category to list on its own grid.
  {
    path: '/',
    name: 'landing',
    component: () => import('@/views/LandingView.vue'),
    meta: { label: 'Home', pitch: '' },
  },
  ...navRoutes,
  // Also kept out of `navRoutes`: an embed is a way to render a category, not a
  // category of its own, and it must not reach the tab bar or the landing grid.
  // Declared before the catch-all so it matches first — which also means an
  // unknown `:category` lands *here*, not on the catch-all, and `EmbedView` has
  // to turn it away itself.
  {
    path: '/embed/:category',
    name: 'embed',
    component: () => import('@/views/EmbedView.vue'),
    meta: { label: 'Embed', pitch: '', embed: true },
  },
  {
    path: '/cheat-sheet',
    name: 'cheat-sheet',
    component: () => import('@/views/CheatSheetView.vue'),
    meta: { label: 'Big O cheat sheet', pitch: '' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { label: 'About', pitch: '' },
  },
  // Says so, rather than quietly showing the home page: GitHub Pages serves
  // `404.html` with a real 404 status, and the page should agree with it.
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { label: 'Page not found', pitch: '' },
  },
];

/**
 * `/sorting/#algo=quick`: see `history.ts` for why the address is split there.
 * The host needs a file for every address, which `build/sitePages.ts` writes,
 * so nothing in the deploy workflow has to know the pages.
 *
 * `BASE_URL` is `/algoviz/` in production, the branch's own folder on a
 * preview, and `/` in development and on a custom domain.
 */
export const router = createRouter({
  history: createSiteHistory(import.meta.env.BASE_URL),
  routes,
  // A new category starts at its top. Without this a tab tapped halfway down a
  // long page opened the next one halfway down too. Settings write themselves
  // into the query, so a query-only change must leave the scroll alone.
  scrollBehavior(to, from, saved) {
    if (saved) return saved;
    return to.name === from.name ? false : { top: 0 };
  },
});

/** Start loading a view before it is opened. Failing is fine: opening it tries again. */
export function preloadView(route: RouteRecordRaw) {
  const load = route.component as (() => Promise<unknown>) | undefined;
  load?.().catch(() => {});
}

/**
 * A deploy replaces every chunk, so a tab left open since before it asks for
 * files that are gone. Loading the page afresh gets the new ones. Only once per
 * address, or an actual outage would reload forever.
 */
const RELOADED_KEY = 'algoviz-reloaded-for';
router.onError((error, to) => {
  if (!/dynamically imported module|Importing a module script failed/i.test(String(error))) return;
  const { href } = router.resolve(to.fullPath);
  try {
    if (sessionStorage.getItem(RELOADED_KEY) === to.path) return;
    sessionStorage.setItem(RELOADED_KEY, to.path);
  } catch {
    return;
  }
  window.location.assign(href);
});

export default router;
