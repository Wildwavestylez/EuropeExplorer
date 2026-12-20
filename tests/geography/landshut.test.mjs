import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../seo-pages/places/germany/landshut.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/landshut',name:'Landshut',lat:'48.5369',lon:'12.1517',entityType:'City',storyMinLength:700,storyMaxLength:800}
const readJson=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
const registry=readJson('../../data/geography/registry.json')
const destinationPhotos=readJson('../../data/geography/destination-photos.json')
const relationShard=readJson('../../data/geography/relations/de-landshut.json')
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const languages=['cs','de','en','es','fr','it','nl']
setRelationAssets({fetch:async()=>new Response(JSON.stringify(relationShard),{status:200,headers:{'content-type':'application/json'}})})

test('Landshut has a unique registry entry, seven localized SSR pages, licensed photo and nearest-eight map discovery',async()=>{
 const destination=registry.destinations.find(item=>item.id==='de-landshut')
 assert.ok(destination)
 assert.equal(destination.country_code,'DE')
 assert.equal(destination.type,'city')
 assert.equal(destination.parent_id,'de-niederbayern')
 assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.publication_status,'source_implemented')
 assert.equal(destination.deployment_verified,false)
 assert.equal(destination.route,page.slug)
 assert.deepEqual(destination.coordinates,{lat:48.5369,lon:12.1517})
 assert.deepEqual(destination.supported_languages,languages)
 assert.equal(registry.destinations.filter(item=>item.id==='de-landshut'||item.route===page.slug).length,1)
 assert.equal(destinationPhotos.photos?.['de-landshut']?.src,'https://commons.wikimedia.org/wiki/Special:FilePath/Landshut_St._Martin_2.JPG?width=1800')
 assert.equal(destinationPhotos.photos?.['de-landshut']?.author,'Zairon')
 assert.equal(destinationPhotos.photos?.['de-landshut']?.license,'CC BY-SA 4.0')
 assert.ok(destination.sources.includes('https://www.munich.travel/en/pois/lakes-mountains/landshut'))
 for(const locale of languages){
  assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+page.slug),locale+' sitemap route')
  assert.equal(relationShard.locales?.[locale]?.length,8,locale+' nearest eight')
  const ids=relationShard.locales[locale].map(item=>item.id)
  assert.equal(new Set(ids).size,8,locale+' unique nearest destinations')
  assert.ok(!ids.includes('de-landshut'),locale+' excludes self')
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared page contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=48.5369')&&html.includes('lon=12.1517')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Landshut_St._Martin_2.JPG'),locale+' representative St Martin tower photo')
  assert.ok(html.includes('Zairon')&&html.includes('CC BY-SA 4.0'),locale+' photo attribution and licence')
  assert.ok(html.includes('1204')&&html.includes('1475')&&html.includes('130'),locale+' key historic details')
  assert.ok(html.includes('id="destination-discovery"'),locale+' global discovery section')
  for(const neighbour of relationShard.locales[locale])assert.ok(html.includes('href="/'+locale+neighbour.route+'"'),locale+' link to '+neighbour.id)
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]||''
  const plain=story.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  assert.ok(plain.length>=700&&plain.length<=800,locale+' story length is '+plain.length)
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
