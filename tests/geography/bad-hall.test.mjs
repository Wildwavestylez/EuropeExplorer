// Targeted SSR, editorial, map and discovery contract for Bad Hall.
import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'
const route = await import('../../functions/[lang]/places/austria/bad-hall.js')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === 'at-bad-hall')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const slug = '/places/austria/bad-hall'
const mapLat = '48.033403'
const mapLon = '14.208658'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg/1280px-Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Bad_Hall_Kurpromenade_Trinkhalle-1438.jpg'
const peers = Array.from({length:8}, (_, index) => ({id:'test-peer-' + (index + 1),name:'Test destination ' + (index + 1),route:'/places/austria/test-peer-' + (index + 1),country_code:'AT',type:'city',distance_km:index + 1}))
const testRelations = Object.fromEntries(SUPPORTED_DESTINATION_LOCALES.map(lang => [lang, peers]))
setRelationAssets({fetch:async request => new URL(request.url).pathname.endsWith('/at-bad-hall.json') ? new Response(JSON.stringify({destination_id:'at-bad-hall',locales:testRelations}),{headers:{'content-type':'application/json'}}) : new Response('Not found',{status:404})})
test('Bad Hall is an independent global city destination in Upper Austria',()=>{
 assert.ok(destination);assert.equal(registry.destinations.filter(item=>item.id==='at-bad-hall'||item.route===slug).length,1)
 assert.equal(destination.type,'city');assert.equal(destination.record_status,'active');assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false);assert.equal(destination.route,slug);assert.equal(destination.source_file,'functions/[lang]/places/austria/bad-hall.js')
 assert.deepEqual(destination.coordinates,{lat:48.033403,lon:14.208658});assert.equal(destination.parent_id,null);assert.equal(destination.discovery_scope,'global')
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES);assert.ok(region&&region.destination_ids.includes('at-bad-hall'))
})
test('All seven Bad Hall pages satisfy localized SSR, map, photo, sitemap and discovery contracts',async()=>{
 for(const lang of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug,name:'Bad Hall',lat:mapLat,lon:mapLon,mapLat,mapLon,entityType:'City',storyMinLength:700,storyMaxLength:800}),[],lang+' shared page contract')
  assert.ok(html.includes('country=AT&amp;lat='+mapLat+'&amp;lon='+mapLon+'&amp;zoom=16&amp;lang='+lang),lang+' map deep link')
  assert.ok(html.includes(photoSrc)&&html.includes('Isiwal')&&html.includes('CC BY-SA 4.0'),lang+' hero photo attribution')
  assert.ok(html.includes(photoPage)&&html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),lang+' Commons and license links')
  assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+' country breadcrumb');assert.ok(html.includes('href="/'+lang+'/places/austria/upper-austria"'),lang+' regional breadcrumb')
  assert.ok(sitemap.includes('https://europe-explorer.org/'+lang+slug),lang+' sitemap entry');assert.equal(testRelations[lang]?.length,8,lang+' renders eight discovery cards')
  const rendered=await onRequest({request:new Request('https://europe-explorer.org/'+lang+slug),next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})})
  const finalHtml=await rendered.text();assert.match(finalHtml,/id="destination-discovery"/,lang+' global nearest-eight section')
  assert.doesNotMatch(finalHtml,/<section class="landmarks"/,lang+' no artificial child landmark cluster')
  for(const peer of testRelations[lang])assert.ok(finalHtml.includes('href="/'+lang+peer.route+'"'),lang+' nearest destination '+peer.id)
 }
})
