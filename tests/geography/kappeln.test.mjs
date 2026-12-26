import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/kappeln.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'de-kappeln')

test('Kappeln is fully registered as a global seven-language destination', () => {
  assert.ok(destination)
  assert.equal(destination.route, '/places/germany/kappeln')
  assert.equal(destination.source_file, 'seo-pages/places/germany/kappeln.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 54.6618, lon: 9.9317 })
  assert.ok(destination.sources.some(source => source.includes('ostseebad-kappeln.de')))
  assert.ok(destination.photo.src.includes('Kappeln%2C_Schleibr%C3%BCcke_--_2023_--_1088.jpg'))
  assert.equal(destination.photo.author, 'Dietmar Rabich')
  assert.equal(destination.photo.license, 'CC BY-SA 4.0')
})

test('Kappeln landing page satisfies the shared contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale }, env: {} })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug: '/places/germany/kappeln', name: 'Kappeln', lat: '54.6618', lon: '9.9317', mapLat: '54.6618', mapLon: '9.9317', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }), [], locale + ' shared page contract')
    assert.ok(html.includes('Kappeln%2C_Schleibr%C3%BCcke_--_2023_--_1088.jpg'), locale + ' destination-specific photo')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' image license attribution')
    assert.ok(html.includes('Heringszaun'), locale + ' Kappeln-specific editorial text')
    assert.ok(!html.includes('Eckernförde'), locale + ' no unrelated destination content')
    assert.ok(html.includes('Kappeln'), locale + ' correct destination title and text')
  }
})
