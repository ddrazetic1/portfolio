// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // The live address; it enables canonical and hreflang links and absolute og:image URLs.
  // Change it here if the site moves to a custom domain.
  site: 'https://portfolio-tawny-beta-28.vercel.app',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'hr'],
    routing: { prefixDefaultLocale: false },
  },
});
