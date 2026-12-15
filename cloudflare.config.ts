import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '0dc879e629c0d1a107d822ef056eee7f',
  worker: {
    name: 'astro-blog',
    compatibilityDate: '2026-12-15',
    assets: {
      notFoundHandling: '404-page',
    },
  },
});
