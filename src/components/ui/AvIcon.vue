<script setup lang="ts">
// The app's transport and action glyphs. These paths used to be pasted inline
// into eight control panels, which is why the same Reset arrow existed eight
// times. Decorative by definition: the button around an icon carries the name.
export type IconName =
  | 'play'
  | 'pause'
  | 'reset'
  | 'back'
  | 'forward'
  | 'end'
  | 'shuffle'
  | 'trash';

defineProps<{ name: IconName }>();

const FILLED: Partial<Record<IconName, string>> = {
  play: 'M8 5v14l11-7z',
  pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
  back: 'M18 5v14l-9-7zM5 5h2v14H5z',
  forward: 'M6 5v14l9-7zM17 5h2v14h-2z',
  end: 'M4 5v14l7-7zM11 5v14l7-7zM18 5h2v14h-2z',
};

const STROKED: Partial<Record<IconName, string>> = {
  reset: 'M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8M3 3v5h5',
  shuffle: 'M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16',
  trash:
    'M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m2 0-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6',
};
</script>

<template>
  <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" aria-hidden="true">
    <path v-if="FILLED[name]" :d="FILLED[name]" fill="currentColor" />
    <path
      v-else
      :d="STROKED[name]"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
