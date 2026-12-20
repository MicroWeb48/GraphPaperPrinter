// src/pages/sitemap.xml.ts - Dynamic Multi-Language XML Sitemap with Full Hreflang Alternates & XSL Styling
import type { APIRoute } from 'astro';
import { locales, defaultLang, type Lang } from '../i18n/ui';
import { PRESETS } from '../lib/presets';

const SITE_URL = 'https://graph-paper-printer.com';
// Update this date only when page content meaningfully changes
const LAST_MODIFIED = '2026-12-20';

const CORE_PATHS = [
  { path: '', changefreq: 'weekly', priority: '1.0' },
  ...PRESETS.map(p => ({
    path: `grid/${p.slug}`,
    changefreq: 'weekly',
    priority: ['5mm-graph-paper', 'quarter-inch-quad', 'tenth-inch-engineering'].includes(p.slug) ? '0.9' : '0.8'
  })),
  { path: 'about-us', changefreq: 'monthly', priority: '0.5' },
  { path: 'contact-us', changefreq: 'monthly', priority: '0.5' },
  { path: 'privacy-policy', changefreq: 'monthly', priority: '0.5' },
  { path: 'terms-and-conditions', changefreq: 'monthly', priority: '0.5' }
];

function getUrl(path: string, lang: Lang): string {
  const cleanPath = path.replace(/^\/+|\/+$/g, '');
  if (lang === defaultLang) {
    return cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`;
  }
  return cleanPath ? `${SITE_URL}/${lang}/${cleanPath}/` : `${SITE_URL}/${lang}/`;
}

export const GET: APIRoute = async () => {
  const urlEntries: string[] = [];

  for (const item of CORE_PATHS) {
    for (const lang of locales) {
      const pageLoc = getUrl(item.path, lang);

      // Generate alternate hreflang links for this entry
      const alternateLinks = locales.map(altLang => {
        const altHref = getUrl(item.path, altLang);
        return `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altHref}" />`;
      });
      // x-default link points to default (English) version
      const xDefaultHref = getUrl(item.path, defaultLang);
      alternateLinks.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefaultHref}" />`);

      urlEntries.push(`  <url>
    <loc>${pageLoc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
${alternateLinks.join('\n')}
  </url>`);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;

  return new Response(sitemapXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
