import type { APIRoute } from 'astro'

export const prerender = true

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || 'https://handr.dryfruit.workers.dev').replace(/\/+$/, '')
  const body = `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap-index.xml\n`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
