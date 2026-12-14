import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/gars-am-kamp.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-gars-am-kamp.json')
const page = { file: 'austria/gars-am-kamp.js', slug: '/places/austria/gars-am-kamp', name: 'Gars am Kamp', lat: '48.59462', lon: '15.65692', mapLat: '48.59462', mapLon: '15.65692', entityType: 'City' }

function visibleText(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Gars am Kamp is registered as a global Lower Austrian city with valid registry data', () => {
  const ajv = new Ajv2020({ allErrors: true })
  addFormats(ajv)
  assert.equal(ajv.compile(registrySchema)(registry), true, JSON.stringify(ajv.errors))
  assert.equal(ajv.compile(regionsSchema)(regions), true, JSON.stringify(ajv.errors))
  const item = registry.destinations.find(destination => destination.id === 'at-gars-am-kamp')
  assert.ok(item)
  assert.equal(item.route, page.slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.discovery_scope, 'global')
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(regions.regions.find(region => region.id === 'at-lower-austria').destination_ids.includes('at-gars-am-kamp'))
})

test('Gars am Kamp nearest-eight relation shard contains eight ordered destinations in every locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const items = relations.locales[locale]
    assert.equal(items.length, 8, locale + ' has exactly eight nearest destinations')
    assert.equal(new Set(items.map(item => item.id)).size, 8, locale + ' relation IDs are unique')
    assert.ok(items.every(item => item.id !== 'at-gars-am-kamp'), locale + ' excludes Gars am Kamp itself')
    assert.deepEqual(items.map(item => item.distance_km), [...items].map(item => item.distance_km).sort((a, b) => a - b), locale + ' relations are distance ordered')
  }
})

test('Gars am Kamp renders the shared destination contract and researched story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Gars am Kamp returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { ...page, locale })
    assert.deepEqual(failures, [], locale + ' contract failures: ' + failures.join(', '))
    assert.ok(html.includes('Gars_am_Kamp_-_Panorama.JPG'), locale + ' hero photograph is present')
    assert.ok(html.includes('C.Stadler/Bwag'), locale + ' photograph attribution is present')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ' photo licence is present')
    assert.ok(html.includes('lat=48.59462') && html.includes('lon=15.65692') && html.includes('zoom=15'), locale + ' map deep link targets the town centre')
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' renders all eight nearest destinations')
    const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ' editorial story is rendered')
    const story = visibleText(match[1])
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})

test('Gars am Kamp rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'xx' } })
  assert.equal(response.status, 404)
})
