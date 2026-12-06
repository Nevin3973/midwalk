import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HOME_SEO, SEO_PAGES } from '../src/pages/seoPagesData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const baseHtmlPath = path.join(distDir, 'index.html');

const rawBaseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
const BASE_URL = (process.env.SITE_URL || process.env.URL || 'https://midwalk.in').replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Normalize homepage dist/index.html to use BASE_URL consistently for canonical, OG/Twitter images, and JSON-LD
const homeHtml = rawBaseHtml.replaceAll('https://midwalk.in', BASE_URL);
fs.writeFileSync(baseHtmlPath, homeHtml, 'utf8');

function buildRouteHtml(html, page) {
  const canonicalUrl = `${BASE_URL}${page.path}`;
  const title = escapeHtml(page.seoTitle);
  const desc = escapeHtml(page.seoDescription);
  const image = `${BASE_URL}${page.heroImage || '/instagram/midwalk_van_clean.jpg'}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.h1,
        description: page.seoDescription,
        areaServed: page.areaName || page.defaultCity,
        provider: {
          '@type': 'AdvertisingAgency',
          name: 'Midwalk Advertising',
          telephone: '+919061259745',
          url: BASE_URL,
          sameAs: ['https://www.instagram.com/midwalk_advertising/'],
        },
        url: canonicalUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          ...(page.parentCrumb
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: page.parentCrumb.label,
                  item: `${BASE_URL}${page.parentCrumb.to}`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: page.breadcrumb,
                  item: canonicalUrl,
                },
              ]
            : [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: page.breadcrumb,
                  item: canonicalUrl,
                },
              ]),
        ],
      },
    ],
  };

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  out = out.replace(/<meta name="title" content="[^"]*"\s*\/?>/, `<meta name="title" content="${title}" />`);
  out = out.replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`);
  out = out.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  out = out.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  out = out.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`);
  out = out.replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  out = out.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`);
  out = out.replace(/<meta property="twitter:title" content="[^"]*"\s*\/?>/, `<meta property="twitter:title" content="${title}" />`);
  out = out.replace(/<meta property="twitter:description" content="[^"]*"\s*\/?>/, `<meta property="twitter:description" content="${desc}" />`);
  out = out.replace(/<meta property="twitter:image" content="[^"]*"\s*\/?>/, `<meta property="twitter:image" content="${image}" />`);
  out = out.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n    </script>`
  );

  return out;
}

// Write flat HTML files (e.g. dist/kozhikode.html) so clean URLs (/kozhikode) serve 200 OK without trailing-slash redirects
const allRoutes = Object.values(SEO_PAGES);
for (const page of allRoutes) {
  const slug = page.path.replace(/^\/+/, '');
  fs.writeFileSync(path.join(distDir, `${slug}.html`), buildRouteHtml(homeHtml, page), 'utf8');
}

// Generate sitemap.xml and robots.txt matching BASE_URL
const sitemapUrls = [
  { loc: `${BASE_URL}${HOME_SEO.path}`, priority: '1.0', changefreq: 'weekly' },
  ...allRoutes.map((p) => ({
    loc: `${BASE_URL}${p.path}`,
    priority: p.parentCrumb ? '0.8' : '0.9',
    changefreq: 'monthly',
  })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Pre-rendered ${allRoutes.length} flat SEO HTML pages for ${BASE_URL} and updated sitemap.xml (${sitemapUrls.length} URLs).`);
