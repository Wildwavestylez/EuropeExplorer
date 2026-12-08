import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import destinationPhotos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import relations from '../../data/geography/relations/cz-kralovice.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kralovice.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
const locales=['cs','de','en','es','fr','it','nl'],slug='/places/czechia/kralovice'
const lat='49.9795966',lon='13.4839299',mapLat='49.9795966',mapLon='13.4839299'
test('Kralovice is registered as a city in West Bohemia with representative historic-centre coordinates',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-kralovice')
 assert.ok(item);assert.equal(item.name,'Kralovice');assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.route,slug);assert.equal(item.record_status,'active');assert.equal(item.publication_status,'published')
 assert.equal(item.deployment_verified,true);assert.deepEqual(item.supported_languages,locales)
 assert.ok(regions.regions.find(entry=>entry.id==='cz-west-bohemia').destination_ids.includes('cz-kralovice'))
})
test('Kralovice renders the destination contract in all seven localized variants',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text(),failures=inspectDestinationHtml(html,{locale,slug,name:'Kralovice',lat,lon,mapLat,mapLon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': '+failures.join(', '))
  assert.ok(html.includes('/'+locale+'/places/czechia/west-bohemia'))
  const a=html.indexOf('<section class="story"'),b=html.indexOf('<p>',a)+3,c=html.indexOf('</p>',b),story=html.slice(b,c)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
 }
})
test('Kralovice uses the verified Church of St Peter and St Paul photograph and complete attribution',async()=>{
 const html=await(await onRequestGet({params:{lang:'cs'}})).text()
 assert.ok(html.includes('Lucie Voříšková'));assert.ok(html.includes('CC BY-SA 4.0'))
 assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Kostel_kralovice.jpg'))
 assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
 assert.match(html,/class="hero-photo"[^>]+width="960" height="1280" alt=/)
 assert.deepEqual(destinationPhotos.photos['cz-kralovice'],{"src":"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Kostel_kralovice.jpg/960px-Kostel_kralovice.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Kostel_kralovice.jpg","author":"Lucie Voříšková","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/"})
})
test('Kralovice has exactly eight generated global neighbours in all seven locales',()=>{
 for(const locale of locales) assert.equal(relations.locales[locale].length,8,locale)
})
test('Kralovice receives eight global nearest-eight cards',async()=>{
 for(const locale of locales){
  const html=await destinationDiscoveryHtml(locale,'cz-kralovice')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})

test('Kralovice chronology correctly places the 1623 confiscation before the monastery dissolution',async()=>{
 for(const locale of locales){
  const html=await(await onRequestGet({params:{lang:locale}})).text()
  assert.ok(html.includes('1623'),locale)
  assert.ok(html.includes('1785'),locale)
  assert.ok(!html.includes('Thirty Years'),locale)
 }
})
