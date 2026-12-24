import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/brake-unterweser.js'

const locales=['cs','de','en','es','fr','it','nl']

test('Brake (Unterweser) registry and seven-language landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-brake-unterweser')
 assert.ok(destination)
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/brake-unterweser')
 assert.equal(destination.source_file,'seo-pages/places/germany/brake-unterweser.js')
 assert.deepEqual(destination.coordinates,{lat:53.325,lon:8.4819})
 assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.match(html,/Brake \(Unterweser\)/)
  assert.match(html,/canonical/)
  assert.match(html,/hreflang/)
  assert.match(html,/view=map/)
  assert.match(html,/Stadtkaje|Stadtkaje-promenade/)
  assert.match(html,/1846/)
  assert.match(html,/CC0 1\.0/)
  assert.match(html,/53\.3250/)
  assert.match(html,/8\.4819/)
  assert.match(html,/Brake_Telegraph_von_Kaje/)
  assert.match(html,/Schifffahrtsmuseum|museo marittimo|musée maritime|maritime museum|museo marítimo|scheepvaartmuseum/)
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>[^<]*<\/h2><p class="story-text">([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story,'story section exists: '+lang)
  assert.ok(story.length>=650&&story.length<=900,'story length: '+lang+' '+story.length)
 }
})
