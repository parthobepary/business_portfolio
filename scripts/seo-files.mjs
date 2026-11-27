/**
 * Writes public/robots.txt and public/sitemap.xml from the deploy URL so the
 * absolute URLs can never drift from the meta tags.
 *
 * Runs automatically before `npm run build` / `npm run generate`.
 * Set the URL with NUXT_PUBLIC_SITE_URL (Vercel / Netlify / CF Pages env var).
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const DEFAULT_URL = 'https://businesspartho.vercel.app'

const raw = (process.env.NUXT_PUBLIC_SITE_URL || DEFAULT_URL).trim()
const url = raw.endsWith('/') ? raw.slice(0, -1) : raw
const today = new Date().toISOString().slice(0, 10)

mkdirSync(resolve(root, 'public'), { recursive: true })

writeFileSync(
  resolve(root, 'public/robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${url}/sitemap.xml
`,
)

writeFileSync(
  resolve(root, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
)

console.log(`[seo] robots.txt + sitemap.xml written for ${url}`)
