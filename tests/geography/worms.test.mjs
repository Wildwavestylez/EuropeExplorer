import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-worms.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/worms.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Worms registry and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-worms')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/worms');assert.equal(relations.destination_id,'de-worms');for(const lang of locales)assert.equal(relations.locales[lang].length,8,lang);assert.deepEqual(destination.coordinates,{lat:49.6329,lon:8.3595});assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Worms/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/UNESCO/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/49\.6329/);assert.match(html,/8\.3595/);assert.match(html,/view=map/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
