import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { COUNTRY_GUIDES } from '../../functions/_data/country-guides.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/austria/belvedere.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = { file:'austria/belvedere.js', slug:'/places/austria/belvedere', name:'Belvedere', lat:'48.1915', lon:'16.3808', mapLat:'48.1915', mapLon:'16.3808', entityType:'TouristAttraction' }
function extractStory(html) {
 const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
 assert.ok(match,'Belvedere editorial story must be rendered')
 return match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Belvedere renders a researched seven-locale destination page',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...PAGE,locale}),[],locale+' destination contract')
  assert.ok(html.includes('The_Belvedere_Palace'),locale+' representative palace photograph')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+' photo license')
  assert.ok(html.includes('Rosser1954'),locale+' photo author')
  const story=extractStory(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.ok(html.includes('1712')&&html.includes('1717')&&html.includes('1723'),locale+' construction chronology')
  assert.ok(html.includes('1777')&&html.includes('1955'),locale+' museum and State Treaty history')
  assert.ok(html.includes('href="/'+locale+'/places/austria/vienna"'),locale+' Vienna parent breadcrumb')
 }
})
test('Belvedere is registered, linked from Austria, and listed in every sitemap locale',()=>{
 const landmark=registry.destinations.find(item=>item.id==='at-belvedere')
 assert.ok(landmark)
 assert.equal(landmark.country_code,'AT')
 assert.equal(landmark.type,'landmark')
 assert.equal(landmark.parent_id,'at-vienna')
 assert.equal(landmark.route,PAGE.slug)
 assert.equal(landmark.source_file,'functions/[lang]/places/austria/belvedere.js')
 assert.equal(landmark.publication_status,'source_implemented')
 assert.equal(landmark.deployment_verified,false)
 assert.deepEqual(landmark.coordinates,{lat:48.1915,lon:16.3808})
 const card=COUNTRY_GUIDES.austria.places.find(place=>place.names.en==='Belvedere')
 assert.equal(card.route,PAGE.slug,'Austria guide links Belvedere to its real landing page')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+PAGE.slug),locale+' sitemap URL')
})
