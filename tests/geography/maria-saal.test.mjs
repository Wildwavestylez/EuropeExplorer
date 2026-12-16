import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/maria-saal.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-maria-saal'
const slug = '/places/austria/maria-saal'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-maria-saal.json', import.meta.url), 'utf8'))
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

function story(html) {
  const start = html.indexOf('<p class="story-text">') + '<p class="story-text">'.length
  const end = html.indexOf('</p>', start)
  assert.ok(start >= '<p class="story-text">'.length && end > start, 'editorial story must be rendered')
  return html.slice(start, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Maria Saal is a standalone global landmark, not a parent city page', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, slug)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, locales)
  assert.deepEqual(destination.coordinates, { lat: 46.681147, lon: 14.346264 })
})

test('Maria Saal has eight global nearest destinations and seven sitemap routes', async () => {
  const relations = await getDestinationRelations(id)
  for (const locale of locales) {
    assert.equal(relations?.[locale]?.length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap entry')
  }
})

test('Maria Saal has seven complete SSR pages, story length and verified photo attribution', async () => {
  assert.ok(photos.photos[id])
  assert.equal(photos.photos[id].filePage, 'https://commons.wikimedia.org/wiki/File:%22Ein_bekanntes_Pilgerziel_und_ein_historisches_Wahrzeichen_der_Region%22._01.jpg')
  assert.equal(photos.photos[id].author, 'Holger Uwe Schmitt')
  assert.equal(photos.photos[id].license, 'CC BY-SA 4.0')
  assert.equal(photos.photos[id].licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ': SSR response')
    const html = await response.text()
    assert.ok(html.includes('"@type":"Church"'), locale + ': church structured data')
    assert.ok(html.includes('Holger Uwe Schmitt'), locale + ': photo author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': photo license')
    assert.ok(html.includes('lat=46.681147&amp;lon=14.346264&amp;zoom=17'), locale + ': Maria Saal map framing')
    assert.ok(html.includes('id="destination-discovery"'), locale + ': global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': eight discovery cards')
    const length = story(html).length
    assert.ok(length >= 700 && length <= 800, locale + ': story length ' + length)
  }
})
