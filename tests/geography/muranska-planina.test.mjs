import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/muranska-planina.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const id='sk-muranska-planina', slug='/places/slovakia/muranska-planina'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const photoSrc='https://upload.wikimedia.org/wikipedia/commons/6/68/Mur%C3%A1nska_planina%2C_Mur%C3%A1nsky_hrad%2C_pohled_V_01.jpg', photoPage='https://commons.wikimedia.org/wiki/File:Mur%C3%A1nska_planina,_Mur%C3%A1nsky_hrad,_pohled_V_01.jpg'
test('Muránska planina renders seven localized SSR pages with its licensed landscape photograph',async()=>{
 assert.ok(page)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' destination contract')
  assert.ok(html.includes(photoSrc),locale+' photo source')
  assert.ok(html.includes(photoPage)&&html.includes('Daniel Baránek')&&html.includes('CC BY-SA 3.0')&&html.includes('https://creativecommons.org/licenses/by-sa/3.0/'),locale+' photo attribution and licence')
  assert.ok(html.includes('width="3072" height="2304"'),locale+' full landscape dimensions')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.7722222')&&html.includes('lon=20.0213889')&&html.includes('zoom=11'),locale+' map deep link')
  const section=html.split('<section class="story"')[1]||'', body=section.split('<p>')[1]?.split('</p>')[0]||''
  assert.ok(body.length>=700&&body.length<=800,locale+' story length: '+body.length)
  assert.ok(html.includes('id="destination-discovery"'),locale+' nearest-eight discovery')
  assert.ok(html.includes('/'+locale+'/places/slovakia/banska-bystrica-region'),locale+' region breadcrumb')
  assert.equal(sitemap.split('https://europe-explorer.org/'+locale+slug).length-1,1,locale+' sitemap URL')
 }
})
test('Muránska planina is a standalone global natural destination, not a child of the village Muráň',()=>{
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug);assert.equal(matches.length,1)
 const d=matches[0];assert.equal(d.name,'Muránska planina');assert.equal(d.type,'natural_place');assert.equal(d.country_code,'SK');assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/muranska-planina.js');assert.equal(d.parent_id,null);assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented');assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,'unknown')
 assert.deepEqual(d.coordinates,{lat:48.7722222,lon:20.0213889});assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(item=>item.id==='sk-banska-bystrica-region');assert.ok(region&&region.destination_ids.includes(id))
})
test('Muránska planina rejects unsupported locales',async()=>{const r=await onRequestGet({params:{lang:'pl'}});assert.equal(r.status,404)})
