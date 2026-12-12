import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/krivoklat.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
const slug='/places/czechia/krivoklat',lat='50.0375869',lon='13.8726981'
test('Křivoklát is registered as an independent Czech landmark destination',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-krivoklat')
 assert.ok(item);assert.equal(item.type,'landmark');assert.equal(item.route,slug)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.parent_id,null);assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false);assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})
test('Křivoklát renders seven localized pages, map CTA, image attribution and story',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=16&lang='+locale),locale+': map')
  assert.ok(html.includes('href="/'+locale+'/places/czechia/central-bohemia"'),locale+': region')
  assert.ok(html.includes('Photo: Jiří Sedláček'),locale+': author')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Overview_of_K%C5%99ivokl%C3%A1t_castle,_Rakovn%C3%ADk_District.jpg'),locale+': source')
  assert.match(html,/class="hero-photo"[^>]+width="1280" height="852" alt=/,locale+': dimensions')
  assert.ok(html.includes('"latitude":50.0375869,"longitude":13.8726981'),locale+': structured coordinates')
  const a=html.indexOf('<section class="story"'),b=html.indexOf('<p>',a)+3,c=html.indexOf('</p>',b)
  assert.ok(c-b>=700&&c-b<=800,locale+': story length')
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Hrad Křivoklát',lat,lon}),[],locale)
 }
})
test('Křivoklát participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-krivoklat')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})
test('Křivoklát is included in all seven sitemap locales',()=>{
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
