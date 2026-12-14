import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import destinationPhotos from '../../data/geography/destination-photos.json' assert { type: 'json' }
import page from '../../functions/_data/slovensky-tokaj-page.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/slovensky-tokaj.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const slug='/places/slovakia/slovensky-tokaj'
const contract=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')

test('Slovenský Tokaj renders seven localized SSR pages to the shared contract',async()=>{
 assert.ok(contract)
 assert.equal(destinationPhotos.photos[page.id]?.src,page.photo.src,'Tokaj hero image is available to destination navigation cards')
 assert.equal(destinationPhotos.photos[page.id]?.author,'Igor.vizner','Tokaj photo author is preserved in generated index')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...contract,locale}),[],locale+' shared destination page contract')
  assert.ok(html.includes('id="destination-discovery"'),locale+' global nearest-eight discovery')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale+' exactly eight global nearest destinations')
  assert.ok(html.includes('Igor.vizner')&&html.includes('CC BY-SA 4.0'),locale+' verified image credit and licence')
  assert.ok(html.includes('country=SK')&&html.includes('lat=48.44312')&&html.includes('lon=21.69138')&&html.includes('zoom=13'),locale+' map deep link')
  assert.ok(page.stories[locale].length>=700&&page.stories[locale].length<=800,locale+' editorial story length: '+page.stories[locale].length)
  assert.ok(html.includes('href="/'+locale+'/places/slovakia/kosice-region"'),locale+' region breadcrumb')
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+' sitemap URL')
 }
})

test('Slovenský Tokaj is a standalone global wine region, not a city or Hungarian UNESCO property',()=>{
 const matches=registry.destinations.filter(item=>item.id===page.id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Slovenský Tokaj')
 assert.equal(d.type,'region')
 assert.equal(d.country_code,'SK')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/slovensky-tokaj.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:48.44312,lon:21.69138})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.ok(d.editorial_notes.includes('907 ha')&&d.editorial_notes.includes('sedmi obcí'))
 assert.ok(d.editorial_notes.includes('slovenská oblast není tímto zápisem UNESCO zahrnuta'))
 const region=regions.regions.find(item=>item.id==='sk-kosice-region')
 assert.ok(region.destination_ids.includes(d.id))
})

test('Slovenský Tokaj rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
