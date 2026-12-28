/**
 * Facts about the site itself, as plain data. The app and the build both read
 * this file, so it must not import anything that needs a browser or `@/`.
 */

export const SITE_NAME = 'AlgoViz';

export const REPO_URL = 'https://github.com/jatin389/algoviz';

/** Where a bug report or a question goes. */
export const CONTACT_URL = `${REPO_URL}/issues`;

export interface SiteLink {
  label: string;
  href: string;
  /** One short line, shown under the label. */
  note?: string;
}

/**
 * More ways to get in touch, such as a personal site or a LinkedIn page. Each
 * entry shows in the footer and on the About page. Empty means only GitHub
 * shows.
 */
export const CONTACT_LINKS: readonly SiteLink[] = [];

/** Other projects to point people to. The footer column appears with the first entry. */
export const OTHER_PROJECTS: readonly SiteLink[] = [];
