import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-greifswald.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/greifswald.js'
const locales=['cs','de','en','es','fr','it','nl']

test('Greifswald registry, nearest-eight shard and seven-locale landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-greifswald')
 assert.ok(destination)
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/greifswald')
 assert.deepEqual(destination.coordinates,{lat:54.09579,lon:13.38152})
 assert.deepEqual(destination.supported_languages,locales)
 assert.equal(relations.destination_id,'de-greifswald')
 for(const lang of locales){
  assert.equal(relations.locales[lang].length,8,lang)
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.match(html,/Greifswald/)
  assert.match(html,/Klosterruine Eldena|Eldena Abbey|ruinas de Eldena|ruines d’Eldena|rovine di Eldena|ruïnes van Eldena/)
  assert.match(html,new RegExp('hreflang="'+lang+'"'))
  assert.match(html,/view=map&country=DE&lat=54\.09579&lon=13\.38152&zoom=16/)
  assert.doesNotMatch(html,/Grevesmühlen|Pilsen|Plzeň|Wismar/)
 }
})
