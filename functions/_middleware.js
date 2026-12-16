import { setRelationAssets } from './_lib/relations-loader.js'

const UMAMI_ID = 'a2b9d8bc-8432-479e-9c6c-e7537194aa51'
const UMAMI_SCRIPT = `<script defer src="https://cloud.umami.is/script.js" data-website-id="${UMAMI_ID}"></script>`
const CONTROL_SCRIPT = '<script defer src="/umami-control.js"></script>'
const SEO_HTML_CACHE_TTL = 900
const SEO_HTML_PATH = /^\/(?:cs|de|en|es|fr|it|nl)\/places\/.+/

function withHtmlBody(body, response, cacheStatus) {
  const headers = new Headers(response.headers)
  // Keep the existing browser revalidation policy for every HTML response.
  headers.set('cache-control', 'no-store, no-cache, must-revalidate, max-age=0')
  headers.set('pragma', 'no-cache')
  headers.set('expires', '0')
  if (cacheStatus) headers.set('x-ee-html-cache', cacheStatus)
  headers.delete('content-length')
  headers.delete('content-encoding')
  headers.delete('etag')
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

function cacheableCopy(response) {
  const headers = new Headers(response.headers)
  headers.set('cache-control', `public, max-age=0, s-maxage=${SEO_HTML_CACHE_TTL}`)
  headers.delete('pragma')
  headers.delete('expires')
  headers.delete('set-cookie')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

export async function onRequest(context) {
  const request = context.request
  const url = new URL(request.url)
  const isPublicSeoGet = request.method === 'GET'
    && SEO_HTML_PATH.test(url.pathname)
    && !request.headers.has('authorization')
    && !request.headers.has('cookie')

  // Cache only anonymous, public, localized SEO HTML. The query string stays
  // in the key so no query-dependent response can collide with another URL.
  let cache
  let cacheKey
  let cacheStatus = isPublicSeoGet ? 'BYPASS' : null
  if (isPublicSeoGet && typeof caches !== 'undefined') {
    try {
      cache = caches.default
      if (cache && typeof cache.match === 'function') {
        cacheKey = new Request(url.href, { method: 'GET' })
        const cached = await cache.match(cacheKey)
        if (cached) return withHtmlBody(cached.body, cached, 'HIT')
        cacheStatus = 'MISS'
      } else {
        cache = null
      }
    } catch {
      // A cache failure must never make the page unavailable.
      cache = null
      cacheKey = null
    }
  }

  // Bind Pages static assets before downstream route handlers load destination relation shards.
  if (context.env?.ASSETS) setRelationAssets(context.env.ASSETS)
  const response = await context.next()
  const contentType = response.headers.get('content-type') || ''

  if (!response.ok || !contentType.toLowerCase().includes('text/html')) {
    return response
  }

  let html = await response.text()
  const headEnd = html.search(/<\/head\s*>/i)
  if (headEnd < 0) return withHtmlBody(html, response, cacheStatus)

  const hasUmami = html.includes(`data-website-id="${UMAMI_ID}"`)
  const hasControl = html.includes('src="/umami-control.js"')
  let additions = ''

  // Load the preference helper before Umami's deferred tracker.
  if (!hasControl) additions += CONTROL_SCRIPT
  if (!hasUmami) additions += UMAMI_SCRIPT

  if (additions) html = html.slice(0, headEnd) + additions + html.slice(headEnd)
  const output = withHtmlBody(html, response, cacheStatus)

  if (cache && cacheKey && typeof cache.put === 'function' && !response.headers.has('set-cookie')) {
    try {
      const stored = cacheableCopy(output.clone())
      const write = cache.put(cacheKey, stored).catch(() => {})
      if (typeof context.waitUntil === 'function') context.waitUntil(write)
      else await write
    } catch {
      // Caching is an optimization; the uncached response remains authoritative.
    }
  }

  return output
}
