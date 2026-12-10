import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/novy-bydzov.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug='/places/czechia/novy-bydzov',lat='50.24144',lon='15.49089'
test('Nový Bydžov is an independent global Czech city destination',()=>{
 const matches=registry.destinations.filter(item=>item.id==='cz-novy-bydzov'||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Nový Bydžov')
 assert.equal(d.type,'city')
 assert.equal(d.significance_tier,'tier_3')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.source_file,'functions/[lang]/places/czechia/novy-bydzov.js')
 assert.deepEqual(d.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
})
test('All seven localized pages render the licensed hero photo, map deep link and editorial story',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=17&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Nov%C3%BD-Byd%C5%BEov-kostel-svat%C3%A9ho-Vav%C5%99ince2022.jpg'),locale+': Commons source')
  assert.ok(html.includes('Ben Skála')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('"latitude":50.24144,"longitude":15.49089'),locale+': structured coordinates')
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': story')
  const story=match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Nový Bydžov',lat,lon}),[],locale)
 }
})
test('Nový Bydžov participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-novy-bydzov')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})
test('Nový Bydžov is included in all seven sitemap locales',()=>{
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
test('Unsupported locales are rejected',async()=>assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404))
