import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTRY_GUIDES } from '../../functions/_data/country-guides.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/austria/schoenbrunn.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = { file:'austria/schoenbrunn.js', slug:'/places/austria/schoenbrunn', name:'Schönbrunn Palace', lat:'48.18575', lon:'16.31275', mapLat:'48.18575', mapLon:'16.31275', entityType:'TouristAttraction' }
function extractStory(html) {
 const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
 assert.ok(match,'Schönbrunn editorial story must be rendered')
 return match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Schönbrunn renders the shared destination contract and researched story in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...PAGE,locale}),[],locale+' destination contract')
  assert.ok(html.includes('Schloss_Sch%C3%B6nbrunn_Wien_2014_%28Zuschnitt_1%29.jpg'),locale+' representative palace photograph')
  assert.ok(html.includes('CC BY-SA 3.0 DE'),locale+' photo license')
  assert.ok(html.includes('Thomas Wolf (www.foto-tw.de)'),locale+' photo author')
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.ok(html.includes('1996'),locale+' UNESCO inscription fact')
  assert.ok(html.includes('href="/'+locale+'/places/austria/vienna"'),locale+' Vienna parent breadcrumb')
 }
})
test('Schönbrunn is registered as a Vienna landmark and all seven routes are in the sitemap',()=>{
 const landmark=registry.destinations.find(item=>item.id==='at-schoenbrunn')
 assert.ok(landmark)
 assert.equal(landmark.country_code,'AT')
 assert.equal(landmark.type,'landmark')
 assert.equal(landmark.parent_id,'at-vienna')
 assert.equal(landmark.route,PAGE.slug)
 assert.equal(landmark.source_file,'functions/[lang]/places/austria/schoenbrunn.js')
 assert.equal(landmark.publication_status,'source_implemented')
 assert.equal(landmark.deployment_verified,false)
 assert.deepEqual(landmark.coordinates,{lat:48.18575,lon:16.31275})
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+PAGE.slug),locale+' sitemap URL')
 const card=COUNTRY_GUIDES.austria.places.find(place=>place.names.en==='Schönbrunn Palace')
 assert.equal(card.route,PAGE.slug,'Austria guide links Schönbrunn to its real landing page')
})
