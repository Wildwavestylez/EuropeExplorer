import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/naturpark-hohe-wand.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const relations = readJson('../../data/geography/relations/at-naturpark-hohe-wand.json')
const photos = readJson('../../data/geography/destination-photos.json')
const languages = ['cs','de','en','es','fr','it','nl']
setRelationAssets({ fetch:async()=>new Response(JSON.stringify(relations),{status:200,headers:{'content-type':'application/json'}}) })
test('Naturpark Hohe Wand is registered as a global Lower Austrian natural destination',()=>{
 const d=registry.destinations.find(x=>x.id==='at-naturpark-hohe-wand')
 assert.ok(d);assert.equal(d.name,'Naturpark Hohe Wand');assert.equal(d.type,'natural_place');assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,'/places/austria/naturpark-hohe-wand');assert.deepEqual(d.coordinates,{lat:47.830278,lon:16.048333})
 assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(x=>x.id==='at-lower-austria');assert.ok(r&&r.destination_ids.includes(d.id))
 for(const lang of languages)assert.equal(relations.locales[lang].length,8,lang+': nearest eight')
 assert.equal(photos.photos['at-naturpark-hohe-wand'].author,'C.Stadler/Bwag')
 assert.equal(photos.photos['at-naturpark-hohe-wand'].license,'CC BY-SA 3.0')
})
test('Naturpark Hohe Wand SSR content, map coordinates, photo credit and editorial lengths are complete in all locales',async()=>{
 for(const lang of languages){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.ok(html.includes('Skywalk_Hohe_Wand.JPG'),lang+': hero image')
  assert.ok(html.includes('width="2362" height="1575"'),lang+': hero image dimensions')
  assert.ok(html.includes('C.Stadler/Bwag')&&html.includes('CC BY-SA 3.0'),lang+': photo attribution')
  assert.ok(html.includes('lat=47.830278')&&html.includes('lon=16.048333'),lang+': map focus')
  assert.ok(html.includes('https://www.naturpark-hohewand.at/'),lang+': official information')
  const start=html.indexOf('<section class="story"'),a=html.indexOf('<p>',start),b=html.indexOf('</p>',a)
  assert.ok(start>=0&&a>=0&&b>a,lang+': editorial story')
  const story=html.slice(a+3,b).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,lang+': story length '+story.length)
  assert.ok(html.includes('/'+lang+'/places/austria/lower-austria'),lang+': regional breadcrumb')
 }
})
