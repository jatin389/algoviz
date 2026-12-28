<script setup lang="ts">
// A collapsible "how this works" panel.
//
// Built on native <details>/<summary> rather than a v-if toggle: that gives
// keyboard operation, the correct expanded/collapsed semantics for screen
// readers, and in-page find (browsers expand a closed <details> to reveal a
// search hit) with no JS at all.
//
// `startOpen` exists because the right default differs per feature — a view
// nobody can use without reading the contract should open itself, while a
// mostly self-evident one should stay out of the way. It applies once: whatever
// the reader does next is remembered under `rememberAs`, because a guide you
// have closed should not reopen on every visit. On a phone it always starts
// closed, where an open guide is several screens of prose above the settings.

import { onMounted, ref } from 'vue';

const props = withDefaults(
  defineProps<{ title: string; rememberAs: string; summary?: string; startOpen?: boolean }>(),
  { summary: '', startOpen: false },
);

const storageKey = `algoviz-guide-${props.rememberAs}`;

function initiallyOpen(): boolean {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) return stored === 'open';
  } catch {
    // Storage unavailable: fall through to the default.
  }
  const roomy = globalThis.matchMedia?.('(min-width: 1024px)').matches ?? true;
  return props.startOpen && roomy;
}

const details = ref<HTMLDetailsElement | null>(null);
const open = initiallyOpen();

// `toggle` also fires for the initial `open` attribute, so listening starts a
// task later: only the reader's own choice is worth remembering.
let listening = false;
onMounted(() => setTimeout(() => (listening = true)));

function remember() {
  if (!listening || !details.value) return;
  try {
    localStorage.setItem(storageKey, details.value.open ? 'open' : 'closed');
  } catch {
    // Nothing to do: the guide still opens and closes, it just forgets.
  }
}
</script>

<template>
  <details ref="details" class="av-card group p-4 sm:p-5" :open="open" @toggle="remember">
    <summary
      class="flex cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"
    >
      <span class="min-w-0">
        <span class="block text-xs font-semibold uppercase tracking-wider text-ink-faint">
          {{ title }}
        </span>
        <span v-if="summary" class="mt-1 block text-sm text-ink-muted">
          {{ summary }}
        </span>
      </span>
      <span
        class="shrink-0 text-ink-faint transition-transform group-open:rotate-180"
        aria-hidden="true"
      >
        ▾
      </span>
    </summary>

    <div class="mt-4 border-t border-line pt-4 text-sm">
      <slot />
    </div>
  </details>
</template>
