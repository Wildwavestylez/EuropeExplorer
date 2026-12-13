import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/dreveny-chram-bodruzal.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const ID='sk-dreveny-chram-bodruzal'
const SLUG='/places/slovakia/dreveny-chram-bodruzal'
const LAT='49.35275'
const LON='21.70744'
const PHOTO_PAGE='https://commons.wikimedia.org/wiki/File:Bodruzal_-_Saint_Nicholas_Church.jpg'
const PHOTO_SRC='https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Bodruzal_-_Saint_Nicholas_Church.jpg/1280px-Bodruzal_-_Saint_Nicholas_Church.jpg'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const destination=registry.destinations.find(item=>item.id===ID)

test('Bodružal is an independent global landmark, not an artificial town hub',()=>{
 assert.ok(destination)
 assert.equal(destination.type,'landmark')
 assert.equal(destination.parent_id,null)
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,SLUG)
 assert.equal(destination.source_file,'functions/[lang]/places/slovakia/dreveny-chram-bodruzal.js')
 assert.deepEqual(destination.coordinates,{lat:Number(LAT),lon:Number(LON)})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false)
})

test('All seven Bodružal pages satisfy localized SSR, SEO, map, photo and story requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug:SLUG,name:destination.localized_names[locale],lat:LAT,lon:LON,mapLat:LAT,mapLon:LON,entityType:'TouristAttraction'}),[],locale)
  assert.ok(html.includes('view=map&country=SK&lat='+LAT+'&lon='+LON+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(PHOTO_PAGE)&&html.includes(PHOTO_SRC),locale+': verified Commons image')
  assert.ok(html.includes('Ingo Mehling')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution and licence')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': licence URL')
  assert.ok(html.includes('Wooden Churches of the Slovak part of the Carpathian Mountain Area'),locale+': UNESCO property')
  const match=html.match(/<section class="story"[^>]*>[\\s\\S]*?<p>([\\s\\S]*?)<\\/p>/)
  assert.ok(match,locale+': editorial story')
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+': story length '+match[1].length)
  assert.ok(html.includes('twitter:title')&&html.includes('twitter:description')&&html.includes('twitter:image:alt'),locale+': social metadata')
 }
})

test('Bodružal has seven sitemap language URLs and joins the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+SLUG),locale+': sitemap')
  const html=await destinationDiscoveryHtml(locale,ID)
  assert.match(html,/id="destination-discovery"/,locale+': global discovery section')
 }
})
