---
id: 0011
title: Complexity cheat-sheet page
status: done
priority: P1
effort: S
zone: A
cluster: complexity-measurement
created: 2026-08-09
refined_at: 2026-08-09
closed: 2026-12-28
---

## Idea
One sortable table of every algorithm's time/space complexity, stability, and in-place-ness — today that information is scattered one card at a time across categories.

## Refinement
**Goal:** A single reference view aggregating `Complexity`/`TimeSpaceComplexity` metadata already present in each algorithm registry.
**Zone:** A — Extend the map
**Effort:** S
**Priority rationale:** Nearly free — the data already exists in the registries, this is presentation-only.
**Open questions:** Sortable/filterable UI details not yet scoped.

## Notes
- 2026-08-09: Captured in bulk from the AlgoViz Expansion Atlas brainstorm (idea catalog + prioritization pass), alongside 42 sibling items.
- 2026-12-28: Shipped at `/cheat-sheet/`, read straight from the registries, sortable by growth and filterable by category or name.
