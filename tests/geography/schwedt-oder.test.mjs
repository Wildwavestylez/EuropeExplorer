import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/schwedt-oder.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Schwedt/Oder registry entry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-schwedt-oder')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/schwedt-oder');assert.deepEqual(destination.coordinates,{lat:53.0553,lon:14.2817});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Schwedt\/Oder/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Unteres Odertal/);assert.match(html,/view=map/);assert.match(html,/Public domain/);assert.match(html,/53\.0553/);assert.match(html,/14\.2817/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
