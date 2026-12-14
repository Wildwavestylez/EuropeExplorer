import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/zadielska-tiesnava.js'
import page from '../../functions/_data/zadielska-tiesnava-page.json' assert { type: 'json' }
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const slug='/places/slovakia/zadielska-tiesnava'
const contract=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)

test('Zádielska tiesňava renders seven localized SSR pages to the shared contract',async()=>{
 assert.ok(contract)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+' shared destination page contract')
  assert.ok(html.includes('id="destination-discovery"'),locale+' global nearest-eight discovery')
  assert.ok(html.includes('class="destination-discovery-card"'),locale+' generated discovery cards')
  assert.ok(html.includes('Palickap')&&html.includes('CC BY-SA 4.0'),locale+' verified image credit and licence')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.633611')&&html.includes('lon=20.821389')&&html.includes('zoom=14'),locale+' map deep link')
  assert.ok(page.stories[locale].length>=700&&page.stories[locale].length<=800,locale+' editorial story length')
 }
})

test('Zádielska tiesňava is a standalone global natural destination',()=>{
 const matches=registry.destinations.filter(item=>item.id===page.id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Zádielska tiesňava')
 assert.equal(d.type,'natural_place')
 assert.equal(d.country_code,'SK')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/zadielska-tiesnava.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.equal(d.indexing_status,'unknown')
 assert.deepEqual(d.coordinates,{lat:48.633611,lon:20.821389})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})

test('Zádielska tiesňava rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
