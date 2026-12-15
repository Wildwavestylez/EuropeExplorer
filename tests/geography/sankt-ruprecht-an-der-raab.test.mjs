import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/sankt-ruprecht-an-der-raab.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/sankt-ruprecht-an-der-raab', name: 'Sankt Ruprecht an der Raab', lat: '47.154004', lon: '15.662190', entityType: 'City' }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-sankt-ruprecht-an-der-raab.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Sankt Ruprecht an der Raab has seven localized SSR pages and global discovery data', async () => {
  assert.equal(relationShard.destination_id, 'at-sankt-ruprecht-an-der-raab')
  const destination = registry.destinations.find(item => item.id === 'at-sankt-ruprecht-an-der-raab')
  assert.ok(destination)
  assert.equal(destination.route, '/places/austria/sankt-ruprecht-an-der-raab')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 47.154004, lon: 15.662190 })
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-sankt-ruprecht-an-der-raab'))
  assert.equal(destinationPhotos.photos?.['at-sankt-ruprecht-an-der-raab']?.author, 'Ueb-at')
  assert.equal(destinationPhotos.photos?.['at-sankt-ruprecht-an-der-raab']?.license, 'CC BY-SA 3.0')
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
    const neighbourIds = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(neighbourIds).size, 8, locale + ' nearest destinations are unique')
    assert.ok(!neighbourIds.includes('at-sankt-ruprecht-an-der-raab'), locale + ' discovery excludes the current destination')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/sankt-ruprecht-an-der-raab'), locale + ': sitemap entry')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' page contract')
    assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.154004') && html.includes('lon=15.662190') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('Pfarrkirche_Sankt_Ruprecht_an_der_Raab.JPG'), locale + ' hero photograph')
    assert.ok(html.includes('Ueb-at') && html.includes('CC BY-SA 3.0'), locale + ' photo attribution and licence')
    assert.ok(html.includes('width="960" height="1280"'), locale + ' uncropped hero image dimensions')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
    for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
