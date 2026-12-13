import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/hrad-jasenov.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const ID='sk-hrad-jasenov'
const SLUG='/places/slovakia/hrad-jasenov'
const LAT='48.891081'
const LON='21.910617'
const PHOTO_PAGE='https://commons.wikimedia.org/wiki/File:Jasenov_Castle_10.jpg'
const PHOTO_SRC='https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Jasenov_Castle_10.jpg/1280px-Jasenov_Castle_10.jpg'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const destination=registry.destinations.find(item=>item.id===ID)

test('Hrad Jasenov is a standalone global landmark without an artificial village or city parent',()=>{
 assert.ok(destination)
 assert.equal(destination.name,'Hrad Jasenov')
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,null)
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.source_file,'functions/[lang]/places/slovakia/hrad-jasenov.js')
 assert.deepEqual(destination.coordinates,{lat:Number(LAT),lon:Number(LON)})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false)
})

test('All seven Hrad Jasenov pages satisfy localized SSR, SEO, map, photo and breadcrumb requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug:SLUG,name:destination.localized_names[locale],lat:LAT,lon:LON,mapLat:LAT,mapLon:LON,entityType:'TouristAttraction'}),[],locale)
  assert.ok(html.includes('view=map&country=SK&lat='+LAT+'&lon='+LON+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(PHOTO_PAGE)&&html.includes(PHOTO_SRC),locale+': verified Commons image')
  assert.ok(html.includes('P.matel')&&html.includes('Public domain'),locale+': photo attribution and public-domain status')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/Template:PD-self'),locale+': license link')
  assert.ok(html.includes('"latitude":48.891081,"longitude":21.910617'),locale+': structured coordinates')
  assert.ok(html.includes('href="/'+locale+'/places/slovakia"'),locale+': country breadcrumb')
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/presov-region"'),locale+': regional breadcrumb')
  assert.ok(html.includes('twitter:title')&&html.includes('twitter:description')&&html.includes('twitter:image:alt'),locale+': social metadata')
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': editorial story')
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+': story length '+match[1].length)
 }
})

test('Hrad Jasenov participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,ID)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+': exactly eight generated global recommendations')
  assert.ok(html.includes('destination-discovery-region-link'),locale+': regional context link')
 }
})

test('Hrad Jasenov is indexed in all seven sitemap locales exactly once',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const url='https://europe-explorer.org/'+locale+SLUG
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'),locale)
  assert.equal(sitemap.split('<loc>'+url+'</loc>').length-1,1,locale)
 }
})

test('Unsupported locales are rejected',async()=>{
 assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})
