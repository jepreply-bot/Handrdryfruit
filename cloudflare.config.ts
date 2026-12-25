import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'hr-dry-fruits',
    compatibilityDate: '2026-12-17',
    entrypoint: './src/worker.ts',
    assets: {
      runWorkerFirst: true,
    },
  },
})
