import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/lavamund.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-lavamund.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

// Regression coverage for the canonical registry route and generated destination assets.
test('Lavamünd is a standalone city destination in Carinthia', () => {
  const destination = registry.destinations.find(item => item.id === 'at-lavamund')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/lavamund')
  assert.deepEqual(destination.coordinates, { lat: 46.642, lon: 14.94112 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten')?.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.[destination.id]?.author, 'JJ55')
  assert.equal(destinationPhotos.photos?.[destination.id]?.license, 'Public domain')
  assert.equal(destinationPhotos.photos?.[destination.id]?.src, 'https://upload.wikimedia.org/wikipedia/commons/6/6a/Muendung_der_Lavant_in_die_Drau.JPG')
  for (const locale of languages) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap route')
})

test('Lavamünd renders all seven localized pages to the shared contract', async () => {
  assert.equal(relationShard.destination_id, 'at-lavamund')
  for (const locale of languages) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-lavamund'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale, slug: '/places/austria/lavamund', name: 'Lavamünd',
      lat: '46.642', lon: '14.94112', mapLat: '46.64200', mapLon: '14.94112',
      entityType: 'City', storyMinLength: 700, storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ' Carinthia breadcrumb')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Muendung_der_Lavant_in_die_Drau.JPG'), locale + ' image metadata')
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/6/6a/Muendung_der_Lavant_in_die_Drau.JPG'), locale + ' hero image URL')
    assert.ok(html.includes('Photo: JJ55 ·'), locale + ' image credit')
    assert.ok(html.includes('lat=46.64200&amp;lon=14.94112&amp;zoom=16&amp;lang=' + locale), locale + ' map deep link')
    assert.ok(html.includes('"latitude":46.642,"longitude":14.94112'), locale + ' structured-data coordinates')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' renders eight discovery cards')
  }
})
