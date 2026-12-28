import { createWebHistory } from 'vue-router';
import type { RouterHistory } from 'vue-router';

/**
 * Real page addresses, with a run's settings after the `#`.
 *
 *   /sorting/#algo=quick&seed=42
 *
 * The page is part of the real address because a search engine ignores
 * everything after a `#`: while the page was in there too, the whole site was
 * one page to it.
 *
 * The settings stay after the `#` because that part never leaves the browser. A
 * sandbox link carries a whole program, which can be longer than a server
 * accepts in an address, and nobody's code or data should reach a server's logs
 * because they reloaded.
 *
 * The router itself knows none of this. It sees `/sorting?algo=quick&seed=42`,
 * so `route.query` and every composable that reads it are unchanged.
 */

/** What the address bar shows -> what the router sees. */
export function toRouterLocation(address: string): string {
  const at = address.indexOf('#');
  if (at === -1) return address;
  const hash = address.slice(at + 1);

  // `/#/sorting?algo=quick`: a link from before pages had their own address.
  // Those are in people's posts and iframes, so they must keep opening the
  // same run. `//` is folded because a browser would read it as another host.
  if (hash.startsWith('/')) return hash.replace(/^\/+/, '/');

  if (!hash.includes('=')) return address;

  // `/sorting/?seed=1` is a reasonable thing to type by hand, so it works too.
  // The `#` half goes first because the first of two equal keys wins.
  const [path, search] = address.slice(0, at).split('?');
  return `${path}?${hash}${search ? `&${search}` : ''}`;
}

/** What the router asks for -> what the address bar shows. */
export function toAddress(location: string): string {
  const [beforeHash, hash] = location.split('#');
  const [path, query] = beforeHash.split('?');
  // The host serves `sorting/index.html`. Without the slash it answers with a
  // redirect first.
  const folder = path.endsWith('/') ? path : `${path}/`;
  if (query) return `${folder}#${query}`;
  return hash ? `${folder}#${hash}` : folder;
}

export function createSiteHistory(base?: string): RouterHistory {
  const web = createWebHistory(base);
  return {
    base: web.base,
    get location() {
      return toRouterLocation(web.location);
    },
    get state() {
      return web.state;
    },
    push: (to, data) => web.push(toAddress(to), data),
    replace: (to, data) => web.replace(toAddress(to), data),
    go: (delta, triggerListeners) => web.go(delta, triggerListeners),
    listen: (callback) =>
      web.listen((to, from, info) => callback(toRouterLocation(to), toRouterLocation(from), info)),
    createHref: (location) => web.createHref(toAddress(location)),
    destroy: () => web.destroy(),
  };
}
