import { setRelationAssets } from './_lib/relations-loader.js'
const UMAMI_ID = 'a2b9d8bc-8432-479e-9c6c-e7537194aa51'
const UMAMI_SCRIPT = `<script defer src="https://cloud.umami.is/script.js" data-website-id="${UMAMI_ID}"></script>`
const CONTROL_SCRIPT = '<script defer src="/umami-control.js"></script>'

function withHtmlBody(body, response) {
  const headers = new Headers(response.headers)
  // Always revalidate the app shell so mobile browsers cannot keep an outdated UI build.
  headers.set('cache-control', 'no-store, no-cache, must-revalidate, max-age=0')
  headers.set('pragma', 'no-cache')
  headers.set('expires', '0')
  headers.delete('content-length')
  headers.delete('content-encoding')
  headers.delete('etag')
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

export async function onRequest(context) {
  // Bind Pages static assets before downstream route handlers load destination relation shards.
  if (context.env?.ASSETS) setRelationAssets(context.env.ASSETS)
  const response = await context.next()
  const contentType = response.headers.get('content-type') || ''

  if (!response.ok || !contentType.toLowerCase().includes('text/html')) {
    return response
  }

  let html = await response.text()
  const headEnd = html.search(/<\/head\s*>/i)
  if (headEnd < 0) return withHtmlBody(html, response)

  const head = html.slice(0, headEnd)
  const hasUmami = html.includes(`data-website-id="${UMAMI_ID}"`)
  const hasControl = html.includes('src="/umami-control.js"')
  let additions = ''

  // Load the preference helper before Umami's deferred tracker.
  if (!hasControl) additions += CONTROL_SCRIPT
  if (!hasUmami) additions += UMAMI_SCRIPT

  if (additions) html = html.slice(0, headEnd) + additions + html.slice(headEnd)
  return withHtmlBody(html, response)
}
