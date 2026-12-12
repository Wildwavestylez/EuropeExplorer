import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/slnava.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Sĺňava renders the seven-language water-reservoir destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug: '/places/slovakia/slnava', name: 'Sĺňava',
      lat: '48.55322713', lon: '17.82585001',
      mapLat: '48.55322713', mapLon: '17.82585001', entityType: 'BodyOfWater'
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('Szombat78'), locale + ': photo attribution')
    assert.ok(html.includes('CC0 1.0'), locale + ': photo licence')
    assert.ok(html.includes('https://creativecommons.org/publicdomain/zero/1.0/'), locale + ': licence URL')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global nearest-eight discovery')
    const storySection = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storySection)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storySection >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const storyLength = html.slice(paragraphStart + 3, paragraphEnd).length
    assert.ok(storyLength >= 700 && storyLength <= 800, locale + ': story length is ' + storyLength)
  }
})

test('Sĺňava is a standalone natural destination in the Trnava Region and sitemap', () => {
  const destination = registry.destinations.find(item => item.id === 'sk-slnava')
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, '/places/slovakia/slnava')
  assert.deepEqual(destination.coordinates, { lat: 48.55322713, lon: 17.82585001 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(regions.regions.find(item => item.id === 'sk-trnava-region').destination_ids.includes('sk-slnava'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/slnava'), locale + ': sitemap entry')
  }
})

test('Sĺňava rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
