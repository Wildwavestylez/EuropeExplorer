import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/brandenburg-an-der-havel.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Brandenburg an der Havel registry entry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-brandenburg-an-der-havel')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/brandenburg-an-der-havel');assert.deepEqual(destination.coordinates,{lat:52.4155,lon:12.5668});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Brandenburg an der Havel/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Dom|Cathedral|catedral|cathédrale|cattedrale|Dom van/i);assert.match(html,/view=map/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/52\.4155/);assert.match(html,/12\.5668/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
