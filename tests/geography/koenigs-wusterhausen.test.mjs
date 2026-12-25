import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-koenigs-wusterhausen.json' with { type: 'json' }
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/koenigs-wusterhausen.js'

const locales = ['cs','de','en','es','fr','it','nl']

test('Königs Wusterhausen registry, relation shard and complete seven-language landing page', async () => {
 const destination = registry.destinations.find(item => item.id === 'de-koenigs-wusterhausen')
 assert.ok(destination)
 assert.equal(destination.type, 'city')
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.route, '/places/germany/koenigs-wusterhausen')
 assert.deepEqual(destination.coordinates, { lat: 52.2968, lon: 13.633 })
 assert.deepEqual(destination.supported_languages, locales)
 assert.equal(relations.destination_id, destination.id)
 assert.deepEqual(Object.keys(relations.locales), locales)
 for (const lang of locales) {
  assert.equal(relations.locales[lang].length, 8)
  const response = await onRequestGet({ params: { lang } })
  assert.equal(response.status, 200, lang)
  const html = await response.text()
  assert.match(html, /Königs Wusterhausen/)
  assert.match(html, /canonical/)
  assert.match(html, /hreflang/)
  assert.match(html, /Funkerberg|radio|radiofon|radiodiffusion|radiodifusión/i)
  assert.match(html, /CC BY-SA 4\.0/)
  assert.match(html, /V\.Boldychev/)
  assert.match(html, /52\.2968/)
  assert.match(html, /13\.6330/)
  assert.match(html, /view=map/)
  assert.match(html, /Museum|museum|museo|musée/i)
  const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[^<]*<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story, 'story section exists: ' + lang)
 }
 assert.equal(photos.photos[destination.id].author, 'V.Boldychev')
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
