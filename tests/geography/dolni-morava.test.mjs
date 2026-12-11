import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/dolni-morava.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Dolní Morava renders a complete localized destination page in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/dolni-morava',
      name: 'Dolní Morava',
      lat: '50.122063949',
      lon: '16.800498962',
      mapLat: '50.150536',
      mapLon: '16.832428',
      entityType: 'Place'
    })
    assert.deepEqual(failures, [], locale + ': shared destination page contract')
    assert.ok(html.includes('Sky Bridge 721'), locale + ': destination story')
    assert.ok(html.includes('Tomas.drapal'), locale + ': image attribution')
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
  }
})

test('Dolní Morava has correct registry, regional membership, coordinates and sitemap entries', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-dolni-morava')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/dolni-morava')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 50.122063949, lon: 16.800498962 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(region.destination_ids.includes('cz-dolni-morava'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/dolni-morava'), locale + ': sitemap entry')
  }
})
