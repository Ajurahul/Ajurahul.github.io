// Build-time prerender: turns the React app into static HTML for every route so that
// ATS crawlers, search engines and link previews see real content without running JavaScript.
// Run after `vite build` and `vite build --ssr` (see the "build" script in package.json).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-server')

const { render, metaFor, routes, notFoundRoute, absolute, ogImage, ogImageAlt, gaMeasurementId } = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Resolve the base path the template was built with (e.g. "/" or "/portfolio/") from its asset URLs.
const base = /(?:src|href)="([^"]*?)assets\//.exec(template)?.[1] ?? '/'

// Google tag (GA4). Only emitted for a real measurement ID, never for the G-xxxxxxx placeholder.
const gaId = (process.env.GA_MEASUREMENT_ID || gaMeasurementId).trim()
const gaTag = /^G-[A-Z0-9]{6,}$/.test(gaId) && !/^G-X+$/.test(gaId)
  ? [
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');</script>`,
    ].join('\n    ')
  : ''
if (!gaTag) console.warn(`Google tag skipped: "${gaId}" is not a real measurement ID (set it in src/lib/analytics.ts).`)

function headFor(meta) {
  const url = absolute(meta.path)
  const tags = [
    `<meta name="description" content="${esc(meta.description)}" />`,
    '<meta name="author" content="Aju K" />',
    `<meta name="robots" content="${meta.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${esc(url)}" />`,
    `<link rel="alternate" type="application/vnd.openxmlformats-officedocument.wordprocessingml.document" href="${base}resume/Aju_K_Resume.docx" title="Aju K – Resume (DOCX)" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Aju K" />',
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:image:alt" content="${esc(ogImageAlt)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${esc(ogImageAlt)}" />`,
    gaTag,
    ...meta.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ]
  return tags.filter(Boolean).join('\n    ')
}

async function writePage(route, outFile) {
  const meta = metaFor(route)
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace('<!--app-head-->', headFor(meta))
    .replace('<!--app-html-->', render(route))
  const target = join(dist, outFile)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
  return meta
}

const urls = []
for (const route of routes) {
  const file = route.name === 'home' ? 'index.html' : join('projects', route.id, 'index.html')
  const meta = await writePage(route, file)
  urls.push(absolute(meta.path))
}
await writePage(notFoundRoute, '404.html')

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${i === 0 ? '1.0' : '0.7'}</priority></url>`)
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await rm(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${urls.length} pages + 404.html + sitemap.xml`)
