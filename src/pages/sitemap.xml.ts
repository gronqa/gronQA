import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { paths, languages } from '../data/routes';

export const GET: APIRoute = ({ site }) => {
  const urls = languages.flatMap(lang => {
    const { home, pricing, portfolio, guide } = paths[lang];
    return [home, pricing, portfolio, guide, ...projects.map(({ slug }) => portfolio + slug + '/')];
  }).map(path => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
