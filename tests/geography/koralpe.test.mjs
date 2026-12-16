import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/koralpe.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-koralpe')

test('Koralpe is a standalone natural destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 480')
  assert.deepEqual(destination.coordinates, { lat: 46.786907, lon: 14.971948 })
  assert.equal(destination.route, '/places/austria/koralpe')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('Koralpenhaus_Grosser_Speikkogel'), 'the verified Koralpe photograph is present for ' + lang)
    assert.ok(html.includes('JakobZ'), 'the photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY-SA 3.0'), 'the image license is credited for ' + lang)
    assert.ok(html.includes('46.786907'), 'the map deep link uses the representative latitude for ' + lang)
    assert.ok(html.includes('14.971948'), 'the map deep link uses the representative longitude for ' + lang)
    assert.ok(html.includes('zoom=13'), 'the map deep link uses the ridge overview zoom for ' + lang)
    assert.ok(html.includes('2 140') || html.includes('2,140') || html.includes('2.140'), 'the summit elevation is localized for ' + lang)
  }
})
