import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/otrokovice.js'
import { onRequestGet as centralMoraviaRequest } from '../../functions/[lang]/places/czechia/central-moravia.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const relationShard=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-otrokovice.json',import.meta.url),'utf8'))
const photoIndex=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const slug='/places/czechia/otrokovice'
const lat='49.215397',lon='17.513217'
const photoFile='Otrokovice%2C_Spole%C4%8Densk%C3%BD_d%C5%AFm_%281%29.jpg'

function extractStory(html){
 const start=html.indexOf('<section class="story"')
 const headingEnd=html.indexOf('</h2>',start)
 const paragraphStart=html.indexOf('<p>',headingEnd)
 const paragraphEnd=html.indexOf('</p>',paragraphStart)
 assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,'Otrokovice editorial story is rendered')
 return html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}

test('Otrokovice is an independent global city in Central Moravia',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-otrokovice')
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

test('Otrokovice renders seven localized SSR pages and credited Social House photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.ok(story.includes('Baťov'),locale+': editorial story identifies the Baťa town')
  assert.ok(html.includes(photoFile),locale+': Social House photo URL')
  assert.ok(html.includes('Palickap'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('"latitude":49.215397,"longitude":17.513217'),locale+': structured coordinates')
  assert.ok(html.includes('lat=49.215397')&&html.includes('lon=17.513217')&&html.includes('zoom=16'),locale+': map deep link')
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Otrokovice',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': shared destination contract')
  assert.ok(html.indexOf('class="cta"')<html.indexOf('class="hero-photo"'),locale+': CTA precedes hero photo')
  assert.ok(html.includes('width="1280" height="960"'),locale+': full landscape image retains its aspect ratio')
 }
})

test('Otrokovice has eight generated nearest destinations in all seven locales',async()=>{
 assert.equal(relationShard.destination_id,'cz-otrokovice')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const nearby=relationShard.locales[locale]
  assert.equal(nearby.length,8,locale+': exactly eight nearest destinations')
  assert.equal(new Set(nearby.map(item=>item.id)).size,8,locale+': no duplicates')
  assert.ok(nearby.every(item=>item.id!=='cz-otrokovice'),locale+': source destination excluded')
  assert.deepEqual(nearby.map(item=>item.distance_km),[...nearby.map(item=>item.distance_km)].sort((a,b)=>a-b),locale+': nearest-first order')
  const html=await destinationDiscoveryHtml(locale,'cz-otrokovice')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+': eight rendered cards')
 }
})

test('Otrokovice photo metadata is present in the generated destination photo index',()=>{
 const photo=photoIndex.photos['cz-otrokovice']
 assert.ok(photo)
 assert.equal(photo.author,'Palickap')
 assert.equal(photo.license,'CC BY-SA 4.0')
 assert.equal(photo.filePage,'https://commons.wikimedia.org/wiki/File:Otrokovice,_Spole%C4%8Densk%C3%BD_d%C5%AFm_(1).jpg')
})

test('Otrokovice appears in the Central Moravia hub in all seven locales',async()=>{
 const region=regions.regions.find(entry=>entry.id==='cz-central-moravia')
 assert.equal(region.destination_ids.length,24)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await centralMoraviaRequest({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('href="/'+locale+slug+'"'),locale+': regional link')
  assert.ok(html.includes('Otrokovice'),locale+': regional label')
 }
})

test('Otrokovice is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
 }
})
