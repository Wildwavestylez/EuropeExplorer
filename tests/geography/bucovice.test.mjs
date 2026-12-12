import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/bucovice.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const slug='/places/czechia/bucovice'
const lat='49.1502586'
const lon='17.0030547'

test('Bučovice is an independent global city in the South Moravia region',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-bucovice')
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

test('Bučovice renders complete localized SSR pages and verified chateau photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('Bu%C4%8Dovice%2C_z%C3%A1mek%2C_ark%C3%A1dy.jpg'),locale+': hero image')
  assert.ok(html.includes('Palickap'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('1575')&&html.includes('1645'),locale+': verified historical facts')
  assert.ok(html.includes('"latitude":49.1502586,"longitude":17.0030547'),locale+': structured coordinates')
  const start=html.indexOf('<section class="story"')
  const headingEnd=html.indexOf('</h2>',start)
  const paragraphStart=html.indexOf('<p>',headingEnd)
  const paragraphEnd=html.indexOf('</p>',paragraphStart)
  assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,locale+': editorial story')
  const story=html.slice(paragraphStart+3,paragraphEnd)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length is '+story.length)
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Bučovice',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': shared destination contract')
 }
})

test('Bučovice participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-bucovice')
  const cards=html.match(/class="destination-discovery-card"/g)||[]
  if(html.includes('id="destination-discovery"'))assert.equal(cards.length,8,locale+': exactly eight nearest destinations')
  else assert.equal(cards.length,0,locale+': discovery waits for generated relation shard')
 }
})

test('Bučovice is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
})

test('Bučovice rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
