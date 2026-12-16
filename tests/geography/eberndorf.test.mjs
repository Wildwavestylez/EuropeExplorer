import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/eberndorf.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const photos = readJson('../../data/geography/destination-photos.json')
const relations = readJson('../../data/geography/relations/at-eberndorf.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/austria/eberndorf'
const id = 'at-eberndorf'
const photoUrl = 'https://upload.wikimedia.org/wikipedia/commons/8/82/Eberndorf%2C_monastery_04.jpg'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Eberndorf,_monastery_04.jpg'
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relations), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Eberndorf is a standalone Carinthia market-town destination', () => {
  const destination = registry.destinations.find(item => item.id === id)
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_2')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.deepEqual(destination.coordinates, { lat: 46.592570, lon: 14.640700 })
  assert.deepEqual(destination.supported_languages, locales)
  assert.ok(destination.aliases.includes('Dobrla vas'))
  assert.ok(regions.regions.find(item => item.id === 'at-kaernten')?.destination_ids.includes(id))
  assert.equal(photos.photos?.[id]?.author, 'Ajznponar')
  assert.equal(photos.photos?.[id]?.license, 'CC0 1.0')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ' sitemap route')
})

test('All seven server-rendered language variants satisfy the shared destination contract', async () => {
  assert.equal(relations.destination_id, id)
  for (const locale of locales) {
    assert.equal(relations.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relations.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes(id), locale + ' excludes itself')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale, slug, name: 'Eberndorf',
      lat: '46.592570', lon: '14.640700',
      entityType: 'City', storyMinLength: 700, storyMaxLength: 800
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/austria/kaernten"'), locale + ' localized Carinthia breadcrumb')
    assert.ok(html.includes(photoUrl) && html.includes(photoPage), locale + ' hero photo and attribution')
    assert.ok(html.includes('Photo: Ajznponar ·') && html.includes('CC0 1.0'), locale + ' author and license')
    assert.ok(html.includes('width="3200" height="1800"'), locale + ' original photo dimensions')
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
