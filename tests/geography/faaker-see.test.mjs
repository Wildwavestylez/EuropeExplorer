import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/faaker-see.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'at-faaker-see'
const slug = '/places/austria/faaker-see'
const destination = registry.destinations.find(item => item.id === id)
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-faaker-see.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

function extractStory(html) {
  const marker = '<p class="story-text">'
  const start = html.indexOf(marker)
  const end = html.indexOf('</p>', start + marker.length)
  assert.ok(start >= 0 && end > start, 'editorial story must be rendered')
  return html.slice(start + marker.length, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Faaker See is a standalone global natural destination in Carinthia', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.significance_tier, 'tier_2')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 46.57778, lon: 13.925 })
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten').destination_ids.includes(id))
})

test('Faaker See has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Faaker See renders the shared SSR contract, story and licensed hero photo in all seven locales', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:001_Faaker_See_lake_and_Karawanks_mountains_in_Carinthia,_Austria.jpg')
  assert.equal(photos.photos[id].author, 'Marek Ślusarczyk (Tupungato)')
  assert.equal(photos.photos[id].license, 'CC BY 3.0')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.ok(html.includes('<h1>' + "Faaker See" + '</h1>') || html.includes('<h1>' + "Faaker See" + '</h1>') || html.includes('<h1>' + "Lake Faak" + '</h1>') || html.includes('<h1>' + "Lago Faak" + '</h1>') || html.includes('<h1>' + "Lac de Faak" + '</h1>') || html.includes('<h1>' + "Lago di Faak" + '</h1>'), locale + ': localized H1 is present')
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Lake Faak',
      lat: '46.57778', lon: '13.925',
      mapLat: '46.57778', mapLon: '13.925',
      entityType: 'BodyOfWater', storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('"@type":"BodyOfWater"'), locale + ': lake structured data')
    assert.ok(html.includes('Marek Ślusarczyk (Tupungato)'), locale + ': photo author')
    assert.ok(html.includes('CC BY 3.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), locale + ': license URL')
    assert.ok(html.includes('lat=46.57778&amp;lon=13.925&amp;zoom=13'), locale + ': lake map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': eight discovery cards')
    const length = extractStory(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

test('Faaker See rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
