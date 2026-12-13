import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/liptovska-mara.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const id = 'sk-liptovska-mara'
const slug = '/places/slovakia/liptovska-mara'
const lat = '49.103'
const lon = '19.5'
const photo = 'https://commons.wikimedia.org/wiki/File:Liptovsk%C3%A1_Mara,_Liptov,_Slovensko.jpg'

test('Liptovská Mara is an independent global natural water destination', () => {
  const matches = registry.destinations.filter(item => item.id === id || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Liptovská Mara')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(destination.aliases.includes('Vodná nádrž Liptovská Mara'))
})

test('All seven localized pages satisfy SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Liptovská Mara', lat, lon, mapLat: lat, mapLon: lon, entityType: 'BodyOfWater'
    }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=12&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Commons file source')
    assert.ok(html.includes('Zelené lode') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":49.103,"longitude":19.5'), locale + ': structured representative coordinates')
    const match = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Liptovská Mara participates in the Europe-wide nearest-eight network', async () => {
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
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
