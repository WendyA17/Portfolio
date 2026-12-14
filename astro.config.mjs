// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// L'adresse du site en ligne, utilisée pour le SEO (liens canoniques, sitemap, images de partage).
// Sur Vercel, elle est trouvée toute seule : ton nom de domaine si tu en as un,
// sinon ton adresse en .vercel.app. Tu peux aussi l'écrire en dur, ex. 'https://wendyasmatico.fr'.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    // Fabrique le plan du site pour Google (sitemap-index.xml), avec les deux langues
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-US' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
