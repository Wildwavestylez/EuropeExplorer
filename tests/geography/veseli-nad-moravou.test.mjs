import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/veseli-nad-moravou.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const relationShard=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-veseli-nad-moravou.json',import.meta.url),'utf8'))
const photoIndex=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const slug='/places/czechia/veseli-nad-moravou'
const lat='48.953643',lon='17.378732'

function extractStory(html){
 const start=html.indexOf('<section class="story"')
 const headingEnd=html.indexOf('</h2>',start)
 const paragraphStart=html.indexOf('<p>',headingEnd)
 const paragraphEnd=html.indexOf('</p>',paragraphStart)
 assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,'Veselí editorial story is rendered')
 return html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}

test('Veselí nad Moravou is an independent global city in South Moravia',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-veseli-nad-moravou')
 assert.ok(item)
 assert.equal(item.type,'city')
 assert.equal(item.route,slug)
 assert.equal(item.parent_id,null)
 assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(entry=>entry.id==='cz-south-moravia')
 assert.ok(region)
 assert.ok(region.destination_ids.includes(item.id))
})

test('Veselí renders seven localized SSR pages and verified landmark photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.ok(html.includes('Kostel_sv._Bartolom%C4%9Bje_Vesel%C3%AD_nad_Moravou.jpg'),locale+': church photo')
  assert.ok(html.includes('Veselinadmoravou'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  for(const year of ['1261','1397','1739','1883','1936'])assert.ok(story.includes(year),locale+': verified historical year '+year)
  assert.ok(html.includes('"latitude":48.953643,"longitude":17.378732'),locale+': structured coordinates')
  assert.ok(html.includes('lat=48.953643')&&html.includes('lon=17.378732'),locale+': map deep link')
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Veselí nad Moravou',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': shared destination contract')
  assert.ok(html.indexOf('class="cta"')<html.indexOf('class="hero-photo"'),locale+': CTA precedes hero photo')
 }
})

test('Veselí has eight generated nearest destinations in all seven locales',async()=>{
 assert.equal(relationShard.destination_id,'cz-veseli-nad-moravou')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const nearby=relationShard.locales[locale]
  assert.equal(nearby.length,8,locale+': exactly eight nearest destinations')
  assert.equal(new Set(nearby.map(item=>item.id)).size,8,locale+': no duplicates')
  assert.ok(nearby.every(item=>item.id!=='cz-veseli-nad-moravou'),locale+': source destination excluded')
  assert.deepEqual(nearby.map(item=>item.distance_km),[...nearby.map(item=>item.distance_km)].sort((a,b)=>a-b),locale+': nearest-first order')
  const html=await destinationDiscoveryHtml(locale,'cz-veseli-nad-moravou')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+': eight rendered cards')
 }
})

test('Veselí photo metadata is present in the generated destination photo index',()=>{
 const photo=photoIndex.photos['cz-veseli-nad-moravou']
 assert.ok(photo)
 assert.equal(photo.author,'Veselinadmoravou')
 assert.equal(photo.license,'CC BY-SA 4.0')
 assert.equal(photo.filePage,'https://commons.wikimedia.org/wiki/File:Kostel_sv._Bartolom%C4%9Bje_Vesel%C3%AD_nad_Moravou.jpg')
})

test('Veselí is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
})

test('Veselí rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
