// After `vite build`: writes one HTML file per page with its own title, description
// and share image (read by Google, LinkedIn and others without running JavaScript),
// a 404.html fallback for the single-page app, and sitemap.xml.
// The page list and texts live in src/seo.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const seo = JSON.parse(readFileSync(join(root, 'src/seo.json'), 'utf8'))
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const START = '<!-- seo:start'
const END = '<!-- seo:end -->'
if (!template.includes(START) || !template.includes(END)) {
  throw new Error('index.html has no seo:start / seo:end block')
}

const esc = (s) => s
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')

const block = (page) => {
  const url = seo.site.url + (page.path === '/' ? '/' : page.path)
  const image = seo.site.url + page.image
  const t = esc(page.title)
  const d = esc(page.description)
  return [
    `<!-- seo:start -->`,
    `<title>${t}</title>`,
    `<meta name="description" content="${d}">`,
    `<link rel="canonical" href="${url}">`,
    // An on-demand page (seo.json `hidden`) asks search engines not to index it.
    ...(page.hidden ? [`<meta name="robots" content="noindex, nofollow">`] : []),
    `<meta property="og:type" content="${page.type}">`,
    `<meta property="og:site_name" content="${esc(seo.site.name)}">`,
    `<meta property="og:title" content="${t}">`,
    `<meta property="og:description" content="${d}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:site" content="${seo.site.twitter}">`,
    `<meta name="twitter:creator" content="${seo.site.twitter}">`,
    `<meta name="twitter:title" content="${t}">`,
    `<meta name="twitter:description" content="${d}">`,
    `<meta name="twitter:image" content="${image}">`,
    END,
  ].join('\n    ')
}

const render = (page) => {
  const from = template.indexOf(START)
  const to = template.indexOf(END) + END.length
  return template.slice(0, from) + block(page) + template.slice(to)
}

for (const page of seo.pages) {
  const out = join(dist, page.file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, render(page))
  console.log('meta:', page.file)
}

// GitHub Pages serves 404.html for unknown paths; the app then routes client-side.
writeFileSync(join(dist, '404.html'), render(seo.pages[0]))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seo.pages.filter((p) => !p.hidden).map((p) => `  <url><loc>${seo.site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
console.log('meta: 404.html, sitemap.xml')
