import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/mohelenska-hadcova-step.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug = '/places/czechia/mohelenska-hadcova-step'
const lat = '49.1094186'
const lon = '16.1839006'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Mohelenská hadcová step is an independent global natural-place destination', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-mohelenska-hadcova-step')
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
  assert.ok(region.destination_ids.includes(item.id))
})

test('Mohelenská hadcová step renders complete localized SSR pages with map, photo and editorial story', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=14&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes('Palickap'), locale + ': photo attribution')
    assert.ok(html.includes('CC BY 3.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), locale + ': license URL')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Mohelensk%C3%A1_hadcov%C3%A1_step_%281%29.jpg'), locale + ': image source')
    assert.ok(html.includes('"latitude":49.1094186,"longitude":16.1839006'), locale + ': structured coordinates')
    const match = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Mohelenská hadcová step', lat, lon,
      mapLat: lat, mapLon: lon, entityType: 'Landform'
    }), [], locale + ': shared destination page contract')
  }
})

test('Mohelenská hadcová step participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-mohelenska-hadcova-step')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Mohelenská hadcová step is included in all seven sitemap locales', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})

test('Mohelenská hadcová step rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
