import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../../functions/_middleware.js'

test('public localized SEO HTML is cached before downstream Pages Functions run', async () => {
  const previousCaches = globalThis.caches
  const entries = new Map()
  globalThis.caches = {
    default: {
      async match(request) {
        return entries.get(request.url)?.clone()
      },
      async put(request, response) {
        entries.set(request.url, response.clone())
      }
    }
  }

  try {
    let downstreamCalls = 0
    const pending = []
    const context = (url, headers = new Headers()) => ({
      request: new Request(url, { headers }),
      waitUntil(promise) { pending.push(promise) },
      async next() {
        downstreamCalls += 1
        return new Response('<html><head></head><body><main>SEO page</main></body></html>', {
          headers: { 'content-type': 'text/html; charset=utf-8' }
        })
      }
    })

    const url = 'https://europe-explorer.org/de/places/austria/linz'
    const first = await onRequest(context(url))
    await Promise.all(pending)

    assert.equal(first.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.match(await first.text(), /data-website-id=/)
    assert.equal(downstreamCalls, 1)
    assert.equal(entries.size, 1)

    const stored = [...entries.values()][0]
    assert.equal(stored.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')

    const second = await onRequest({
      request: new Request(url),
      async next() {
        throw new Error('cache hit must bypass downstream Pages Functions')
      }
    })
    assert.match(await second.text(), /SEO page/)
    assert.equal(second.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.equal(downstreamCalls, 1)

    await onRequest(context('https://europe-explorer.org/de/places/austria/wels', new Headers({ cookie: 'session=private' })))
    assert.equal(downstreamCalls, 2, 'cookie-bearing requests must bypass the shared cache')
    assert.equal(entries.size, 1)

    await onRequest(context('https://europe-explorer.org/de/places/austria/salzburg', new Headers({ authorization: 'Bearer private' })))
    assert.equal(downstreamCalls, 3, 'authorized requests must bypass shared cache')
    await onRequest(context('https://branch.europe-explorer.pages.dev/de/places/austria/linz'))
    assert.equal(downstreamCalls, 4, 'Pages preview hosts must bypass shared cache')
    assert.equal(entries.size, 1, 'preview and authenticated responses must not be stored')
  } finally {
    if (previousCaches === undefined) delete globalThis.caches
    else globalThis.caches = previousCaches
  }
})
