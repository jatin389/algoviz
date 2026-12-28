<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import AvButton from '@/components/ui/AvButton.vue';
import type { SortAlgoKey } from '@/algorithms';
import { DAILY_SIZE, dailyRace, dayNumber } from '@/site/daily';
import type { ArrayShape } from '@/utils/arrayShapes';

/**
 * One guess a day, on an array everyone shares.
 *
 * Guessing before you see is what makes the answer stick, and the array's shape
 * changes from day to day, so the best sort on Monday can be the worst on
 * Tuesday.
 */
const STORAGE_KEY = 'algoviz-daily';

const race = dailyRace(dayNumber(new Date()));

const SHAPE_WORDS: Record<ArrayShape, string> = {
  random: 'well shuffled',
  nearly: 'nearly sorted already',
  reversed: 'in reverse order',
  few: 'made of only five different values',
  sorted: 'already sorted',
};

/** Today's guess, if there was one. Storage can be blocked, and then it just forgets. */
function readGuess(): SortAlgoKey | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved?.day !== race.day) return null;
    return race.racers.find((racer) => racer.key === saved.pick)?.key ?? null;
  } catch {
    return null;
  }
}

const guess = ref<SortAlgoKey | null>(readGuess());

function pick(key: SortAlgoKey) {
  guess.value = key;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ day: race.day, pick: key }));
  } catch {
    /* Storage unavailable: the answer still shows, it is only not remembered. */
  }
}

const winner = race.ranking[0];
const slowest = race.ranking[race.ranking.length - 1];
const isRight = computed(() => guess.value === winner.key);

const verdict = computed(() =>
  isRight.value
    ? `Right. ${winner.name} needs the fewest comparisons today.`
    : `Not today. ${winner.name} needs the fewest comparisons.`,
);

/** The winner against the reader's own pick, or the runner-up when they were right. */
const replay = computed(() => ({
  path: '/sorting',
  query: {
    seed: String(race.seed),
    size: String(DAILY_SIZE),
    ...(race.shape === 'random' ? {} : { shape: race.shape }),
    algo: winner.key,
    cmp: '1',
    algo2: isRight.value ? race.ranking[1].key : (guess.value ?? race.ranking[1].key),
  },
}));
</script>

<template>
  <section
    class="grid gap-6 rounded-xl border border-line bg-surface p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10"
    aria-labelledby="daily-race"
  >
    <div>
      <h2 id="daily-race" class="font-display text-xl font-bold text-ink">Today's race</h2>
      <p class="mt-2 text-sm text-ink-muted">
        Everyone gets the same {{ DAILY_SIZE }} numbers today, and they are
        {{ SHAPE_WORDS[race.shape] }}. Which sort needs the fewest comparisons?
      </p>
      <div class="mt-4 flex h-20 items-end gap-[2px] sm:gap-1" aria-hidden="true">
        <span
          v-for="(value, i) in race.array"
          :key="i"
          class="flex-1 rounded-t-mark bg-tone-idle"
          :style="{ height: `${value}%` }"
        />
      </div>
    </div>

    <div class="flex flex-col justify-center" role="status">
      <div v-if="guess === null" class="grid gap-2">
        <AvButton
          v-for="racer in race.racers"
          :key="racer.key"
          variant="neutral"
          @click="pick(racer.key)"
        >
          {{ racer.name }}
        </AvButton>
      </div>

      <template v-else>
        <p class="text-base font-semibold text-ink">{{ verdict }}</p>
        <ol class="mt-3 space-y-2">
          <li v-for="racer in race.ranking" :key="racer.key">
            <span class="flex items-baseline justify-between gap-3 text-sm">
              <span :class="racer.key === guess ? 'font-semibold text-accent' : 'text-ink-muted'">
                {{ racer.name }}<template v-if="racer.key === guess"> (your pick)</template>
              </span>
              <span class="nums font-mono text-ink">{{ racer.comparisons }}</span>
            </span>
            <span class="mt-1 block h-1.5 rounded-full bg-surface-alt">
              <span
                class="block h-full rounded-full"
                :class="racer.key === winner.key ? 'bg-tone-settled' : 'bg-tone-idle'"
                :style="{ width: `${(racer.comparisons / slowest.comparisons) * 100}%` }"
              />
            </span>
          </li>
        </ol>
        <p class="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-sm">
          <RouterLink :to="replay" class="font-semibold text-accent hover:underline"
            >Watch them race &rarr;</RouterLink
          >
          <span class="text-ink-faint">New numbers tomorrow.</span>
        </p>
      </template>
    </div>
  </section>
</template>
