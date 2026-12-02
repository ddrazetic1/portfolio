// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain before deploying; it enables canonical and hreflang links.
  // site: 'https://danijeldrazetic.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hr'],
    routing: { prefixDefaultLocale: false },
  },
});
