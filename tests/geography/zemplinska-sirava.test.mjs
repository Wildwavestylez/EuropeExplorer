import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import page from '../../functions/_data/zemplinska-sirava-page.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/zemplinska-sirava.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const slug='/places/slovakia/zemplinska-sirava'
const contract=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')

test('Zemplínska Šírava renders seven localized SSR pages to the shared contract',async()=>{
 assert.ok(contract)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+' shared destination page contract')
  assert.ok(html.includes('id="destination-discovery"'),locale+' global nearest-eight discovery')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+' exactly eight generated global nearest destinations')
  assert.ok(html.includes('jaronizner')&&html.includes('CC BY 3.0'),locale+' verified image credit and licence')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.787222')&&html.includes('lon=22.011389')&&html.includes('zoom=12'),locale+' map deep link')
  assert.ok(page.stories[locale].length>=700&&page.stories[locale].length<=800,locale+' editorial story length: '+page.stories[locale].length)
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/kosice-region"'),locale+' region breadcrumb')
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+' sitemap URL')
 }
})

test('Zemplínska Šírava is a standalone global natural destination, not a city child page',()=>{
 const matches=registry.destinations.filter(item=>item.id===page.id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Zemplínska šírava')
 assert.equal(d.type,'natural_place')
 assert.equal(d.country_code,'SK')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/zemplinska-sirava.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:48.787222,lon:22.011389})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.ok(d.editorial_notes.includes('slovakia.travel')&&d.editorial_notes.includes('svp.sk'), 'official destination and water-management sources are recorded')
 assert.ok(d.editorial_notes.includes('CC BY 3.0')&&d.editorial_notes.includes('jaronizner'), 'hero photo attribution and licence are recorded')
 const region=regions.regions.find(item=>item.id==='sk-kosice-region')
 assert.ok(region.destination_ids.includes(d.id))
})

test('Zemplínska Šírava rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
