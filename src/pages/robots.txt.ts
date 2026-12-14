// ─────────────────────────────────────────────────────────────
// Le fichier robots.txt, lu par les moteurs de recherche.
// Il autorise tout le site et indique où trouver le plan du site.
// Il est fabriqué ici (et pas dans public/) pour contenir la vraie adresse du site.
// ─────────────────────────────────────────────────────────────
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const planDuSite = new URL('sitemap-index.xml', site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${planDuSite}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
