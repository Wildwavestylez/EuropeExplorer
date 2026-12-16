import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import shard from '../../data/geography/relations/at-stift-reichersberg.json' with { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/stift-reichersberg.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route='/places/austria/stift-reichersberg'
const destination=registry.destinations.find(item=>item.id==='at-stift-reichersberg')
const names={cs:'Klášter Reichersberg',de:'Stift Reichersberg',en:'Reichersberg Abbey',es:'Abadía de Reichersberg',fr:'Abbaye de Reichersberg',it:'Abbazia di Reichersberg',nl:'Abdij Reichersberg'}

setRelationAssets({
  fetch: async () => new Response(JSON.stringify(shard), {
    status:200,
    headers:{'content-type':'application/json'}
  })
})

test('Reichersberg is a standalone global abbey landmark',()=>{
  assert.ok(destination)
  assert.equal(destination.type,'landmark')
  assert.equal(destination.parent_id,null)
  assert.equal(destination.discovery_scope,'global')
  assert.deepEqual(destination.coordinates,{lat:48.337278,lon:13.360667})
  assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
  assert.equal(shard.destination_id,'at-stift-reichersberg')
})

test('Reichersberg renders seven localized SSR pages with verified image and map location',async()=>{
  for(const locale of SUPPORTED_DESTINATION_LOCALES){
    const response=await onRequestGet({params:{lang:locale}})
    assert.equal(response.status,200,locale)
    const html=await response.text()
    assert.deepEqual(inspectDestinationHtml(html,{
      locale,
      slug:route,
      name:names[locale],
      lat:'48.337278',
      lon:'13.360667',
      entityType:'TouristAttraction',
      storyMinLength:700,
      storyMaxLength:800
    }),[],locale+' page contract')
    assert.ok(html.includes('Aerial_image_of_Reichersberg_Abbey_%28view_from_the_southeast%29.jpg'),locale+' hero image')
    assert.ok(html.includes('Carsten Steger'),locale+' photo author')
    assert.ok(html.includes('CC BY-SA 4.0'),locale+' photo license')
    assert.ok(html.includes('width="5000" height="3100"'),locale+' full uncropped image dimensions')
    assert.ok(html.includes('https://www.stift-reichersberg.at/'),locale+' official abbey source')
    assert.ok(html.includes('view=map')&&html.includes('lat=48.337278')&&html.includes('lon=13.360667')&&html.includes('zoom=17'),locale+' map deep link')
    assert.ok(html.includes('id="destination-discovery"'),locale+' global discovery section')
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'),locale+' indexable SEO policy')
  }
})

test('Reichersberg global relation shard contains eight unique nearest destinations per locale',()=>{
  for(const locale of SUPPORTED_DESTINATION_LOCALES){
    const peers=shard.locales[locale]
    assert.equal(peers.length,8,locale+' nearest-eight count')
    assert.equal(new Set(peers.map(peer=>peer.id)).size,8,locale+' unique peers')
    assert.ok(peers.every(peer=>peer.id!=='at-stift-reichersberg'),locale+' excludes self')
    assert.ok(peers.every(peer=>peer.route.startsWith('/places/')&&peer.name),locale+' contains localized public routes and names')
    assert.deepEqual(peers.map(peer=>peer.distance_km),[...peers.map(peer=>peer.distance_km)].sort((a,b)=>a-b),locale+' nearest-first order')
  }
})
