// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://saikilabs.github.io',
  base: '/lector-RSS',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
