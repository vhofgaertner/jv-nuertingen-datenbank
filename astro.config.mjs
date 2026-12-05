// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// SITE und BASE_PATH setzt der GitHub-Workflow automatisch.
// Lokal (npm run dev) läuft die Seite unter http://localhost:4321/
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  integrations: [react()],
});
