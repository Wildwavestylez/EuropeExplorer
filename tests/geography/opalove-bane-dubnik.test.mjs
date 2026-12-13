import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/opalove-bane-dubnik.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const id='sk-opalove-bane-dubnik',slug='/places/slovakia/opalove-bane-dubnik',lat='48.9040705',lon='21.4593696'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const photoSrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg/1280px-Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg"
const photoPage="https://commons.wikimedia.org/wiki/File:Slovensk%C3%A9_op%C3%A1lov%C3%A9_bane_podzemie_ve%C4%BEk%C3%A1_s%C3%A1la.jpg"
const licenseUrl="https://creativecommons.org/licenses/by-sa/4.0/"
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))

test('Dubník Opal Mines are a standalone global landmark destination',()=>{
 assert.ok(page)
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Opálové bane Dubník')
 assert.equal(d.type,'landmark')
 assert.equal(d.country_code,'SK')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,slug)
 assert.ok(d.aliases.includes('Dubnícke bane'))
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/opalove-bane-dubnik.js')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(item=>item.id==='sk-presov-region')
 assert.ok(region&&region.destination_ids.includes(id))
})

test('All seven localized pages satisfy SSR, SEO, map, structured-data and licensed-photo requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' destination contract')
  assert.ok(html.includes('view=map&country=SK&lat='+lat+'&lon='+lon+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(photoSrc)&&html.includes(photoPage),locale+': exact Wikimedia image and source')
  assert.ok(html.includes('Slovakiaopal')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution and licence')
  assert.ok(html.includes(licenseUrl),locale+': licence URL')
  assert.ok(html.includes('width="1280" height="852"'),locale+': natural image dimensions')
  assert.ok(html.includes('"latitude":48.9040705,"longitude":21.4593696'),locale+': structured coordinates')
  const section=html.split('<section class="story"')[1]||''
  const body=section.split('<p>')[1]?.split('</p>')[0]||''
  const story=body.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.ok(html.includes('/'+locale+'/places/slovakia/presov-region'),locale+': region breadcrumb')
  assert.equal(sitemap.split('<loc>https://europe-explorer.org/'+locale+slug+'</loc>').length-1,1,locale+': sitemap URL exactly once')
 }
})

test('Dubník Opal Mines participate in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,id)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})

test('Unsupported locales are rejected',async()=>{
 assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})

test('The licensed hero photograph is present in the generated reusable destination photo index',()=>{
 const photos=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
 assert.deepEqual(photos.photos[id],{src:photoSrc,filePage:photoPage,author:'Slovakiaopal',license:'CC BY-SA 4.0',licenseUrl})
})
