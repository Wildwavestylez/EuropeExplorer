import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/zweibruecken.js'

const locales=['cs','de','en','es','fr','it','nl']

test('Zweibrücken registry and seven-locale destination landing page',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-zweibruecken')
 assert.ok(destination)
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,'/places/germany/zweibruecken')
 assert.deepEqual(destination.coordinates,{lat:49.2484,lon:7.3643})
 assert.deepEqual(destination.supported_languages,locales)
 for(const lang of locales){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.match(html,/Zweibrücken/)
  assert.match(html,/canonical/)
  assert.match(html,/hreflang/)
  assert.match(html,/Rosengarten|Rose Garden|růžová zahrada|roseraie|roseto|rozentuin|rosaleda/)
  assert.match(html,/CC BY-SA 4\.0/)
  assert.match(html,/49\.2484/)
  assert.match(html,/7\.3643/)
  assert.match(html,/view=map/)
  const story=html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story,lang+' editorial story is present')
  assert.ok(story.length>=700&&story.length<=800,lang+' story length '+story.length)
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})

// Zweibrücken uses a verified Schlossplatz-centred viewport and Wikimedia CC BY-SA 4.0 castle photograph.
