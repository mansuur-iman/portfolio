import { onRequestPost } from '../functions/api/contact.js'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/contact' && request.method === 'POST') return onRequestPost({ request, env })
    return env.ASSETS.fetch(request)
  },
}
