import test from 'node:test'
import assert from 'node:assert/strict'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/thueringen.js'

const langs=['cs','de','en','es','fr','it','nl']
test('Thuringia is registered as an active seven-language regional hub',()=>{
 const region=regionRegistry.regions.find(x=>x.id==='de-thueringen')
 assert.ok(region)
 assert.equal(region.name,'Freistaat Thüringen')
 assert.equal(region.type,'administrative')
 assert.equal(region.route,'/places/germany/thueringen')
 assert.equal(region.source_file,'seo-pages/places/germany/thueringen.js')
 assert.deepEqual(region.supported_languages,langs)
})
test('Thuringia renders localized SSR landing pages with SEO, map CTA and regional editorial',async()=>{
 for(const lang of langs){
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.ok(html.includes('<html lang="'+lang+'"'),lang)
  assert.ok(html.includes('hreflang="x-default"'),lang)
  assert.ok(html.includes('view=map&amp;country=DE&amp;lat=50.95&amp;lon=11.05&amp;zoom=8&amp;lang='+lang),lang)
  assert.ok(html.includes('type="application/ld+json"')&&html.includes('"@type":"AdministrativeArea"'),lang)
  assert.ok(html.includes('Wartburg')&&html.includes('Rennsteig'),lang)
  assert.ok(html.includes('class="cta"'),lang)
 }
})
