import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/nassfeld.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-nassfeld')

test('Nassfeld is a standalone global natural destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 439; seven-language destination landing page')
  assert.deepEqual(destination.coordinates, { lat: 46.5844, lon: 13.2708 })
  assert.equal(destination.route, '/places/austria/nassfeld')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('/' + lang + '/places/austria/nassfeld'), 'localized canonical route is present for ' + lang)
    assert.ok(html.includes('Panorama_Skigebiet_Nassfeld_Hermagor.jpg'), 'verified Nassfeld panorama is present for ' + lang)
    assert.ok(html.includes('Danuschka'), 'photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 3.0'), 'image license is credited for ' + lang)
    assert.ok(html.includes('country=AT'), 'map deep link targets Austria for ' + lang)
    assert.ok(html.includes('lat=46.5844') && html.includes('lon=13.2708') && html.includes('zoom=13'), 'map deep link uses the Nassfeld overview for ' + lang)
    assert.ok(html.toLowerCase().includes('wulfen'), 'the distinctive botanical fact is localized for ' + lang)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p[^>]*>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered for ' + lang)
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
  }
})
