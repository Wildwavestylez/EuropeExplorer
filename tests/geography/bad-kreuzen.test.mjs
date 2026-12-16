import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/bad-kreuzen.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-bad-kreuzen.json')
const source = readFileSync(new URL('../../functions/[lang]/places/austria/bad-kreuzen.js', import.meta.url), 'utf8')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Bad Kreuzen is a standalone global city destination in Upper Austria', () => {
  const ajv = new Ajv2020({ allErrors: true })
  addFormats(ajv)
  const validateRegistry = ajv.compile(registrySchema)
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2))
  const validateRegions = ajv.compile(regionsSchema)
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2))
  const destination = registry.destinations.find(item => item.id === 'at-bad-kreuzen')
  assert.ok(destination)
  assert.equal(destination.name, 'Bad Kreuzen')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/bad-kreuzen')
  assert.deepEqual(destination.coordinates, { lat: 48.26658, lon: 14.80741 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(regions.regions.find(item => item.id === 'at-upper-austria')?.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.[destination.id]?.author, 'C.Stadler/Bwag')
  assert.equal(destinationPhotos.photos?.[destination.id]?.license, 'CC BY-SA 4.0')
  for (const locale of languages) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap route')
})

test('Bad Kreuzen renders seven localized pages to the shared destination contract', async () => {
  assert.equal(relationShard.destination_id, 'at-bad-kreuzen')
  assert.deepEqual(Object.keys(relationShard.locales).sort(), languages)
  for (const locale of languages) {
    assert.equal(relationShard.locales[locale].length, 8, locale + ': eight nearest destinations')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ': unique nearest destinations')
    assert.ok(!ids.includes('at-bad-kreuzen'), locale + ': excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/austria/bad-kreuzen',
      name: 'Bad Kreuzen',
      lat: '48.26658',
      lon: '14.80741',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/upper-austria"'), locale + ': Upper Austria breadcrumb')
    assert.ok(html.includes('Wolfsschlucht'), locale + ': gorge content')
    const castleLabel = locale === 'fr' ? 'château de Kreuzen' : 'Burg Kreuzen'
    assert.ok(html.includes(castleLabel), locale + ': castle content')
    assert.ok(html.includes('Bad_Kreuzen_-_Ortsansicht.JPG'), locale + ': verified town photograph')
    assert.ok(html.includes('Photo: C.Stadler/Bwag ·'), locale + ': image attribution')
  }
})

test('Bad Kreuzen hero photograph metadata is complete and verified', () => {
  assert.ok(source.includes('https://commons.wikimedia.org/wiki/File:Bad_Kreuzen_-_Ortsansicht.JPG'))
  assert.ok(source.includes("author: 'C.Stadler/Bwag'"))
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"))
  assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(source.includes('loading="eager"'))
  assert.ok(source.includes('object-fit:contain'))
})

test('Unsupported locale is not published', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
