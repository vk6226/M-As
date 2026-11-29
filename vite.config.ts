import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { dataMiddleware } from './server/upstreams.mjs'

const liveData = (): Plugin => ({
  name: 'aura-live-data',
  configureServer(server) {
    server.middlewares.use(dataMiddleware())
  },
  configurePreviewServer(server) {
    server.middlewares.use(dataMiddleware())
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  for (const key of ['SEC_USER_AGENT', 'NSE_HOST']) if (env[key]) process.env[key] = env[key]
  return { plugins: [react(), liveData()] }
})
