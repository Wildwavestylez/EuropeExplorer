import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/lidice-memorial.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const slug='/places/czechia/lidice-memorial',lat='50.1443444',lon='14.1997444'

test('Lidice Memorial is registered as an independent Czech landmark',()=>{
 const item=registry.destinations.find(entry=>entry.id==='cz-lidice-memorial')
 assert.ok(item);assert.equal(item.type,'landmark');assert.equal(item.route,slug)
 assert.deepEqual(item.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(item.parent_id,null);assert.equal(item.publication_status,'published')
 assert.equal(item.deployment_verified,true);assert.deepEqual(item.supported_languages,SUPPORTED_DESTINATION_LOCALES)
})

test('Lidice Memorial renders seven localized pages with verified history and photo attribution',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom=16&lang='+locale),locale+': map deep link')
  assert.ok(html.includes('Photo: Michal Ritter'),locale+': photo author')
  assert.ok(html.includes('CC BY-SA 3.0'),locale+': public-domain notice')
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Pam%C3%A1tn%C3%ADk_Lidice_,_pam%C3%A1tn%C3%ADk_v%C4%9Bnovan%C3%BD_ob%C4%9Btovn%C3%BDm_d%C4%9Btem.jpg'),locale+': source file')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'),locale+': license information')
  assert.match(html,/class="hero-photo"[^>]+width="1280" height="960" alt=/,locale+': natural image dimensions')
  assert.ok(html.includes('"latitude":50.1443444,"longitude":14.1997444'),locale+': structured coordinates')
  assert.ok(html.includes('173'),locale+': historical fact')
  assert.ok(html.includes('340'),locale+': total victims')
  assert.ok(!html.includes('postalCode'),locale+': no postal data in public schema')
  const a=html.indexOf('<section class="story"'),b=html.indexOf('<p>',a)+3,c=html.indexOf('</p>',b)
  assert.ok(c-b>=700&&c-b<=800,locale+': story length '+(c-b))
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug,name:'Památník Lidice',lat,lon,entityType:'TouristAttraction'}),[],locale)
 }
})
