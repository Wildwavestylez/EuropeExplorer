import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/luckenwalde.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Luckenwalde registry entry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-luckenwalde')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/luckenwalde');assert.deepEqual(destination.coordinates,{lat:52.0892,lon:13.173});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Luckenwalde/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Marktturm/);assert.match(html,/view=map/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/52\.0892/);assert.match(html,/13\.173/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
