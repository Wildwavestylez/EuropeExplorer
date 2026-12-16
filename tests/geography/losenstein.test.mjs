// Destination-specific verification for Losenstein: castle history, image rights, map focus and global discovery.
import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { existsSync, readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/austria/losenstein.js')
const destination = registry.destinations.find(item => item.id === 'at-losenstein')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const shard = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-losenstein.json', import.meta.url), 'utf8'))
const slug = '/places/austria/losenstein', lat = '47.9249', lon = '14.4340'
const photo = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Losenstein_-_Burgruine.JPG/1280px-Losenstein_-_Burgruine.JPG'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Losenstein_-_Burgruine.JPG'
const mapOfShards = new Map([['at-losenstein', shard]])
setRelationAssets({
 fetch: async request => {
  const id = new URL(request.url).pathname.split('/').pop().replaceAll('.json', '')
  const data = mapOfShards.get(id)
  return data ? new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json' } }) : new Response('Not found', { status: 404 })
 }
})
function decodeHtml(value) {
 return value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>')
}
function distanceKm(a,b) {
 const rad = value => value * Math.PI / 180
 const dLat = rad(b.lat-a.lat), dLon = rad(b.lon-a.lon)
 const x = Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLon/2)**2
 return 6371 * 2 * Math.atan2(Math.sqrt(x),Math.sqrt(1-x))
}
test('Losenstein is an independent global city destination in Upper Austria', () => {
 assert.ok(destination)
 assert.equal(registry.destinations.filter(item => item.id === 'at-losenstein' || item.route === slug).length, 1)
 assert.equal(destination.type, 'city')
 assert.equal(destination.record_status, 'active')
 assert.equal(destination.publication_status, 'source_implemented')
 assert.equal(destination.route, slug)
 assert.equal(destination.source_file, 'functions/[lang]/places/austria/losenstein.js')
 assert.deepEqual(destination.coordinates, { lat: 47.92597, lon: 14.43223 })
 assert.equal(destination.parent_id, null)
 assert.equal(destination.discovery_scope, 'global')
 assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
 assert.ok(region && region.destination_ids.includes('at-losenstein'))
})
test('Losenstein has eight genuine nearest destinations and seven complete localized pages', async () => {
 assert.equal(shard.destination_id, 'at-losenstein')
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const peers = shard.locales[locale], distances = peers.map(item => item.distance_km)
  assert.equal(peers.length, 8, locale + ' has exactly eight nearest destinations')
  assert.equal(new Set(peers.map(item => item.id)).size, 8, locale + ' has no duplicates')
  assert.deepEqual(distances, [...distances].sort((a,b) => a-b), locale + ' is sorted by distance')
  const response = await route.onRequestGet({ params: { lang: locale } })
  assert.equal(response.status, 200, locale + ' route')
  const html = await response.text()
  assert.ok(html.includes('country=AT&amp;lat=' + lat + '&amp;lon=' + lon + '&amp;zoom=15&amp;lang=' + locale), locale + ' map deep link')
  assert.ok(html.includes(photo) && html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ' representative castle photo and attribution')
  assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ' Commons and license links')
  assert.ok(html.includes('1150') && html.includes('1170') && html.includes('1252') && html.includes('1418') && html.includes('1692') && html.includes('1905') && html.includes('1498'), locale + ' local history')
  assert.ok(html.includes('href="/' + locale + '/places/austria"') && html.includes('href="/' + locale + '/places/austria/upper-austria"'), locale + ' breadcrumbs')
  assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' eight related cards')
  const storyStart = html.indexOf('<p class="story-text">') + '<p class="story-text">'.length
  const storyEnd = html.indexOf('</p>', storyStart)
  assert.ok(storyStart >= 0 && storyEnd > storyStart, locale + ' editorial story exists')
  const story = decodeHtml(html.slice(storyStart,storyEnd))
  assert.ok(story.length >= 700 && story.length <= 800, locale + ' editorial story is 700–800 characters (got ' + story.length + ')')
  const rendered = await onRequest({ request: new Request('https://europe-explorer.org/' + locale + slug), next: async () => new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }) })
  const finalHtml = await rendered.text()
  assert.match(finalHtml, /id="destination-discovery"/, locale + ' global discovery section')
  assert.equal((finalHtml.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ' eight global cards')
  for (const peer of peers) assert.ok(finalHtml.includes('href="/' + locale + peer.route + '"'), locale + ' links to ' + peer.id)
 }
})
test('Nearby global destinations whose generated shard includes Losenstein retain correct localized discovery', async () => {
 const candidates = registry.destinations
  .filter(item => item.id !== 'at-losenstein' && item.record_status === 'active' && ['source_implemented','published'].includes(item.publication_status) && item.discovery_scope !== 'local_cluster' && item.source_file && item.route && item.coordinates)
  .map(item => ({ item, distance: distanceKm(destination.coordinates,item.coordinates) }))
  .filter(entry => entry.distance <= 120)
  .sort((a,b) => a.distance-b.distance)
  .slice(0,24)
 const affected = []
 for (const {item} of candidates) {
  const path = new URL('../../data/geography/relations/' + item.id + '.json', import.meta.url)
  if (!existsSync(path)) continue
  const relation = JSON.parse(readFileSync(path,'utf8'))
  if (!SUPPORTED_DESTINATION_LOCALES.some(locale => relation.locales?.[locale]?.some(peer => peer.id === 'at-losenstein'))) continue
  affected.push({item,relation})
  mapOfShards.set(item.id,relation)
 }
 for (const {item,relation} of affected) {
  const page = await import('../../' + item.source_file)
  assert.equal(relation.destination_id,item.id)
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
   const peers = relation.locales[locale]
   if (!peers.some(peer => peer.id === 'at-losenstein')) continue
   assert.equal(peers.length,8,item.id + ' ' + locale + ' has eight nearest destinations')
   assert.equal(new Set(peers.map(peer => peer.id)).size,8,item.id + ' ' + locale + ' has no duplicates')
   const response = await page.onRequestGet({params:{lang:locale}})
   assert.equal(response.status,200,item.id + ' ' + locale + ' SSR route')
   const html = await response.text()
   const rendered = await onRequest({request:new Request('https://europe-explorer.org/' + locale + item.route),next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})})
   const finalHtml = await rendered.text()
   assert.match(finalHtml,/id="destination-discovery"/,item.id + ' ' + locale + ' discovery section')
   assert.equal((finalHtml.match(/class="destination-discovery-card"/g)||[]).length,8,item.id + ' ' + locale + ' eight global cards')
   for (const peer of peers) assert.ok(finalHtml.includes('href="/' + locale + peer.route + '"'),item.id + ' ' + locale + ' links to ' + peer.id)
  }
 }
 assert.ok(affected.length > 0,'at least one nearby destination relation shard includes Losenstein')
})
