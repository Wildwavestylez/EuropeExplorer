import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/kirchschlag-in-der-buckligen-welt.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-kirchschlag-in-der-buckligen-welt.json')
const photos = readJson('../../data/geography/destination-photos.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const source = readFileSync(new URL('../../functions/[lang]/places/austria/kirchschlag-in-der-buckligen-welt.js', import.meta.url), 'utf8')
const languages = SUPPORTED_DESTINATION_LOCALES
const page = { file: 'austria/kirchschlag-in-der-buckligen-welt.js', slug: '/places/austria/kirchschlag-in-der-buckligen-welt', name: 'Kirchschlag in der Buckligen Welt', lat: '47.5023', lon: '16.29644', mapLat: '47.5023', mapLon: '16.29644', entityType: 'City' }
const visibleText = value => value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')

setRelationAssets({ fetch: async () => new Response(JSON.stringify(relations), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Kirchschlag is registered as a global Lower Austrian city', () => {
  const ajv = new Ajv2020({ allErrors: true }); addFormats(ajv)
  const vr = ajv.compile(registrySchema); assert.equal(vr(registry), true, JSON.stringify(vr.errors, null, 2))
  const vg = ajv.compile(regionsSchema); assert.equal(vg(regions), true, JSON.stringify(vg.errors, null, 2))
  const destination = registry.destinations.find(item => item.id === 'at-kirchschlag-in-der-buckligen-welt')
  assert.ok(destination)
  assert.equal(destination.name, 'Kirchschlag in der Buckligen Welt')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.significance_tier, 'tier_3')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, page.slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/kirchschlag-in-der-buckligen-welt.js')
  assert.deepEqual(destination.coordinates, { lat: 47.5023, lon: 16.29644 })
  assert.equal(destination.parent_id, null)
  assert.deepEqual(destination.supported_languages, languages)
  const region = regions.regions.find(item => item.id === 'at-lower-austria')
  assert.ok(region && region.destination_ids.includes(destination.id))
  for (const lang of languages) {
    assert.equal(relations.locales[lang].length, 8, lang + ': eight nearest destinations')
    assert.equal(new Set(relations.locales[lang].map(item => item.id)).size, 8, lang + ': no duplicates')
    assert.ok(!relations.locales[lang].some(item => item.id === destination.id), lang + ': excludes itself')
  }
})

test('Kirchschlag renders seven localized SSR pages that satisfy the shared page contract', async () => {
  for (const lang of languages) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale: lang }), [], lang + ': shared destination contract')
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + lang + page.slug + '">'), lang + ': canonical')
    assert.ok(html.includes('hreflang="x-default"'), lang + ': x-default')
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), lang + ': alternate ' + locale)
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + ': country breadcrumb')
    assert.ok(html.includes('href="/' + lang + '/places/austria/lower-austria"'), lang + ': region breadcrumb')
    assert.ok(html.includes('CC BY-SA 4.0') && html.includes('C.Stadler/Bwag'), lang + ': image attribution')
    assert.ok(html.includes('class="destination-discovery"'), lang + ': nearest-eight discovery')
    assert.equal((html.match(/class="destination-discovery-item"/g) || []).length, 8, lang + ': exactly eight cards')
    const story = html.match(/<p class="story-text">([\\s\\S]*?)<\\/p>/)
    assert.ok(story, lang + ': editorial story')
    assert.ok(visibleText(story[1]).length >= 700 && visibleText(story[1]).length <= 800, lang + ': story length ' + visibleText(story[1]).length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + page.slug), lang + ': sitemap entry')
  }
})

test('Kirchschlag hero photo metadata is complete and included in the generated index', () => {
  assert.ok(source.includes('File:Kirchschlag_in_der_Buckligen_Welt_-_Burgruine_(1).JPG'))
  assert.ok(source.includes("author: 'C.Stadler/Bwag'"))
  assert.ok(source.includes("license: 'CC BY-SA 4.0'"))
  assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
  assert.ok(photos.photos['at-kirchschlag-in-der-buckligen-welt'])
  assert.equal(photos.photos['at-kirchschlag-in-der-buckligen-welt'].author, 'C.Stadler/Bwag')
})
