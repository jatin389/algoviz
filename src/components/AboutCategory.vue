<script setup lang="ts">
import type { SitePage } from '@/site/pages';

/**
 * The plain-words introduction under each visualizer.
 *
 * It sits below the tool rather than above it, so someone who came to press Run
 * is not made to scroll past it, and someone who arrived from a search still
 * finds the page explaining itself.
 */
defineProps<{ page: SitePage }>();
</script>

<template>
  <section class="mt-10 max-w-3xl" aria-labelledby="about-category">
    <h2 id="about-category" class="font-display text-xl font-bold text-ink">
      {{ page.heading }}
    </h2>
    <p v-for="text in page.about" :key="text" class="mt-3 text-base text-ink-muted">{{ text }}</p>
  </section>
</template>
