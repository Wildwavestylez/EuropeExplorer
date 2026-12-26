import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import relations from '../../data/geography/relations/de-waren-mueritz.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/waren-mueritz.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Waren (Müritz) registry, nearest-eight shard and seven-locale landing page', async () => {
  const destination=registry.destinations.find(item=>item.id==='de-waren-mueritz')
  assert.ok(destination)
  assert.equal(destination.name,'Waren (Müritz)')
  assert.equal(destination.route,'/places/germany/waren-mueritz')
  assert.equal(destination.source_file,'seo-pages/places/germany/waren-mueritz.js')
  assert.equal(destination.publication_status,'source_implemented')
  assert.deepEqual(destination.coordinates,{lat:53.511,lon:12.68795})
  assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
  for(const locale of SUPPORTED_DESTINATION_LOCALES){
    const response=await onRequestGet({params:{lang:locale}})
    assert.equal(response.status,200)
    const html=await response.text()
    assert.match(html,/Waren \(Müritz\)/)
    assert.match(html,/Müritzeum/)
    assert.match(html,/view=map&amp;country=DE|view=map&country=DE/)
    assert.match(html,/Waren_%28M%C3%BCritz%29_%28September_2024%29_1\.jpg/)
    assert.match(html,/Romzig/)
    assert.match(html,/CC BY-SA 4\.0/)
    assert.doesNotMatch(html,/Neubrandenburg|Ludwigslust|Plzeň|Pilsen/)
    assert.equal(relations.locales[locale].length,8)
    assert.deepEqual(inspectDestinationHtml(html,{locale,slug:'/places/germany/waren-mueritz',name:'Waren (Müritz)',lat:'53.5110',lon:'12.68795',entityType:'City',storyMinLength:700,storyMaxLength:800}),[],locale+' shared destination contract')
  }
})

