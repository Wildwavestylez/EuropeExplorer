import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/myrafaelle.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const relations = readJson('../../data/geography/relations/at-myrafaelle.json')
const photos = readJson('../../data/geography/destination-photos.json')
const languages = ['cs','de','en','es','fr','it','nl']
setRelationAssets({ fetch:async()=>new Response(JSON.stringify(relations),{status:200,headers:{'content-type':'application/json'}}) })
test('Myrafälle is registered as a global Lower Austrian natural destination',()=>{
 const d=registry.destinations.find(x=>x.id==='at-myrafaelle')
 assert.ok(d);assert.equal(d.name,'Myrafälle');assert.equal(d.type,'natural_place');assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,'/places/austria/myrafaelle');assert.deepEqual(d.coordinates,{lat:47.914444,lon:15.935278})
 assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(x=>x.id==='at-lower-austria');assert.ok(r&&r.destination_ids.includes(d.id))
 for(const lang of languages)assert.equal(relations.locales[lang].length,8,lang+': nearest eight')
 assert.equal(photos.photos['at-myrafaelle'].author,'Aktulisert')
 assert.equal(photos.photos['at-myrafaelle'].license,'CC BY-SA 4.0')
})
test('Myrafälle SSR content, map coordinates, photo credit and editorial lengths are complete in all locales',async()=>{
 for(const lang of languages){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.ok(html.includes('Wasserfall_3.jpg'),lang+': hero image')
  assert.ok(html.includes('width="4080" height="1836"'),lang+': hero image intrinsic dimensions')
  assert.ok(html.includes('Aktulisert')&&html.includes('CC BY-SA 4.0'),lang+': photo attribution')
  assert.ok(html.includes('lat=47.914444')&&html.includes('lon=15.935278'),lang+': map focus')
  assert.ok(html.includes('https://www.myrafaelle.at/'),lang+': official visitor information')
  assert.ok(!html.includes('tuernitz.gv.at'),lang+': no unrelated inherited municipality link')
  const match=html.match(/<p>([\s\S]*?)<\/p>/g)?.find(x=>x.includes('The Myrafälle')||x.includes('Myrafälle sind')||x.includes('Myrafälle sono')||x.includes('Myrafälle vormen')||x.includes('Myrafälle')||x.includes('Myrafälle'))
  const storyStart=html.indexOf('<section class="story"')
  const paraStart=html.indexOf('<p>',storyStart),paraEnd=html.indexOf('</p>',paraStart)
  assert.ok(storyStart>=0&&paraStart>=0&&paraEnd>paraStart,lang+': editorial story')
  const story=html.slice(paraStart+3,paraEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,lang+': story length '+story.length)
 }
})
