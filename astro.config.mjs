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
  return 'https://handr.dryfruit.workers.dev'
}

// This site is 100% static (no SSR routes or Cloudflare runtime bindings).
// Attaching @astrojs/cloudflare on build generates Cloudflare Workers Static Assets
// output (.cloudflare/output/), while keeping `astro dev` pure Node-based so it runs
// cleanly in sandboxes where workerd cannot execute.
const isDevOrPreview = process.argv.includes('dev') || process.argv.includes('preview')

export default defineConfig({
  site: resolveSiteUrl(),
  output: 'static',
  trailingSlash: 'always',
  session: false,
  ...(isDevOrPreview
    ? {}
    : {
        adapter: cloudflare({
          imageService: 'passthrough',
          prerenderEnvironment: 'node',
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
