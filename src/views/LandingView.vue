<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { navRoutes } from '@/router';
import { useLastVisited } from '@/composables/useLastVisited';
import { THEMES } from '@/theme/themes';
import CategoryGlyph from '@/components/landing/CategoryGlyph.vue';
import DailyRace from '@/components/landing/DailyRace.vue';
import HeroRun from '@/components/landing/HeroRun.vue';

// The grid is derived from `navRoutes`, not a hand-maintained list — adding a
// category to the router is the only edit needed for it to show up here. Its
// `group` decides which heading it lands under.
const groups = computed(() => {
  const byName = new Map<string, RouteRecordRaw[]>();
  for (const route of navRoutes) {
    const name = route.meta?.group ?? 'More';
    byName.set(name, [...(byName.get(name) ?? []), route]);
  }
  return [...byName].map(([name, routes]) => ({ name, routes }));
});

const { lastVisited } = useLastVisited();

// Resolve the stored route name back to a live route. A name that no longer
// exists (a category was renamed or removed since the user's last visit) simply
// yields no resume card rather than a dead link.
const resumeRoute = computed(() =>
  lastVisited.value ? navRoutes.find((route) => route.name === lastVisited.value) : undefined,
);

// Counting what the app actually contains beats claiming it is comprehensive,
// and it cannot go stale — every number comes from a registry.
const counts = computed(() => [
  { label: 'Categories', value: navRoutes.length },
  {
    label: 'Algorithms',
    value: navRoutes.reduce((total, route) => total + (route.meta?.count ?? 0), 0),
  },
  { label: 'Themes', value: THEMES.length },
]);
</script>

<template>
  <div class="space-y-10 sm:space-y-12">
    <section class="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
      <div>
        <h1 class="font-display text-d-1 font-extrabold text-ink [text-wrap:balance] sm:text-d-2">
          See how algorithms actually run.
        </h1>
        <p class="mt-4 max-w-xl text-base text-ink-muted">
          Play, pause and step backwards through every comparison, swap and visit. What you see is
          the real algorithm working on real data, and you can change the data.
        </p>

        <div class="mt-6 flex flex-wrap gap-3">
          <RouterLink
            to="/sorting"
            class="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >Start with sorting</RouterLink
          >
          <RouterLink
            v-if="resumeRoute && resumeRoute.name !== 'sorting'"
            :to="resumeRoute.path"
            class="rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >Continue with {{ resumeRoute.meta?.label }}</RouterLink
          >
          <RouterLink
            v-else
            to="/sandbox"
            class="rounded-xl border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >Write your own</RouterLink
          >
        </div>

        <dl class="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <div v-for="item in counts" :key="item.label">
            <dt class="text-2xs uppercase text-ink-faint">{{ item.label }}</dt>
            <dd class="nums font-mono text-xl font-semibold text-ink">{{ item.value }}</dd>
          </div>
        </dl>
      </div>

      <HeroRun />
    </section>

    <DailyRace />

    <!-- Hairline borders and a flat surface rather than lifting shadows: eleven
         cards that all hover-lift is eleven things asking for attention at once. -->
    <section v-for="group in groups" :key="group.name">
      <h2 class="mb-3 font-display text-xl font-bold text-ink">{{ group.name }}</h2>
      <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="route in group.routes" :key="route.path">
          <RouterLink
            :to="route.path"
            class="flex h-full items-start justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-alt"
          >
            <span class="min-w-0">
              <span class="flex items-baseline gap-2">
                <span class="font-display text-lg font-bold text-ink">{{ route.meta?.label }}</span>
                <span v-if="route.meta?.count" class="nums text-xs text-ink-faint">
                  {{ route.meta.count }}
                </span>
              </span>
              <span class="mt-1 block text-sm text-ink-muted">{{ route.meta?.pitch }}</span>
            </span>
            <CategoryGlyph :name="String(route.name)" class="mt-1 shrink-0" />
          </RouterLink>
        </li>
      </ul>
    </section>

    <p class="text-base text-ink-muted">
      Looking for complexities instead?
      <RouterLink to="/cheat-sheet" class="font-semibold text-accent hover:underline"
        >The Big O cheat sheet</RouterLink
      >
      has every algorithm here in one table.
    </p>
  </div>
</template>
