import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/czechia/zdarske-vrchy.js'
import { destinationDiscoveryHtml } from '../../seo-pages/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const slug = '/places/czechia/zdarske-vrchy'
const lat = '49.659183055556'
const lon = '15.997618888889'

test('Žďárské vrchy is an independent global natural-place destination in its primary Vysočina region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-zdarske-vrchy')
  assert.ok(item)
  assert.equal(item.type, 'natural_place')
  assert.equal(item.route, slug)
  assert.equal(item.parent_id, null)
  assert.equal(item.discovery_scope, 'global')
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes(item.id), 'Vysočina: primary region membership')
  assert.match(item.editorial_notes, /Pardubickém kraji/, 'editorial scope acknowledges the protected area crosses the regional border')
})

test('Žďárské vrchy renders complete localized SSR pages in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=10&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('Josef Kreuz (PEPan)'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/e/e1/%C5%BD%C4%8F%C3%A1rsk%C3%A9_vrchy%2C_CZ170702-070.jpg'), locale + ': exact photo source')
    assert.ok(html.includes('"latitude":49.659183055556,"longitude":15.997618888889'), locale + ': structured coordinates')
    assert.ok(html.includes('50'), locale + ': protected-area facts')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
    const failures = inspectDestinationHtml(html, {
      locale, slug, name: 'Žďárské vrchy', lat, lon,
      mapLat: lat, mapLon: lon, entityType: 'Landform'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
  }
})

test('Žďárské vrchy participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-zdarske-vrchy')
    const cards = html.match(/class="destination-discovery-card"/g) || []
    if (html.includes('id="destination-discovery"')) assert.equal(cards.length, 8, locale + ': exactly eight nearest destinations')
    else assert.equal(cards.length, 0, locale + ': discovery waits for generated relation shard')
  }
})

test('Žďárské vrchy sitemap membership follows registry lifecycle', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-zdarske-vrchy')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    if (item.record_status !== 'active' || !['published', 'source_implemented'].includes(item.publication_status)) {
      assert.ok(!sitemap.includes(url), locale + ': unpublished/paused destination is excluded')
    } else {
      assert.ok(sitemap.includes(url), locale + ': published active destination is indexed')
    }
  }
})

test('Žďárské vrchy rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
