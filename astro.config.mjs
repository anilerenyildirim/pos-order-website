// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { site } from './src/site.ts';

export default defineConfig({
  site: site.brand.url,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // Gizlilik sayfası noindex — sitemap'e girmez.
      filter: (page) => !page.includes('/gizlilik'),
    }),
  ],
  build: {
    // CSS asla inline gömülmesin: _headers içindeki CSP 'unsafe-inline' istemiyor.
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
