import { handle } from '@astrojs/cloudflare/handler'

const OLD_HOSTNAME = 'handr.dryfruit.workers.dev'
const CANONICAL_HOST = 'hrdryfruits.com'

interface AssetsFetcher {
  fetch(input: Request | URL | string): Promise<Response>
}

interface WorkerEnv {
  ASSETS: AssetsFetcher
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void
  passThroughOnException(): void
}

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    ctx: WorkerExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url)

    if (url.hostname.toLowerCase() === OLD_HOSTNAME) {
      url.protocol = 'https:'
      url.host = CANONICAL_HOST
      return Response.redirect(url.toString(), 301)
    }

    return handle(request, env as never, ctx as never)
  },
}
