import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/steinerne-bruecke.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
const languages=['cs','de','en','es','fr','it','nl']
const page={slug:'/places/germany/steinerne-bruecke',name:'Steinerne Brücke',lat:'49.02105',lon:'12.0985',entityType:'LandmarkOrHistoricalBuilding',storyMinLength:700,storyMaxLength:800}
const readJson=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
const registry=readJson('../../data/geography/registry.json')
const bridgeShard=readJson('../../data/geography/local-relations/de-regensburg-steinerne-bruecke.json')
const cathedralShard=readJson('../../data/geography/local-relations/de-regensburg-dom-st-peter.json')
test('Regensburg Stone Bridge is a seven-language landmark page in its local cluster with licensed photo, story, map and parent navigation',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-regensburg-steinerne-bruecke')
 assert.ok(destination)
 assert.equal(destination.country_code,'DE')
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,'de-regensburg')
 assert.equal(destination.discovery_scope,'local_cluster')
 assert.equal(destination.local_discovery_mode,'nearest_eight')
 assert.equal(destination.local_discovery_group,'landmarks')
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.route,page.slug)
 assert.deepEqual(destination.coordinates,{lat:49.02105,lon:12.0985})
 assert.deepEqual(destination.supported_languages,languages)
 assert.equal(registry.destinations.filter(item=>item.id===destination.id||item.route===page.slug).length,1)
 assert.equal(bridgeShard.destination_id,destination.id)
 assert.equal(cathedralShard.destination_id,'de-regensburg-dom-st-peter')
 for(const lang of languages){
  assert.ok(bridgeShard.locales[lang].some(item=>item.id==='de-regensburg-dom-st-peter'),lang+' nearby cathedral relation')
  assert.ok(cathedralShard.locales[lang].some(item=>item.id===destination.id),lang+' reciprocal bridge relation')
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,...page}),[],lang+' shared page contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=49.02105')&&html.includes('lon=12.0985')&&html.includes('zoom=17'),lang+' map deep link')
  assert.ok(html.includes('Steinerne_Br%C3%BCcke%2C_Regensburg.jpg'),lang+' bridge photo')
  assert.ok(html.includes('Renate Hano')&&html.includes('CC BY-SA 4.0'),lang+' photo attribution and licence')
  assert.ok(html.includes('href="/'+lang+'/places/germany/regensburg"'),lang+' parent city link')
  assert.ok(html.includes('id="destination-local-landmarks"'),lang+' local landmark discovery')
  assert.ok(html.includes('1135')&&html.includes('1146')&&html.includes('1935'),lang+' historical detail')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
