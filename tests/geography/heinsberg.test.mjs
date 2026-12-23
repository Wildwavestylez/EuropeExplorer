import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/heinsberg.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Heinsberg satisfies the shared destination-page contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Heinsberg page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'heinsberg.js',
      slug: '/places/germany/heinsberg',
      name: 'Heinsberg',
      locale,
      lat: '51.0632',
      lon: '6.0976',
      mapLat: '51.0632',
      mapLon: '6.0976',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Heinsberg (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Burgberg'), 'distinctive castle hill photo is identified for ' + locale)
    assert.ok(html.includes('Alupus'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license is credited for ' + locale)
    const discoverySection = html.includes('id="destination-discovery"')
    if (discoverySection) assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Heinsberg shows eight generated nearby destinations for ' + locale)
  }
})

test('Heinsberg falls back to English for unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 200)
  assert.ok((await response.text()).includes('<html lang="en">'))
})
