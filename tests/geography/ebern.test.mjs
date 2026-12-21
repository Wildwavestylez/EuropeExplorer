import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../seo-pages/places/germany/ebern.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const languages = SUPPORTED_DESTINATION_LOCALES
const relationLocales = Object.fromEntries(languages.map(locale => [locale, []]))
setRelationAssets({ fetch: async () => new Response(JSON.stringify({ destination_id: 'de-ebern', locales: relationLocales }), { status: 200, headers: { 'content-type': 'application/json' } }) })
test('Ebern is registered as a global Lower Franconian city', () => {
 const d=registry.destinations.find(item=>item.id==='de-ebern')
 assert.ok(d);assert.equal(d.name,'Ebern');assert.equal(d.type,'city');assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,'/places/germany/ebern');assert.equal(d.source_file,'seo-pages/places/germany/ebern.js')
 assert.equal(d.publication_status,'source_implemented');assert.deepEqual(d.coordinates,{lat:50.09374,lon:10.79338});assert.deepEqual(d.supported_languages,languages)
})
test('Ebern passes the shared destination contract in all seven locales',async()=>{
 for(const locale of languages){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{locale,slug:'/places/germany/ebern',name:'Ebern',lat:'50.09374',lon:'10.79338',mapLat:'50.09374',mapLon:'10.79338',entityType:'City'})
  assert.deepEqual(failures,[],locale+': '+failures.join(', '))
  assert.ok(html.includes('Ebern_Rathaus.jpg'),locale+': Rathaus hero photo')
  assert.ok(html.includes('Dark Avenger')&&html.includes('Public domain'),locale+': photo attribution')
  assert.ok(html.includes('/'+locale+'/places/germany/unterfranken'),locale+': regional breadcrumb')
  assert.ok(html.includes('zoom=17&amp;lang='+locale),locale+': map zoom')
  for(const alternate of languages)assert.ok(html.includes('hreflang="'+alternate+'"'),locale+': hreflang '+alternate)
  const a=html.indexOf('<section class="story"'),p=html.indexOf('<p',a),s=html.indexOf('>',p)+1,e=html.indexOf('</p>',s)
  assert.ok(a>=0&&p>=0&&e>s,locale+': story')
  const txt=html.slice(s,e).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(txt.length>=700&&txt.length<=800,locale+': story length '+txt.length)
 }
})
