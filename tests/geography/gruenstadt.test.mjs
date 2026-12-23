import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/gruenstadt.js'

const locales = ['cs','de','en','es','fr','it','nl']
test('Grünstadt registry entry and seven-locale landing page', async () => {
 const destination = registry.destinations.find(item => item.id === 'de-gruenstadt')
 assert.ok(destination)
 assert.equal(destination.type, 'city')
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.route, '/places/germany/gruenstadt')
 assert.deepEqual(destination.coordinates, { lat: 49.56621, lon: 8.16320 })
 assert.deepEqual(destination.supported_languages, locales)
 for (const lang of locales) {
  const response = await onRequestGet({ params: { lang } })
  assert.equal(response.status, 200, lang)
  const html = await response.text()
  assert.match(html, /Grünstadt/)
  assert.match(html, /canonical/)
  assert.match(html, /hreflang/)
  assert.match(html, /Martinskirche/)
  assert.match(html, /Leiningen/)
  assert.match(html, /Peterspark/)
  assert.match(html, /CC BY-SA 4\.0/)
  assert.match(html, /49\.56621/)
  assert.match(html, /8\.16320/)
  assert.match(html, /view=map/)
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
