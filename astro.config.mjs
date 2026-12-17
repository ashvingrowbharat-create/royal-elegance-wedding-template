// @ts-check
import { defineConfig, envField } from 'astro/config';

import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

import { designFonts } from './src/designs/fonts.ts';
import { landingFonts } from './src/lib/landing/fonts.ts';

// https://astro.build/config
// Pages are prerendered (static) by default. Pages that need live data opt out
// with `export const prerender = false` — /invite/[slug] and /preview/[slug].
export default defineConfig({
  site: 'https://aavkar.co',
  integrations: [react()],
  // Images: optimise local assets at build time; no runtime Images binding.
  // Remote media (R2 via media.aavkar.co) is resized with Cloudflare URL transforms instead.
  adapter: cloudflare({ imageService: { build: 'compile', runtime: 'passthrough' } }),
  // No logins on this site, so no sessions (avoids auto-creating a KV namespace).
  session: false,
  // Tailwind v4 runs as a Vite plugin; its entry stylesheet is only imported by
  // the wedding layouts, so existing pages keep their current (unstyled) output.
  vite: {
    plugins: [tailwindcss()],
  },
  // Self-hosted web fonts. Each design declares its own families in
  // src/designs/<category>/<key>/config/fonts.ts; src/designs/fonts.ts collects them.
  // The marketing landing page (/) has its own families in src/lib/landing/fonts.ts.
  fonts: [...designFonts, ...landingFonts],
  env: {
    schema: {
      // aavkar-api base, read at request time on the server. Set per environment
      // in wrangler.jsonc "vars" (or .dev.vars locally).
      INVITE_API_URL: envField.string({
        context: 'server',
        access: 'public',
        default: 'http://localhost:8000/api/v1',
      }),
      // Where the landing page's early-access / partner form POSTs JSON. Unset until
      // the lead endpoint exists: the form then offers WhatsApp instead of pretending
      // to submit. Public because the browser calls it directly.
      EARLY_ACCESS_URL: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
        url: true,
      }),
    },
  },
});
