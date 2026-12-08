import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import destinationPhotos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kraslice.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales=['cs','de','en','es','fr','it','nl']
const slug='/places/czechia/kraslice'
const lat='50.323722',lon='12.517469',mapLat='50.32946',mapLon='12.508842'

test('Kraslice is registered as a city in West Bohemia with representative coordinates',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-kraslice')
 assert.ok(item);assert.equal(item.name,'Kraslice')
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.route,slug);assert.equal(item.record_status,'active')
 assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.supported_languages,locales);assert.equal(item.localized_names.de,'Graslitz')
 const west=regions.regions.find(entry=>entry.id==='cz-west-bohemia')
 assert.ok(west.destination_ids.includes('cz-kraslice'))
})

test('Kraslice renders the shared destination contract in all seven locales',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Kraslice',lat,lon,mapLat,mapLon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': '+failures.join(', '))
  assert.ok(html.includes('/'+locale+'/places/czechia/west-bohemia'),locale+': regional breadcrumb')
  const a=html.indexOf('<section class="story"'),b=html.indexOf('<p>',a)+3,c=html.indexOf('</p>',b)
  const story=html.slice(b,c)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
 }
})

test('Kraslice uses the verified Church of Corpus Christi photograph with complete attribution',async()=>{
 const html=await(await onRequestGet({params:{lang:'cs'}})).text()
 assert.ok(html.includes('Vlach Pavel'));assert.ok(html.includes('CC BY-SA 4.0'))
 assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
 assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Kraslice_(1).jpg'))
 assert.match(html,/class="hero-photo"[^>]+width="960" height="720" alt=/)
 assert.deepEqual(destinationPhotos.photos['cz-kraslice'],{
  src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Kraslice_%281%29.jpg/960px-Kraslice_%281%29.jpg',
  filePage:'https://commons.wikimedia.org/wiki/File:Kraslice_(1).jpg',
  author:'Vlach Pavel',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
 })
})

test('Kraslice receives eight global nearest-eight cards and its photo is reusable by neighbours',async()=>{
 for(const locale of locales){
  const html=await destinationDiscoveryHtml(locale,'cz-kraslice')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
  assert.ok(html.includes('destination-discovery-region'),locale+': West Bohemia context')
 }
 const sokolov=await destinationDiscoveryHtml('cs','cz-sokolov')
 assert.ok(sokolov.includes('/cs/places/czechia/kraslice'))
 assert.ok(sokolov.includes('Vlach Pavel'));assert.ok(sokolov.includes('CC BY-SA 4.0'))
})
