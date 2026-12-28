---
id: 0042
title: Step narration
status: done
priority: P1
effort: S
zone: D
depends_on: 0010
cluster: snapshot-to-text
created: 2026-08-09
refined_at: 2026-08-09
closed: 2026-12-28
---

## Idea
A running text log — "compared a[3]=5 and a[4]=3, swapped" — generated from each step snapshot. Gives screen-reader accessibility, a copy-pasteable trace, and searchable step text from one feature. Almost nothing in this space is accessible today, and the app already has the `line`/pseudocode tagging to hang it on.

## Refinement
**Goal:** A per-category "describe this step" function turning a snapshot into a sentence, rendered as a live-updating, screen-reader-friendly log alongside the visualization.
**Zone:** D — Instruments
**Effort:** S
**Priority rationale:** Recommended route step 3; cheap, and closes a real accessibility gap that's a genuine differentiator versus other visualizers in this space.
**Open questions:** Acceptance criteria and narration copy templates per category not yet scoped.

## Notes
- 2026-08-09: Captured in bulk from the AlgoViz Expansion Atlas brainstorm (idea catalog + prioritization pass), alongside 42 sibling items.
- 2026-12-28: Shipped as one sentence per step under the playback bar rather than a scrolling log. The scrubber is already the history, and a screen reader announces the sentence when someone steps. Copy lives in `src/narration/`.
