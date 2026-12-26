import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/sangerhausen.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'de-sangerhausen')

test('Sangerhausen is registered as a complete seven-language global city destination', () => {
  assert.ok(destination)
  assert.equal(destination.route, '/places/germany/sangerhausen')
  assert.equal(destination.source_file, 'seo-pages/places/germany/sangerhausen.js')
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.deepEqual(destination.coordinates, { lat: 51.4728, lon: 11.2957 })
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
})

test('Sangerhausen SSR page renders the city-specific content and map link in every locale', async () => {
  for (const lang of destination.supported_languages) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<h1>Sangerhausen</h1>'), lang + ' H1')
    assert.ok(html.includes('lat=51.4728&lon=11.2957'), lang + ' map center')
    assert.ok(html.includes('Europa-Rosarium'), lang + ' city-specific story')
    assert.ok(!html.includes('Gräfenhainichen'), lang + ' must not contain prior city')
    assert.ok(html.includes('rel="canonical"'), lang + ' canonical')
    assert.ok(html.includes('hreflang="nl"'), lang + ' alternate locales')
  }
})
