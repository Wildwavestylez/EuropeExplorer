import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/slovensky-raj.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const id='sk-slovensky-raj',slug='/places/slovakia/slovensky-raj'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const photoSrc='https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Slovensky_raj.jpg/960px-Slovensky_raj.jpg'
const photoPage='https://commons.wikimedia.org/wiki/File:Slovensky_raj.jpg'

test('Slovenský raj renders seven localized SSR destination pages',async()=>{
 assert.ok(page)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' shared destination page contract')
  assert.ok(html.includes('class="map-support"'),locale+' map support')
  assert.ok(html.includes(photoSrc)&&html.includes(photoPage),locale+' verified hero photograph')
  assert.ok(html.includes('Majka95')&&html.includes('CC BY-SA 4.0')&&html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+' photo attribution and licence')
  assert.ok(html.includes('width="960" height="640"'),locale+' natural image dimensions')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.92017139')&&html.includes('lon=20.34532287')&&html.includes('zoom=12'),locale+' map deep link')
  const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0]||''
  assert.ok(story.length>=700&&story.length<=800,locale+' story length '+story.length)
  assert.ok(html.includes('id="destination-discovery"'),locale+' global nearest-eight discovery')
  assert.ok(html.includes('class="destination-discovery-card"'),locale+' generated nearest-eight destination cards')
  assert.ok(html.includes('/'+locale+'/places/slovakia/kosice-region'),locale+' Košice region breadcrumb')
  assert.equal(sitemap.split('https://europe-explorer.org/'+locale+slug).length-1,1,locale+' sitemap URL')
 }
})

test('Slovenský raj is a standalone global natural destination in Košice Region',()=>{
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Slovenský raj')
 assert.equal(d.type,'natural_place')
 assert.equal(d.country_code,'SK')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/slovensky-raj.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.equal(d.indexing_status,'unknown')
 assert.deepEqual(d.coordinates,{lat:48.92017139,lon:20.34532287})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(item=>item.id==='sk-kosice-region')
 assert.ok(region&&region.destination_ids.includes(id))
})

test('Slovenský raj rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
