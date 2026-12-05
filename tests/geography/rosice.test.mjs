import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/rosice.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const slug='/places/czechia/rosice'

test('Rosice is registered in South Moravia with representative coordinates',()=>{
 const d=registry.destinations.find(x=>x.id==='cz-rosice')
 assert.ok(d);assert.equal(d.name,'Rosice')
 assert.deepEqual(d.coordinates,{lat:49.182445,lon:16.386256})
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 const r=regions.regions.find(x=>x.id==='cz-south-moravia')
 assert.ok(r.destination_ids.includes('cz-rosice'))
})

test('Rosice renders a complete localized destination page in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,'Rosice must return HTTP 200 for '+locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{file:'rosice.js',slug,name:'Rosice',locale,lat:'49.182445',lon:'16.386256'})
  assert.deepEqual(failures,[],'Rosice ('+locale+') violates shared contract: '+failures.join(', '))
  assert.ok(html.includes('Rosice%2C_n%C3%A1dvo%C5%99%C3%AD_z%C3%A1mku.jpg'),'castle courtyard photo for '+locale)
  assert.ok(html.includes('palickap'),'photo author credited for '+locale)
  assert.ok(html.includes('CC BY 3.0'),'photo licence credited for '+locale)
  assert.ok(html.includes('/'+locale+'/places/czechia/south-moravia'),'localized regional breadcrumb for '+locale)
  const m=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(m,'editorial story for '+locale)
  const story=m[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+' story length is '+story.length)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,'eight generated destinations for '+locale)
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),'sitemap URL for '+locale)
 }
})
