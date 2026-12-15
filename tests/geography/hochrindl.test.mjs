import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/hochrindl.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-hochrindl')

test('Hochrindl is a standalone global natural destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 438; seven-language natural destination landing page')
  assert.deepEqual(destination.coordinates, { lat: 46.86, lon: 13.9942 })
  assert.equal(destination.route, '/places/austria/hochrindl')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('Hochrindl%2C_Hoish'), 'the verified Hochrindl photograph is present for ' + lang)
    assert.ok(html.includes('Naturpuur'), 'the photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY 4.0'), 'the image license is credited for ' + lang)
    assert.ok(html.includes('46.860000'), 'the map deep link uses the representative latitude for ' + lang)
    assert.ok(html.includes('13.994200'), 'the map deep link uses the representative longitude for ' + lang)
    assert.ok(html.includes('zoom=14'), 'the map deep link uses the mountain-pass overview zoom for ' + lang)
    assert.ok(html.includes('1987'), 'the community-built mountain chapel fact is localized for ' + lang)
  }
})
