<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { algorithms } from '@/algorithms';
import type { SortAlgoKey } from '@/algorithms';
import { useSorter } from '@/composables/useSorter';
import SortStage from '@/components/sorting/SortStage.vue';

/**
 * A real run beside the headline, instead of a claim about one.
 *
 * It is the ordinary sorter on a small array, taking turns through a few
 * algorithms. Someone who asked their system for less motion gets one finished
 * frame and a link, and nothing moves.
 */
const PLAYLIST: readonly SortAlgoKey[] = ['quick', 'merge', 'heap', 'shell'];
const REST_MS = 1800;

const sorter = useSorter({ syncUrl: false, audio: false });
sorter.size.value = 28;
sorter.speed.value = 70;
sorter.algoKey.value = PLAYLIST[0];
sorter.randomizeSeed();

const link = computed(() => ({
  path: '/sorting',
  query: {
    algo: sorter.algoKey.value,
    size: String(sorter.size.value),
    seed: String(sorter.seed.value),
  },
}));

let timer: ReturnType<typeof setTimeout> | null = null;
let turn = 0;

function watchForEnd() {
  timer = setTimeout(() => {
    if (sorter.isDone.value) {
      turn = (turn + 1) % PLAYLIST.length;
      sorter.algoKey.value = PLAYLIST[turn];
      sorter.randomizeSeed();
      sorter.run();
    }
    watchForEnd();
  }, REST_MS);
}

onMounted(() => {
  const still = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  if (still) {
    // Halfway through reads as sorting; the finished array would read as bars.
    sorter.skipToEnd();
    sorter.seek(Math.floor(sorter.bufferedCount.value / 2));
    return;
  }
  sorter.run();
  watchForEnd();
});

onBeforeUnmount(() => {
  if (timer !== null) clearTimeout(timer);
});
</script>

<template>
  <div>
    <SortStage
      compact
      :title="algorithms[sorter.algoKey.value].name"
      :show-legend="false"
      :array="sorter.array.value"
      :comparing="sorter.highlights.comparing"
      :swapping="sorter.highlights.swapping"
      :sorted="sorter.highlights.sorted"
      :max-value="sorter.maxValue.value"
    />
    <p class="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs text-ink-faint">
      <span class="nums font-mono"
        >{{ sorter.stats.comparisons }} comparisons, {{ sorter.stats.swaps }} swaps</span
      >
      <RouterLink :to="link" class="font-semibold text-accent hover:underline"
        >Open this run &rarr;</RouterLink
      >
    </p>
  </div>
</template>
