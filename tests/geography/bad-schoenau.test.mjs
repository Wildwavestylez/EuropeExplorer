import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/bad-schoenau.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const relations = readJson('../../data/geography/relations/at-bad-schoenau.json')
const photos = readJson('../../data/geography/destination-photos.json')
const languages = ['cs','de','en','es','fr','it','nl']
setRelationAssets({ fetch:async()=>new Response(JSON.stringify(relations),{status:200,headers:{'content-type':'application/json'}}) })
test('Bad Schönau is registered as a global Lower Austrian city with verified landmark coordinates',()=>{
 const d=registry.destinations.find(x=>x.id==='at-bad-schoenau')
 assert.ok(d);assert.equal(d.name,'Bad Schönau');assert.equal(d.type,'city');assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,'/places/austria/bad-schoenau');assert.deepEqual(d.coordinates,{lat:47.49463,lon:16.23432})
 assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(x=>x.id==='at-lower-austria')
 assert.ok(r&&r.destination_ids.includes(d.id))
 for(const lang of languages)assert.equal(relations.locales[lang].length,8,lang+': nearest eight')
 assert.deepEqual(photos.photos['at-bad-schoenau'],{
  src:'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg/1280px-Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg',
  filePage:'https://commons.wikimedia.org/wiki/File:Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg',
  author:'Steindy',license:'CC BY-SA 2.0 DE',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/de/deed.en'
 })
})
test('Bad Schönau editorial stories and fortified-church photo attribution are complete in all locales',async()=>{
 for(const lang of languages){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.ok(html.includes('Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg'),lang+': hero image')
  assert.ok(html.includes('Steindy')&&html.includes('CC BY-SA 2.0 DE'),lang+': photo credit')
  assert.ok(html.includes('lat=47.494630')&&html.includes('lon=16.234320'),lang+': map focus')
  const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)
  assert.ok(match,lang+': editorial story')
  const story=match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,lang+': story length '+story.length)
 }
})
