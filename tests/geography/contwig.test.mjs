import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/contwig.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Contwig registry entry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-contwig')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global');assert.equal(destination.parent_id,null)
 assert.equal(destination.route,'/places/germany/contwig');assert.deepEqual(destination.coordinates,{lat:49.2558,lon:7.3745});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Contwig/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Steinhauerweg/);assert.match(html,/Schwarzbach/);assert.match(html,/Photo: atreyu/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/creativecommons.org\/licenses\/by-sa\/3\.0/);assert.match(html,/File:Contwig_Ansicht\.JPG/);assert.match(html,/49\.2558/);assert.match(html,/7\.3745/);assert.match(html,/view=map/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
