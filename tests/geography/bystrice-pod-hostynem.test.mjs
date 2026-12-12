import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/bystrice-pod-hostynem.js'
import { onRequestGet as centralMoraviaRequest } from '../../functions/[lang]/places/czechia/central-moravia.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const relationShard=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-bystrice-pod-hostynem.json',import.meta.url),'utf8'))
const photoIndex=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const slug='/places/czechia/bystrice-pod-hostynem'
const lat='49.3979',lon='17.6743'
const photoFile='Z%C3%A1mek_Byst%C5%99ice_p._H.jpg'

function extractStory(html){
 const start=html.indexOf('<section class="story"')
 const headingEnd=html.indexOf('</h2>',start)
 const paragraphStart=html.indexOf('<p>',headingEnd)
 const paragraphEnd=html.indexOf('</p>',paragraphStart)
 assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,'Bystřice pod Hostýnem editorial story is rendered')
 return html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}

test('Bystřice pod Hostýnem is an independent global city in Central Moravia',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-bystrice-pod-hostynem')
 assert.ok(item)
 assert.equal(item.type,'city')
 assert.equal(item.route,slug)
 assert.equal(item.parent_id,null)
 assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(entry=>entry.id==='cz-central-moravia')
 assert.ok(region)
 assert.ok(region.destination_ids.includes(item.id))
})

test('Bystřice pod Hostýnem renders seven localized SSR pages and credited castle photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.ok(html.includes('Státní hrad Bystřice pod Hostýnem.jpg')||html.includes(photoFile),locale+': castle photo URL')
  assert.ok(html.includes('V0lkanic'),locale+': photo author')
  assert.ok(html.includes('CC BY 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'),locale+': license URL')
  assert.ok(html.includes('"latitude":49.3979,"longitude":17.6743'),locale+': structured coordinates')
  assert.ok(html.includes('lat=49.3979')&&html.includes('lon=17.6743')&&html.includes('zoom=16'),locale+': map deep link')
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Bystřice pod Hostýnem',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': shared destination contract')
  assert.ok(html.indexOf('class="cta"')<html.indexOf('class="hero-photo"'),locale+': CTA precedes hero photo')
  assert.ok(html.includes('width="1280" height="720"'),locale+': full portrait image is not cropped')
 }
})

test('Bystřice pod Hostýnem has eight generated nearest destinations in all seven locales',async()=>{
 assert.equal(relationShard.destination_id,'cz-bystrice-pod-hostynem')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const nearby=relationShard.locales[locale]
  assert.equal(nearby.length,8,locale+': exactly eight nearest destinations')
  assert.equal(new Set(nearby.map(item=>item.id)).size,8,locale+': no duplicates')
  assert.ok(nearby.every(item=>item.id!=='cz-bystrice-pod-hostynem'),locale+': source destination excluded')
  assert.deepEqual(nearby.map(item=>item.distance_km),[...nearby.map(item=>item.distance_km)].sort((a,b)=>a-b),locale+': nearest-first order')
  const html=await destinationDiscoveryHtml(locale,'cz-bystrice-pod-hostynem')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+': eight rendered cards')
 }
})

test('Bystřice pod Hostýnem photo metadata is present in the generated destination photo index',()=>{
 const photo=photoIndex.photos['cz-bystrice-pod-hostynem']
 assert.ok(photo)
 assert.equal(photo.author,'V0lkanic')
 assert.equal(photo.license,'CC BY 4.0')
 assert.equal(photo.filePage,'https://commons.wikimedia.org/wiki/File:Z%C3%A1mek_Byst%C5%99ice_p._H.jpg')
})

test('Bystřice pod Hostýnem appears in the Central Moravia hub in all seven locales',async()=>{
 const region=regions.regions.find(entry=>entry.id==='cz-central-moravia')
 assert.equal(region.destination_ids.length,23)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await centralMoraviaRequest({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('href="/'+locale+slug+'"'),locale+': regional link')
  assert.ok(html.includes('Bystřice pod Hostýnem'),locale+': regional label')
 }
})

test('Bystřice pod Hostýnem is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
 }
})
