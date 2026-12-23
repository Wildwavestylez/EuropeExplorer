import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/dahn.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Dahn registry entry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-dahn')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global');assert.equal(destination.parent_id,'de-rheinland-pfalz')
 assert.equal(destination.route,'/places/germany/dahn');assert.deepEqual(destination.coordinates,{lat:49.1508,lon:7.7797});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Dahn/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Jungfernsprung/);assert.match(html,/Alt-Dahn/);assert.match(html,/view=map/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/49\.1508/);assert.match(html,/7\.7797/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
