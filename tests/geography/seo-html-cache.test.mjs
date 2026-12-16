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

    assert.equal(first.headers.get('cache-control'), 'no-store, no-cache, must-revalidate, max-age=0')
    assert.match(await first.text(), /data-website-id=/)
    assert.equal(downstreamCalls, 1)
    assert.equal(entries.size, 1)

    const stored = [...entries.values()][0]
    assert.equal(stored.headers.get('cache-control'), 'public, max-age=0, s-maxage=900')

    const second = await onRequest({
      request: new Request(url),
      async next() {
        throw new Error('cache hit must bypass downstream Pages Functions')
      }
    })
    assert.match(await second.text(), /SEO page/)
    assert.equal(second.headers.get('cache-control'), 'no-store, no-cache, must-revalidate, max-age=0')
    assert.equal(downstreamCalls, 1)

    await onRequest(context('https://europe-explorer.org/de/places/austria/wels', new Headers({ cookie: 'session=private' })))
    assert.equal(downstreamCalls, 2, 'cookie-bearing requests must bypass the shared cache')
    assert.equal(entries.size, 1)
  } finally {
    if (previousCaches === undefined) delete globalThis.caches
    else globalThis.caches = previousCaches
  }
})
