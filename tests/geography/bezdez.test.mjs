import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/bezdez.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug='/places/czechia/bezdez',lat='50.5390411',lon='14.7198908'
test('Bezděz is an independent global Czech landmark destination',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-bezdez')
 assert.ok(item);assert.equal(item.type,'landmark');assert.equal(item.route,slug)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.parent_id,null);assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})
test('Bezděz renders seven localized landing pages with licensed hero photo and map deep link',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('href="/'+locale+'/places/czechia/north-bohemia"'),locale+': regional breadcrumb')
  assert.ok(html.includes('Tomas Cermak'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 2.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/2.0/'),locale+': license URL')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Bezdez_0.jpg'),locale+': image source')
  assert.ok(html.includes('"latitude":50.5390411,"longitude":14.7198908'),locale+': structured coordinates')
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': story')
  const story=match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Hrad Bezděz',lat,lon,entityType:'TouristAttraction'}),[],locale)
 }
})
test('Bezděz participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-bezdez')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})
test('Bezděz is included in all seven sitemap locales',()=>{
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
