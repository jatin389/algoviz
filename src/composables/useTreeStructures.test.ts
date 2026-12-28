// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { defineComponent, h, nextTick } from 'vue';
import { mount, flushPromises } from '@vue/test-utils';
import { createRouter, createMemoryHistory } from 'vue-router';
import type { LocationQueryRaw } from 'vue-router';
import { inOrderTraversal } from '@/algorithms/datastructures/bst';
import { useBST } from './useBST';
import { useHeap } from './useHeap';

/** Run a composable inside a component, under a real router sitting at `query`. */
async function mountWith<T>(composable: () => T, query: LocationQueryRaw = {}) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { render: () => null } }],
  });
  await router.push({ path: '/', query });
  let api!: T;
  mount(
    defineComponent({
      setup() {
        api = composable();
        return () => h('div');
      },
    }),
    { global: { plugins: [router] } },
  );
  return { api, router };
}

/** Outlast `speed`'s 250ms debounce, which the whole spec shares. */
async function settleUrl() {
  await nextTick();
  await new Promise((resolve) => setTimeout(resolve, 280));
  await flushPromises();
}

describe('useBST', () => {
  it('opens on a starter tree rather than an empty one', async () => {
    const { api } = await mountWith(useBST);
    expect(inOrderTraversal(api.tree.value)).toEqual([20, 30, 40, 50, 60, 70, 80]);
  });

  it('opens on the tree in the link, including an empty one', async () => {
    expect(inOrderTraversal((await mountWith(useBST, { vals: '5,2,9' })).api.tree.value)).toEqual([
      2, 5, 9,
    ]);
    expect((await mountWith(useBST, { vals: '' })).api.tree.value).toBeNull();
  });

  it('puts the tree in the address bar once it settles', async () => {
    const { api, router } = await mountWith(useBST);
    api.reset();
    api.insert(7);
    await settleUrl();
    expect(router.currentRoute.value.query.vals).toBe('7');
  });

  it('replaces the tree when asked for a random one', async () => {
    const { api } = await mountWith(useBST);
    api.seed(10);
    api.seed(10);
    expect(inOrderTraversal(api.tree.value)).toHaveLength(10);
  });
});

describe('useHeap', () => {
  it('re-heaps when the mode changes, so the root is the maximum', async () => {
    const { api } = await mountWith(useHeap);
    const before = [...api.heap.value].sort((a, b) => a - b);
    api.toggleMode();
    expect(api.heap.value[0]).toBe(Math.max(...before));
    api.heap.value.forEach((value, i) => {
      if (i > 0) expect(value).toBeLessThanOrEqual(api.heap.value[(i - 1) >> 1]);
    });
    expect([...api.heap.value].sort((a, b) => a - b)).toEqual(before);
  });

  it('round-trips the heap and its mode through the link', async () => {
    const { api } = await mountWith(useHeap, { vals: '9,5,1', mode: 'max' });
    expect(api.isMinHeap.value).toBe(false);
    expect(api.heap.value).toEqual([9, 5, 1]);
  });
});
