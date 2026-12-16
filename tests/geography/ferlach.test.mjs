import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/ferlach.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-ferlach'
const slug = '/places/austria/ferlach'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-ferlach.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

function story(html) {
  const start = html.indexOf('<p class="story-text">') + '<p class="story-text">'.length
  const end = html.indexOf('</p>', start)
  assert.ok(start >= '<p class="story-text">'.length && end > start, 'editorial story must be rendered')
  return html.slice(start, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Ferlach is a standalone global city destination', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 46.525544, lon: 14.299842 })
})

test('Ferlach has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of locales) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Ferlach has seven complete SSR pages, story length and verified photo attribution', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:Ferlach_Sponheimer_Platz_1_Schloss_17052011_333.jpg')
  assert.equal(photos.photos[id].author, 'Johann Jaritz')
  assert.equal(photos.photos[id].license, 'CC BY-SA 3.0 AT')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en')
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.ok(html.includes('"@type":"City"'), locale + ': city structured data')
    assert.ok(html.includes('Johann Jaritz'), locale + ': photo author')
    assert.ok(html.includes('CC BY-SA 3.0 AT'), locale + ': photo license')
    assert.ok(html.includes('lat=46.525544&amp;lon=14.299842&amp;zoom=16'), locale + ': Ferlach map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': eight discovery cards')
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})

const affectedNeighborIds = [
  'at-bodental-meerauge',
  'at-klagenfurt-am-woerthersee',
  'at-maria-saal',
  'at-maria-woerth',
  'at-sankt-veit-an-der-glan',
  'at-tscheppaschlucht',
  'at-volkermarkt'
]

test('Ferlach is reflected in every changed neighboring nearest-eight shard', () => {
  for (const neighborId of affectedNeighborIds) {
    const shard = JSON.parse(readFileSync(new URL('../../data/geography/relations/' + neighborId + '.json', import.meta.url), 'utf8'))
    assert.equal(shard.destination_id, neighborId)
    for (const locale of locales) {
      const links = shard.locales?.[locale]
      assert.equal(links?.length, 8, neighborId + ' ' + locale + ': exactly eight nearest destinations')
      assert.ok(links.some(link => link.id === id && link.route === slug), neighborId + ' ' + locale + ': Ferlach is linked')
      const distances = links.map(link => link.distance_km)
      assert.deepEqual(distances, [...distances].sort((a, b) => a - b), neighborId + ' ' + locale + ': nearest-first order')
    }
  }
})
