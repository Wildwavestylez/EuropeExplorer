import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequest } from '../../functions/_middleware.js'

const SCRIPT_ID = 'a2b9d8bc-8432-479e-9c6c-e7537194aa51'
const SCRIPT = 'https://cloud.umami.is/script.js'
const CONTROL = '/umami-control.js'

test('middleware adds the preference helper and tracker to server-rendered HTML', async () => {
  const response = await onRequest({
    request: new Request('https://europe-explorer.org/cs/places/slovakia/hrad-zborov'),
    next: async () => new Response('<!doctype html><html><head><title>Hrad Zborov</title></head><body>Page</body></html>', {
      headers: { 'content-type': 'text/html; charset=utf-8' }
    })
  })

  const html = await response.text()
  assert.equal(response.status, 200)
  assert.equal((html.match(new RegExp(SCRIPT_ID, 'g')) || []).length, 1)
  assert.ok(html.indexOf(CONTROL) < html.indexOf(SCRIPT))
  assert.ok(html.indexOf(SCRIPT) < html.indexOf('</head>'))
})

test('middleware adds the helper without duplicating Umami on the main application', async () => {
  const existing = '<!doctype html><html><head><script defer src="https://cloud.umami.is/script.js" data-website-id="' + SCRIPT_ID + '"></script></head><body>App</body></html>'
  const response = await onRequest({
    request: new Request('https://europe-explorer.org/'),
    next: async () => new Response(existing, {
      headers: { 'content-type': 'text/html; charset=utf-8' }
    })
  })

  const html = await response.text()
  assert.equal((html.match(new RegExp(SCRIPT_ID, 'g')) || []).length, 1)
  assert.equal((html.match(new RegExp(CONTROL, 'g')) || []).length, 1)
  assert.ok(html.indexOf(CONTROL) < html.indexOf(SCRIPT))
})

test('middleware leaves non-HTML responses untouched', async () => {
  const original = new Response('{"ok":true}', {
    headers: { 'content-type': 'application/json' }
  })
  const response = await onRequest({
    request: new Request('https://europe-explorer.org/api/example'),
    next: async () => original
  })

  assert.equal(response, original)
})
