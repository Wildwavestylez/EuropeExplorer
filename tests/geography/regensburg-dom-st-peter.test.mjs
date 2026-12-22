import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/dom-st-peter.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
const languages=['cs','de','en','es','fr','it','nl']
const page={slug:'/places/germany/dom-st-peter',name:'Dom St. Peter',lat:'49.01963',lon:'12.09708',entityType:'LandmarkOrHistoricalBuilding',storyMinLength:700,storyMaxLength:800}
const readJson=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
const registry=readJson('../../data/geography/registry.json')
const shard=readJson('../../data/geography/local-relations/de-regensburg-dom-st-peter.json')
test('Regensburg Dom St Peter is a seven-language landmark page in its local cluster with licensed photo, history, map and parent navigation',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-regensburg-dom-st-peter')
 assert.ok(destination)
 assert.equal(destination.country_code,'DE')
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,'de-regensburg')
 assert.equal(destination.discovery_scope,'local_cluster')
 assert.equal(destination.local_discovery_mode,'nearest_eight')
 assert.equal(destination.local_discovery_group,'landmarks')
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.route,page.slug)
 assert.deepEqual(destination.coordinates,{lat:49.01963,lon:12.09708})
 assert.deepEqual(destination.supported_languages,languages)
 assert.equal(registry.destinations.filter(item=>item.id===destination.id||item.route===page.slug).length,1)
 assert.equal(shard.destination_id,destination.id)
 for(const lang of languages){
  assert.deepEqual(shard.locales[lang],[])
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,...page}),[],lang+' shared page contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=49.01963')&&html.includes('lon=12.09708')&&html.includes('zoom=17'),lang+' map deep link')
  assert.ok(html.includes('Regensburg_Cathedral_and_Stone_Bridge'),lang+' cathedral photo')
  assert.ok(html.includes('Jakub Hałun')&&html.includes('CC BY 4.0'),lang+' photo attribution and licence')
  assert.ok(html.includes('href="/'+lang+'/places/germany/regensburg"'),lang+' parent city link')
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+' local landmark discovery')
  assert.ok(html.includes('1275')&&html.includes('1869')&&html.includes('2006'),lang+' historical detail')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
