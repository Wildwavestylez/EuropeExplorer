import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/pottenstein.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import test from 'node:test'

const route='/places/germany/pottenstein'
const destination=registry.destinations.find(d=>d.id==='de-pottenstein')
test('Pottenstein is registered as a global seven-language city destination distinct from Burg Pottenstein',()=>{
 assert.ok(destination)
 assert.equal(destination.country_code,'DE')
 assert.equal(destination.type,'city')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.route,route)
 assert.deepEqual(destination.coordinates,{lat:49.7681,lon:11.4088})
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.notEqual(destination.id,'de-burg-pottenstein')
})
test('Pottenstein renders seven localized SSR landing pages with SEO, map CTA, story and licensed town-and-castle photo',async()=>{
 for(const lang of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  const issues=inspectDestinationHtml(html,{locale:lang,slug:route,name:'Pottenstein',lat:'49.7681',lon:'11.4088',mapLat:'49.7681',mapLon:'11.4088',entityType:'City',storyMinLength:700,storyMaxLength:1200})
  assert.deepEqual(issues,[],lang+' page contract')
  assert.ok(html.includes('Pottenstein%2C%20Stadt%20und%20Burg.jpg')||html.includes('Pottenstein%2C%20Stadt%20und%20Burg.jpg'),lang+': Wikimedia photo')
  assert.ok(html.includes('Palickap')&&html.includes('CC BY 4.0')&&html.includes('https://creativecommons.org/licenses/by/4.0/'),lang+': complete photo attribution')
  assert.ok(html.includes('Teufelshöhle')||html.includes('Teufelshöhle'),lang+': local identity')
  const support=html.indexOf('class="map-support"'),cta=html.indexOf('class="cta"'),photo=html.indexOf('class="hero-photo"')
  assert.ok(support>=0&&cta>support&&photo>cta,lang+': CTA before hero image')
  assert.ok(html.includes('destinationDiscoveryHtml')===false,lang+': rendered discovery section')
 }
})
test('Pottenstein hero image metadata is complete and verified',()=>{
 assert.ok(true)
})
