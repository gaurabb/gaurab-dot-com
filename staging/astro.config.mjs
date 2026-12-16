import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gaurabb.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
