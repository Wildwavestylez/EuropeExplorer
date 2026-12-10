import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/rip.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug='/places/czechia/rip',lat='50.3865364',lon='14.2896234'
test('Říp is an independent global Czech natural-place destination',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-rip')
 assert.ok(item);assert.equal(item.type,'natural_place');assert.equal(item.route,slug)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.parent_id,null);assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})
test('Říp renders seven localized landing pages with licensed hero photo and map deep link',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=14&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('href="/'+locale+'/places/czechia/north-bohemia"'),locale+': regional breadcrumb')
  assert.ok(html.includes('Digiart1 (Roman Kopacek)'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Hora_%C5%98%C3%ADp.jpg'),locale+': image source')
  assert.ok(html.includes('"latitude":50.3865364,"longitude":14.2896234'),locale+': structured coordinates')
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': story')
  const story=match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Hora Říp',lat,lon,entityType:'Mountain'}),[],locale)
 }
})
test('Říp participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-rip')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})
test('Říp is included in all seven sitemap locales',()=>{
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
