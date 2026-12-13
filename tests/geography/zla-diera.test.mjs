import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/zla-diera.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug==='/places/slovakia/zla-diera')
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const photos=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const relation=JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-zla-diera.json',import.meta.url),'utf8'))
test('Zlá diera is a standalone natural destination with seven localized SSR pages',async()=>{
 assert.ok(page,'Zlá diera is included in the shared destination page contract')
 const destination=registry.destinations.find(item=>item.id==='sk-zla-diera')
 assert.ok(destination,'Zlá diera exists in the destination registry')
 assert.equal(destination.type,'natural_place')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.parent_id,null)
 assert.equal(destination.route,'/places/slovakia/zla-diera')
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(photos.photos?.['sk-zla-diera'],undefined,'no unlicensed or unverified hero image is published')
 assert.equal(relation.destination_id,'sk-zla-diera','generated nearest-eight relation shard exists')
 for(const locale of SUPPORTED_DESTINATION_LOCALES) assert.equal(relation.locales[locale]?.length,8,locale+' has exactly eight generated nearest destinations')
 const region=regions.regions.find(item=>item.id==='sk-presov-region')
 assert.ok(region?.destination_ids.includes('sk-zla-diera'),'Zlá diera belongs to the implemented Prešov Region')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,'Zlá diera returns HTTP 200 for '+locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],'shared page contract for '+locale)
  assert.ok(html.includes('country=SK')&&html.includes('zoom=16'),'map deep link is localized and focused for '+locale)
  assert.ok(!html.includes('og:image')&&!html.includes('hero-photo')&&!html.includes('photo-credit'),'no unverified image is rendered for '+locale)
  assert.ok(html.includes('id="destination-discovery"'),'Europe-wide discovery section is rendered for '+locale)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,'Zlá diera shows eight nearest destinations for '+locale)
  const storySection=html.split('<section class="story"')[1]||''
  const story=(storySection.split('</p>')[0].split('<p>')[1]||'')
  const plain=story.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(plain.length>=700&&plain.length<=800,locale+' story length is '+plain.length)
 }
})
