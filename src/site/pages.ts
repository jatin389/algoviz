import { SITE_NAME } from './config';

/**
 * What each page is called and what it says about itself, as plain data.
 *
 * The app sets the tab title from this, shows `about` under each visualizer,
 * and the build writes one real HTML file per entry so a search engine or a
 * link preview sees that page rather than a single shared shell. The build
 * imports this file directly, so it must stay free of `@/` and of components.
 */
export interface SitePage {
  /** Route path, always starting with a slash. */
  path: string;
  /** The page's name on its own, used as its heading. */
  heading: string;
  /** The browser tab and search result title. */
  title: string;
  /** The search result snippet. One or two sentences, about 150 characters. */
  description: string;
  /** Short paragraphs shown at the foot of the page. */
  about: readonly string[];
}

const page = (path: string, heading: string, rest: Omit<SitePage, 'path' | 'heading' | 'title'>) =>
  ({ path, heading, title: `${heading} | ${SITE_NAME}`, ...rest }) satisfies SitePage;

export const HOME_PAGE: SitePage = {
  path: '/',
  heading: SITE_NAME,
  title: `${SITE_NAME}: watch algorithms run step by step`,
  description:
    'Play, pause and step backwards through sorting, searching, pathfinding, graph, dynamic programming, hashing and concurrency algorithms, on data you choose.',
  about: [
    'AlgoViz shows how algorithms run, one comparison, swap or visit at a time. You can change the data, step backwards, and share the exact run as a link.',
  ],
};

export const ABOUT_PAGE: SitePage = page('/about', 'About AlgoViz', {
  description:
    'What AlgoViz is, how to use it with a keyboard, how to share or embed a run, and how to get in touch.',
  about: [],
});

export const CHEAT_SHEET_PAGE: SitePage = page('/cheat-sheet', 'Big O cheat sheet', {
  description:
    'Time and space complexity of sorting, searching, graph, dynamic programming, tree and hashing algorithms in one table, each with a run you can watch.',
  about: [],
});

