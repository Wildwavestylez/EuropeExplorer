import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../../functions/_middleware.js'

test('public localized SEO HTML cache is scoped to the Pages deployment SHA', async () => {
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
    const context = (url, commit, headers = new Headers()) => ({
      request: new Request(url, { headers }),
      env: { CF_PAGES_COMMIT_SHA: commit },
      waitUntil(promise) { pending.push(promise) },
      async next() {
        downstreamCalls += 1
        return new Response('<html><head></head><body><main>SEO page ' + commit + '</main></body></html>', {
          headers: { 'content-type': 'text/html; charset=utf-8' }
        })
      }
    })

    const url = 'https://europe-explorer.org/de/places/austria/linz?view=map'
    // Simulate the legacy unversioned shell left by a previous deployment.
    entries.set(url, new Response('<html><head></head><body><header>STALE SPA SHELL</header></body></html>', {
      headers: { 'content-type': 'text/html; charset=utf-8' }
    }))

    const first = await onRequest(context(url, 'commit-a'))
    await Promise.all(pending.splice(0))
    assert.match(await first.text(), /SEO page commit-a/)
    assert.equal(first.headers.get('x-ee-html-cache'), 'MISS')
    assert.equal(first.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.equal(downstreamCalls, 1)

    const keyA = [...entries.keys()].find(key => key.includes('__ee_html_cache=commit-a'))
    assert.ok(keyA, 'cache key must include the current Pages commit SHA')
    assert.match(keyA, /view=map/, 'the original query string must remain in the cache key')

    const second = await onRequest(context(url, 'commit-a'))
    assert.match(await second.text(), /SEO page commit-a/)
    assert.equal(second.headers.get('x-ee-html-cache'), 'HIT')
    assert.equal(second.headers.get('cache-control'), 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800')
    assert.equal(downstreamCalls, 1, 'same deployment should reuse its own cached HTML')

    const third = await onRequest(context(url, 'commit-b'))
    await Promise.all(pending.splice(0))
    assert.match(await third.text(), /SEO page commit-b/)
    assert.equal(third.headers.get('x-ee-html-cache'), 'MISS')
    assert.equal(downstreamCalls, 2, 'a new deployment must not reuse the previous deployment HTML')
    assert.ok([...entries.keys()].some(key => key.includes('__ee_html_cache=commit-b')))

    await onRequest(context('https://europe-explorer.org/de/places/austria/wels', 'commit-b', new Headers({ cookie: 'session=private' })))
    assert.equal(downstreamCalls, 3, 'cookie-bearing requests must bypass the shared cache')
    await onRequest(context('https://europe-explorer.org/de/places/austria/salzburg', 'commit-b', new Headers({ authorization: 'Bearer private' })))
    assert.equal(downstreamCalls, 4, 'authorized requests must bypass the shared cache')
    await onRequest(context('https://branch.europe-explorer.pages.dev/de/places/austria/linz', 'preview-commit'))
    assert.equal(downstreamCalls, 5, 'Pages preview hosts must bypass the shared cache')
  } finally {
    if (previousCaches === undefined) delete globalThis.caches
    else globalThis.caches = previousCaches
  }
})
