import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://tools.openpick.kr',
  build: {
    format: 'directory',
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
});
