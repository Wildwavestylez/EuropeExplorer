import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/maly-dunaj-vodne-mlyny.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Little Danube and its watermills render the seven-language destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug: '/places/slovakia/maly-dunaj-vodne-mlyny',
      name: 'Malý Dunaj a vodní mlýny',
      lat: '48.04026', lon: '17.71703',
      mapLat: '48.04026', mapLon: '17.71703', entityType: 'TouristAttraction'
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('ŽupaBA VUCBA'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY 2.0'), locale + ': photo licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/2.0/'), locale + ': licence URL')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global nearest-eight discovery')
    assert.ok(html.includes('zoom=9'), locale + ': map overview zoom')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
  }
})

test('Little Danube watermill cluster is standalone and linked from all three regions', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-maly-dunaj-vodne-mlyny')
  assert.ok(destination)
  assert.equal(destination.type, 'destination_cluster')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, '/places/slovakia/maly-dunaj-vodne-mlyny')
  assert.deepEqual(destination.coordinates, { lat: 48.04026, lon: 17.71703 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  for (const id of ['sk-bratislava-region', 'sk-trnava-region', 'sk-nitra-region']) {
    assert.ok(regions.regions.find(item => item.id === id).destination_ids.includes('sk-maly-dunaj-vodne-mlyny'), id + ': region membership')
  }
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/maly-dunaj-vodne-mlyny'), locale + ': sitemap entry')
  }
})

test('Little Danube watermill cluster rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
