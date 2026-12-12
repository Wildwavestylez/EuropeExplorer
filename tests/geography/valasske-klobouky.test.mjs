import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/valasske-klobouky.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const relationShard=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-valasske-klobouky.json',import.meta.url),'utf8'))
const photoIndex=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const slug='/places/czechia/valasske-klobouky',lat='49.140181',lon='18.007964'
const photoFile='Vala%C5%A1sk%C3%A9_Klobouky%2C_sloup_a_radnice.jpg'
test('Valašské Klobouky is an independent global city in Central Moravia',()=>{
 const item=registry.destinations.find(x=>x.id==='cz-valasske-klobouky')
 assert.ok(item);assert.equal(item.type,'city');assert.equal(item.route,slug);assert.equal(item.parent_id,null)
 assert.equal(item.discovery_scope||'global','global');assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)});assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.ok(regions.regions.find(x=>x.id==='cz-central-moravia').destination_ids.includes(item.id))
})
test('Valašské Klobouky renders seven localized SSR pages and credited town-square photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale);const html=await response.text()
  const start=html.indexOf('<section class="story"'),headingEnd=html.indexOf('</h2>',start),p1=html.indexOf('<p>',headingEnd),p2=html.indexOf('</p>',p1)
  assert.ok(start>=0&&headingEnd>=0&&p1>=0&&p2>p1,locale+': story rendered')
  const story=html.slice(p1+3,p2);assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.ok(html.includes(photoFile));assert.ok(html.includes('Palickap'));assert.ok(html.includes('CC BY-SA 3.0'));assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
  assert.ok(html.includes('"latitude":49.140181,"longitude":18.007964'));assert.ok(html.includes('lat=49.140181')&&html.includes('lon=18.007964')&&html.includes('zoom=16'))
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Valašské Klobouky',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'}),[],locale+': shared contract')
  assert.ok(html.indexOf('class="cta"')<html.indexOf('class="hero-photo"'));assert.ok(html.includes('width="1280" height="960"'))
 }
})
test('Valašské Klobouky has eight generated nearest destinations in all seven locales',async()=>{
 assert.equal(relationShard.destination_id,'cz-valasske-klobouky')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const nearby=relationShard.locales[locale];assert.equal(nearby.length,8,locale);assert.equal(new Set(nearby.map(x=>x.id)).size,8);assert.ok(nearby.every(x=>x.id!=='cz-valasske-klobouky'));assert.deepEqual(nearby.map(x=>x.distance_km),[...nearby.map(x=>x.distance_km)].sort((a,b)=>a-b));const html=await destinationDiscoveryHtml(locale,'cz-valasske-klobouky');assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8)}
})
test('Valašské Klobouky photo metadata is present in the generated destination photo index',()=>{
 const photo=photoIndex.photos['cz-valasske-klobouky'];assert.ok(photo);assert.equal(photo.author,'Palickap');assert.equal(photo.license,'CC BY-SA 3.0');assert.equal(photo.filePage,'https://commons.wikimedia.org/wiki/File:Vala%C5%A1sk%C3%A9_Klobouky%2C_sloup_a_radnice.jpg')
})
test('Valašské Klobouky is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
