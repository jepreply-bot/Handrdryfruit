import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { loadEnv } from 'vite'
import App, { productPages } from '../node_modules/.cache/hr-ssr/App.js'

const configured = loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_URL?.trim()
const url = configured && new URL(configured)
if (url && (!['https:', 'http:'].includes(url.protocol) || ![url.origin, `${url.origin}/`].includes(configured))) {
  throw new Error('VITE_SITE_URL must be an http(s) origin, with no path or query.')
}
const origin = url ? url.origin : ''
const template = await readFile('dist/index.html', 'utf8')
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

for (const page of [{ path: '/', image: '/images/mixed-nuts.webp' }, ...productPages]) {
  const canonical = `${origin}${page.path}`
  let html = template
    .replace('rel="canonical" href="#"', `rel="canonical" href="${canonical}"`)
    .replace('property="og:url" content="#"', `property="og:url" content="${canonical}"`)
    .replace(/(property="og:image" content=")[^"]+/, (_, prefix) => `${prefix}${origin}${page.image}`)
  if (page.title) {
    html = html
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(page.title)}</title>`)
      .replace(/(name="description" content=")[^"]+/, (_, prefix) => `${prefix}${escape(page.description)}`)
      .replace(/(property="og:description" content=")[^"]+/, (_, prefix) => `${prefix}${escape(page.description)}`)
      .replace(/(property="og:title" content=")[^"]+/, (_, prefix) => `${prefix}${escape(page.title)}`)
      .replace(/(property="og:image:alt" content=")[^"]+/, (_, prefix) => `${prefix}${escape(page.alt)}`)
  }
  html = html.replace('<div id="root"></div>', () => `<div id="root" data-page="${page.path}">${renderToString(createElement(App, { pathname: page.path }))}</div>`)
  const directory = `dist${page.path}`
  await mkdir(directory, { recursive: true })
  await writeFile(`${directory}/index.html`, html)
}

const sitemapOrigin = origin || 'https://hr-dry-fruits.example'
const entries = ['/', ...productPages.map(({ path }) => path)]
  .map((path) => `  <url><loc>${escape(sitemapOrigin + path)}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`)
