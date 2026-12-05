import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/ivancice.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const slug='/places/czechia/ivancice'

test('Ivančice is registered in South Moravia with representative coordinates',()=>{
 const d=registry.destinations.find(x=>x.id==='cz-ivancice')
 assert.ok(d);assert.equal(d.name,'Ivančice')
 assert.deepEqual(d.coordinates,{lat:49.1014447,lon:16.3775183})
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 const r=regions.regions.find(x=>x.id==='cz-south-moravia')
 assert.ok(r.destination_ids.includes('cz-ivancice'))
})

test('Ivančice renders a complete localized destination page in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,'Ivančice must return HTTP 200 for '+locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{file:'ivancice.js',slug,name:'Ivančice',locale,lat:'49.1014447',lon:'16.3775183'})
  assert.deepEqual(failures,[],'Ivančice ('+locale+') violates shared contract: '+failures.join(', '))
  assert.ok(html.includes('Ivan%C4%8Dice%2C_kostel_Nanebevzet%C3%AD_Panny_Marie'),'church photo is present for '+locale)
  assert.ok(html.includes('Stanislav Dusík'),'photo author credited for '+locale)
  assert.ok(html.includes('CC BY-SA 4.0'),'photo licence credited for '+locale)
  assert.ok(html.includes('/'+locale+'/places/czechia/south-moravia'),'localized regional breadcrumb is present for '+locale)
  const m=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(m,'editorial story for '+locale)
  const story=m[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,'eight generated destinations for '+locale)
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),'sitemap URL for '+locale)
 }
})
