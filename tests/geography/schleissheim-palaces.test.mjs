import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }
import localRelations from '../../data/geography/local-relations/de-schleissheim-palaces.json' with { type: 'json' }\nimport { buildLocalLandmarkRelations } from '../../scripts/geography/generate-local-relations.mjs'\nimport { localLandmarkDiscoveryHtml } from '../../seo-pages/_lib/local-cluster-discovery.js'
import { onRequestGet } from '../../seo-pages/places/germany/schleissheim-palaces.js'
const locales=['cs','de','en','es','fr','it','nl']
test('Schleissheim palaces are a complete seven-locale Munich-local landmark destination',async()=>{
 const d=registry.destinations.find(x=>x.id==='de-schleissheim-palaces')
 assert.ok(d)
 assert.equal(d.name,'Schlösser Schleißheim')
 assert.equal(d.type,'landmark')
 assert.equal(d.parent_id,'de-munich')
 assert.equal(d.discovery_scope,'local_cluster')
 assert.equal(d.local_discovery_mode,'nearest_eight')
 assert.equal(d.local_discovery_group,'landmarks')
 assert.equal(d.route,'/places/germany/schleissheim-palaces')
 assert.equal(d.source_file,'seo-pages/places/germany/schleissheim-palaces.js')
 assert.equal(d.publication_status,'source_implemented')
 assert.deepEqual(d.supported_languages,locales)
 assert.ok(photos.photos[d.id])
 assert.equal(localRelations.destination_id,d.id)\n const generated=buildLocalLandmarkRelations(registry)\n assert.deepEqual(localRelations.locales,generated.relations[d.id])\n const localCards=await localLandmarkDiscoveryHtml('cs',d.id)\n assert.ok(localCards.includes('/cs/places/germany/munich'))\n assert.ok(localCards.includes('de-olympiapark-olympiastadion')||localCards.includes('/cs/places/germany/olympiapark-olympiastadion'))
 for(const lang of locales){
  assert.ok(localRelations.locales[lang].length<=8)
  assert.ok(localRelations.locales[lang].every(x=>x.type==='landmark'&&x.id!==d.id))
  const response=await onRequestGet({params:{lang}})
  assert.equal(response.status,200)
  const html=await response.text()
  assert.ok(html.includes('hreflang="'+lang+'"'))
  assert.ok(html.includes('view=map'))
  assert.ok(html.includes('country=DE'))
  assert.ok(html.includes('Schlei'))
  assert.ok(html.includes('Wikimedia Commons'))
  assert.ok(html.includes('/'+lang+'/places/germany/munich'))
 }
})
