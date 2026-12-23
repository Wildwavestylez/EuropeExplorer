import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/aachen.js'

const locales=['cs','de','en','es','fr','it','nl']

test('Aachen registry and seven-locale destination landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-aachen')
 assert.ok(destination)
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/aachen')
 assert.deepEqual(destination.coordinates,{lat:50.7753,lon:6.0839})
 assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.match(html,/Aachen|Aquisgrán|Aquisgrana|Aken|Aix-la-Chapelle/)
  assert.match(html,/canonical/)
  assert.match(html,/hreflang/)
  assert.match(html,/UNESCO/)
  assert.match(html,/CC BY-SA 4\\.0/)
  assert.match(html,/50\\.7753/)
  assert.match(html,/6\\.0839/)
  assert.match(html,/view=map/)
  const story=html.match(/<section class="story"[\\s\\S]*?<p>([\\s\\S]*?)<\\/p>/)?.[1]
  assert.ok(story,lang+' editorial story is present')
  assert.ok(story.length>=700&&story.length<=800,lang+' story length '+story.length)
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})

// Aachen is centred on the cathedral/Katschhof and uses a verified Wikimedia Commons CC BY-SA 4.0 cathedral photo.
