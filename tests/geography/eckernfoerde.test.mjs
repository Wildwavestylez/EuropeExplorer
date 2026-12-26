import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/eckernfoerde.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'de-eckernfoerde')

test('Eckernförde is fully registered as a global seven-language destination', () => {
  assert.ok(destination)
  assert.equal(destination.route, '/places/germany/eckernfoerde')
  assert.equal(destination.source_file, 'seo-pages/places/germany/eckernfoerde.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 54.4721, lon: 9.837 })
  assert.ok(destination.sources.some(source => source.includes('ostseebad-eckernfoerde.de')))
  assert.ok(destination.photo.src.includes('Hafen_Eckernf%C3%B6rde_01.jpg'))
  assert.equal(destination.photo.author, 'Clemensfranz')
  assert.equal(destination.photo.license, 'CC BY-SA 4.0')
})

test('Eckernförde landing page satisfies the shared contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale }, env: {} })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug: '/places/germany/eckernfoerde', name: 'Eckernförde', lat: '54.4721', lon: '9.8370', mapLat: '54.4721', mapLon: '9.8370', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }), [], locale + ' shared page contract')
    assert.ok(html.includes('Hafen_Eckernf%C3%B6rde_01.jpg'), locale + ' destination-specific photo')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' image license attribution')
    assert.ok(html.includes('Eckernförde'), locale + ' correct destination title and text')
    assert.doesNotMatch(html, /Rendsburg|Pilsen|Plzeň|Preetz|Elmshorn|Pinneberg/, locale + ' no unrelated destination content')
  }
})
