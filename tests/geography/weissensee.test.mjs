import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/weissensee.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const id = 'at-weissensee'
const slug = '/places/austria/weissensee'
const destination = registry.destinations.find(item => item.id === id)
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-weissensee.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

function extractStory(html) {
  const marker = '<p class="story-text">'
  const start = html.indexOf(marker)
  const end = html.indexOf('</p>', start + marker.length)
  assert.ok(start >= 0 && end > start, 'editorial story must be rendered')
  return html.slice(start + marker.length, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Weißensee is a standalone municipality destination in the global network', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.ok(destination.aliases.includes('Weissensee Nature Park, Carinthia'))
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.deepEqual(destination.coordinates, { lat: 46.71795, lon: 13.29024 })
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten').destination_ids.includes(id))
})

test('Weißensee has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Weißensee renders the shared SSR contract, seven localized stories and licensed hero photo', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Wei%C3%9Fensee%2C_Carinthia_%28view_from_the_southeast%29.jpg')
  assert.equal(photos.photos[id].author, 'Carsten Steger')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Weißensee',
      lat: '46.71795', lon: '13.29024',
      mapLat: '46.71795', mapLon: '13.29024',
      entityType: 'TouristDestination', storyMinLength: 700, storyMaxLength: 800
    }), [], locale + ': shared destination page contract')
    assert.ok(html.includes('Carsten Steger'), locale + ': photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': photo license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('lat=46.71795&amp;lon=13.29024&amp;zoom=14'), locale + ': Techendorf map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': eight discovery cards')
    const length = extractStory(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

test('Weißensee rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
