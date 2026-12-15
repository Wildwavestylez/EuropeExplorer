import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/bad-fischau-brunn.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-bad-fischau-brunn.json')
const photos = readJson('../../data/geography/destination-photos.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const source = readFileSync(new URL('../../functions/[lang]/places/austria/bad-fischau-brunn.js', import.meta.url), 'utf8')
const languages = SUPPORTED_DESTINATION_LOCALES
const page = { file:'austria/bad-fischau-brunn.js', slug:'/places/austria/bad-fischau-brunn', name:'Bad Fischau-Brunn', lat:'47.83245', lon:'16.16572', mapLat:'47.832450', mapLon:'16.165720', entityType:'City' }
const visibleText = value => value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
setRelationAssets({ fetch:async()=>new Response(JSON.stringify(relations),{status:200,headers:{'content-type':'application/json'}}) })
test('Bad Fischau-Brunn is registered as a global Lower Austrian city with complete locale and geography coverage',()=>{
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv)
 const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2))
 const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2))
 const d=registry.destinations.find(x=>x.id==='at-bad-fischau-brunn')
 assert.ok(d);assert.equal(d.name,'Bad Fischau-Brunn');assert.equal(d.type,'city');assert.equal(d.significance_tier,'tier_3')
 assert.equal(d.discovery_scope,'global');assert.equal(d.record_status,'active');assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false);assert.equal(d.route,page.slug);assert.equal(d.source_file,'functions/[lang]/places/austria/bad-fischau-brunn.js')
 assert.deepEqual(d.coordinates,{lat:47.83245,lon:16.16572});assert.equal(d.parent_id,null);assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(x=>x.id==='at-lower-austria');assert.ok(r&&r.destination_ids.includes(d.id))
 for(const lang of languages){const items=relations.locales[lang];assert.equal(items.length,8,lang+': eight nearest destinations');assert.ok(!items.some(x=>x.id===d.id),lang+': self excluded');assert.equal(new Set(items.map(x=>x.id)).size,8,lang+': no duplicates');assert.deepEqual(items.map(x=>x.distance_km),items.map(x=>x.distance_km).slice().sort((a,b)=>a-b),lang+': sorted by distance')}
})
test('Bad Fischau-Brunn renders seven localized SSR pages satisfying the destination contract',async()=>{
 for(const lang of languages){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang)
  const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{...page,locale:lang}),[],lang+': shared destination contract')
  assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+': country breadcrumb')
  assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+': region breadcrumb')
  assert.ok(html.includes('view=map&amp;country=AT&amp;lat=47.832450&amp;lon=16.165720&amp;zoom=16&amp;lang='+lang),lang+': map deep link')
  assert.ok(html.includes('Bad_Fischau_Thermalbad_Damenbad.JPG'),lang+': thermal-bath photo')
  assert.ok(html.includes('Wolfgang Glock')&&html.includes('CC BY-SA 3.0'),lang+': photo attribution')
  assert.ok(html.includes('class="destination-discovery"'),lang+': nearest-eight')
  assert.equal((html.match(/class="destination-discovery-item"/g)||[]).length,8,lang+': eight cards')
  const storyMarker='<p class="story-text">'
  const storyStart=html.indexOf(storyMarker)
  const storyEnd=html.indexOf('</p>',storyStart)
  assert.ok(storyStart>=0&&storyEnd>storyStart,lang+': story')
  const story=visibleText(html.slice(storyStart+storyMarker.length,storyEnd))
  assert.ok(story.length>=700&&story.length<=800,lang+': story length '+story.length)
  for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+': alternate '+locale)
  assert.ok(sitemap.includes('https://europe-explorer.org/'+lang+page.slug),lang+': sitemap')
 }
})
test('Bad Fischau-Brunn hero photo metadata is complete and included in the generated index',()=>{
 assert.ok(source.includes('File:Bad_Fischau_Thermalbad_Damenbad.JPG'));assert.ok(source.includes("author: 'Wolfgang Glock'"))
 assert.ok(source.includes("license: 'CC BY-SA 3.0'"));assert.ok(source.includes("licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'"))
 assert.ok(photos.photos['at-bad-fischau-brunn']);assert.equal(photos.photos['at-bad-fischau-brunn'].author,'Wolfgang Glock')
})
test('Bad Fischau-Brunn is integrated into the committed spatial and incremental source indexes',()=>{
 const d=registry.destinations.find(x=>x.id==='at-bad-fischau-brunn')
 const sm=readJson('../../data/geography/spatial/manifest.json'),sim=readJson('../../data/geography/spatial/source-index/manifest.json')
 const cell=readJson('../../data/geography/spatial/cells/137-196.json'),sourceCell=readJson('../../data/geography/spatial/source-index/137-196.json')
 assert.equal(sm.source_registry_version,registry.registry_version);assert.equal(sim.source_registry_version,registry.registry_version)
 assert.ok(cell.destinations.some(x=>x.id===d.id))
 const s=sourceCell.sources.find(x=>x.id===d.id);assert.ok(s);assert.deepEqual(s.supported_languages,languages)
 for(const lang of languages)assert.ok(Number.isFinite(s.eighth_distance_km_by_locale[lang]),lang+': eighth-neighbour threshold')
})
