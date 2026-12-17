
// @ts-check
import { defineConfig, envField } from 'astro/config';

import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

import { designFonts } from './src/designs/fonts.ts';
import { landingFonts } from './src/lib/landing/fonts.ts';

export default defineConfig({
  site: 'https://aavkar.co',

  integrations: [react()],

  adapter: vercel(),

  session: false,

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: [
    ...designFonts,
    ...landingFonts,
  ],

  env: {
    schema: {
      INVITE_API_URL: envField.string({
        context: 'server',
        access: 'public',
        default: 'http://localhost:8000/api/v1',
      }),

      EARLY_ACCESS_URL: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
        url: true,
      }),
    },
  },
});
