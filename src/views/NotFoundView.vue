<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="mx-auto max-w-xl py-16 text-center">
    <h1 class="font-display text-d-1 font-extrabold text-ink">This page does not exist.</h1>
    <p class="mt-4 text-base text-ink-muted">
      The address may have a typo, or the page may have moved. Every visualizer is linked at the
      bottom of this page.
    </p>
    <RouterLink
      to="/"
      class="mt-6 inline-block rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
      >Go to the home page</RouterLink
    >
  </div>
</template>
