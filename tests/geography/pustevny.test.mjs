import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import relations from '../../data/geography/relations/cz-pustevny.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/pustevny.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const locales=SUPPORTED_DESTINATION_LOCALES
const slug='/places/czechia/pustevny'
const photo='https://commons.wikimedia.org/wiki/Special:FilePath/Pustevny%2C_Libu%C5%A1%C3%ADn.jpg?width=1600'
function storyText(html){const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/);assert.ok(match,'editorial story is rendered');return match[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')}

test('Pustevny is an independent global natural-place destination, not a child of a small municipality',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-pustevny')
 assert.ok(item);assert.equal(item.type,'natural_place');assert.equal(item.parent_id,null);assert.equal(item.discovery_scope,'global')
 assert.equal(item.route,slug);assert.equal(item.publication_status,'source_implemented');assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:49.4896744,lon:18.2654061});assert.deepEqual(item.supported_languages,locales)
})

test('Pustevny renders seven localized pages with 700–800 character stories and valid map deep links',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text();const story=storyText(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length '+story.length)
  assert.ok(html.includes('view=map&country=CZ&lat=49.4896744&lon=18.2654061&zoom=15&lang='+locale),locale)
  assert.ok(html.includes('hreflang="x-default"'),locale)
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Pustevny',lat:'49.4896744',lon:'18.2654061',entityType:'TouristAttraction'}),[],locale)
 }
})

test('Pustevny uses a credited and licensed photograph of Libušín',async()=>{
 const html=await (await onRequestGet({params:{lang:'cs'}})).text()
 assert.ok(html.includes(photo));assert.ok(html.includes('Michal Klajban'));assert.ok(html.includes('CC BY-SA 3.0'))
 assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
 assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Pustevny%2C_Libu%C5%A1%C3%ADn.jpg'))
 assert.match(html,/class="hero-photo"[^>]+width="4000" height="3000" alt=/)
 assert.match(html,/\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Pustevny participates in the automatic Europe-wide nearest-eight network',async()=>{
 for(const locale of locales){
  assert.equal(relations.locales[locale].length,8,locale)
  assert.equal(new Set(relations.locales[locale].map(item=>item.id)).size,8,locale)
  const html=await destinationDiscoveryHtml(locale,'cz-pustevny')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
 const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
 for(const locale of locales)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale+': sitemap URL')
})
