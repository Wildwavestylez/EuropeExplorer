import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/polana.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const id='sk-polana',slug='/places/slovakia/polana'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const photoSrc='https://upload.wikimedia.org/wikipedia/commons/2/29/Po%C4%BEana_stredn%C3%A9_Slovensko.jpg'
const photoPage='https://commons.wikimedia.org/wiki/File:Po%C4%BEana_stredn%C3%A9_Slovensko.jpg'
test('Poľana renders seven localized SSR pages with licensed landscape photography',async()=>{
 assert.ok(page)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text();assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' destination contract')
  assert.ok(html.includes('class="map-support"'),locale+' map support sentence check')
  assert.ok(html.includes(photoSrc)&&html.includes(photoPage),locale+' photo source')
  assert.ok(html.includes('Lukáš šovčík')&&html.includes('CC BY-SA 4.0')&&html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+' photo attribution and licence')
  assert.ok(html.includes('width="4160" height="3120"'),locale+' full image dimensions')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.64')&&html.includes('lon=19.49')&&html.includes('zoom=11'),locale+' map deep link')
  const section=html.split('<section class="story"')[1]||'',body=section.split('<p>')[1]?.split('</p>')[0]||''
  assert.ok(body.length>=700&&body.length<=800,locale+' story length: '+body.length)
  assert.ok(html.includes('id="destination-discovery"'),locale+' nearest-eight discovery')
  assert.ok(html.includes('/'+locale+'/places/slovakia/banska-bystrica-region'),locale+' region breadcrumb')
  assert.equal(sitemap.split('https://europe-explorer.org/'+locale+slug).length-1,1,locale+' sitemap URL')
 }
})
test('Poľana is a standalone global natural destination in the Banská Bystrica Region',()=>{
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug);assert.equal(matches.length,1)
 const d=matches[0];assert.equal(d.name,'Poľana');assert.equal(d.type,'natural_place');assert.equal(d.country_code,'SK');assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/polana.js');assert.equal(d.parent_id,null);assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented');assert.equal(d.deployment_verified,false);assert.equal(d.indexing_status,'unknown')
 assert.deepEqual(d.coordinates,{lat:48.64,lon:19.49});assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const region=regions.regions.find(item=>item.id==='sk-banska-bystrica-region');assert.ok(region&&region.destination_ids.includes(id))
})
test('Poľana rejects unsupported locales',async()=>{const r=await onRequestGet({params:{lang:'pl'}});assert.equal(r.status,404)})
