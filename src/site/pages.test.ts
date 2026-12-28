// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { navRoutes } from '@/router';
import { CATEGORY_PAGES } from './pages';

describe('category pages', () => {
  it('has an entry for every category, at the same address', () => {
    expect(Object.keys(CATEGORY_PAGES).sort()).toEqual(navRoutes.map((r) => String(r.name)).sort());
    for (const route of navRoutes) {
      expect(CATEGORY_PAGES[String(route.name)].path).toBe(route.path);
      expect(CATEGORY_PAGES[String(route.name)].about.length).toBeGreaterThan(0);
    }
  });
});
