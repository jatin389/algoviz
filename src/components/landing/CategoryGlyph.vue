<script setup lang="ts">
import { TONE_FILL, TONE_STROKE } from '@/theme/tones';
import type { AlgoTone } from '@/theme/tones';

/**
 * A thumbnail of what each category actually draws, in the same tones it draws
 * them in, so a card shows the picture it leads to and follows the theme with
 * it. Decorative: the card's own text names the category.
 */
defineProps<{ name: string }>();

interface Glyph {
  rects?: [x: number, y: number, w: number, h: number, tone: AlgoTone][];
  dots?: [x: number, y: number, r: number, tone: AlgoTone][];
  lines?: [x1: number, y1: number, x2: number, y2: number, tone: AlgoTone][];
}

/** Bars standing on y = 40. */
const bars = (...items: [height: number, tone: AlgoTone][]): Glyph['rects'] =>
  items.map(([h, tone], i) => [4 + i * 11, 40 - h, 8, h, tone]);

/** A rows-by-cols block of cells, `.` idle and the rest by first letter. */
const LETTER: Record<string, AlgoTone> = {
  '.': 'idle',
  p: 'probe',
  a: 'active',
  s: 'settled',
  t: 'trace',
  b: 'blocked',
};
const cells = (size: number, ...rows: string[]): Glyph['rects'] =>
  rows.flatMap((row, y) =>
    [...row].map((letter, x): [number, number, number, number, AlgoTone] => [
      4 + x * (size + 2),
      4 + y * (size + 2),
      size,
      size,
      LETTER[letter],
    ]),
  );

const GLYPHS: Record<string, Glyph> = {
  sorting: {
    rects: bars(
      [8, 'settled'],
      [13, 'settled'],
      [30, 'probe'],
      [19, 'probe'],
      [35, 'idle'],
      [24, 'idle'],
      [16, 'idle'],
      [28, 'idle'],
    ),
  },
  searching: {
    rects: bars(
      [8, 'idle'],
      [12, 'idle'],
      [16, 'trace'],
      [20, 'trace'],
      [24, 'probe'],
      [28, 'trace'],
      [32, 'idle'],
      [36, 'idle'],
    ),
  },
  dp: { rects: cells(10, 'sssssss', 'ssstttt', 'sssta..') },
  pathfinding: { rects: cells(7, 'ssb.....b.', 'ttb.b.p...', 'stttbpp.b.', 'sbbttttb..') },
  bst: {
    lines: [
      [48, 8, 26, 22, 'idle'],
      [48, 8, 70, 22, 'probe'],
      [26, 22, 14, 36, 'idle'],
      [26, 22, 38, 36, 'idle'],
      [70, 22, 82, 36, 'probe'],
    ],
    dots: [
      [48, 8, 5, 'probe'],
      [26, 22, 5, 'idle'],
      [70, 22, 5, 'probe'],
      [14, 36, 5, 'idle'],
      [38, 36, 5, 'idle'],
      [82, 36, 5, 'settled'],
    ],
  },
  heap: {
    lines: [
      [48, 8, 26, 22, 'idle'],
      [48, 8, 70, 22, 'idle'],
      [26, 22, 14, 36, 'active'],
      [26, 22, 38, 36, 'idle'],
      [70, 22, 58, 36, 'idle'],
    ],
    dots: [
      [48, 8, 5, 'settled'],
      [26, 22, 5, 'active'],
      [70, 22, 5, 'idle'],
      [14, 36, 5, 'active'],
      [38, 36, 5, 'idle'],
      [58, 36, 5, 'idle'],
    ],
  },
  graph: {
    lines: [
      [12, 22, 36, 8, 'settled'],
      [12, 22, 34, 36, 'settled'],
      [36, 8, 62, 14, 'probe'],
      [34, 36, 62, 14, 'idle'],
      [34, 36, 66, 36, 'idle'],
      [62, 14, 86, 26, 'idle'],
    ],
    dots: [
      [12, 22, 5, 'settled'],
      [36, 8, 5, 'active'],
      [34, 36, 5, 'settled'],
      [62, 14, 5, 'probe'],
      [66, 36, 5, 'idle'],
      [86, 26, 5, 'idle'],
    ],
  },
  mst: {
    lines: [
      [14, 10, 42, 8, 'settled'],
      [14, 10, 24, 34, 'rejected'],
      [42, 8, 24, 34, 'settled'],
      [42, 8, 70, 14, 'settled'],
      [24, 34, 56, 36, 'rejected'],
      [70, 14, 56, 36, 'settled'],
    ],
    dots: [
      [14, 10, 5, 'settled'],
      [42, 8, 5, 'settled'],
      [24, 34, 5, 'settled'],
      [70, 14, 5, 'settled'],
      [56, 36, 5, 'settled'],
    ],
  },
  hashing: {
    rects: [
      [4, 4, 10, 7, 'idle'],
      [4, 13, 10, 7, 'probe'],
      [4, 22, 10, 7, 'idle'],
      [4, 31, 10, 7, 'idle'],
      [18, 4, 18, 7, 'settled'],
      [18, 13, 18, 7, 'settled'],
      [40, 13, 18, 7, 'settled'],
      [62, 13, 18, 7, 'probe'],
      [18, 31, 18, 7, 'settled'],
    ],
  },
  concurrency: {
    rects: [
      [4, 6, 18, 9, 'settled'],
      [46, 6, 18, 9, 'settled'],
      [68, 6, 18, 9, 'idle'],
      [25, 24, 18, 9, 'settled'],
      [46, 24, 18, 9, 'active'],
    ],
  },
  sandbox: {
    rects: [
      [4, 5, 30, 4, 'trace'],
      [12, 13, 44, 4, 'idle'],
      [20, 21, 36, 4, 'probe'],
      [12, 29, 22, 4, 'idle'],
      [4, 37, 8, 4, 'trace'],
    ],
  },
};
</script>

<template>
  <svg v-if="GLYPHS[name]" viewBox="0 0 96 44" class="h-11 w-24" aria-hidden="true">
    <line
      v-for="([x1, y1, x2, y2, tone], i) in GLYPHS[name].lines"
      :key="`l${i}`"
      :x1="x1"
      :y1="y1"
      :x2="x2"
      :y2="y2"
      stroke-width="2"
      :class="TONE_STROKE[tone]"
    />
    <rect
      v-for="([x, y, w, h, tone], i) in GLYPHS[name].rects"
      :key="`r${i}`"
      :x="x"
      :y="y"
      :width="w"
      :height="h"
      rx="1"
      :class="TONE_FILL[tone]"
    />
    <circle
      v-for="([x, y, r, tone], i) in GLYPHS[name].dots"
      :key="`d${i}`"
      :cx="x"
      :cy="y"
      :r="r"
      :class="TONE_FILL[tone]"
    />
  </svg>
</template>
