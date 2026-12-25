import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { onRequestPost } from './functions/api/contact.js'

// Runs the Cloudflare function during `npm run dev`, so the form works locally too.
const api = env => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/contact', async (req, res, next) => {
      if (req.method !== 'POST') return next()
      req.setEncoding('utf8')
      let body = ''
      for await (const chunk of req) body += chunk
      const reply = await onRequestPost({ request: new Request('http://localhost', { method: 'POST', body }), env })
        .catch(() => Response.json({ error: 'Could not send' }, { status: 502 }))
      res.statusCode = reply.status
      res.setHeader('Content-Type', 'application/json')
      res.end(await reply.text())
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), api(loadEnv(mode, process.cwd(), ''))],
}))
