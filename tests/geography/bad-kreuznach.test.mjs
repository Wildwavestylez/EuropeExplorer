import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/bad-kreuznach.js'

const locales = ['cs','de','en','es','fr','it','nl']

test('Bad Kreuznach registry entry and complete seven-language destination page', async () => {
 const destination = registry.destinations.find(item => item.id === 'de-bad-kreuznach')
 assert.ok(destination)
 assert.equal(destination.type, 'city')
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.route, '/places/germany/bad-kreuznach')
 assert.deepEqual(destination.coordinates, { lat: 49.8452, lon: 7.8579 })
 assert.deepEqual(destination.supported_languages, locales)
 for (const lang of locales) {
  const response = await onRequestGet({ params: { lang } })
  assert.equal(response.status, 200, lang)
  const html = await response.text()
  assert.match(html, /Bad Kreuznach/)
  assert.match(html, /canonical/)
  assert.match(html, /hreflang/)
  assert.match(html, /Brückenhäuser|Brueckenhaeuser|bridge houses|casas sobre|maisons historiques|case storiche|brughuizen/i)
  assert.match(html, /Salinental/)
  assert.match(html, /CC BY-SA 3\.0/)
  assert.match(html, /49\.84520/)
  assert.match(html, /7\.85790/)
  assert.match(html, /view=map/)
  const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[^<]*<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story, 'story section exists: ' + lang)
  assert.ok(story.length >= 700 && story.length <= 800, 'editorial story length: ' + lang + ' ' + story.length)
 }
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
