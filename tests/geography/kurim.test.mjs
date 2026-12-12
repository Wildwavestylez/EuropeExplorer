import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kurim.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const slug='/places/czechia/kurim'

function extractStory(html){
 const start=html.indexOf('<section class="story"')
 const headingEnd=html.indexOf('</h2>',start)
 const paragraphStart=html.indexOf('<p>',headingEnd)
 const paragraphEnd=html.indexOf('</p>',paragraphStart)
 assert.ok(start>=0&&headingEnd>=0&&paragraphStart>=0&&paragraphEnd>paragraphStart,'Kuřim editorial story is rendered')
 return html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}

test('Kuřim is an independent global city in the South Moravia region',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-kurim')
 assert.ok(item)
 assert.equal(item.type,'city')
 assert.equal(item.route,slug)
 assert.equal(item.parent_id,null)
 assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:49.29868,lon:16.53124})
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(entry=>entry.id==='cz-south-moravia')
 assert.ok(region)
 assert.ok(region.destination_ids.includes(item.id))
})

test('Kuřim has complete localized editorial stories and verified church photography',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.ok(html.includes('Kurim-kostel.jpg'),locale+': church photo')
  assert.ok(html.includes('Hugo'),locale+': photo author')
  assert.ok(html.includes('Public domain'),locale+': public-domain notice')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/Template:PD-self'),locale+': license information')
  for(const year of ['1226','1592','1645','1766','1964'])assert.ok(story.includes(year),locale+': verified historical year '+year)
  assert.ok(html.includes('lat=49.29868')&&html.includes('lon=16.53124'),locale+': map deep link coordinates')
  assert.ok(html.includes('"latitude":49.29868,"longitude":16.53124'),locale+': structured coordinates')
 }
})

test('Kuřim is included in all seven sitemap locales',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap entry')
})

test('Kuřim rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
