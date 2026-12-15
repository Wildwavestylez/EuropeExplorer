import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/mureck.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/mureck', name: 'Mureck', lat: '46.7075', lon: '15.77472', mapLat: '46.7075', mapLon: '15.77472', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-mureck.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Mureck is a standalone Styria city with seven localized SSR pages and global discovery data', async () => {
  const destination = registry.destinations.find(item => item.id === 'at-mureck')
  assert.ok(destination)
  assert.equal(destination.route, '/places/austria/mureck')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 46.7075, lon: 15.77472 })
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-mureck'))
  assert.equal(destinationPhotos.photos?.['at-mureck']?.author, 'Isiwal')
  assert.equal(destinationPhotos.photos?.['at-mureck']?.license, 'CC BY-SA 4.0')
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' nearest destinations are unique')
    assert.ok(!ids.includes('at-mureck'), locale + ' discovery excludes self')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/mureck'), locale + ' sitemap URL')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' page contract')
    assert.ok(html.includes('country=AT') && html.includes('lat=46.7075') && html.includes('lon=15.77472') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('Mureck_ehem_Bezirksgericht_Hauptplatz_14.jpg'), locale + ' representative hero photograph')
    assert.ok(html.includes('Isiwal') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and licence')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' nearest eight cards')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
