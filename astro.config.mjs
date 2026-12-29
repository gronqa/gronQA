import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gronka.pl',
  build: { assets: 'assets', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
