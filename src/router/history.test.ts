// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { createRouter } from 'vue-router';
import type { Router } from 'vue-router';
import { createSiteHistory, toAddress, toRouterLocation } from './history';

const Page = { render: () => null };
const routes = [
  { path: '/', component: Page },
  { path: '/sorting', name: 'sorting', component: Page },
  { path: '/embed/:category', component: Page },
];

let router: Router | null = null;

/** Opens `address` the way a browser would, under the production base path. */
async function open(address: string) {
  window.history.replaceState(null, '', address);
  router = createRouter({ history: createSiteHistory('/algoviz/'), routes });
  await router.push(router.options.history.location);
  return router.currentRoute.value;
}

const address = () => window.location.pathname + window.location.search + window.location.hash;

afterEach(() => {
  router?.options.history.destroy();
  router = null;
});

describe('addresses', () => {
  it('round-trips a location, keeping encoded characters encoded', () => {
    const location = '/sandbox/?src=a%26b%3D%23c&size=9';
    expect(toAddress(location)).toBe('/sandbox/#src=a%26b%3D%23c&size=9');
    expect(toRouterLocation(toAddress(location))).toBe(location);
  });

  it('leaves an ordinary in-page anchor alone', () => {
    expect(toRouterLocation('/about/#contact')).toBe('/about/#contact');
    expect(toAddress('/about#contact')).toBe('/about/#contact');
  });

  it('never turns an old link into another host', () => {
    expect(toRouterLocation('/#//evil.example/x')).toBe('/evil.example/x');
  });
});

describe('opening a link', () => {
  it('reads the settings after the #', async () => {
    const route = await open('/algoviz/sorting/#algo=quick&seed=42');
    expect(route.name).toBe('sorting');
    expect(route.query).toEqual({ algo: 'quick', seed: '42' });
  });

  it('still opens a link from before pages had addresses, and tidies it', async () => {
    const route = await open('/algoviz/#/sorting?algo=quick&seed=42');
    expect(route.name).toBe('sorting');
    expect(route.query).toEqual({ algo: 'quick', seed: '42' });
    expect(address()).toBe('/algoviz/sorting/#algo=quick&seed=42');
  });

  it('still opens an old embed, with a value that contains & and #', async () => {
    const route = await open('/algoviz/#/embed/sandbox?src=a%26b%23c&brand=0');
    expect(route.params.category).toBe('sandbox');
    expect(route.query).toEqual({ src: 'a&b#c', brand: '0' });
  });

  it('accepts settings typed as an ordinary query', async () => {
    const route = await open('/algoviz/sorting/?algo=merge&seed=1#seed=2');
    expect(route.query.algo).toBe('merge');
    expect([route.query.seed].flat()[0]).toBe('2');
  });

  it('keeps settings out of what a server would see', async () => {
    await open('/algoviz/sorting/');
    await router!.replace({ query: { seed: '7' } });
    expect(window.location.search).toBe('');
    expect(address()).toBe('/algoviz/sorting/#seed=7');
  });

  it('builds hrefs that work on their own', async () => {
    await open('/algoviz/');
    expect(router!.resolve({ name: 'sorting', query: { algo: 'heap' } }).href).toBe(
      '/algoviz/sorting/#algo=heap',
    );
    expect(router!.resolve('/').href).toBe('/algoviz/');
  });
});
