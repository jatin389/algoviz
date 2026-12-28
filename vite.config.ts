import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { sitePages } from './build/sitePages';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  // The live site's own domain, once there is one. Unset, it lives on github.io.
  const customDomain = process.env.CUSTOM_DOMAIN || undefined;
  // GitHub Pages serves project sites from /<repo-name>/, so asset URLs must
  // be rooted there in production. Keep dev server at '/' for local work.
  // Branch previews live at /<repo-name>/preview/<branch>/ instead, so CI
  // overrides the path via VITE_BASE_PATH; the default covers local builds.
  const base = command === 'build' ? (process.env.VITE_BASE_PATH ?? '/algoviz/') : '/';
  const siteUrl = customDomain
    ? `https://${customDomain}/`
    : (process.env.SITE_URL ?? 'https://jatin389.github.io/algoviz/');

  return {
    base,
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    plugins: [vue(), sitePages({ siteUrl, base, customDomain })],
    resolve: {
      // Mirrors "paths" in tsconfig.app.json. Extensionless '@/...' imports
      // resolve identically before and after a file flips from .js to .ts,
      // which is what makes the incremental migration safe.
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
  };
});
