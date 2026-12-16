import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/peuerbach.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relationShard = readJson('../../data/geography/relations/at-peuerbach.json')
const source = readFileSync(new URL('../../functions/[lang]/places/austria/peuerbach.js', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Peuerbach is registered as a global Upper Austrian city destination', () => {
  const ajv = new Ajv2020({ allErrors: true })
  addFormats(ajv)
  const validateRegistry = ajv.compile(registrySchema)
  assert.equal(validateRegistry(registry), true, JSON.stringify(validateRegistry.errors, null, 2))
  const validateRegions = ajv.compile(regionsSchema)
  assert.equal(validateRegions(regions), true, JSON.stringify(validateRegions.errors, null, 2))
  const destination = registry.destinations.find(item => item.id === 'at-peuerbach')
  assert.ok(destination)
  assert.equal(destination.name, 'Peuerbach')
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, '/places/austria/peuerbach')
  assert.deepEqual(destination.coordinates, { lat: 48.34418, lon: 13.77099 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.deepEqual(Object.keys(relationShard.locales).sort(), languages)
  for (const lang of languages) assert.equal(relationShard.locales[lang].length, 8, lang + ': eight generated nearest destinations')
  const region = regions.regions.find(item => item.id === 'at-upper-austria')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('at-peuerbach'))
})

test('Peuerbach renders seven localized SSR pages with map CTA and eight generated nearest destinations', async () => {
  for (const lang of languages) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('href="https://europe-explorer.org/' + lang + '/places/austria/peuerbach"'), lang + ': canonical URL')
    assert.ok(html.includes('hreflang="x-default"'), lang + ': x-default')
    for (const locale of languages) assert.ok(html.includes('hreflang="' + locale + '"'), lang + ': alternate ' + locale)
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + ': country breadcrumb')
    assert.ok(html.includes('href="/' + lang + '/places/austria/upper-austria"'), lang + ': region breadcrumb')
    assert.ok(html.includes('view=map&amp;country=AT&amp;lat=48.34418&amp;lon=13.77099&amp;zoom=16&amp;lang=' + lang), lang + ': historic-centre map deep link')
    assert.ok(html.includes('"@type":"City"'), lang + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), lang + ': breadcrumb structured data')
    assert.ok(html.includes('Peuerbach_-_Schloss.JPG'), lang + ': castle hero image')
    assert.ok(html.includes('CC BY-SA 3.0 AT'), lang + ': image attribution')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, lang + ': exactly eight nearest destinations')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(story, lang + ': editorial story')
    const text = story[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(text.length >= 700 && text.length <= 800, lang + ': story length ' + text.length)
  }
})

test('Peuerbach hero photograph metadata is complete and verified', () => {
  assert.ok(source.includes('https://commons.wikimedia.org/wiki/File:Peuerbach_-_Schloss.JPG'))
  assert.ok(source.includes('"author": "C.Stadler/Bwag"'))
  assert.ok(source.includes('"license": "CC BY-SA 3.0 AT"'))
  assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/3.0/at/'))
  assert.ok(source.includes('loading="eager"'))
  assert.ok(source.includes('object-fit:contain'))
})
