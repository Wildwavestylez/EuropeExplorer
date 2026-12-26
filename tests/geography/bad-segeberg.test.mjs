import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/bad-segeberg.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const destination = registry.destinations.find(item => item.id === 'de-bad-segeberg')

test('Bad Segeberg is fully registered as a global seven-language destination', () => {
  assert.ok(destination)
  assert.equal(destination.route, '/places/germany/bad-segeberg')
  assert.equal(destination.source_file, 'seo-pages/places/germany/bad-segeberg.js')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 53.9413, lon: 10.3129 })
  assert.ok(destination.sources.some(source => source.includes('bad-segeberg-tourismus.de')))
  assert.ok(destination.photo.src.includes('Kalkberg_Segeberg.jpg'))
  assert.equal(destination.photo.author, 'Wusel007')
  assert.equal(destination.photo.license, 'CC BY-SA 3.0')
})

test('Bad Segeberg landing page satisfies the shared contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale }, env: {} })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug: '/places/germany/bad-segeberg', name: 'Bad Segeberg', lat: '53.9413', lon: '10.3129', mapLat: '53.9413', mapLon: '10.3129', entityType: 'City', storyMinLength: 700, storyMaxLength: 900 }), [], locale + ' shared page contract')
    assert.ok(html.includes('Kalkberg_Segeberg.jpg'), locale + ' destination-specific photo')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ' image license attribution')
    assert.ok(html.includes('Karl-May-Spiele') || html.includes('Karl May'), locale + ' Bad Segeberg-specific story')
    assert.ok(!html.includes('Kappeln'), locale + ' no unrelated destination content')
    assert.ok(html.includes('Bad Segeberg'), locale + ' correct destination title and text')
  }
})
