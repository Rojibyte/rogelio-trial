// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL (or let Vercel provide its production URL) so canonical and
// Open Graph URLs are absolute. Without it the tags fall back to the request URL.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : undefined);

export default defineConfig({
  site,
  compressHTML: true,
  build: { inlineStylesheets: 'always' },
});
