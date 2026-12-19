import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const SITE_ORIGIN = 'https://www.sreenexoratech.com';

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
}

function truncateAtWord(text: string, maxLen = 150): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced)
    .replace(/[.,;:\s]+$/, '')
    .replace(/\s+(?:and|or|with|for|the|a|an|to|of|in)$/i, '');
  return `${trimmed}.`;
}
function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractEntries(filePath: string, nameKey: 'title' | 'name'): Array<{ slug: string; label: string; description: string }> {
  const source = readFileSync(resolve(filePath), 'utf8');
  const blocks = source.split(/\n  \{\r?\n    id: /).slice(1);
  const results: Array<{ slug: string; label: string; description: string }> = [];

  for (const block of blocks) {
    const slugMatch = block.match(/^\s*slug:\s*'([^']+)'/m);
    const labelMatch = block.match(new RegExp(`^\\s*${nameKey}:\\s*'([^']+)'`, 'm'));
    const descMatch = block.match(/^\s*shortDescription:\s*\r?\n?\s*'([^']+)'/m);
    if (slugMatch && labelMatch && descMatch) {
      results.push({
        slug: slugMatch[1],
        label: labelMatch[1],
        description: descMatch[1],
      });
    }
  }
  return results;
}

function getStaticRoutesMeta(): RouteMeta[] {
  const baseRoutes: RouteMeta[] = [
    {
      path: 'about',
      title: 'About Nexora | Engineering Rigor & Digital Transformation',
      description:
        'Learn about Sree Nexora Tech Pvt Ltd: corporate mission, engineering philosophy, and enterprise capabilities serving Tamil Nadu and Pan-India.',
    },
    {
      path: 'our-team',
      title: 'Our Team | Leadership, Engineers & Growth Specialists | Sree Nexora Tech',
      description:
        'Meet the leadership and core team behind Sree Nexora Tech Pvt Ltd: Founder & Manager, Director & HR, developers, business development, and digital marketing.',
    },
    {
      path: 'services',
      title: 'Enterprise IT Services & Custom Software | Sree Nexora Tech',
      description:
        'Explore 10 specialized IT verticals by Sree Nexora Tech: Web Development, E-Commerce, CRM, ERP, GST Billing, Inventory, LMS, HRMS, and AI.',
    },
    {
      path: 'products',
      title: 'Enterprise Software Products & SaaS | Sree Nexora Tech',
      description:
        'Turnkey enterprise software: Nexora Billing & POS, Cloud ERP, CRM Flow, StockGrid Inventory, Workforce HRMS, and EduLMS Academy.',
    },
    {
      path: 'contact',
      title: 'Contact Us & Tamil Nadu Office | Sree Nexora Tech',
      description:
        'Connect with Sree Nexora Tech Pvt Ltd. Request a direct consultation, visit our Tamil Nadu office, or chat via WhatsApp.',
    },
    {
      path: 'book-a-call',
      title: 'Book an Executive Strategy Call | Sree Nexora Tech',
      description:
        'Schedule a free 30-minute discovery consultation with senior solutions architects at Sree Nexora Tech Pvt Ltd.',
    },
    {
      path: 'privacy-policy',
      title: 'Privacy Policy | Sree Nexora Tech Pvt Ltd',
      description:
        'Official Privacy Policy for Sree Nexora Tech Pvt Ltd detailing how we collect, protect, and handle user information.',
    },
    {
      path: 'terms-and-conditions',
      title: 'Terms and Conditions | Sree Nexora Tech Pvt Ltd',
      description:
        'Official Terms and Conditions governing access, website usage, IT services, custom software, and SaaS platforms by Sree Nexora Tech.',
    },
    {
      path: 'careers',
      title: '404 - Page Not Found | Sree Nexora Tech',
      description: 'The page you are looking for is not available right now.',
      noIndex: true,
    },
  ];

  const serviceRoutes: RouteMeta[] = extractEntries('src/data/services.ts', 'title').map((s) => ({
    path: `services/${s.slug}`,
    title: `${s.label} | Sree Nexora Tech`,
    description: truncateAtWord(s.description, 150),
  }));

  const productRoutes: RouteMeta[] = extractEntries('src/data/products.ts', 'name').map((p) => ({
    path: `products/${p.slug}`,
    title: `${p.label} | Sree Nexora Tech`,
    description: truncateAtWord(p.description, 150),
  }));

  return [...baseRoutes, ...serviceRoutes, ...productRoutes];
}

function applyRouteMeta(baseHtml: string, route: RouteMeta): string {
  const canonicalUrl = `${SITE_ORIGIN}/${route.path}`;
  const safeTitle = escapeHtmlAttr(route.title);
  const safeDesc = escapeHtmlAttr(route.description);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/(<meta\s+name="title"\s+content=")[^"]*(")/i, `$1${safeTitle}$2`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${safeDesc}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${canonicalUrl}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${canonicalUrl}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${safeTitle}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${safeDesc}$2`)
    .replace(/(<meta\s+name="twitter:url"\s+content=")[^"]*(")/i, `$1${canonicalUrl}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${safeTitle}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${safeDesc}$2`);

  if (route.noIndex) {
    html = html.replace(
      /(<meta\s+name="robots"\s+content=")[^"]*(")/i,
      '$1noindex, nofollow$2'
    );
  }

  return html;
}

/**
 * Inlines the small entry CSS bundle into dist/index.html and emits per-route
 * static HTML entrypoints so direct URL visits and crawlers receive 200 OK
 * with accurate route-level metadata even without server-side SPA rewrites.
 */
function inlineCssAndPrerenderRoutesPlugin(): Plugin {
  return {
    name: 'inline-css-and-prerender-routes',
    enforce: 'post',
    apply: 'build',
    generateBundle(_options, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || htmlAsset.type !== 'asset' || typeof htmlAsset.source !== 'string') {
        return;
      }

      let html = htmlAsset.source;
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && chunk.type === 'asset') {
          const cssHref = `/${fileName}`;
          const linkPattern = new RegExp(
            `<link[^>]+rel=["']stylesheet["'][^>]+href=["']${cssHref.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>\\s*`,
            'i'
          );
          if (linkPattern.test(html)) {
            const cssText = typeof chunk.source === 'string'
              ? chunk.source
              : Buffer.from(chunk.source).toString('utf-8');
            html = html.replace(linkPattern, `<style>${cssText}</style>\n    `);
            delete bundle[fileName];
          }
        }
      }
      htmlAsset.source = html;

      for (const route of getStaticRoutesMeta()) {
        const routeHtml = applyRouteMeta(html, route);
        this.emitFile({
          type: 'asset',
          fileName: `${route.path}/index.html`,
          source: routeHtml,
        });
      }

      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: applyRouteMeta(html, {
          path: '404',
          title: '404 - Page Not Found | Sree Nexora Tech',
          description: 'The page you are looking for is not available right now.',
          noIndex: true,
        }),
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    inlineCssAndPrerenderRoutesPlugin(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },
})
