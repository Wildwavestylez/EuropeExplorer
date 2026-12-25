import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-perleberg.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/perleberg.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Perleberg registry, photo, nearest-eight shard and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-perleberg')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global');assert.equal(destination.route,'/places/germany/perleberg');assert.deepEqual(destination.coordinates,{lat:53.0774,lon:11.8628});assert.deepEqual(destination.supported_languages,locales)
 assert.equal(relations.destination_id,'de-perleberg');for(const lang of locales)assert.equal(relations.locales[lang].length,8)
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Perleberg/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Roland/);assert.match(html,/view=map/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/53\.0774/);assert.match(html,/11\.8628/)}
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
