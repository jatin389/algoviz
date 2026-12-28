import { createRouter } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { createSiteHistory } from './history';
import { algorithms as sortAlgorithms } from '@/algorithms';
import { algorithms as searchAlgorithms } from '@/algorithms/search';
import { algorithms as pathAlgorithms } from '@/algorithms/pathfinding';
import { algorithms as graphAlgorithms } from '@/algorithms/graph';
import { algorithms as dpAlgorithms } from '@/algorithms/dp';
import { algorithms as dsuAlgorithms } from '@/algorithms/dsu';
import { algorithms as hashAlgorithms } from '@/algorithms/hashtable';
import { scenarios } from '@/concurrency/scenarios';
import LandingView from '@/views/LandingView.vue';
import SortingView from '@/views/SortingView.vue';
import SearchView from '@/views/SearchView.vue';
import PathfindingView from '@/views/PathfindingView.vue';
import BstView from '@/views/BstView.vue';
import HeapView from '@/views/HeapView.vue';
import GraphView from '@/views/GraphView.vue';
import SandboxView from '@/views/SandboxView.vue';
import ConcurrencyView from '@/views/ConcurrencyView.vue';
import DpView from '@/views/DpView.vue';
import MstView from '@/views/MstView.vue';
import HashTableView from '@/views/HashTableView.vue';
import EmbedView from '@/views/EmbedView.vue';
import AboutView from '@/views/AboutView.vue';
import CheatSheetView from '@/views/CheatSheetView.vue';
import NotFoundView from '@/views/NotFoundView.vue';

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
 * Views are **eagerly imported on purpose.** The whole app is ~5k LOC; lazy
 * chunks would add a network round-trip to every tab switch for no meaningful
 * payload win.
 *
 * Declaration order is the tab order — `App.vue` iterates this array directly
 * rather than `router.getRoutes()`, whose ordering is not guaranteed to match.
 */
export const navRoutes: RouteRecordRaw[] = [
  {
    path: '/sorting',
    name: 'sorting',
    component: SortingView,
    meta: {
      label: 'Sorting',
      pitch: 'Watch bars compare and swap their way into order.',
      group: 'Algorithms',
      count: Object.keys(sortAlgorithms).length,
    },
  },
  {
    path: '/searching',
    name: 'searching',
    component: SearchView,
    meta: {
      label: 'Searching',
      pitch: 'Narrow down a target and see how many probes it takes.',
      group: 'Algorithms',
      count: Object.keys(searchAlgorithms).length,
    },
  },
  {
    path: '/dp',
    name: 'dp',
    component: DpView,
    meta: {
      label: 'DP',
      pitch: 'Fill a table cell by cell and trace the answer back out of it.',
      group: 'Algorithms',
      count: Object.keys(dpAlgorithms).length,
    },
  },
  {
    path: '/pathfinding',
    name: 'pathfinding',
    component: PathfindingView,
    meta: {
      label: 'Pathfinding',
      pitch: 'Paint walls on a grid and race algorithms to the exit.',
      group: 'Algorithms',
      count: Object.keys(pathAlgorithms).length,
    },
  },
  {
    path: '/bst',
    name: 'bst',
    component: BstView,
    meta: {
      label: 'BST',
      pitch: 'Insert, search and delete nodes in a binary search tree.',
      group: 'Data structures',
    },
  },
  {
    path: '/heap',
    name: 'heap',
    component: HeapView,
    meta: {
      label: 'Heap',
      pitch: 'Sift values up and down to keep the heap property.',
      group: 'Data structures',
    },
  },
  {
    path: '/graph',
    name: 'graph',
    component: GraphView,
    meta: {
      label: 'Graph',
      pitch: 'Traverse nodes and edges breadth- or depth-first.',
      group: 'Algorithms',
      count: Object.keys(graphAlgorithms).length,
    },
  },
  {
    path: '/mst',
    name: 'mst',
    component: MstView,
    meta: {
      label: 'Union-Find & MST',
      pitch: 'Merge disjoint sets, then grow a minimum spanning tree from them.',
      group: 'Algorithms',
      count: Object.keys(dsuAlgorithms).length,
    },
  },
  {
    path: '/hashing',
    name: 'hashing',
    component: HashTableView,
    meta: {
      label: 'Hashing',
      pitch: 'Watch keys collide, probe, and rehash as the table fills up.',
      group: 'Data structures',
      count: Object.keys(hashAlgorithms).length,
    },
  },
  {
    path: '/concurrency',
    name: 'concurrency',
    component: ConcurrencyView,
    meta: {
      label: 'Concurrency',
      pitch: 'Find the exact thread interleaving that breaks the invariant.',
      group: 'Systems and sandbox',
      count: Object.keys(scenarios).length,
    },
  },
  {
    path: '/sandbox',
    name: 'sandbox',
    component: SandboxView,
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
  { path: '/', name: 'landing', component: LandingView, meta: { label: 'Home', pitch: '' } },
  ...navRoutes,
  // Also kept out of `navRoutes`: an embed is a way to render a category, not a
  // category of its own, and it must not reach the tab bar or the landing grid.
  // Declared before the catch-all so it matches first — which also means an
  // unknown `:category` lands *here*, not on the catch-all, and `EmbedView` has
  // to turn it away itself.
  {
    path: '/embed/:category',
    name: 'embed',
    component: EmbedView,
    meta: { label: 'Embed', pitch: '', embed: true },
  },
  {
    path: '/cheat-sheet',
    name: 'cheat-sheet',
    component: CheatSheetView,
    meta: { label: 'Big O cheat sheet', pitch: '' },
  },
  { path: '/about', name: 'about', component: AboutView, meta: { label: 'About', pitch: '' } },
  // Says so, rather than quietly showing the home page: GitHub Pages serves
  // `404.html` with a real 404 status, and the page should agree with it.
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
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

export default router;
