import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/geras.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-geras.json')
const page = {
  file: 'austria/geras.js',
  slug: '/places/austria/geras',
  name: 'Geras',
  lat: '48.798194',
  lon: '15.673869',
  mapLat: '48.798194',
  mapLon: '15.673869',
  entityType: 'City'
}

function visibleText(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Geras is registered as a global Lower Austrian city with valid registry data', () => {
  const ajv = new Ajv2020({ allErrors: true })
  addFormats(ajv)
  assert.equal(ajv.compile(registrySchema)(registry), true, JSON.stringify(ajv.errors))
  assert.equal(ajv.compile(regionsSchema)(regions), true, JSON.stringify(ajv.errors))
  const item = registry.destinations.find(destination => destination.id === 'at-geras')
  assert.ok(item)
  assert.equal(item.route, page.slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.discovery_scope, 'global')
  assert.deepEqual(item.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(regions.regions.find(region => region.id === 'at-lower-austria').destination_ids.includes('at-geras'))
})

test('Geras nearest-eight relation shard contains eight ordered destinations in every locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const items = relations.locales[locale]
    assert.equal(items.length, 8, locale + ' has exactly eight nearest destinations')
    assert.equal(new Set(items.map(item => item.id)).size, 8, locale + ' relation IDs are unique')
    assert.ok(items.every(item => item.id !== 'at-geras'), locale + ' excludes Geras itself')
    assert.deepEqual(items.map(item => item.distance_km), [...items].map(item => item.distance_km).sort((a, b) => a - b), locale + ' relations are distance ordered')
  }
})

test('Geras renders the shared destination contract and researched story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Geras returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { ...page, locale })
    assert.deepEqual(failures, [], locale + ' contract failures: ' + failures.join(', '))
    assert.ok(html.includes('Geras_0953.jpg'), locale + ' hero photograph is present')
    assert.ok(html.includes('Karl Gruber'), locale + ' photograph attribution is present')
    assert.ok(html.includes('CC BY 3.0 AT'), locale + ' photo licence is present')
    assert.ok(html.includes('lat=48.798194') && html.includes('lon=15.673869') && html.includes('zoom=16'), locale + ' map deep link targets the abbey')
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' renders all eight nearest destinations')
    const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ' editorial story is rendered')
    const story = visibleText(match[1])
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})

test('Geras rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'xx' } })
  assert.equal(response.status, 404)
})
