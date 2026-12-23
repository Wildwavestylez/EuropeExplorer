import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-trier.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/trier.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Trier registry, nearest-eight relation shard and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-trier')
 assert.ok(destination);assert.equal(destination.type,'city');assert.equal(destination.discovery_scope,'global');assert.equal(destination.parent_id,null)
 assert.equal(destination.route,'/places/germany/trier');assert.deepEqual(destination.coordinates,{lat:49.7567,lon:6.6414});assert.deepEqual(destination.supported_languages,locales)
 assert.equal(relations.destination_id,'de-trier')
 for(const lang of locales){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);const html=await response.text();assert.match(html,/Trier/);assert.match(html,/canonical/);assert.match(html,/hreflang/);assert.match(html,/Porta Nigra/);assert.match(html,/UNESCO/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/49\.7567/);assert.match(html,/6\.6414/);assert.match(html,/view=map/);assert.match(html,/Pokračujte v objevování Evropy|Discover more of Europe|Europa weiter entdecken|Continúa descubriendo Europa|Continuez à découvrir l’Europe|Continua a scoprire l’Europa|Ontdek verder in Europa/)}
 for(const lang of locales)assert.equal(relations.locales[lang].length,8,lang)
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
