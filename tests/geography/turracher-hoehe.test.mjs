import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/turracher-hoehe.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-turracher-hoehe')

test('Turracher Höhe is a standalone global natural destination across seven locales', async () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.created_from, 'SEO_SEQUENCE.md item 437')
  assert.deepEqual(destination.coordinates, { lat: 46.915861, lon: 13.880556 })
  assert.equal(destination.route, '/places/austria/turracher-hoehe')
  assert.deepEqual(destination.supported_languages, locales)

  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('Turracher_H%C3%B6he_-_Turracher_See'), 'the verified Turracher lakes photograph is present for ' + lang)
    assert.ok(html.includes('Naturpuur'), 'the photographer is credited for ' + lang)
    assert.ok(html.includes('CC BY 4.0'), 'the image license is credited for ' + lang)
    assert.ok(html.includes('46.915861'), 'the map deep link uses the representative latitude for ' + lang)
    assert.ok(html.includes('13.880556'), 'the map deep link uses the representative longitude for ' + lang)
    assert.ok(html.includes('zoom=13'), 'the map deep link uses the plateau overview zoom for ' + lang)
    assert.ok(html.includes('Bessemer'), 'the distinctive 1863 ironworking fact is localized for ' + lang)
  }
})
