import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTRY_GUIDES } from '../../functions/_data/country-guides.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/austria/stephansdom.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = { file:'austria/stephansdom.js', slug:'/places/austria/stephansdom', name:'St. Stephen’s Cathedral', lat:'48.208333', lon:'16.372778', mapLat:'48.2084', mapLon:'16.3730', entityType:'TouristAttraction' }
function extractStory(html) {
 const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
 assert.ok(match,'Stephansdom editorial story must be rendered')
 return match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Stephansdom renders the destination contract and researched story in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...PAGE,locale}),[],locale+' destination contract')
  assert.ok(html.includes('Wien_-_Stephansdom_%283%29.JPG'),locale+' representative cathedral photograph')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+' photo license')
  assert.ok(html.includes('C. Stadler/Bwag'),locale+' photo author')
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.ok(html.includes('1147')&&html.includes('1359')&&html.includes('1433'),locale+' historical dates')
  assert.ok(html.includes('136')&&html.includes('343'),locale+' tower height and stair count')
  assert.ok(html.includes('href="/'+locale+'/places/austria/vienna"'),locale+' Vienna parent breadcrumb')
 }
})
test('Stephansdom is registered as a Vienna landmark, linked from Austria, and listed in all sitemap locales',()=>{
 const landmark=registry.destinations.find(item=>item.id==='at-stephansdom')
 assert.ok(landmark)
 assert.equal(landmark.country_code,'AT')
 assert.equal(landmark.type,'landmark')
 assert.equal(landmark.parent_id,'at-vienna')
 assert.equal(landmark.route,PAGE.slug)
 assert.equal(landmark.source_file,'functions/[lang]/places/austria/stephansdom.js')
 assert.equal(landmark.publication_status,'source_implemented')
 assert.equal(landmark.deployment_verified,false)
 assert.deepEqual(landmark.coordinates,{lat:48.208333,lon:16.372778})
 const card=COUNTRY_GUIDES.austria.places.find(place=>place.names.en==='St. Stephen’s Cathedral')
 assert.equal(card.route,PAGE.slug,'Austria guide links Stephansdom to its real landing page')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+PAGE.slug),locale+' sitemap URL')
})
