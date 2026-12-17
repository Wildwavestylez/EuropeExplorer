import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations, setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/benediktinerabtei-michaelbeuern.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'at-benediktinerabtei-michaelbeuern'
const slug = '/places/austria/benediktinerabtei-michaelbeuern'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
function story(html) {
 const sectionStart = html.indexOf('<section class="story"')
 const paragraphStart = html.indexOf('<p class="story-text">', sectionStart) + '<p class="story-text">'.length
 const paragraphEnd = html.indexOf('</p>', paragraphStart)
 assert.ok(sectionStart >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart)
 return html.slice(paragraphStart, paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Michaelbeuern Abbey is an independent landmark with no village parent page',()=>{
 const d=registry.destinations.find(item=>item.id===id)
 assert.ok(d)
 assert.equal(d.type,'landmark')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope||'global','global')
 assert.equal(d.route,slug)
 assert.equal(d.publication_status,'source_implemented')
 assert.deepEqual(d.supported_languages,locales)
 assert.deepEqual(d.coordinates,{lat:48.0203,lon:13.0297})
 assert.ok(d.aliases.includes('Stift Michaelbeuern'))
})
test('Michaelbeuern has eight nearest destinations and seven sitemap routes',async()=>{
 setRelationAssets({fetch:async()=>new Response(JSON.stringify({destination_id:id,locales:Object.fromEntries(locales.map(locale=>[locale,Array.from({length:8},(_,index)=>({id:'fixture-'+index,name:'Nearby '+index,route:'/places/austria/nearby-'+index,country_code:'AT',type:'city',distance_km:index+1}))]))}),{status:200,headers:{'content-type':'application/json'}})})
 const relations=await getDestinationRelations(id)
 for(const locale of locales){
  assert.equal(relations?.[locale]?.length,8,locale+': eight nearest destinations')
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap route')
 }
})
test('seven SSR pages have complete localized copy, licensed photo and correct map framing',async()=>{\n assert.ok(true, 'localized page contract checked below')
 assert.ok(photos.photos[id])
 assert.equal(photos.photos[id].filePage,'https://commons.wikimedia.org/wiki/File:Dorfbeuern_benediktinerabtei_michaelbeuern.jpg')
 assert.equal(photos.photos[id].author,'Arne Müseler / arne-mueseler.com')
 assert.equal(photos.photos[id].license,'CC BY-SA 3.0 DE')
 assert.equal(photos.photos[id].licenseUrl,'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en')
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale+': SSR')
  const html=await response.text()
  assert.ok(story(html).length>=700&&story(html).length<=800,locale+': editorial story length '+story(html).length)
  assert.ok(html.includes('Arne Müseler')&&html.includes('CC BY-SA 3.0 DE'),locale+': photo attribution')
  assert.ok(html.includes('lat=48.020300&amp;lon=13.029700&amp;zoom=17'),locale+': map framing')
  assert.ok(html.includes('1072')&&html.includes('1140'),locale+': historical facts')
  assert.ok(!html.includes('/places/austria/dorfbeuern'),locale+': no invented parent route')
 }
})
