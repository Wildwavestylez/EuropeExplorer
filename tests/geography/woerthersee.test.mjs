import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/woerthersee.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'at-woerthersee'
const slug = '/places/austria/woerthersee'
const destination = registry.destinations.find(item => item.id === id)
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-woerthersee.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

function extractStory(html) {
  const marker = '<p class="story-text">'
  const start = html.indexOf(marker)
  const end = html.indexOf('</p>', start + marker.length)
  assert.ok(start >= 0 && end > start, 'editorial story must be rendered')
  return html.slice(start + marker.length, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Wörthersee is a standalone global natural destination in Carinthia', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 46.625, lon: 14.15278 })
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten').destination_ids.includes(id))
})

test('Wörthersee has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Wörthersee renders the shared SSR contract, story and licensed hero photo in all seven locales', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Blick_zum_Gebirge_der_Karawanken_und_W%C3%B6rthersee%2C_K%C3%A4rnten.jpg')
  assert.equal(photos.photos[id].author, 'Naturpuur')
  assert.equal(photos.photos[id].license, 'CC BY 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by/4.0/deed.en')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Lake Wörthersee',
      lat: '46.625', lon: '14.15278',
      mapLat: '46.625', mapLon: '14.15278',
      entityType: 'BodyOfWater', storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('"@type":"BodyOfWater"'), locale + ': lake structured data')
    assert.ok(html.includes('Naturpuur'), locale + ': photo author')
    assert.ok(html.includes('CC BY 4.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/deed.en'), locale + ': license URL')
    assert.ok(html.includes('lat=46.625&amp;lon=14.15278&amp;zoom=12'), locale + ': Wörthersee map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': eight discovery cards')
    const length = extractStory(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

test('Wörthersee rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
