import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/villach.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-villach.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Villach is a standalone Carinthia city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'at-villach')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city', 'Villach is a standalone city hub')
  assert.equal(destination.significance_tier, 'tier_2')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/villach')
  assert.deepEqual(destination.coordinates, { lat: 46.614560, lon: 13.847165 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten')?.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.[destination.id]?.author, 'Leonhard Lenz')
  assert.equal(destinationPhotos.photos?.[destination.id]?.license, 'CC0 1.0')
  for (const locale of languages) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap route')
})

test('Villach renders all seven localized pages to the shared contract', async () => {
  assert.equal(relationShard.destination_id, 'at-villach')
  for (const locale of languages) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-villach'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/austria/villach',
      name: 'Villach',
      lat: '46.614560',
      lon: '13.847165',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ' Carinthia breadcrumb')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Stadtpfarrkirche_Sankt_Jakob_Villach_2026-01-21_01.jpg'), locale + ' image metadata')
    assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Stadtpfarrkirche_Sankt_Jakob_Villach_2026-01-21_01.jpg/960px-Stadtpfarrkirche_Sankt_Jakob_Villach_2026-01-21_01.jpg'), locale + ' hero image URL')
    assert.ok(html.includes('Photo: Leonhard Lenz ·'), locale + ' image credit')
  }
})
