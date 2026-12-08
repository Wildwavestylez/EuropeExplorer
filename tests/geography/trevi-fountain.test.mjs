import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/italy/rome/trevi-fountain.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = { slug:'/places/italy/rome/trevi-fountain', name:'Trevi Fountain', lat:'41.900765', lon:'12.483238', mapLat:'41.900765', mapLon:'12.483238', entityType:'TouristAttraction' }
function story(html) {
 const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
 assert.ok(match,'Trevi editorial story must be rendered')
 return match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Trevi Fountain renders a complete localized destination page in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...PAGE,locale}),[],locale+' destination contract')
  assert.ok(html.includes('Fontana_di_Trevi_-_panoramio_-_Vlad_Lesnov.jpg'),locale+' hero photo')
  assert.ok(html.includes('Vlad Lesnov'),locale+' photo attribution')
  assert.ok(html.includes('CC BY 3.0'),locale+' photo licence')
  assert.ok(html.includes('BreadcrumbList'),locale+' breadcrumb structured data')
  assert.ok(html.includes('href="/'+locale+'/places/italy/rome"'),locale+' Rome parent breadcrumb')
  assert.ok(html.includes('fontanaditrevi.roma.it'),locale+' official visitor information')
  assert.ok(html.includes('fontanaditrevi.vivaticket.it'),locale+' official ticket destination')
  assert.ok(story(html).length>=700&&story(html).length<=800,locale+' story length is '+story(html).length)
  assert.ok(html.includes('view=map')&&html.includes('country=IT'),locale+' validated map deep link')
  assert.ok(html.includes('2 €')||html.includes('€2')||html.includes('2€'),locale+' current access contribution')
 }
})
test('Trevi is registered only in Rome local landmark discovery and all seven URLs are in sitemap',()=>{
 const d=registry.destinations.find(item=>item.id==='it-trevi-fountain')
 assert.ok(d)
 assert.equal(d.country_code,'IT')
 assert.equal(d.type,'landmark')
 assert.equal(d.parent_id,'it-rome')
 assert.equal(d.discovery_scope,'local_cluster')
 assert.equal(d.local_discovery_mode,'nearest_eight')
 assert.equal(d.local_discovery_group,'landmarks')
 assert.equal(d.route,PAGE.slug)
 assert.equal(d.source_file,'functions/[lang]/places/italy/rome/trevi-fountain.js')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:41.900765,lon:12.483238})
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+PAGE.slug),locale+' sitemap URL')
})

import { onRequest as placesMiddleware } from '../../functions/[lang]/places/_middleware.js'

test('Trevi middleware injects the available local landmark cards and keeps the parent link separate',async()=>{
 const source=await route.onRequestGet({params:{lang:'cs'}})
 const response=await placesMiddleware({
  request:new Request('https://europe-explorer.org/cs/places/italy/rome/trevi-fountain'),
  next:async()=>source
 })
 const html=await response.text()
 assert.match(html,/id="destination-local-landmarks"/,'local landmark section is rendered')
 const { getLocalLandmarkRelations } = await import('../../functions/_lib/local-relations-loader.js')
 const relations = await getLocalLandmarkRelations('it-trevi-fountain')
 for (const item of relations.cs) assert.ok(html.includes(item.route), item.id + ' nearest landmark card is rendered')
 assert.match(html,/href="\/cs\/places\/italy\/rome"/,'separate parent-city return card is rendered')
 assert.equal((html.match(/class="destination-local-card destination-local-landmark-card/g)||[]).length,relations.cs.length+1,'nearest landmark cards plus the separate city return card')
 assert.doesNotMatch(html,/id="destination-discovery"/,'landmark page must not receive the global city Nearest 8')
})
