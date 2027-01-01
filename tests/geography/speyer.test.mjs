import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/speyer.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Speyer registry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-speyer')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/speyer');assert.deepEqual(destination.coordinates,{lat:49.3172,lon:8.4412});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Speyer/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/UNESCO/);assert.match(html,/Photo: AnRo0002/);assert.match(html,/CC0/);assert.match(html,/creativecommons.org\/publicdomain\/zero\/1\.0/);assert.match(html,/File:20140706Speyrer_Dom\.jpg/);assert.match(html,/49\.3172/);assert.match(html,/8\.4412/);assert.match(html,/view=map/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})

// Speyer's page uses the cathedral-centred map viewport and verified CC0 image attribution.
