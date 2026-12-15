import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/eisenstadt.js'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const languages = SUPPORTED_DESTINATION_LOCALES
const relationLocales = Object.fromEntries(languages.map(locale => [locale, []]))
setRelationAssets({ fetch: async () => new Response(JSON.stringify({ destination_id: 'at-eisenstadt', locales: relationLocales }), { status: 200, headers: { 'content-type': 'application/json' } }) })
test('Eisenstadt is registered as a global Burgenland city', () => {
 const d=registry.destinations.find(item=>item.id==='at-eisenstadt')
 assert.ok(d);assert.equal(d.name,'Eisenstadt');assert.equal(d.type,'city');assert.equal(d.discovery_scope,'global')
 assert.equal(d.route,'/places/austria/eisenstadt');assert.equal(d.source_file,'functions/[lang]/places/austria/eisenstadt.js')
 assert.equal(d.publication_status,'source_implemented');assert.deepEqual(d.coordinates,{lat:47.84565,lon:16.52327});assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(item=>item.id==='at-burgenland');assert.ok(r);assert.ok(r.destination_ids.includes(d.id))
})
test('Eisenstadt passes the shared destination contract in all seven locales',async()=>{
 for(const locale of languages){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{locale,slug:'/places/austria/eisenstadt',name:'Eisenstadt',lat:'47.84565',lon:'16.52327',mapLat:'47.846000',mapLon:'16.522000',entityType:'City'})
  assert.deepEqual(failures,[],locale+': '+failures.join(', '))
  assert.ok(html.includes('Eisenstadt_-_Schloss_Esterhazy.JPG'),locale+': palace hero photo')
  assert.ok(html.includes('C.Stadler/Bwag')&&html.includes('CC BY-SA 3.0'),locale+': photo attribution')
  assert.ok(html.includes('/'+locale+'/places/austria/burgenland'),locale+': regional breadcrumb')
  assert.ok(html.includes('zoom=16&amp;lang='+locale),locale+': map zoom')
  for(const alternate of languages)assert.ok(html.includes('hreflang="'+alternate+'"'),locale+': hreflang '+alternate)
  const a=html.indexOf('<section class="story"'),p=html.indexOf('<p',a),s=html.indexOf('>',p)+1,e=html.indexOf('</p>',s)
  assert.ok(a>=0&&p>=0&&e>s,locale+': story')
  const txt=html.slice(s,e).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(txt.length>=700&&txt.length<=800,locale+': story length '+txt.length)
 }
})
