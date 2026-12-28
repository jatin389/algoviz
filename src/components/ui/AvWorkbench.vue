<script setup lang="ts">
/**
 * AvWorkbench — the one page shape every category shares.
 *
 * The picture and the button that starts it have to be on screen together.
 * Every view used to hand-roll a two-column grid in which the chart stretched
 * to the height of the settings column beside it, so on a laptop the bars ran
 * past the bottom of the screen and Run sat below the fold; stacked on a phone,
 * the chart came last, after every setting.
 *
 * Five slots, in reading order: the picture (`stage`), its `transport`, the
 * numbers (`readout`), what you can change (`setup`), and what explains it
 * (`details`). From `lg` up, `setup` sits in a column on the left and the rest
 * stack on the right. Below that it is one column in exactly this order, with
 * the transport pinned while you scroll, so changing a setting and pressing Run
 * never means scrolling back.
 *
 * The right-hand wrapper is `display: contents` on small screens. That makes all
 * five blocks siblings in one flex column, which is what lets `setup` sit
 * between `readout` and `details`, and gives the sticky transport the whole page
 * to travel in rather than just its own column.
 */
withDefaults(
  defineProps<{
    /** A wider settings column, for a view whose settings are a code editor. */
    wideSetup?: boolean;
    /**
     * On a phone, put the settings straight after the picture. For a structure
     * you change by hand they are not settings at all, they are the way in.
     */
    setupFirst?: boolean;
  }>(),
  { wideSetup: false, setupFirst: false },
);
</script>

<template>
  <div
    class="flex flex-col gap-4 lg:grid lg:items-start"
    :class="
      wideSetup
        ? 'lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)]'
        : 'lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]'
    "
  >
    <div class="contents lg:col-start-2 lg:row-start-1 lg:flex lg:min-w-0 lg:flex-col lg:gap-4">
      <div class="order-1 min-w-0"><slot name="stage" /></div>
      <div
        v-if="$slots.transport"
        class="sticky bottom-2 top-2 z-20 order-2 min-w-0 lg:static lg:z-auto"
      >
        <slot name="transport" />
      </div>
      <div v-if="$slots.readout" class="min-w-0" :class="setupFirst ? 'order-4' : 'order-3'">
        <slot name="readout" />
      </div>
      <div v-if="$slots.details" class="order-5 flex min-w-0 flex-col gap-4">
        <slot name="details" />
      </div>
    </div>

    <div
      class="flex min-w-0 flex-col gap-4 lg:col-start-1 lg:row-start-1"
      :class="setupFirst ? 'order-3' : 'order-4'"
    >
      <slot name="setup" />
    </div>
  </div>
</template>
