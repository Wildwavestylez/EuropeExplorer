import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/janosikove-diery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const id = 'sk-janosikove-diery'
const slug = '/places/slovakia/janosikove-diery'
const lat = '49.25023'
const lon = '19.0733'
const photo = 'https://commons.wikimedia.org/wiki/File:Jánošíkove_diery_(1).jpg'

test('Jánošíkove diery is an independent global natural destination', () => {
  const matches = registry.destinations.filter(item => item.id === id || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Jánošíkove diery')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(destination.aliases.includes("Jánošík's Holes"))
})

test('All seven localized pages satisfy SSR, SEO, map, structured-data and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: "Jánošík’s Holes", lat, lon, mapLat: lat, mapLon: lon, entityType: 'TouristAttraction'
    }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=15&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Commons file source')
    assert.ok(html.includes('Aqalexor') && html.includes('CC BY 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":49.25023,"longitude":19.0733'), locale + ': structured representative coordinates')
    const sectionStart = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', sectionStart)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const story = html.slice(paragraphStart + 3, paragraphEnd).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Jánošíkove diery participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, id)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('The destination is present in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
