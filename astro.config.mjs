import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://uniform.shop',
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    build: {
      cssMinify: true,
    },
  },
});
