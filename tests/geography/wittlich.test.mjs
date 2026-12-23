import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/wittlich.js'

const locales = ['cs','de','en','es','fr','it','nl']

test('Wittlich registry entry and complete seven-language destination page', async () => {
 const destination = registry.destinations.find(item => item.id === 'de-wittlich')
 assert.ok(destination)
 assert.equal(destination.type, 'city')
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.route, '/places/germany/wittlich')
 assert.deepEqual(destination.coordinates, { lat: 49.98612, lon: 6.88691 })
 assert.deepEqual(destination.supported_languages, locales)
 for (const lang of locales) {
  const response = await onRequestGet({ params: { lang } })
  assert.equal(response.status, 200, lang)
  const html = await response.text()
  assert.match(html, /Wittlich/)
  assert.match(html, /canonical/)
  assert.match(html, /hreflang/)
  assert.match(html, /Säubrennerkirmes|Säubrenner|Säubern|Säubrennerkirmes/i)
  assert.match(html, /Roman villa|römischen Villa|villa romana|villa romaine|villa romana|Romeinse villa|römische Villa/i)
  assert.match(html, /CC BY-SA 4\.0/)
  assert.match(html, /49\.98612/)
  assert.match(html, /6\.88691/)
  assert.match(html, /view=map/)
  const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[^<]*<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story, 'story section exists: ' + lang)
  assert.ok(story.length >= 700 && story.length <= 800, 'editorial story length: ' + lang + ' ' + story.length)
 }
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
