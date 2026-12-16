import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/st-andrae-im-lavanttal.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-st-andrae-im-lavanttal.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('St. Andrä im Lavanttal is a standalone Carinthia city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'at-st-andrae-im-lavanttal')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.ok(destination.aliases.includes('St. Andrä'))
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/st-andrae-im-lavanttal')
  assert.deepEqual(destination.coordinates, { lat: 46.76829, lon: 14.81991 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten')?.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.[destination.id]?.author, 'Hubert Isopp')
  assert.equal(destinationPhotos.photos?.[destination.id]?.license, 'CC BY-SA 3.0')
  for (const locale of languages) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap route')
})

test('St. Andrä renders all seven localized pages to the shared contract', async () => {
  assert.equal(relationShard.destination_id, 'at-st-andrae-im-lavanttal')
  for (const locale of languages) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-st-andrae-im-lavanttal'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale, slug: '/places/austria/st-andrae-im-lavanttal', name: 'St. Andrä im Lavanttal',
      lat: '46.76829', lon: '14.81991', mapLat: '46.76506', mapLon: '14.82304',
      entityType: 'City', storyMinLength: 700, storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ' Carinthia breadcrumb')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Sankt_Andrae_Lavanttal_Maria_Loreto.jpg'), locale + ' image metadata')
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/b/b0/Sankt_Andrae_Lavanttal_Maria_Loreto.jpg'), locale + ' hero image URL')
    assert.ok(html.includes('Photo: Hubert Isopp ·'), locale + ' image credit')
    assert.ok(html.includes('lat=46.76506&amp;lon=14.82304&amp;zoom=16&amp;lang=' + locale), locale + ' map deep link')
    assert.ok(html.includes('"latitude":46.76829,"longitude":14.81991'), locale + ' structured-data coordinates')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' renders eight discovery cards')
  }
})
