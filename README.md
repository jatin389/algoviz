# AlgoViz — Algorithm Visualizer

An interactive, single-page app for watching algorithms and data structures work step by step. Built with **Vue 3**, **Vite**, and **Tailwind CSS**.

![Vue 3](https://img.shields.io/badge/Vue-3-42b883) ![Vite](https://img.shields.io/badge/Vite-5-646cff) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8)

## Features

Eleven independent categories, selectable from the top nav — each owns its own state and visualization, nothing is mixed together:

- **Sorting** — Bubble, Selection, Insertion, Merge, Quick, Heap, Shell, Comb, Counting, and Radix sort, each with a description and Big-O complexity card. Color-coded bars (unsorted/comparing/swapping/sorted) with smooth transitions, live comparisons/swaps/steps/elapsed stats. The data can start shuffled, nearly sorted, reversed, already sorted or with few distinct values, which decides which sort wins. A code panel follows along as it runs, toggling between hand-written pseudocode and the generator's real source — highlighting the `yield` it is suspended at.
- **Searching** — Linear, Binary, Jump, Interpolation and Exponential Search over a sorted array, with random present/missing target pickers and a found/not-found result banner.
- **Pathfinding** — BFS, DFS, Dijkstra, A*, Bellman-Ford and Floyd-Warshall on an editable grid. Generate a maze or draw walls by dragging, relocate start/end, and watch the frontier/visited/path colors animate.
- **BST** — interactive Binary Search Tree insert/search/delete, animated as a live SVG tree diagram.
- **Heap** — interactive min/max binary heap insert/extract, shown as both a tree diagram and its backing array.
- **Graph** — BFS/DFS traversal, cycle detection and a bipartite check over a generated node-link graph; click any node to set the traversal start.
- **DP** — eight dynamic-programming algorithms (Fibonacci, coin change, LIS, 0/1 knapsack, subset sum, LCS, edit distance, matrix chain) filling their table cell by cell. Each step shows the recurrence with that step's real numbers substituted in, arrows back to the cells it read, and — once the fill completes — a traceback that reconstructs the actual answer: the subsequence, the item set, the coin multiset, the parenthesisation. Hovering any filled cell explains it too, using the same function the generator itself used, so the two can never disagree.
- **Union-Find & MST** — a standalone disjoint-set mode driven by a union/find script, plus Kruskal's and Prim's minimum spanning trees. The forest is drawn alongside the graph, so path compression and union-by-rank are visible as they happen rather than described.
- **Hashing** — separate chaining and three open-addressing strategies (linear, quadratic, double hashing), with tombstones, an animated resize and rehash, and four selectable hash functions including a deliberately weak one for forcing collisions on demand. The live load factor is charted against the threshold that triggers the resize.
- **Concurrency** — search thread interleavings for the exact schedule that breaks a scenario's invariant, then step through it.
- **Sandbox** — write your own algorithm in the browser and watch it run, isolated in a worker.

Plus, app-wide:

- **Every step in words** — a line under the playback bar says what just happened, and a screen
  reader announces it as you step. Space and the arrow keys drive playback everywhere.
- **Big O cheat sheet** — every algorithm's bounds in one sortable table, each linked to a run.
- **Today's race** — one shared array a day, and a guess at which of three sorts compares least.
- **Eight themes** — Midnight, Daylight, Neon, Pastel, Monochrome, Terminal, Paper and High
  Contrast — picked from the header and persisted to `localStorage`. They reskin the whole app,
  visualizations included, and change geometry and typography as well as colour: Terminal squares
  every corner and switches the UI to a mono face, Paper prints on off-white stock with a
  zero-blur offset shadow.

  Colour is a single layer of semantic tokens (`src/style.css`), surfaced through Tailwind and
  consumed via one shared algorithm-state vocabulary (`src/theme/tones.ts`). A mark carries its
  state in fill _and_ in texture and outline, so the themes that give up hue — Monochrome,
  Terminal, High Contrast — stay readable without any component branching on the theme. That same
  encoding is what makes the app work under Windows High Contrast and in print.

  Every palette is gated by `src/theme/contrast.test.ts`, which parses the tokens out of the
  stylesheet and asserts WCAG contrast plus deuteranope and protanope separation.

- **Responsive** layout for desktop and tablet, with controls locked while an algorithm is actively running.
- **Shareable URLs** — every category mirrors its configuration into the address bar, so any run is a link, and a seed replays the same dataset on any browser.
- **Embeddable** — the same visualizers render without site chrome at `/embed/<category>`, for dropping into a post or a slide deck.

## Embedding

Any category can be embedded as a live, interactive widget. It takes the same
query params the category already uses in the main app:

```html
<iframe
  src="https://<owner>.github.io/algoviz/embed/sorting/#algo=quick&seed=42"
  width="100%"
  height="520"
  style="border: 0; border-radius: 12px"
  title="AlgoViz — quicksort"
  loading="lazy"
></iframe>
```

Two shell params apply to every embed: `brand=0` hides the corner link back to
the app, and `theme=` picks the palette — any of the eight theme names, plus
the original `light` and `dark`, which map onto Daylight and Midnight.

See **[docs/embedding.md](docs/embedding.md)** for the per-category param table
and the known limits (hand-painted pathfinding
walls do not survive a link).

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Other scripts

```bash
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run test       # run every algorithm's unit tests (Vitest)
```

## Deployment

Every branch deploys. A repository only ever gets **one** GitHub Pages site, so branches share it and are separated by directory rather than getting a site each:

| Branch        | URL                                                    |
| ------------- | ------------------------------------------------------ |
| `main`        | `https://jatin389.github.io/algoviz/`                  |
| anything else | `https://jatin389.github.io/algoviz/preview/<branch>/` |

`.github/workflows/deploy.yml` runs on a push to any branch: it gates on lint, type-check and tests, builds with the base path for that branch, and commits the result into the right folder of the `gh-pages` branch, which is what Pages serves. A deploy of `main` replaces the site root but leaves `preview/` untouched, so previews survive. Slashes in a branch name are flattened (`feat/new-sort` → `preview/feat-new-sort`).

Every page is a real file with its own title and description, written by `build/sitePages.ts` from the plain data in `src/site/pages.ts`, along with the sitemap and the 404 page. **A new category needs an entry there**; a test fails without one. Previews are marked so that search engines skip them.

To give the site its own domain, follow [docs/custom-domain.md](docs/custom-domain.md).

When a branch is deleted, `.github/workflows/pages-cleanup.yml` removes its preview folder. That workflow can also be run manually against a branch name to clear a stale preview.

> **One-time setup:** this requires **Settings → Pages → Source** set to **Deploy from a branch → `gh-pages` / `(root)`**. Let the workflow run once first so the branch exists.

## Architecture

Algorithm and data-structure logic is fully decoupled from rendering. Each algorithm is a **generator function** that yields immutable _step snapshots_ describing its state at that instant — the array, a grid's visited/frontier/path cells, a tree's current node, etc. Generators are pure and know nothing about Vue.

**`useStepPlayer` is the shared animation engine.** It owns the timer chain, the `idle → running ↔ paused → done` status machine, elapsed timing, and the recorded history of every snapshot a run produces — which is what makes stepping backwards and scrubbing possible, since generators only run forwards. The continuous categories (`useSorter`, `useSearcher`, `usePathfinder`, `useGraphTraversal`, `useDp`, `useMst`, `useHashTable`, `useConcurrency`, `useSandbox`) each supply just the category-specific parts: how to build a generator, and what a snapshot means when painted onto the screen.

That callback, `applyStep`, **must be idempotent and absolute** — it is called on forward ticks, backward scrubs and arbitrary seeks, so accumulating in it (`stats.steps += 1`) silently corrupts the moment a user scrubs back. Anything counted per-step comes from the player instead. Its counterpart `onAdvance` carries the effects that belong to _advancing_ rather than to displaying — it fires only on forward advances, never on a backward scrub or a seek — which is what makes it safe to hang the audio cues off it.

`useBST` and `useHeap` have no single run to play: each insert, search or delete is a short run of its own that starts from wherever the last one ended. `useOperationPlayer` keeps the structure from before the current operation, plays the operation on the same step player, and folds the result in when the next one starts, so Reset undoes it.

**Every step is also a sentence.** `src/narration/` turns a snapshot into plain words for the line under the playback bar, which a screen reader announces when someone steps. These are pure functions of one snapshot, for the same reason `applyStep` is. DP, union-find, MST and hashing already write an `explain` string where the arithmetic happens, so they show that. A new algorithm in an existing category gets sentences for free; `narration.test.ts` checks every step of every one of them.

**`AvWorkbench` is the shared page shape.** It has five slots in reading order: `stage` (the picture), `transport` (the playback bar), `readout` (the numbers), `setup` (what you can change) and `details` (what explains it). On a wide screen `setup` is a column on the left. On a phone everything is one column in that order, with the transport pinned while you scroll. A new category fills the slots and gets both layouts.

Every category is a **self-contained view** (`src/views/*.vue`) with no props and no shared state with any other category. `<RouterView>` has no `<KeepAlive>`, so switching tabs unmounts the previous view outright — which is what disposes its timers and re-reads its configuration from the URL.

```
src/
├── algorithms/
│   ├── _utils.ts, bubbleSort.ts, ... radixSort.ts, index.ts   # sorting generators + registry
│   ├── pseudocode.ts        # displayed pseudocode, keyed by algorithm
│   ├── source.ts            # the generators' own text (?raw) + step -> source line map
│   ├── sourceMap.ts         # the tag parser + a memo cache, generic over any key union
│   ├── sortCues.ts          # audio cue registry mapping steps to cue names
│   ├── algorithms.test.ts
│   ├── dp/                  # eight DP generators + depsOf, naiveCount.ts, dp.test.ts
│   ├── dsu/                 # disjointSet.ts, kruskal.ts, prim.ts, dsu/mst tests
│   ├── hashtable/           # hashFns.ts, table.ts, ops.ts, collide.ts, hashtable.test.ts
│   ├── search/              # linearSearch.ts, binarySearch.ts, index.ts, search.test.ts
│   ├── pathfinding/         # bfs.ts, dfs.ts, dijkstra.ts, astar.ts, index.ts, pathfinding.test.ts
│   ├── datastructures/      # bst.ts, heap.ts, bst.test.ts, heap.test.ts
│   └── graph/               # graphModel.ts, bfsTraversal.ts, dfsTraversal.ts, index.ts
├── audio/
│   ├── cues.ts              # cue vocabulary as plain data
│   └── engine.ts            # Web Audio API engine; the only file touching Web Audio
├── composables/
│   ├── useStepPlayer.ts     # the shared playback engine + step history
│   ├── useStepDelay.ts      # the one speed -> delay mapping
│   ├── useUrlState.ts, urlParams/     # shareable configuration in the hash query
│   ├── useSorter.ts, useSearcher.ts, usePathfinder.ts
│   ├── useBST.ts, useHeap.ts, useGraphTraversal.ts
│   ├── useDp.ts, useMst.ts, useHashTable.ts
│   ├── usePairedPlayback.ts # one transport driving two players, for compare
│   ├── usePlaybackKeys.ts   # Space and arrow keys
│   ├── useTheme.ts          # which of the eight themes is on
│   └── useAudioCues.ts      # persisted audio on/off + volume singleton
├── utils/
│   ├── rng.ts               # seeded mulberry32; the app's only entropy source
│   ├── parseArray.ts, urlCodec.ts
├── components/
│   ├── ui/                  # AvPanel, AvButton, AvSlider, AvTextField, AvStatCell,
│   │                        # AvAlgorithmSelector, AvExplainer, AvStatGrid,
│   │                        # AvStepInspector, AvLegend
│   │                        # AvWorkbench (the shared page shape), AvIcon
│   ├── TransportBar.vue     # play, step, scrub and speed for every category
│   ├── ControlsPanel.vue, CodePanel.vue, DatasetPanel.vue
│   ├── StatsDisplay.vue, ThemePicker.vue
│   ├── landing/, sorting/   # home page pieces; the sort stage and its skins
│   └── search/, pathfinding/, datastructures/, graph/,   # per-category components
│       dp/, dsu/, hashtable/, concurrency/, sandbox/
├── views/                   # one self-contained view per category
├── narration/               # snapshot -> sentence, per category
├── router/                  # nav tabs derive from `navRoutes`; history.ts sets the address shape
├── site/                    # site name, links, and each page's title and text
├── main.ts
└── style.css                # Tailwind entry + slider/base styling
```

### The step-snapshot contract

Sorting generators yield objects of this shape (see `algorithms/_utils.ts`):

```ts
{
  array:       number[],  // copy of the array at this instant
  comparing:   number[],  // indices being compared
  swapping:    number[],  // indices being written / swapped
  sorted:      number[],  // indices confirmed in final position
  comparisons: number,
  swaps:       number,
  line?:       number,    // 0-based line in algorithms/pseudocode.ts, if tagged
  done:        boolean,   // true only on the terminal snapshot
}
```

Each other category defines its own snapshot shape suited to its domain (e.g. pathfinding yields `{ visited, frontier, current, path, done }`; graph traversal yields `{ visited, frontier, current, done }`), but the same principle holds everywhere: generators are lazy and framework-agnostic, so the player can advance one step per timer tick and the underlying structure is never mutated "all at once" behind the scenes.

`line` is what drives the code panel's highlight. It is optional, and an untagged algorithm simply renders the panel without a highlight — but every sort, and every DP, union-find/MST and hashing algorithm, is tagged. **If you tag a generator, every `line` it yields must index into that algorithm's entry in `pseudocode.ts`** — a test in `algorithms.test.ts` enforces the bounds, since an off-by-one is otherwise invisible until someone reads the screen.

### Pseudocode and source, from one tag

`CodePanel.vue` shows the running algorithm two ways, switched by a toggle in its header:

- **Pseudocode** — the hand-written prose in `pseudocode.ts`, highlighted at `line`.
- **Source** — the generator file itself, highlighted at the `yield` the generator is currently suspended at.

Both come off the same `line` tag, so nothing extra is asked of a generator to get the source view. `algorithms/source.ts` supplies the two halves that make it work:

The **text** is imported with Vite's `?raw`, not read from `generator.toString()`. `toString()` is the obvious move and it is wrong twice over: esbuild strips comments and rewrites whitespace in a production build, so what is on screen would stop being what is in the repo, and the line numbers would stop lining up with it. `?raw` inlines the file's exact bytes as a string literal, which minification leaves alone. The cost is that every generator file backing a source view ships its own text: 30 files, ~98 kB raw. Each category's share loads with that category. That is a deliberate trade — the source view is only honest if it shows the real file — but it is worth knowing before adding a thirty-first.

Each category is its own chunk, and so is what it alone needs: its generators, their source text and its URL settings (`composables/urlParams/`, one file per category). Two things keep that split honest. `urlParams/index.ts` re-exports everything for the tests, but a composable must import its own file, because one import of the index pulls every registry back into one chunk. And the router takes its algorithm counts from `site/counts.ts` rather than from the registries; a test fails when that file is out of date. `build/sitePages.ts` writes preload tags into each page's HTML so the split costs no extra round trips.

The **mapping** from a pseudocode index to the source line(s) that yield it is parsed out of that text by `buildSourceMap`, rather than written by hand — the tag numbers already live in the `yield` calls, and a hand-kept table would go stale the first time anyone inserted a line above one. That parse is a regex, which makes it the fragile part: a `yield` reformatted across two lines stops matching and the highlight silently vanishes. `source.test.ts` pins it from both directions — every tag a generator actually emits must resolve to a line, and every line the map points at must really contain a `yield`.

One tag may map to several source lines (nothing stops two yields sharing one), so `activeSourceLines` is a list and all of them highlight.

### Reproducibility

Every run is reproducible from its seed: `utils/rng.ts` holds a seeded mulberry32, and `randomSeed()` is the app's single remaining `Math.random` call. Any function drawing randomness constructs its `Rng` **fresh on each call** — a long-lived instance would keep advancing, so the same seed would stop reproducing.

Configuration round-trips through the part of the address after the `#` (`/sorting/#algo=quick&size=60&seed=1839274611`), so any setup is a shareable link. Typed arrays (`arr`) and pathfinding walls (`walls`, one bit per cell) travel in the link too.

To add a new algorithm to an existing category, drop a new generator in that category's `algorithms/` folder and register it in its `index.ts` — it appears in the UI automatically. To add a whole new category, follow the same pattern: a generator module, a composable built on `useStepPlayer`, category-specific components, and a self-contained view added to `navRoutes`.
