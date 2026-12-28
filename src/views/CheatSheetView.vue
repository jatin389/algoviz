<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import AvButton from '@/components/ui/AvButton.vue';
import { CHEAT_SHEET, sortRows } from '@/site/cheatSheet';
import type { SortColumn } from '@/site/cheatSheet';

const COLUMNS: readonly { key: SortColumn; label: string }[] = [
  { key: 'name', label: 'Algorithm' },
  { key: 'category', label: 'Category' },
  { key: 'best', label: 'Best' },
  { key: 'average', label: 'Average' },
  { key: 'worst', label: 'Worst' },
  { key: 'space', label: 'Space' },
];

const categories = [...new Set(CHEAT_SHEET.map((row) => row.category))];

const category = ref<string | null>(null);
const search = ref('');
/** Null keeps the registry's own order, which groups each category together. */
const sort = ref<{ column: SortColumn; descending: boolean } | null>(null);

const shown = computed(() => {
  const words = search.value.trim().toLowerCase();
  const list = CHEAT_SHEET.filter(
    (row) =>
      (category.value === null || row.category === category.value) &&
      (words === '' || `${row.name} ${row.category}`.toLowerCase().includes(words)),
  );
  return sort.value ? sortRows(list, sort.value.column, sort.value.descending) : list;
});

function toggleSort(column: SortColumn) {
  sort.value =
    sort.value?.column === column
      ? { column, descending: !sort.value.descending }
      : { column, descending: false };
}

function ariaSort(column: SortColumn) {
  if (sort.value?.column !== column) return 'none';
  return sort.value.descending ? 'descending' : 'ascending';
}
</script>

<template>
  <div>
    <header class="max-w-3xl">
      <h1 class="font-display text-d-1 font-extrabold text-ink">Big O cheat sheet</h1>
      <p class="mt-3 text-base text-ink-muted">
        How the work and the memory grow with the input, for every algorithm here. Choose a name to
        watch it run.
      </p>
    </header>

    <div class="mt-6 flex flex-wrap items-center gap-2">
      <input
        v-model="search"
        type="search"
        placeholder="Find an algorithm"
        aria-label="Find an algorithm"
        class="w-full rounded-xl border border-line bg-surface-raised px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent sm:w-56"
      />
      <AvButton variant="quiet" :aria-pressed="category === null" @click="category = null">
        <span :class="category === null ? 'text-accent' : ''">All</span>
      </AvButton>
      <AvButton
        v-for="name in categories"
        :key="name"
        variant="quiet"
        :aria-pressed="category === name"
        @click="category = name"
      >
        <span :class="category === name ? 'text-accent' : ''">{{ name }}</span>
      </AvButton>
    </div>

    <!-- The name stays put while the bounds scroll under it on a phone, because a
         row of bounds with no name beside it says nothing. -->
    <div class="mt-4 overflow-x-auto rounded-xl border border-line bg-surface">
      <table class="w-full min-w-[36rem] sm:min-w-[44rem] border-collapse text-left text-sm">
        <caption class="sr-only">
          Time and space complexity of every algorithm. Column headings sort the table.
        </caption>
        <thead>
          <tr class="border-b border-line">
            <th
              v-for="column in COLUMNS"
              :key="column.key"
              scope="col"
              :aria-sort="ariaSort(column.key)"
              class="p-0"
              :class="{
                'sticky left-0 bg-surface': column.key === 'name',
                'hidden sm:table-cell': column.key === 'category',
              }"
            >
              <button
                type="button"
                class="flex w-full items-center gap-1 px-3 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-faint transition-colors hover:text-ink"
                @click="toggleSort(column.key)"
              >
                {{ column.label }}
                <span aria-hidden="true" class="text-accent">{{
                  sort?.column !== column.key ? '' : sort.descending ? '↓' : '↑'
                }}</span>
              </button>
            </th>
            <th
              scope="col"
              class="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-ink-faint"
            >
              Stable
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in shown"
            :key="`${row.category} ${row.name}`"
            class="border-b border-line last:border-0"
          >
            <th scope="row" class="sticky left-0 min-w-32 bg-surface px-3 py-2.5 font-semibold">
              <RouterLink :to="row.to" class="text-ink hover:text-accent">{{
                row.name
              }}</RouterLink>
            </th>
            <td class="hidden whitespace-nowrap px-3 py-2.5 text-ink-muted sm:table-cell">
              {{ row.category }}
            </td>
            <!-- One bound for every case is one cell, not the same text three times. -->
            <td
              v-if="row.best === null || row.worst === null"
              colspan="3"
              class="px-3 py-2.5 font-mono text-ink"
            >
              {{ row.average }}
            </td>
            <template v-else>
              <td class="whitespace-nowrap px-3 py-2.5 font-mono text-ink">{{ row.best }}</td>
              <td class="whitespace-nowrap px-3 py-2.5 font-mono text-ink">{{ row.average }}</td>
              <td class="whitespace-nowrap px-3 py-2.5 font-mono text-ink">{{ row.worst }}</td>
            </template>
            <td class="whitespace-nowrap px-3 py-2.5 font-mono text-ink">{{ row.space }}</td>
            <td class="px-3 py-2.5 text-ink-muted">
              {{ row.stable === null ? '' : row.stable ? 'Yes' : 'No' }}
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="shown.length === 0" class="px-4 py-6 text-sm text-ink-muted" role="status">
        No algorithm here matches "{{ search }}".
      </p>
    </div>

    <section class="mt-10 max-w-3xl">
      <h2 class="font-display text-xl font-bold text-ink">Reading the table</h2>
      <p class="mt-3 text-base text-ink-muted">
        Big O says how the work grows, not how long it takes. O(n) means twice the data is twice the
        work, O(n²) means it is four times the work, and O(log n) means it is one more step.
      </p>
      <p class="mt-3 text-base text-ink-muted">
        A sort is stable when equal values keep the order they started in. That matters when you
        sort by one thing and then by another. α is how full a hash table is, and α(n) is a number
        that never passes 4 for any input that could exist.
      </p>
    </section>
  </div>
</template>
