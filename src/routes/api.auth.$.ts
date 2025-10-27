import { reactStartHandler } from '@/lib/server-auth-utils'
import { createServerFileRoute } from '@tanstack/react-start/server'

function withLocalForwardedHeaders(req: Request) {
  const url = new URL(req.url)
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    const h = new Headers(req.headers)
    // Fuerza a HTTP en local
    h.set('X-Forwarded-Proto', 'http')
    h.set('X-Forwarded-Host', url.host)
    h.set('Host', url.host)
    return new Request(req, { headers: h })
  }
  return req
}

export const ServerRoute = createServerFileRoute('/api/auth/$').methods({
  GET: ({ request }) => reactStartHandler(withLocalForwardedHeaders(request)),
  POST: ({ request }) => reactStartHandler(withLocalForwardedHeaders(request)),
})

// export const ServerRoute = createServerFileRoute('/api/auth/$').methods({
//   GET: ({ request }) => {
//     return reactStartHandler(request)
//   },
//   POST: ({ request }) => {
//     // console.debug('auth-apiiii',{request})
//     return reactStartHandler(request)
//   },
// })