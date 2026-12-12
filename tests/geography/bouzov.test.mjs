import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/bouzov.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const slug='/places/czechia/bouzov',lat='49.705048',lon='16.889503'
test('Bouzov Castle is an independent global landmark with no village parent page',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-bouzov')
 assert.ok(item);assert.equal(item.type,'landmark');assert.equal(item.route,slug)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.parent_id,null);assert.equal(item.discovery_scope,'global')
 assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})
test('Bouzov renders seven localized landmark pages with verified image and map deep link',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=17&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('Radek Bartoš'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 3.0'),locale+': photo license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'),locale+': license URL')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Bouzov_Castle.jpg'),locale+': image source')
  assert.ok(html.includes('"latitude":49.705048,"longitude":16.889503'),locale+': structured coordinates')
  const storyStart=html.indexOf('<section class="story"')
  const paragraphStart=html.indexOf('<p>',storyStart)+3
  const paragraphEnd=html.indexOf('</p>',paragraphStart)
  assert.ok(storyStart>=0&&paragraphStart>=3&&paragraphEnd>paragraphStart,locale+': story')
  const story=html.slice(paragraphStart,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(story.length>=700&&story.length<=800,locale+': story length '+story.length)
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Hrad Bouzov',lat,lon,entityType:'TouristAttraction'}),[],locale)
 }
})
test('Bouzov participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const html=await destinationDiscoveryHtml(locale,'cz-bouzov')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})
test('Bouzov is included in all seven sitemap locales',()=>{
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})
