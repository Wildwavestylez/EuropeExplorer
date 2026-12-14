// Focused regression verification for the seven localized Eggenburg destination routes.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/eggenburg.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-eggenburg.json')
const source = readFileSync(new URL('../../functions/[lang]/places/austria/eggenburg.js', import.meta.url), 'utf8')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const page = {
  file: 'austria/eggenburg.js',
  slug: '/places/austria/eggenburg',
  name: 'Eggenburg',
  lat: '48.64313',
  lon: '15.81631',
  mapLat: '48.64313',
  mapLon: '15.81631',
  entityType: 'City'
}
const languages = [...SUPPORTED_DESTINATION_LOCALES]

function visibleText(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Eggenburg is registered as a global Lower Austrian city destination', () => {
  const ajv = new Ajv2020({ allErrors: true })
  addFormats(ajv)
  const validateRegistry = ajv.compile(registrySchema)
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2))
  const validateRegions = ajv.compile(regionsSchema)
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2))
  const destination = registry.destinations.find(item => item.id === 'at-eggenburg')
  assert.ok(destination)
  assert.equal(destination.name, 'Eggenburg')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.route, '/places/austria/eggenburg')
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/eggenburg.js')
  assert.deepEqual(destination.coordinates, { lat: 48.64313, lon: 15.81631 })
  assert.deepEqual(destination.supported_languages, languages)
  const lowerAustria = regions.regions.find(item => item.id === 'at-lower-austria')
  assert.ok(lowerAustria)
  assert.ok(lowerAustria.destination_ids.includes('at-eggenburg'))
})

test('Eggenburg renders seven localized SSR pages satisfying the shared page contract', async () => {
  for (const locale of languages) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ': shared destination contract')
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ': document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/austria/eggenburg'), locale + ': canonical URL')
    assert.ok(html.includes('hreflang="x-default"'), locale + ': x-default alternate')
    for (const language of languages) assert.ok(html.includes('hreflang="' + language + '"'), locale + ': alternate ' + language)
    assert.ok(html.includes('1277'), locale + ': town rights')
    const ancientSeaLead = {
      cs: 'pravěkému moři',
      de: 'urzeitlichen Meer',
      en: 'prehistoric sea',
      es: 'mar prehistórico',
      fr: 'mer préhistorique',
      it: 'mare preistorico',
      nl: 'prehistorische zee'
    }[locale]
    assert.ok(html.includes(ancientSeaLead), locale + ': localized ancient-sea lead')
    if (locale === 'cs') assert.ok(html.includes('22 miliony let'), locale + ': Czech ancient-sea date')
    assert.ok(html.includes('CC BY-SA 3.0 AT'), locale + ': photo licence')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/eggenburg'), locale + ': sitemap entry')
    const match = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = visibleText(match[1])
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.equal((html.match(/class="related-item"/g) || []).length, 8, locale + ': exactly eight nearest destinations')
    assert.ok(html.includes('id="related-title"'), locale + ': nearest-eight section')
    assert.ok(html.includes('lat=48.64313'), locale + ': map latitude')
    assert.ok(html.includes('lon=15.81631'), locale + ': map longitude')
    assert.ok(html.includes('zoom=16'), locale + ': map zoom')
  }
})

test('Eggenburg relation shard contains eight locale-valid nearest destinations', () => {
  for (const locale of languages) {
    assert.equal(relations.locales[locale].length, 8, locale)
    assert.equal(new Set(relations.locales[locale].map(item => item.id)).size, 8, locale)
    assert.ok(!relations.locales[locale].some(item => item.id === 'at-eggenburg'), locale + ': excludes itself')
  }
})

test('Eggenburg hero image has verified attribution and licence metadata', () => {
  assert.ok(source.includes('Eggenburg_-_Pfarrkirche_hl_Stephanus_und_Stadtmauer.jpg'))
  assert.ok(source.includes("author: 'Haeferl'"))
  assert.ok(source.includes("license: 'CC BY-SA 3.0 AT'"))
  assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/3.0/at/'))
  assert.ok(source.includes('width="3367" height="4490"'))
  assert.ok(source.includes('object-fit:contain'))
})

test('Eggenburg rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
