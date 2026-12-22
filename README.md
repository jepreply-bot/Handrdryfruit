# H&R Dry Fruits — Astro Website

Static, SEO-friendly storefront for **H&R Dry Fruits** (Garden, Karachi), built with **Astro 7**, **Tailwind CSS v4**, and configured for **Cloudflare Workers** (`@astrojs/cloudflare` + `cf`).

## Project Structure

- `astro.config.mjs` — Astro configuration (Cloudflare adapter on build, sitemap, Tailwind v4)
- `public/images/` — Original realistic WebP product photography (preserved as-is)
- `public/_headers` — Edge caching and security headers for Cloudflare
- `src/data/site.ts` — Business details, navigation, FAQs, trust items, and helpers
- `src/data/products.ts` — Product catalog, pack sizes, prices, image metadata, and Schema.org helper
- `src/layouts/BaseLayout.astro` — HTML5 shell, SEO metadata, Open Graph, Twitter/X cards, fonts, JSON-LD
- `src/components/` — Reusable Astro components (`Header`, `Footer`, `Logo`, `Icon`, `OrderLink`, `ProductCard`, `ProductOrder`, `RelatedProducts`, `SectionHeading`, `PhoneNumbers`, `WhatsAppFloat`, `StructuredData`)
- `src/pages/index.astro` — Storefront home page
- `src/pages/products/[slug].astro` — Statically generated detail page for all 12 products
- `src/pages/robots.txt.ts` — Generated `robots.txt` pointing to `sitemap-index.xml`
- `src/pages/404.astro` — Branded 404 page (`noindex`)

## Environment Variables

Copy `.env.example` to `.env` (or configure in Cloudflare):

```bash
SITE_URL=https://your-production-domain.com
```

`SITE_URL` is used at build time for canonical URLs, Open Graph URLs, JSON-LD structured data, `robots.txt`, and `sitemap-index.xml`.

## Local Development

```bash
npm install
npm run dev       # Starts dev server at http://0.0.0.0:3000
npm run build     # Builds static site + sitemap into .cloudflare/output/
npm run preview   # Previews the built site locally
```

## Deploy to Cloudflare Workers

### Option A: Connect GitHub Repository in Cloudflare Dashboard

1. Push this repository to GitHub.
2. In the **Cloudflare Dashboard**, go to **Workers & Pages** → **Create** → **Import a repository**.
3. Select your GitHub repository and configure:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx cf deploy --prebuilt`
   - **Environment variables**: Add `SITE_URL` with your production domain (e.g. `https://handrdryfruits.com`, no trailing slash).
   - **Node.js version**: Node 22.23.4+ (Astro 7 requirement).
4. Click **Save and Deploy**. Every push to your main branch will automatically rebuild and deploy.

### Option B: Deploy from CLI

```bash
npx cf login
SITE_URL=https://your-production-domain.com npm run deploy
```

If you later add SSR routes or custom bindings (KV, D1, R2), create a `cloudflare.config.ts` using `cf/config`:

```ts
import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'hr-dry-fruits',
    compatibilityDate: '2026-12-17',
    env: {
      ASSETS: bindings.assets(),
    },
  },
})
```

## Notes

- Product photography is served directly from `public/images/` as WebP with `imageService: 'passthrough'` so existing images are preserved with zero alteration.
- No React runtime or client-side framework is shipped; lightweight vanilla JS handles the mobile menu, pack-size selector, and related-products carousel.
- `astro.config.mjs` sets `session: false` so no unnecessary Cloudflare KV `SESSION` binding is created for this static storefront, and enables `@astrojs/cloudflare` on `build` while keeping `dev`/`preview` pure Node-based.
