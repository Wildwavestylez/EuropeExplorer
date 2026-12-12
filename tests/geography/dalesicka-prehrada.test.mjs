import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/dalesicka-prehrada.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Dalešická přehrada renders a complete localized destination page in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/dalesicka-prehrada',
      name: 'Dalešická přehrada',
      lat: '49.164569444444',
      lon: '16.082497222222',
      mapLat: '49.164569444444',
      mapLon: '16.082497222222',
      entityType: 'BodyOfWater'
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('Julian Nyča'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY-SA 3.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ': license URL')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': generated global nearest-eight discovery')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
  }
})

test('Dalešická přehrada has correct registry, regional membership and sitemap entries', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-dalesicka-prehrada')
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, '/places/czechia/dalesicka-prehrada')
  assert.deepEqual(destination.coordinates, { lat: 49.164569444444, lon: 16.082497222222 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'cz-vysocina')
  assert.ok(region.destination_ids.includes('cz-dalesicka-prehrada'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/dalesicka-prehrada'), locale + ': sitemap entry')
  }
})

test('Dalešická přehrada rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
