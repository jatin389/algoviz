/**
 * urlParams — pure `UrlParamSpecs` factories, one per category.
 *
 * Deliberately plain functions rather than composables that call
 * `useUrlState` themselves: keeping the encode/decode pairs free of
 * `useRouter()` is what lets `urlParams.test.ts` exercise every codec with
 * bare `ref(...)`s, no router and no mounted component required.
 *
 * One file per category, and each composable imports its own. Through this index
 * instead, opening the Heap page would download every sort and every graph
 * algorithm too, because a spec needs its registry to check an `algo` key.
 */
export * from './sorter';
export * from './searcher';
export * from './trees';
export * from './pathfinder';
export * from './graph';
export * from './sandbox';
export * from './concurrency';
export * from './dp';
export * from './mst';
export * from './hash';
