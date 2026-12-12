import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/moravsky-krumlov.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const slug='/places/czechia/moravsky-krumlov'
const lat='49.049289'
const lon='16.308550'

test('Moravský Krumlov is an independent global city in the South Moravia region',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-moravsky-krumlov')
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

test('Moravský Krumlov renders seven localized SSR pages and verified chateau photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('Moravsk%C3%BD-Krumlov-z%C3%A1mek2019e_2.jpg'),locale+': hero image')
  assert.ok(html.includes('Ben Skála'),locale+': photo author')
  assert.ok(html.includes('CC BY 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'),locale+': license URL')
  for(const year of ['1289','1557','1562','2016','2022'])assert.ok(html.includes(year),locale+': verified historical fact '+year)
  assert.ok(html.includes('"latitude":49.049289,"longitude":16.30855'),locale+': structured coordinates')
  const start=html.indexOf('<section class="story"')
  const headingEnd=html.indexOf('</h2>',start)
  const paragraphStart=html.indexOf('<p>',headingEnd)
  const paragraphEnd=html.indexOf('</p>',paragraphStart)
  assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,locale+': editorial story')
  const story=html.slice(paragraphStart+3,paragraphEnd)
  assert.ok(story.length>=700&&story.length<=800,locale+': story length is '+story.length)
  const failures=inspectDestinationHtml(html,{locale,slug,name:'Moravský Krumlov',lat,lon,mapLat:lat,mapLon:lon,entityType:'City'})
  assert.deepEqual(failures,[],locale+': shared destination contract')
 }
})

test('Moravský Krumlov participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-moravsky-krumlov')
  const cards=html.match(/class="destination-discovery-card"/g)||[]
  if(html.includes('id="destination-discovery"'))assert.equal(cards.length,8,locale+': exactly eight nearest destinations')
  else assert.equal(cards.length,0,locale+': discovery waits for generated relation shard')
 }
})

test('Moravský Krumlov is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
})

test('Moravský Krumlov rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})

const relationShard=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-moravsky-krumlov.json',import.meta.url),'utf8'))
const photoIndex=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))

test('Moravský Krumlov has eight generated nearest destinations and reusable photo metadata',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const nearby=relationShard.locales[locale]
  assert.equal(nearby.length,8,locale+': exactly eight nearest destinations')
  assert.equal(new Set(nearby.map(item=>item.id)).size,8,locale+': no duplicate destinations')
  assert.ok(nearby.every(item=>item.id!=='cz-moravsky-krumlov'),locale+': source destination excluded')
  assert.deepEqual(nearby.map(item=>item.distance_km),[...nearby.map(item=>item.distance_km)].sort((a,b)=>a-b),locale+': nearest-first order')
 }
 const photo=photoIndex.photos['cz-moravsky-krumlov']
 assert.ok(photo)
 assert.equal(photo.author,'Ben Skála (Benfoto)')
 assert.equal(photo.license,'CC BY 4.0')
 assert.equal(photo.filePage,'https://commons.wikimedia.org/wiki/File:Moravsk%C3%BD-Krumlov-z%C3%A1mek2019e_2.jpg')
})
