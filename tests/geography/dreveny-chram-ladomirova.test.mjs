import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/dreveny-chram-ladomirova.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const ID='sk-dreveny-chram-ladomirova'
const SLUG='/places/slovakia/dreveny-chram-ladomirova'
const LAT='49.329722'
const LON='21.624722'
const PHOTO_PAGE='https://commons.wikimedia.org/wiki/File:Ladomirov%C3%A1_(9).jpg'
const PHOTO_SRC='https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Ladomirov%C3%A1_%289%29.jpg/1280px-Ladomirov%C3%A1_%289%29.jpg'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const destination=registry.destinations.find(item=>item.id===ID)

test('Ladomirová church is an independent global landmark, not an artificial village hub',()=>{
 assert.ok(destination)
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,null)
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,SLUG)
 assert.equal(destination.source_file,'functions/[lang]/places/slovakia/dreveny-chram-ladomirova.js')
 assert.deepEqual(destination.coordinates,{lat:Number(LAT),lon:Number(LON)})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false)
})

test('All seven Ladomirová pages satisfy localized SSR, SEO, map, photo and story requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug:SLUG,name:destination.localized_names[locale],lat:LAT,lon:LON,mapLat:LAT,mapLon:LON,entityType:'TouristAttraction'}),[],locale)
  assert.ok(html.includes('view=map&country=SK&lat='+LAT+'&lon='+LON+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(PHOTO_PAGE)&&html.includes(PHOTO_SRC),locale+': verified Commons image')
  assert.ok(html.includes('Sebastian Mierzwa')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution and licence')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': licence URL')
  assert.ok(html.includes('UNESCO'),locale+': UNESCO heritage reference')
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': editorial story')
  assert.ok(match[1].length>=500&&match[1].length<=1000,locale+': story length '+match[1].length)
  assert.ok(html.includes('twitter:title')&&html.includes('twitter:description')&&html.includes('twitter:image:alt'),locale+': social metadata')
 }
})

test('Ladomirová has seven localized sitemap URLs',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+SLUG),locale+': sitemap')
 }
})
