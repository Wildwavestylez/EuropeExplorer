import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import destinationPhotos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/ostrov.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
const locales=['cs','de','en','es','fr','it','nl'],slug='/places/czechia/ostrov'
const lat='50.305926',lon='12.939067',mapLat='50.3046564',mapLon='12.9398539'
test('Ostrov is registered as a city in West Bohemia with representative coordinates',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-ostrov')
 assert.ok(item);assert.equal(item.name,'Ostrov');assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.route,slug);assert.equal(item.record_status,'active');assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false);assert.deepEqual(item.supported_languages,locales);assert.equal(item.localized_names.de,'Schlackenwerth')
 assert.ok(regions.regions.find(entry=>entry.id==='cz-west-bohemia').destination_ids.includes('cz-ostrov'))
})
test('Ostrov renders the shared destination contract in all seven locales',async()=>{
 for(const locale of locales){const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text(),failures=inspectDestinationHtml(html,{locale,slug,name:'Ostrov',lat,lon,mapLat,mapLon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': '+failures.join(', '));assert.ok(html.includes('/'+locale+'/places/czechia/west-bohemia'))
  const a=html.indexOf('<section class="story"'),b=html.indexOf('<p>',a)+3,c=html.indexOf('</p>',b),story=html.slice(b,c)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
 }
})
test('Ostrov uses the verified Palace of Princes photograph with complete attribution',async()=>{
 const html=await(await onRequestGet({params:{lang:'cs'}})).text()
 assert.ok(html.includes('Lubor Ferenc'));assert.ok(html.includes('CC BY-SA 4.0'));assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Ostrov_nad_Oh%C5%99%C3%AD_z%C3%A1mek_pal%C3%A1c_princ%C5%AF_(5).jpg'))
 assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'));assert.match(html,/class="hero-photo"[^>]+width="960" height="540" alt=/)
 assert.deepEqual(destinationPhotos.photos['cz-ostrov'],{src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Ostrov_nad_Oh%C5%99%C3%AD_z%C3%A1mek_pal%C3%A1c_princ%C5%AF_%285%29.jpg/960px-Ostrov_nad_Oh%C5%99%C3%AD_z%C3%A1mek_pal%C3%A1c_princ%C5%AF_%285%29.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Ostrov_nad_Oh%C5%99%C3%AD_z%C3%A1mek_pal%C3%A1c_princ%C5%AF_(5).jpg',author:'Lubor Ferenc',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'})
})
test('Ostrov receives eight global nearest-eight cards and its photo is reusable by neighbours',async()=>{
 for(const locale of locales){const html=await destinationDiscoveryHtml(locale,'cz-ostrov');assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)}
 const kv=await destinationDiscoveryHtml('cs','cz-karlovy-vary');assert.ok(kv.includes('/cs/places/czechia/ostrov'));assert.ok(kv.includes('Lubor Ferenc'));assert.ok(kv.includes('CC BY-SA 4.0'))
})
