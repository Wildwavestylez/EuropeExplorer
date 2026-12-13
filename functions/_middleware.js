const UMAMI_SCRIPT = '<script defer src="https://cloud.umami.is/script.js" data-website-id="a2b9d8bc-8432-479e-9c6c-e7537194aa51"></script>'

function withHtmlBody(body, response) {
  const headers = new Headers(response.headers)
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
  const response = await context.next()
  const contentType = response.headers.get('content-type') || ''

  if (!response.ok || !contentType.toLowerCase().includes('text/html')) {
    return response
  }

  const html = await response.text()

  // The main SPA already includes Umami in index.html. Avoid duplicate pageviews.
  if (html.includes('data-website-id="a2b9d8bc-8432-479e-9c6c-e7537194aa51"')) {
    return withHtmlBody(html, response)
  }

  const headEnd = html.search(/<\/head\s*>/i)
  if (headEnd < 0) return withHtmlBody(html, response)

  const updated = html.slice(0, headEnd) + UMAMI_SCRIPT + html.slice(headEnd)
  return withHtmlBody(updated, response)
}
