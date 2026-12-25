import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

function resolveSiteUrl() {
  const candidates = [process.env.SITE_URL, process.env.VITE_SITE_URL]
  for (const raw of candidates) {
    const trimmed = raw?.trim()
    if (!trimmed) continue
    try {
      const parsed = new URL(trimmed)
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin
      }
    } catch {
      // Ignore invalid env value and fall through
    }
  }
  return 'https://hrdryfruits.com'
}

// Pages are explicitly prerendered (`export const prerender = true`), while
// `output: 'server'` ensures @astrojs/cloudflare bundles `src/worker.ts` so the
// hostname-level 301 redirect runs before static assets are served.
// Keep `astro dev` pure Node-based so it runs cleanly in sandboxes where workerd cannot execute.
const isDevOrPreview = process.argv.includes('dev') || process.argv.includes('preview')

export default defineConfig({
  site: resolveSiteUrl(),
  output: 'server',
  trailingSlash: 'always',
  session: false,
  ...(isDevOrPreview
    ? {}
    : {
        adapter: cloudflare({
          imageService: 'passthrough',
          prerenderEnvironment: 'node',
          types: { includeRuntime: false },
        }),
      }),
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: parseInt(process.env.PORT || '3000', 10),
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: true,
    },
  },
  security: {
    checkOrigin: true,
  },
})
