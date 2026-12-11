import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/prachovske-skaly.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Prachovské skály renders a complete localized destination page in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/prachovske-skaly',
      name: 'Prachovské skály',
      lat: '50.4673142',
      lon: '15.2932228',
      mapLat: '50.4673142',
      mapLon: '15.2932228',
      entityType: 'Landform'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.toLowerCase().includes('františek') || html.toLowerCase().includes('francis') || html.toLowerCase().includes('franz') || html.toLowerCase().includes('francisco') || html.toLowerCase().includes('françois') || html.toLowerCase().includes('francesco') || html.toLowerCase().includes('frans'), locale + ': historical story')
    assert.ok(html.includes('David Roman'), locale + ': image attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('class="fact"'), locale + ': local fact')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
    assert.match(html, /id="destination-discovery"/, locale + ': generated nearest-eight discovery')
  }
})

test('Prachovské skály has correct registry, regional membership, coordinates and sitemap entries', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-prachovske-skaly')
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.route, '/places/czechia/prachovske-skaly')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 50.4673142, lon: 15.2932228 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.discovery_scope, 'global')
  const region = regions.regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(region.destination_ids.includes('cz-prachovske-skaly'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/prachovske-skaly'), locale + ': sitemap entry')
  }
})

test('Prachovské skály rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
