// Destination-specific verification for Weyer: history, image rights, map focus and generated global discovery.
import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/austria/weyer.js')
const destination = registry.destinations.find(item => item.id === 'at-weyer')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const shard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-weyer.json', import.meta.url), 'utf8'))
const slug = '/places/austria/weyer', lat = '47.857478', lon = '14.664486'
const photo = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Weyer_%28O%C3%96%29_-_Kirche.JPG/1280px-Weyer_%28O%C3%96%29_-_Kirche.JPG'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Weyer_(O%C3%96)_-_Kirche.JPG'
setRelationAssets({ fetch: async () => new Response(JSON.stringify(shard), { headers: { 'content-type': 'application/json' } }) })
test('Weyer is registered as an independent global city destination', () => {
 assert.ok(destination); assert.equal(registry.destinations.filter(item => item.id === 'at-weyer' || item.route === slug).length, 1)
 assert.equal(destination.type, 'city'); assert.equal(destination.record_status, 'active'); assert.equal(destination.publication_status, 'source_implemented')
 assert.equal(destination.deployment_verified, false); assert.equal(destination.route, slug); assert.equal(destination.source_file, 'functions/[lang]/places/austria/weyer.js')
 assert.deepEqual(destination.coordinates, { lat: 47.857478, lon: 14.664486 }); assert.equal(destination.parent_id, null); assert.equal(destination.discovery_scope, 'global')
 assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES); assert.ok(region && region.destination_ids.includes('at-weyer'))
})
test('Weyer has eight genuine nearest destinations and seven complete localized pages', async () => {
 assert.equal(shard.destination_id, 'at-weyer')
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const peers = shard.locales[locale], distances = peers.map(item => item.distance_km)
  assert.equal(peers.length, 8, locale + ' has exactly eight nearest destinations')
  assert.equal(new Set(peers.map(item => item.id)).size, 8, locale + ' has no duplicates')
  assert.deepEqual(distances, [...distances].sort((a,b) => a-b), locale + ' is sorted by distance')
  const response = await route.onRequestGet({ params: { lang: locale } }); assert.equal(response.status, 200, locale + ' route')
  const html = await response.text()
  assert.ok(html.includes('country=AT&amp;lat=' + lat + '&amp;lon=' + lon + '&amp;zoom=16&amp;lang=' + locale), locale + ' map deep link')
  assert.ok(html.includes(photo) && html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ' representative photo and attribution')
  assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' Commons and license links')
  assert.ok(html.includes('1259') && html.includes('1390') && html.includes('1561') && html.includes('1532'), locale + ' local history')
  assert.ok(html.includes('href="/' + locale + '/places/austria"') && html.includes('href="/' + locale + '/places/austria/upper-austria"'), locale + ' breadcrumbs')
  assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' eight related cards')
  const rendered = await onRequest({ request: new Request('https://europe-explorer.org/' + locale + slug), next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }) })
  const finalHtml = await rendered.text()
  assert.match(finalHtml, /id="destination-discovery"/, locale + ' global discovery section')
  assert.equal((finalHtml.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' eight global cards')
  for (const peer of peers) assert.ok(finalHtml.includes('href="/' + locale + peer.route + '"'), locale + ' links to ' + peer.id)
 }
})


test('The five existing nearest-eight neighbours affected by Weyer retain correct localized links', async () => {
 const affected = [
  ['at-basilika-sonntagberg', 'basilika-sonntagberg'],
  ['at-nationalpark-kalkalpen', 'nationalpark-kalkalpen'],
  ['at-spital-am-pyhrn', 'spital-am-pyhrn'],
  ['at-waidhofen-an-der-ybbs', 'waidhofen-an-der-ybbs'],
  ['at-windischgarsten', 'windischgarsten']
 ]
 const shards = new Map()
 for (const [id] of affected) {
  shards.set(id, JSON.parse(readFileSync(new URL('../../data/geography/relations/' + id + '.json', import.meta.url), 'utf8')))
 }
 shards.set('at-weyer', shard)
 setRelationAssets({
  fetch: async request => {
   const id = new URL(request.url).pathname.split('/').pop().replace(/\\.json$/, '')
   const data = shards.get(id)
   return data
    ? new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json' } })
    : new Response('Not found', { status: 404 })
  }
 })
 for (const [id, file] of affected) {
  const page = await import('../../functions/[lang]/places/austria/' + file + '.js')
  const relation = shards.get(id)
  assert.equal(relation.destination_id, id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
   const peers = relation.locales[locale]
   assert.equal(peers.length, 8, id + ' ' + locale + ' has eight nearest destinations')
   assert.equal(new Set(peers.map(item => item.id)).size, 8, id + ' ' + locale + ' has no duplicates')
   assert.ok(peers.some(item => item.id === 'at-weyer'), id + ' ' + locale + ' includes Weyer')
   const distances = peers.map(item => item.distance_km)
   assert.deepEqual(distances, [...distances].sort((a,b) => a-b), id + ' ' + locale + ' is sorted by distance')
   const response = await page.onRequestGet({ params: { lang: locale } })
   assert.equal(response.status, 200, id + ' ' + locale + ' SSR route')
   const html = await response.text()
   const rendered = await onRequest({
    request: new Request('https://europe-explorer.org/' + locale + '/places/austria/' + file),
    next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } })
   })
   const finalHtml = await rendered.text()
   assert.match(finalHtml, /id="destination-discovery"/, id + ' ' + locale + ' discovery section')
   assert.equal((finalHtml.match(/class="destination-discovery-card"/g) || []).length, 8, id + ' ' + locale + ' eight rendered cards')
   for (const peer of peers) assert.ok(finalHtml.includes('href="/' + locale + peer.route + '"'), id + ' ' + locale + ' links to ' + peer.id)
  }
 }
})
