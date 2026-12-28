<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { navRoutes } from '@/router';
import { CONTACT_LINKS, CONTACT_URL, OTHER_PROJECTS, REPO_URL } from '@/site/config';

const algorithmCount = navRoutes.reduce((total, route) => total + (route.meta?.count ?? 0), 0);

const KEYS: readonly { keys: string[]; does: string }[] = [
  { keys: ['Space'], does: 'Play or pause' },
  { keys: ['←', '→'], does: 'Step back or forward' },
  { keys: ['Shift', '←'], does: 'Back to the start' },
  { keys: ['Shift', '→'], does: 'Skip to the end' },
];

const H2 = 'font-display text-xl font-bold text-ink';
const LINK = 'font-semibold text-accent hover:underline';
</script>

<template>
  <article class="max-w-3xl space-y-10 text-base text-ink-muted">
    <header>
      <h1 class="font-display text-d-1 font-extrabold text-ink">About AlgoViz</h1>
      <p class="mt-4">
        AlgoViz shows how algorithms run, one step at a time. There are {{ algorithmCount }} of them
        across {{ navRoutes.length }} categories, and each one is the real algorithm working on real
        data, not a recorded animation.
      </p>
      <p class="mt-3">
        It is made for anyone learning how these work, and for anyone teaching them. It is free,
        there is no account, and nothing you type is sent anywhere.
      </p>
    </header>

    <section>
      <h2 :class="H2">How it works</h2>
      <p class="mt-3">
        Every algorithm is written so that it stops after each comparison, swap or visit and says
        what it just did. The page draws that moment and keeps it, which is why you can step
        backwards as easily as forwards, and why the numbers and the highlighted line of code always
        match the picture.
      </p>
    </section>

    <section>
      <h2 :class="H2">Use the keyboard</h2>
      <dl class="mt-3 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2">
        <template v-for="item in KEYS" :key="item.does">
          <dt class="flex gap-1">
            <kbd
              v-for="key in item.keys"
              :key="key"
              class="rounded-md border border-line-strong bg-surface-alt px-2 py-0.5 font-mono text-xs text-ink"
              >{{ key }}</kbd
            >
          </dt>
          <dd class="text-sm">{{ item.does }}</dd>
        </template>
      </dl>
    </section>

    <section>
      <h2 :class="H2">Share a run, or put one on your page</h2>
      <p class="mt-3">
        The address bar always holds what you are looking at: the algorithm, the data and the
        settings. Copy it and someone else opens the same run.
      </p>
      <p class="mt-3">
        Any visualizer can also go inside a blog post or a course page.
        <a :href="`${REPO_URL}/blob/main/docs/embedding.md`" :class="LINK">The embedding guide</a>
        has the code to paste.
      </p>
    </section>

    <section>
      <h2 :class="H2">Contact</h2>
      <p class="mt-3">
        Questions, ideas and bug reports are welcome on
        <a :href="CONTACT_URL" :class="LINK">the project's GitHub page</a>. The
        <a :href="REPO_URL" :class="LINK">source code</a> is there too.
      </p>
      <ul v-if="CONTACT_LINKS.length" class="mt-3 space-y-1">
        <li v-for="link in CONTACT_LINKS" :key="link.href">
          <a :href="link.href" :class="LINK">{{ link.label }}</a>
          <span v-if="link.note">: {{ link.note }}</span>
        </li>
      </ul>
    </section>

    <section v-if="OTHER_PROJECTS.length">
      <h2 :class="H2">Other projects</h2>
      <ul class="mt-3 space-y-1">
        <li v-for="link in OTHER_PROJECTS" :key="link.href">
          <a :href="link.href" :class="LINK">{{ link.label }}</a>
          <span v-if="link.note">: {{ link.note }}</span>
        </li>
      </ul>
    </section>

    <p>
      <RouterLink to="/sorting" :class="LINK">Start with sorting</RouterLink>
    </p>
  </article>
</template>
