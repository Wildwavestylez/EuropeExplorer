import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import page from '../../functions/_data/popradske-pleso-symbolicky-cintorin-page.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/popradske-pleso-symbolicky-cintorin.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const id='sk-popradske-pleso-symbolicky-cintorin'
const slug='/places/slovakia/popradske-pleso-symbolicky-cintorin'
const lat='49.1535602'
const lon='20.0798558'

test('Popradské Pleso and the Symbolic Cemetery form an independent global natural destination',()=>{
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug)
 assert.equal(matches.length,1)
 const destination=matches[0]
 assert.equal(destination.name,'Popradské pleso a Symbolický cintorín')
 assert.equal(destination.type,'natural_place')
 assert.equal(destination.parent_id,null)
 assert.equal(destination.discovery_scope,'global')
 assert.deepEqual(destination.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false)
 assert.ok(destination.aliases.includes('Rybie pleso'))
})

test('All seven localized pages satisfy SSR, SEO, map, attraction schema and photo requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:page.translations[locale].name,lat,lon,mapLat:lat,mapLon:lon,entityType:'TouristAttraction'}),[],locale)
  assert.ok(html.includes('view=map&country=SK&lat='+lat+'&lon='+lon+'&zoom=15&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('Popradsk%C3%A9_pleso%2C_Vysok%C3%A9_Tatry%2C_Slovakia')&&html.includes('Marek Levák'),locale+': representative Commons photo')
  assert.ok(html.includes('CC0 1.0')&&html.includes('https://creativecommons.org/publicdomain/zero/1.0/'),locale+': photo licence')
  assert.ok(html.includes('"latitude":49.1535602,"longitude":20.0798558,"elevation":1494.3'),locale+': structured elevation')
  const a=html.indexOf('<section class="story"'),b=html.indexOf('</h2>',a),c=html.indexOf('<p>',b),d=html.indexOf('</p>',c)
  assert.ok(a>=0&&b>=0&&c>=0&&d>c,locale+': editorial story')
  const story=html.slice(c+3,d).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
 }
})

test('The destination participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,id)
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})

test('The destination is present in all seven sitemap locales exactly once',async()=>{
 const {readFileSync}=await import('node:fs')
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const url='https://europe-explorer.org/'+locale+slug
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'),locale)
  assert.equal(sitemap.split('<loc>'+url+'</loc>').length-1,1,locale)
 }
})

test('Unsupported locales are rejected',async()=>{
 assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})
