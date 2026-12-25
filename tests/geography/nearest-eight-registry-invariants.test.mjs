import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const readJson=relative=>JSON.parse(fs.readFileSync(path.join(ROOT,relative),'utf8'))
const registry=readJson('data/geography/registry.json')
const active=d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)
const destinations=new Map(registry.destinations.map(d=>[d.id,d]))
const locales=registry.supported_languages
const shardDir=path.join(ROOT,'data/geography/relations')
const shardIds=new Set(fs.readdirSync(shardDir).filter(n=>n.endsWith('.json')).map(n=>n.slice(0,-5)))

test('global nearest-eight shards cover every eligible registry destination and no inactive destination',()=>{
 const eligible=registry.destinations.filter(active).filter(d=>d.discovery_scope!=='local_cluster')
 assert.deepEqual([...shardIds].sort(),eligible.map(d=>d.id).sort(),'shard set equals active global registry destinations')
 for(const id of shardIds){
  const shard=readJson('data/geography/relations/'+id+'.json')
  assert.equal(shard.destination_id,id)
  const source=destinations.get(id)
  assert.ok(source&&active(source),'shard source is active and implemented: '+id)
  for(const locale of locales){
   const links=shard.locales[locale]
   assert.ok(Array.isArray(links),id+' has locale '+locale)
   assert.equal(links.length,8,id+' has exactly eight '+locale+' relations')
   assert.equal(new Set(links.map(x=>x.id)).size,8,id+' has unique peers '+locale)
   assert.ok(links.every(x=>x.id!==id),id+' excludes itself '+locale)
   assert.deepEqual(links.map(x=>x.distance_km),links.map(x=>x.distance_km).sort((a,b)=>a-b),id+' nearest-first '+locale)
   for(const link of links){
    const target=destinations.get(link.id)
    assert.ok(target&&active(target),id+' -> '+link.id+' target exists and is active')
    assert.ok(target.discovery_scope!=='local_cluster',id+' -> '+link.id+' target is global')
    assert.equal(link.route,target.route,id+' -> '+link.id+' route agrees with registry')
    assert.ok(Number.isFinite(link.distance_km)&&link.distance_km>=0,id+' -> '+link.id+' valid distance')
   }
  }
 }
})

test('local landmark shards cover active local nearest-eight registry records and contain valid same-cluster peers',()=>{
 const dir=path.join(ROOT,'data/geography/local-relations')
 const ids=new Set(fs.readdirSync(dir).filter(n=>n.endsWith('.json')).map(n=>n.slice(0,-5)))
 const eligible=registry.destinations.filter(d=>active(d)&&d.discovery_scope==='local_cluster'&&d.local_discovery_mode==='nearest_eight')
 assert.deepEqual([...ids].sort(),eligible.map(d=>d.id).sort(),'local shard set equals eligible registry records')
 for(const id of ids){
  const shard=readJson('data/geography/local-relations/'+id+'.json'),source=destinations.get(id)
  assert.equal(shard.destination_id,id)
  for(const locale of source.supported_languages){
   const peers=shard.locales[locale]
   assert.ok(Array.isArray(peers)&&peers.length<=8,id+' valid peer array '+locale)
   assert.equal(new Set(peers.map(x=>x.id)).size,peers.length,id+' unique local peers '+locale)
   for(const peer of peers){
    const target=destinations.get(peer.id)
    assert.ok(target&&active(target),id+' -> '+peer.id+' target active')
    assert.notEqual(peer.id,id,id+' excludes self')
    assert.equal(target.parent_id,source.parent_id,id+' same parent')
    assert.equal(target.local_discovery_group,source.local_discovery_group,id+' same local group')
    assert.equal(target.discovery_scope,'local_cluster',id+' peer is local')
    assert.equal(peer.route,target.route,id+' peer route matches registry')
    assert.ok(Number.isFinite(peer.distance_km)&&peer.distance_km>=0,id+' valid peer distance')
   }
   assert.deepEqual(peers.map(x=>x.distance_km),peers.map(x=>x.distance_km).sort((a,b)=>a-b),id+' peers sorted '+locale)
  }
 }
})
