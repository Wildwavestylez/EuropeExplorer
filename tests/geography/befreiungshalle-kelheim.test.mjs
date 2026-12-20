import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import shard from '../../data/geography/local-relations/de-befreiungshalle-kelheim.json' with { type: 'json' }
import photoIndex from '../../data/geography/destination-photos.json' with { type: 'json' }
import { getLocalLandmarkRelations } from '../../seo-pages/_lib/local-relations-loader.js'
import { localLandmarkDiscoveryHtml } from '../../seo-pages/_lib/local-cluster-discovery.js'
import { onRequest } from '../../seo-pages/places/_middleware.js'
import { onRequestGet } from '../../seo-pages/places/germany/befreiungshalle-kelheim.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml } from './destination-page-contract.mjs'

const locales=['cs','de','en','es','fr','it','nl']
const slug='/places/germany/befreiungshalle-kelheim'
const destination=registry.destinations.find(item=>item.id==='de-befreiungshalle-kelheim')

test('Befreiungshalle Kelheim is a seven-locale localized landmark page in Kelheim local discovery',async()=>{
 assert.ok(destination)
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,'de-kelheim')
 assert.equal(destination.discovery_scope,'local_cluster')
 assert.equal(destination.local_discovery_mode,'nearest_eight')
 assert.equal(destination.local_discovery_group,'landmarks')
 assert.deepEqual(destination.coordinates,{lat:48.918528,lon:11.858667})
 assert.deepEqual(destination.supported_languages,locales)
 assert.ok(destination.sources.includes('https://commons.wikimedia.org/wiki/File:Befreiungshalle_Kelheim_P1320512.jpg'))
 assert.deepEqual(photoIndex.photos[destination.id],{src:'https://commons.wikimedia.org/wiki/Special:FilePath/Befreiungshalle_Kelheim_P1320512.jpg?width=1800',filePage:'https://commons.wikimedia.org/wiki/File:Befreiungshalle_Kelheim_P1320512.jpg',author:'Fischer.H',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'})
 assert.equal(shard.destination_id,destination.id)
 assert.deepEqual(shard.locales,{cs:[],de:[],en:[],es:[],fr:[],it:[],nl:[]})
 assert.deepEqual(await getLocalLandmarkRelations(destination.id),shard.locales)
 const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
 assert.ok(page)
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug,name:'Befreiungshalle Kelheim',lat:'48.918528',lon:'11.858667',entityType:'TouristAttraction',storyMinLength:700,storyMaxLength:800}),[],lang)
  assert.ok(html.includes('Fischer.H'),lang+' photo author')
  assert.ok(html.includes('CC BY-SA 4.0'),lang+' photo license')
  assert.ok(html.includes('48.918528')&&html.includes('11.858667')&&html.includes('zoom=16'),lang+' map coordinates')
  assert.ok(html.includes('href="/'+lang+'/places/germany/kelheim"'),lang+' parent city link')
  assert.ok(html.includes('Befreiungshalle Kelheim'),lang+' localized landmark name')
  const rendered=await onRequest({request:new Request('https://europe-explorer.org/'+lang+slug),next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})})
  const output=await rendered.text()
  assert.ok(output.includes('id="destination-local-landmarks"'),lang+' local landmark parent navigation')
  assert.ok(output.includes('href="/'+lang+'/places/germany/kelheim"'),lang+' parent link in middleware')
  assert.ok(!output.includes('id="destination-discovery"'),lang+' excluded from global discovery')
  const hub=await localLandmarkDiscoveryHtml(lang,'de-kelheim')
  assert.ok(hub.includes('href="/'+lang+slug),lang+' Kelheim hub landmark card')
  assert.ok(hub.includes('Befreiungshalle_Kelheim_P1320512.jpg'),lang+' photo card')
  assert.ok(hub.includes('Fischer.H'),lang+' photo attribution')
 }
})
