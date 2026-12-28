<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { navRoutes } from '@/router';
import { CONTACT_LINKS, CONTACT_URL, OTHER_PROJECTS, REPO_URL } from '@/site/config';

// The home page and the About page link to each other's subjects through here,
// and it is the one place every category is one click from every other on a
// phone, where the tab row shows four of them at a time.
const LINK = 'text-ink-muted transition-colors hover:text-accent';
const HEADING = 'mb-3 text-xs font-semibold uppercase tracking-wider text-ink-faint';
</script>

<template>
  <footer class="mt-12 border-t border-line">
    <div
      class="mx-auto grid max-w-7xl gap-x-8 gap-y-8 px-4 py-8 text-sm sm:grid-cols-2 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,1fr)]"
      :class="OTHER_PROJECTS.length ? 'xl:grid-cols-[2fr_3fr_1fr_1fr]' : ''"
    >
      <section aria-labelledby="footer-about" class="max-w-sm">
        <h2 id="footer-about" :class="HEADING">About</h2>
        <p class="text-ink-muted">
          AlgoViz runs real algorithms on real data and shows you every step. It is free, needs no
          account, and its code is open to read.
        </p>
        <RouterLink to="/about" class="mt-3 inline-block font-semibold text-accent hover:underline"
          >More about AlgoViz</RouterLink
        >
      </section>

      <nav aria-labelledby="footer-explore">
        <h2 id="footer-explore" :class="HEADING">Explore</h2>
        <ul class="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="route in navRoutes" :key="route.path">
            <RouterLink :to="route.path" :class="LINK">{{ route.meta?.label }}</RouterLink>
          </li>
          <li><RouterLink to="/cheat-sheet" :class="LINK">Big O cheat sheet</RouterLink></li>
        </ul>
      </nav>

      <section aria-labelledby="footer-contact">
        <h2 id="footer-contact" :class="HEADING">Contact</h2>
        <ul class="space-y-2">
          <li><a :href="REPO_URL" :class="LINK">Source code</a></li>
          <li><a :href="CONTACT_URL" :class="LINK">Ask or report a problem</a></li>
          <li v-for="link in CONTACT_LINKS" :key="link.href">
            <a :href="link.href" :class="LINK">{{ link.label }}</a>
          </li>
        </ul>
      </section>

      <section v-if="OTHER_PROJECTS.length" aria-labelledby="footer-projects">
        <h2 id="footer-projects" :class="HEADING">Other projects</h2>
        <ul class="space-y-2">
          <li v-for="link in OTHER_PROJECTS" :key="link.href">
            <a :href="link.href" :class="LINK">{{ link.label }}</a>
            <span v-if="link.note" class="block text-xs text-ink-faint">{{ link.note }}</span>
          </li>
        </ul>
      </section>
    </div>
  </footer>
</template>
