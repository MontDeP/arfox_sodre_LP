// @ts-check
import { defineConfig } from 'astro/config';

// Domínio usado em canonical e Open Graph. Na Vercel vem do próprio ambiente.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'http://localhost:4321'),
  devToolbar: { enabled: false },
});
