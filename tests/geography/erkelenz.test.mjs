import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/erkelenz.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Erkelenz satisfies the shared destination-page contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Erkelenz page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'erkelenz.js',
      slug: '/places/germany/erkelenz',
      name: 'Erkelenz',
      locale,
      lat: '51.0798',
      lon: '6.3154',
      mapLat: '51.0798',
      mapLon: '6.3154',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Erkelenz (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('St. Lambertus'), 'distinctive landmark is identified for ' + locale)
    assert.ok(html.includes('Camillo-venrath'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC0 1.0'), 'photo license is credited for ' + locale)
    const discoverySection = html.includes('id="destination-discovery"')
    if (discoverySection) assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Erkelenz shows eight generated nearby destinations for ' + locale)
  }
})

test('Erkelenz falls back to English for unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 200)
  assert.ok((await response.text()).includes('<html lang="en">'))
})
