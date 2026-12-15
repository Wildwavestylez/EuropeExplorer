import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/murau.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/murau')
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-murau.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Murau is a standalone Styria city with seven localized SSR pages and global discovery data', async () => {
  assert.ok(page, 'Murau is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'at-murau')
  assert.ok(destination, 'Murau exists in the destination registry')
  assert.equal(destination.route, '/places/austria/murau')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 47.1106, lon: 14.1694 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'at-steiermark')
  assert.ok(region?.destination_ids.includes('at-murau'), 'Murau belongs to the implemented Styria regional guide')
  assert.equal(destinationPhotos.photos?.['at-murau']?.author, 'C.Stadler/Bwag')
  assert.equal(destinationPhotos.photos?.['at-murau']?.license, 'CC BY-SA 4.0')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const neighbours = relationShard.locales?.[locale]
    assert.equal(neighbours?.length, 8, 'Murau has eight generated nearest destinations for ' + locale)
    assert.equal(new Set(neighbours.map(item => item.id)).size, 8, 'Murau neighbours are unique for ' + locale)
    assert.ok(neighbours.every(item => item.id !== 'at-murau'), 'Murau does not link to itself for ' + locale)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/murau'), locale + ': sitemap entry')
  }
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Murau returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=AT') && html.includes('zoom=16'), 'map deep link is focused on Murau for ' + locale)
    assert.ok(html.includes('Murau_-_Schloss_%28a%29.JPG') || html.includes('Murau_-_Schloss_(a).JPG'), 'Murau-specific castle photograph is present for ' + locale)
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), 'photo attribution and licence are present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Murau shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
