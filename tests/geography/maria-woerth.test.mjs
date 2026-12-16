import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/maria-woerth.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-maria-woerth.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const photo = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Maria_W%C3%B6rth_-_Kirchen.jpg/1280px-Maria_W%C3%B6rth_-_Kirchen.jpg'
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Maria Wörth is a standalone Carinthia city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'at-maria-woerth')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/maria-woerth')
  assert.deepEqual(destination.coordinates, { lat: 46.617742, lon: 14.163542 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten')?.destination_ids.includes(destination.id))
  assert.equal(destinationPhotos.photos?.[destination.id]?.author, 'Neithan90')
  assert.equal(destinationPhotos.photos?.[destination.id]?.license, 'Public domain')
  for (const locale of languages) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + destination.route), locale + ' sitemap route')
})

test('Maria Wörth renders all seven localized pages to the shared contract', async () => {
  assert.equal(relationShard.destination_id, 'at-maria-woerth')
  for (const locale of languages) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-maria-woerth'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/austria/maria-woerth',
      name: 'Maria Wörth',
      lat: '46.617742',
      lon: '14.163542',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ' Carinthia breadcrumb')
    assert.ok(html.includes(photo), locale + ' hero photo')
    assert.ok(html.includes('Neithan90'), locale + ' image author credit')
    assert.ok(html.includes('Public domain'), locale + ' image license credit')
    assert.ok(html.includes('commons.wikimedia.org/wiki/Template:PD-self'), locale + ' license link')
  }
})
