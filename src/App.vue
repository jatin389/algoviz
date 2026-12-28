<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { navRoutes, preloadView } from '@/router';
import { useIsEmbed } from '@/composables/useIsEmbed';
import ThemePicker from './components/ThemePicker.vue';
import SiteFooter from './components/SiteFooter.vue';
import AboutCategory from './components/AboutCategory.vue';
import { CATEGORY_PAGES } from '@/site/pages';

// Embed routes drop the chrome entirely: an iframe on someone else's page has no
// use for our header, tab bar or footer, and the host supplies the surrounding
// layout.
const isEmbed = useIsEmbed();
const route = useRoute();

/** This category's own words, or undefined on the pages that write their own. */
const category = computed(() => CATEGORY_PAGES[String(route.name)]);

// The category row scrolls sideways on a phone, and eleven tabs do not fit.
// Without this, opening Sandbox leaves the row parked at Sorting with no tab
// looking current.
const tabs = ref<HTMLElement | null>(null);
watch(
  () => route.path,
  async () => {
    await nextTick();
    const active = tabs.value?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!active || !tabs.value) return;
    tabs.value.scrollLeft = active.offsetLeft - (tabs.value.clientWidth - active.offsetWidth) / 2;
  },
  { immediate: true },
);

// Each route is a fully self-contained view with its own composable/state —
// switching tabs never mixes state between them, and a view is only mounted
// (and its timers/generators alive) while its tab is active. <RouterView>
// without <KeepAlive> preserves that: the previous view unmounts, which is what
// disposes its timer chain.
//
// `navRoutes` comes from the router module rather than `router.getRoutes()`,
// whose ordering is not guaranteed to match declaration order — and tab order
// matters here.
</script>

<template>
  <div :class="isEmbed ? '' : 'min-h-screen'">
    <!-- The header is a full-bleed band with a hairline under it, so the page
         has an actual masthead rather than a logo floating in the content
         column. -->
    <header v-if="!isEmbed" class="border-b border-line">
      <div
        class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4"
      >
        <RouterLink to="/" class="group flex items-baseline gap-2.5">
          <!-- Wordmark, not a gradient tile. A rounded square holding a generic
               glyph is the most over-used mark on the web; a set wordmark with
               the accent carried by a single rule is both cheaper and more
               distinctive, and it survives eight palettes intact. -->
          <span class="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
            >AlgoViz</span
          >
          <span aria-hidden="true" class="hidden h-4 w-px bg-line-strong sm:block" />
          <span class="hidden text-2xs uppercase text-ink-faint sm:inline">
            Algorithm Visualizer
          </span>
        </RouterLink>
        <ThemePicker />
      </div>
    </header>

    <!-- Category nav.
         Twelve filled pills wrapping onto two rows was the single busiest
         element on the page: every destination shouted equally, so none of them
         read as current. A single scrollable row with a rule under the active
         tab gives the same information with one loud element instead of twelve. -->
    <nav v-if="!isEmbed" class="border-b border-line" aria-label="Categories">
      <div class="mx-auto max-w-7xl px-4 sm:px-6">
        <ul ref="tabs" class="av-tabs relative -mb-px flex gap-1 overflow-x-auto">
          <li v-for="tab in navRoutes" :key="tab.path" class="shrink-0">
            <RouterLink
              :to="tab.path"
              @pointerenter="preloadView(tab)"
              @focus="preloadView(tab)"
              class="block whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-semibold transition-colors"
              :class="
                route.name === tab.name
                  ? 'border-accent text-accent'
                  : 'border-transparent text-ink-muted hover:border-line-strong hover:text-ink'
              "
            >
              {{ tab.meta?.label }}
            </RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Embedded, the iframe sets the box: no centering, no max width, and only
         enough padding to keep the visualizer off the frame edge. -->
    <main :class="isEmbed ? 'p-3' : 'mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6'">
      <!-- Every panel heading is an h2, so the page needs the h1 above them. The
           landing page writes its own. -->
      <h1 v-if="category" class="sr-only">{{ category.heading }}</h1>
      <RouterView />
      <AboutCategory v-if="category" :page="category" />
    </main>
    <SiteFooter v-if="!isEmbed" />
  </div>
</template>
