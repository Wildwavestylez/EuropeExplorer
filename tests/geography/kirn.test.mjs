import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/kirn.js'

const locales = ['cs','de','en','es','fr','it','nl']

test('Kirn registry entry and complete seven-language destination page', async () => {
 const destination = registry.destinations.find(item => item.id === 'de-kirn')
 assert.ok(destination)
 assert.equal(destination.type, 'city')
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.route, '/places/germany/kirn')
 assert.deepEqual(destination.coordinates, { lat: 49.78632, lon: 7.45268 })
 assert.deepEqual(destination.supported_languages, locales)
 for (const lang of locales) {
  const response = await onRequestGet({ params: { lang } })
  assert.equal(response.status, 200, lang)
  const html = await response.text()
  assert.match(html, /Kirn/)
  assert.match(html, /canonical/)
  assert.match(html, /hreflang/)
  assert.match(html, /Kyrburg|castillo Kyrburg|château de Kyrburg|castello Kyrburg/i)
  assert.match(html, /Nahe|Nahetal|Nahe Valley|valle del Nahe|vallée de la Nahe|Nahedal/i)
  assert.match(html, /Public domain/)
  assert.match(html, /49\.78632/)
  assert.match(html, /7\.45268/)
  assert.match(html, /view=map/)
  const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[^<]*<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story, 'story section exists: ' + lang)
  assert.ok(story.length >= 700 && story.length <= 800, 'editorial story length: ' + lang + ' ' + story.length)
 }
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
