export interface SitemapRoute {
  path: string;
  priority: number;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  lastmod?: string;
}

export const staticRoutes: SitemapRoute[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/rumours-villas', priority: 0.9, changefreq: 'weekly' },
  { path: '/reflections-villas', priority: 0.9, changefreq: 'weekly' },
  { path: '/spa', priority: 0.8, changefreq: 'monthly' },
  { path: '/dining', priority: 0.8, changefreq: 'monthly' },
  { path: '/experience', priority: 0.7, changefreq: 'monthly' },
  { path: '/about-us', priority: 0.7, changefreq: 'monthly' },
  { path: '/promotions', priority: 0.8, changefreq: 'weekly' },
  { path: '/gallery', priority: 0.6, changefreq: 'monthly' },
  { path: '/reviews', priority: 0.6, changefreq: 'monthly' },
  { path: '/contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/terms-conditions', priority: 0.3, changefreq: 'yearly' },
];

export interface Villa {
  slug: string;
  [key: string]: any;
}

export interface Promotion {
  slug: string;
  category: string;
  [key: string]: any;
}

export function generateVillaRoutes(villas: Villa[]): SitemapRoute[] {
  return villas.map(villa => ({
    path: `/villas/${villa.slug}`,
    priority: 0.8,
    changefreq: 'monthly' as const,
  }));
}

export function generatePromotionRoutes(promotions: Promotion[]): SitemapRoute[] {
  return promotions.map(promo => ({
    path: `/promotions/${promo.category}/${promo.slug}`,
    priority: 0.7,
    changefreq: 'weekly' as const,
  }));
}

export function getAllRoutes(villas: Villa[], promotions: Promotion[]): SitemapRoute[] {
  return [
    ...staticRoutes,
    ...generateVillaRoutes(villas),
    ...generatePromotionRoutes(promotions),
  ];
}

export function generateSitemapXml(baseUrl: string, routes: SitemapRoute[]): string {
  const today = new Date().toISOString().split('T')[0];
  
  const urls = routes.map(route => `
  <url>
    <loc>${baseUrl}${route.path}</loc>
    <lastmod>${route.lastmod || today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}