/** One entry per category in the navigation, keyed by route name. */
export const CATEGORY_PAGES: Record<string, SitePage> = {
  sorting: page('/sorting', 'Sorting algorithm visualizer', {
    description:
      'Watch bubble, insertion, merge, quick, heap, shell, comb, counting and radix sort run step by step, compare two side by side, and read the code as it runs.',
    about: [
      'Sorting puts a list in order. The algorithms here get there in very different ways: bubble and insertion sort move values one place at a time, merge and quick sort split the list and solve the halves, and counting and radix sort never compare two values at all.',
      'Run two of them on the same data to see the difference for yourself. On a short or nearly sorted list the simple ones often win. On a long shuffled list they fall far behind.',
    ],
  }),
  searching: page('/searching', 'Searching algorithm visualizer', {
    description:
      'See how linear, binary, jump, interpolation and exponential search look for a value, and count how many checks each one needs.',
    about: [
      'Searching asks whether a value is in a list and where. Linear search checks every place in turn. The others need a sorted list, and use that order to skip most of it.',
      'Try the same target with each one. Binary search halves what is left on every check, so even a list twice as long costs it only one more.',
    ],
  }),
  dp: page('/dp', 'Dynamic programming visualizer', {
    description:
      'Fill the table for knapsack, coin change, longest common subsequence, edit distance and more, with arrows showing which cells each answer came from.',
    about: [
      'Dynamic programming solves a problem by solving smaller versions of it once and writing the answers in a table. Each new cell reads a few cells that are already filled.',
      'The arrows show exactly which ones. When the table is full, the traceback walks back through it to recover the choices behind the answer.',
    ],
  }),
  pathfinding: page('/pathfinding', 'Pathfinding visualizer', {
    description:
      'Draw walls on a grid and watch BFS, DFS, Dijkstra, A*, Bellman-Ford and Floyd-Warshall look for a way through.',
    about: [
      'Pathfinding looks for a route from one place to another. On this grid every step costs the same, so breadth-first search and Dijkstra both find a shortest path, and depth-first search finds a path that is often much longer.',
      'A* adds a guess at the distance left, which steers it toward the goal. It finds a path of the same length, usually after visiting far fewer cells.',
    ],
  }),
  bst: page('/bst', 'Binary search tree visualizer', {
    description:
      'Insert, search for and delete values in a binary search tree, and watch each comparison choose left or right.',
    about: [
      'A binary search tree keeps smaller values to the left of each node and larger ones to the right, so each comparison rules out one whole side.',
      'Its shape depends on the order the values arrive in. Insert values that are already sorted and the tree becomes a long line, where every search has to walk all of it.',
    ],
  }),
  heap: page('/heap', 'Binary heap visualizer', {
    description:
      'Insert into and extract from a min heap or a max heap, and see the tree and the array behind it change together.',
    about: [
      'A heap keeps its smallest value (or its largest) at the top, ready to take. It does not keep the rest in order, which is why it is cheap to maintain.',
      'It is stored as a plain array: the children of position i are at 2i + 1 and 2i + 2. Priority queues and heap sort are both built on it.',
    ],
  }),
  graph: page('/graph', 'Graph traversal visualizer', {
    description:
      'Step through breadth-first and depth-first traversal, cycle detection and the bipartite check on a graph you can regenerate.',
    about: [
      'A graph is a set of points and the links between them. Breadth-first traversal visits everything one link away, then two, and so on. Depth-first traversal follows one route as far as it goes before turning back.',
      'Many other questions are answered by the same walk. Finding a cycle, or checking whether the points split into two groups, takes only a little extra bookkeeping.',
    ],
  }),
  mst: page('/mst', 'Union-Find and minimum spanning tree visualizer', {
    description:
      "See how Kruskal's and Prim's algorithms choose the cheapest links that connect a graph, and how union-find keeps track of the groups.",
    about: [
      "A minimum spanning tree connects every point for the lowest total cost. Kruskal's algorithm takes the cheapest link anywhere that joins two separate groups. Prim's grows one group outward from a starting point.",
      'Union-find is the structure that answers "are these two already connected?" almost instantly, which is what makes Kruskal\'s rule practical.',
    ],
  }),
  hashing: page('/hashing', 'Hash table visualizer', {
    description:
      'Watch keys collide, probe and rehash with separate chaining, linear probing, quadratic probing and double hashing.',
    about: [
      'A hash table turns a key into a position, so it can usually find a value without searching. Trouble starts when two keys land on the same position.',
      'Each strategy handles that differently. Choose the weak hash function or fill the table up to see how quickly the fast case disappears.',
    ],
  }),
  concurrency: page('/concurrency', 'Race condition visualizer', {
    description:
      'Find the exact order of thread steps that breaks a program. Small programs are checked in every possible order, and each one can be replayed.',
    about: [
      'Two threads running the same correct code can still give a wrong answer, depending on whose step comes first. That is a race condition, and it is hard to find by testing because it may show up only once in a while.',
      'This page tries every possible order and lists the ones that break the rule, so you can replay a bug that would otherwise depend on luck.',
    ],
  }),
  sandbox: page('/sandbox', 'Algorithm sandbox', {
    description:
      'Write your own sorting algorithm in JavaScript and watch it run step by step, kept apart from the rest of the page.',
    about: [
      'Write a generator function that yields a snapshot of the array whenever you want a frame drawn. AlgoViz plays the snapshots back with the same controls as every other page.',
      'Your code is kept in the link, so you can share a finished algorithm by copying the address. It runs in an isolated frame that cannot reach this page or your data.',
    ],
  }),
};

export const NOT_FOUND_TITLE = `Page not found | ${SITE_NAME}`;

/** Every page a search engine should list. */
export const INDEXED_PAGES: readonly SitePage[] = [
  HOME_PAGE,
  ...Object.values(CATEGORY_PAGES),
  CHEAT_SHEET_PAGE,
  ABOUT_PAGE,
];
