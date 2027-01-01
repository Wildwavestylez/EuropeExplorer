import { setRelationAssets } from './_lib/relations-loader.js'

const UMAMI_ID = 'a2b9d8bc-8432-479e-9c6c-e7537194aa51'
const UMAMI_SCRIPT = `<script defer src="https://cloud.umami.is/script.js" data-website-id="${UMAMI_ID}"></script>`
const CONTROL_SCRIPT = '<script defer src="/umami-control.js"></script>'
const TRAVELPAYOUTS_DRIVE_SCRIPT = "<script nowprocket data-noptimize=\"1\" data-cfasync=\"false\" data-wpfc-render=\"false\" seraph-accel-crit=\"1\" data-no-defer=\"1\" data-cmp-ab=\"2\">\n  (function () {\n      var script = document.createElement(\"script\");\n      script.async = 1;\n      script.setAttribute(\"data-cmp-ab\",\"2\");\n      script.src = 'https://emrld.ltd/NjIyNzc1.js?t=622775';\n      document.head.appendChild(script);\n  })();\n</script>"
const SEO_HTML_CACHE_CONTROL = 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800'
const SEO_HTML_PATH = /^\/(?:cs|de|en|es|fr|it|nl)\/places\/.+/

function withPreviewNoIndex(response) {
  const headers = new Headers(response.headers)
  headers.set('x-robots-tag', 'noindex, nofollow')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

function withHtmlBody(body, response, cacheStatus, isPublicSeoResponse = false) {
  const headers = new Headers(response.headers)
  if (isPublicSeoResponse) {
    headers.set('cache-control', SEO_HTML_CACHE_CONTROL)
    headers.delete('pragma')
    headers.delete('expires')
  } else {
    headers.set('cache-control', 'no-store, no-cache, must-revalidate, max-age=0')
    headers.set('pragma', 'no-cache')
    headers.set('expires', '0')
  }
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
  headers.set('cache-control', SEO_HTML_CACHE_CONTROL)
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
  // Cloudflare Pages preview hosts must remain usable for QA, but must never
  // compete with the canonical production domain in search indexes.
  const isPagesPreview = url.hostname === 'pages.dev' || url.hostname.endsWith('.pages.dev')
  const isPublicSeoGet = !isPagesPreview
    && request.method === 'GET'
    && SEO_HTML_PATH.test(url.pathname)
    && !request.headers.has('authorization')
    && !request.headers.has('cookie')

  // Cache only anonymous, public, localized SEO HTML. Keep the original query
  // string and include the Pages commit SHA so a new deployment cannot reuse
  // an older HTML response (including a previous SPA fallback shell).
  let cache
  let cacheKey
  let cacheStatus = isPublicSeoGet ? 'BYPASS' : null
  if (isPublicSeoGet && typeof caches !== 'undefined') {
    try {
      cache = caches.default
      if (cache && typeof cache.match === 'function') {
        const cacheUrl = new URL(url.href)
        const deploymentVersion = String(context.env?.CF_PAGES_COMMIT_SHA || 'local')
        cacheUrl.searchParams.set('__ee_html_cache', deploymentVersion)
        cacheKey = new Request(cacheUrl.href, { method: 'GET' })
        const cached = await cache.match(cacheKey)
        if (cached) {
          const cachedHtml = withHtmlBody(cached.body, cached, 'HIT', true)
          return isPagesPreview ? withPreviewNoIndex(cachedHtml) : cachedHtml
        }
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
    return isPagesPreview ? withPreviewNoIndex(response) : response
  }

  let html = await response.text()
  const headEnd = html.search(/<\/head\s*>/i)
  if (headEnd < 0) {
    const isPublicSeoResponse = isPublicSeoGet && !response.headers.has('set-cookie')
    const output = withHtmlBody(html, response, cacheStatus, isPublicSeoResponse)
    return isPagesPreview ? withPreviewNoIndex(output) : output
  }

  const hasUmami = html.includes(`data-website-id="${UMAMI_ID}"`)
  const hasControl = html.includes('src="/umami-control.js"')
  let additions = ''

  // Inject Travelpayouts Drive once across HTML responses, including generated static SEO pages.
  if (!html.includes('https://emrld.ltd/NjIyNzc1.js?t=622775')) additions += TRAVELPAYOUTS_DRIVE_SCRIPT

  // Load the preference helper before Umami's deferred tracker.
  if (!hasControl) additions += CONTROL_SCRIPT
  if (!hasUmami) additions += UMAMI_SCRIPT

  if (additions) html = html.slice(0, headEnd) + additions + html.slice(headEnd)
  const isPublicSeoResponse = isPublicSeoGet && !response.headers.has('set-cookie')
  const output = withHtmlBody(html, response, cacheStatus, isPublicSeoResponse)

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

  return isPagesPreview ? withPreviewNoIndex(output) : output
}
