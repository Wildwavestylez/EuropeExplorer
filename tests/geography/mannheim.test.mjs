import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/mannheim.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import test from 'node:test'

const route='/places/germany/mannheim'
const destination=registry.destinations.find(d=>d.id==='de-mannheim')
test('Mannheim is registered as a global seven-language city destination with its verified map focus',()=>{
 assert.ok(destination)
 assert.equal(destination.country_code,'DE')
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.route,route)
 assert.deepEqual(destination.coordinates,{lat:49.4875,lon:8.466})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})
test('Mannheim renders localized SSR landing pages with its licensed water-tower photo and city-grid story',async()=>{
 for(const lang of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200)
  const html=await response.text()
  assert.match(html,/Mannheim_-_Mannheimer_Wasserturm\.jpg/)
  assert.match(html,/Fred Romero/)
  assert.match(html,/CC BY 2\.0/)
  assert.match(html,/Quadrate|quadratisch|cuadrados|quadrats|quadrati|vierkante/)
  assert.match(html,/1606/)
  assert.match(html,/1889/)
  const issues=inspectDestinationHtml(html,{locale:lang,slug:route,name:'Mannheim',lat:'49.4875',lon:'8.466',mapLat:'49.4875',mapLon:'8.466',entityType:'City',storyMinLength:700,storyMaxLength:800})
  assert.deepEqual(issues,[],lang+' page contract')
 }
})
