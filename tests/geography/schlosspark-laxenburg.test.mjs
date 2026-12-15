import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/schlosspark-laxenburg.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Schlosspark Laxenburg renders complete localized destination pages in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale,
      slug: '/places/austria/schlosspark-laxenburg',
      name: 'Schlosspark Laxenburg',
      lat: '48.065821',
      lon: '16.371597',
      mapLat: '48.065821',
      mapLon: '16.371597',
      entityType: 'Place'
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('Anna Saini'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('1217') && html.includes('1306') && html.includes('1783'), locale + ': destination history')
    assert.ok(html.includes('250'), locale + ': park area fact')
    assert.match(html, /id="destination-discovery"/, locale + ': generated nearest-eight discovery')
    assert.equal((html.match(/class="destination-discovery-item"/g) || []).length, 8, locale + ': exactly eight generated nearest destinations')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
  }
})

test('Schlosspark Laxenburg has a global historic-area registry record, Lower Austria membership and seven sitemap entries', () => {
  const destination = registry.destinations.find(item => item.id === 'at-schlosspark-laxenburg')
  assert.ok(destination)
  assert.equal(destination.type, 'historic_area')
  assert.equal(destination.route, '/places/austria/schlosspark-laxenburg')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 48.065821, lon: 16.371597 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.discovery_scope, 'global')
  const region = regions.regions.find(item => item.id === 'at-lower-austria')
  assert.ok(region.destination_ids.includes('at-schlosspark-laxenburg'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/schlosspark-laxenburg'), locale + ': sitemap entry')
  }
})

test('Schlosspark Laxenburg rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
