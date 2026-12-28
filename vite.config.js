import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import tailwindcss from '@tailwindcss/vite'
import { spotifyMiddleware } from './server/spotify.js'
import { contactMiddleware } from './server/contact.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const middleware = () => spotifyMiddleware(() => process.env.SPOTIFY_ACCESS_TOKEN || env.SPOTIFY_ACCESS_TOKEN)
  const contact = () => contactMiddleware(() => ({
    token: process.env.TELEGRAM_BOT_TOKEN || env.TELEGRAM_BOT_TOKEN,
    chatId: process.env.TELEGRAM_CHAT_ID || env.TELEGRAM_CHAT_ID,
  }))
  return {
    plugins: [mdx(), react(), tailwindcss(), {
      name: 'portfolio-spotify',
      configureServer(server) { server.middlewares.use(middleware()); server.middlewares.use(contact()) },
      configurePreviewServer(server) { server.middlewares.use(middleware()); server.middlewares.use(contact()) },
    }],
  }
})
