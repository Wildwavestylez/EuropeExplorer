import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../../functions/_middleware.js'

test('public localized SEO HTML cache is deployment-versioned and never reuses a stale shell', async () => {
  const previousCaches = globalThis.caches
  const entries = new Map()
  globalThis.caches = {
    default: {
      async match(request) { return entries.get(request.url)?.clone() },
      async put(request, response) { entries.set(request.url, response.clone()) }
    }
  }
  try {
    let downstreamCalls = 0
    const pending = []
    const url = 'https://europe-explorer.org/de/places/austria/linz?view=map'
    // Simulate an old unversioned SPA fallback cached before this SEO page existed.
    entries.set(url, new Response('<html><head></head><body><header>EUROPE EXPLORER / DISCOVER</header></body></html>', {
      headers: { 'content-type': 'text/html; charset=utf-8' }
    }))
    const context = (requestUrl, commit = 'commit-a', headers = new Headers()) => ({
      request: new Request(requestUrl, { headers }),
      env: { CF_PAGES_COMMIT_SHA: commit },
      waitUntil(promise) { pending.push(promise) },
      async next() {
        downstreamCalls += 1
        return new Response('<html><head></head><body><main>Full SEO page ' + commit + '</main></body></html>', {
          headers: { 'content-type': 'text/html; charset=utf-8' }
        })
      }
    })
    const first = await onRequest(context(url, 'commit-a'))
    await Promise.all(pending.splice(0))
    assert.match(await first.text(), /Full SEO page commit-a/)
    assert.equal(first.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.equal(downstreamCalls, 1)
    assert.equal(entries.size, 2, 'legacy key is left alone and a deployment-versioned key is stored')
    const keyA = [...entries.keys()].find(key => key.includes('__ee_html_cache=commit-a'))
    assert.ok(keyA)
    assert.match(keyA, /view=map/)
    assert.equal(entries.get(keyA).headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    const second = await onRequest(context(url, 'commit-a'))
    assert.match(await second.text(), /Full SEO page commit-a/)
    assert.equal(second.headers.get('x-ee-html-cache'), 'HIT')
    assert.equal(second.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.equal(downstreamCalls, 1, 'same deployment should reuse its own cached HTML')
    const third = await onRequest(context(url, 'commit-b'))
    assert.match(await third.text(), /Full SEO page commit-b/)
    assert.equal(third.headers.get('x-ee-html-cache'), 'MISS')
    assert.equal(downstreamCalls, 2, 'new deployment must render fresh HTML rather than reuse the prior commit cache')
    await Promise.all(pending.splice(0))
    assert.equal(entries.size, 3)
    await onRequest(context('https://europe-explorer.org/de/places/austria/wels', 'commit-b', new Headers({ cookie: 'session=private' })))
    assert.equal(downstreamCalls, 3, 'cookie-bearing requests must bypass the shared cache')
    await onRequest(context('https://europe-explorer.org/de/places/austria/salzburg', 'commit-b', new Headers({ authorization: 'Bearer private' })))
    assert.equal(downstreamCalls, 4, 'authorized requests must bypass the shared cache')
    await onRequest({
      request: new Request('https://branch.europe-explorer.pages.dev/de/places/austria/linz'),
      env: { CF_PAGES_COMMIT_SHA: 'preview-commit' },
      async next() {
        downstreamCalls += 1
        return new Response('<html><head></head><body><main>Preview SEO page</main></body></html>', {
          headers: { 'content-type': 'text/html; charset=utf-8' }
        })
      }
    })
    assert.equal(downstreamCalls, 5, 'Pages preview hosts must bypass the shared cache')
    assert.equal(entries.size, 3, 'preview and authenticated responses must not be stored')
  } finally {
    if (previousCaches === undefined) delete globalThis.caches
    else globalThis.caches = previousCaches
  }
})
