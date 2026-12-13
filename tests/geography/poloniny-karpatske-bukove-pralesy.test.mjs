import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/poloniny-karpatske-bukove-pralesy.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const id='sk-poloniny-karpatske-bukove-pralesy', slug='/places/slovakia/poloniny-karpatske-bukove-pralesy', lat='49.084488', lon='22.557012'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const photoSrc='https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Poloniny_-_Beech_forest_virgin_area_01.JPG/1280px-Poloniny_-_Beech_forest_virgin_area_01.JPG'
const photoPage='https://commons.wikimedia.org/wiki/File:Poloniny_-_Beech_forest_virgin_area_01.JPG'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')

test('Poloniny and the Carpathian Beech Forests are one standalone global natural destination',()=>{
 assert.ok(page)
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Poloniny a Karpatské bukové pralesy')
 assert.equal(d.type,'natural_place')
 assert.equal(d.country_code,'SK')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/poloniny-karpatske-bukove-pralesy.js')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.ok(d.aliases.includes('Carpathian Beech Forests'))
 assert.ok(d.aliases.includes('Poloniny Mountains and Carpathian Beech Forests'))
 assert.ok(d.aliases.includes('Poloniny–Carpathian Beech Forests'))
 const region=regions.regions.find(item=>item.id==='sk-presov-region')
 assert.ok(region&&region.destination_ids.includes(id))
})

test('All seven localized pages satisfy SSR, SEO, map, structured-data and licensed-photo requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' destination contract')
  assert.ok(html.includes('view=map&country=SK&lat='+lat+'&lon='+lon+'&zoom=11&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(photoSrc)&&html.includes(photoPage),locale+': exact Wikimedia image and source')
  assert.ok(html.includes('Lichinga')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution and licence')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': licence URL')
  assert.ok(html.includes('width="1280" height="960"'),locale+': hero image dimensions')
  assert.ok(html.includes('"latitude":49.084488,"longitude":22.557012'),locale+': structured coordinates')
  const section=html.split('<section class="story"')[1]||''
  const body=section.split('<p>')[1]?.split('</p>')[0]||''
  const story=body.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.ok(html.includes('/'+locale+'/places/slovakia/presov-region'),locale+': region breadcrumb')
  assert.equal(sitemap.split('<loc>https://europe-explorer.org/'+locale+slug+'</loc>').length-1,1,locale+': sitemap URL exactly once')
 }
})

test('Poloniny participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,id)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})

test('Unsupported locales are rejected',async()=>{
 assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})

test('The hero photograph is present in the generated reusable destination photo index',()=>{
 const photos=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
 assert.deepEqual(photos.photos[id],{
  src:photoSrc,
  filePage:photoPage,
  author:'Lichinga',
  license:'CC BY-SA 4.0',
  licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
 })
})
