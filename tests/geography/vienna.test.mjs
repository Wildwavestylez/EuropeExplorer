import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTRY_GUIDES } from '../../functions/_data/country-guides.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/austria/vienna.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = {
  file: 'austria/vienna.js',
  slug: '/places/austria/vienna',
  name: 'Vienna',
  lat: '48.2083',
  lon: '16.3731',
  mapLat: '48.2084',
  mapLon: '16.3731'
}

function extractStory(html) {
  const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match, 'Vienna editorial story must be rendered')
  return match[1]
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

test('Vienna renders the shared destination contract and researched Ringstrasse story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...PAGE, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Ayuntamiento%2C_Viena%2C_Austria%2C_2020-01-31%2C_DD_38-39_PAN.jpg'), locale + ' representative Ringstrasse photograph')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' photo license')
    assert.ok(html.includes('Diego Delso'), locale + ' photo author')
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('2001'), locale + ' UNESCO inscription fact')
    assert.ok(html.includes('href="/' + locale + '/places/austria"'), locale + ' country breadcrumb')
  }
})

test('Vienna is a registered Austrian city destination and all seven routes are in the sitemap', () => {
  const vienna = registry.destinations.find(item => item.id === 'at-vienna')
  assert.ok(vienna)
  assert.equal(vienna.country_code, 'AT')
  assert.equal(vienna.route, PAGE.slug)
  assert.equal(vienna.source_file, 'functions/[lang]/places/austria/vienna.js')
  assert.equal(vienna.publication_status, 'source_implemented')
  assert.equal(vienna.deployment_verified, false)
  assert.deepEqual(vienna.coordinates, { lat: 48.2083, lon: 16.3731 })
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + PAGE.slug), locale + ' sitemap URL')
  }
  const viennaCard = COUNTRY_GUIDES.austria.places.find(place => place.names.en === 'Vienna')
  assert.equal(viennaCard.route, PAGE.slug, 'Austria guide links Vienna to its real destination page')
})
