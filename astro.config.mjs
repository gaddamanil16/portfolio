// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Production domain. Override with SITE_URL (Vercel env var) if it ever changes.
// It is used for RSS, sitemap and canonical URLs.
const site = process.env.SITE_URL ?? 'https://anilgaddam.me';

export default defineConfig({
  site,
  output: 'static', // fully static → deploys to Vercel with zero config
  integrations: [mdx(), sitemap()],
  // To add React/Svelte/etc. "islands" later:  npx astro add react   (or svelte, solid, vue)
  markdown: {
    shikiConfig: {
      themes: { light: 'light-plus', dark: 'dark-plus' },
      defaultColor: false, // colours are switched with CSS variables (see global.css)
    },
  },
});
