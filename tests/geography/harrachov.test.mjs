import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/harrachov.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const locales=['cs','de','en','es','fr','it','nl']
const slug='/places/czechia/harrachov'
const lat='50.7751731',lon='15.4254981',zoom='15'
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')

test('Harrachov is registered once as an independent global Czech city',()=>{
 const matches=registry.destinations.filter(item=>item.id==='cz-harrachov'||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Harrachov')
 assert.equal(d.type,'city')
 assert.equal(d.source_file,'functions/[lang]/places/czechia/harrachov.js')
 assert.deepEqual(d.coordinates,{lat:Number(lat),lon:Number(lon)})
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'published')
 assert.equal(d.deployment_verified,true)
 assert.equal(registry.registry_version,282)
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.supported_languages,locales)
 assert.ok(regions.regions.find(item=>item.id==='cz-north-bohemia').destination_ids.includes('cz-harrachov'))
 for(const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug),locale)
})

test('All seven localized pages render the licensed hero, map deep link and 700–800 character story',async()=>{
 const photo='https://commons.wikimedia.org/wiki/Special:FilePath/Harrachov_z_%C4%8Certovy_hory.jpg?width=1600'
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.equal(html.includes('\\n'),false,'no escaped newline sequence: '+locale)
  assert.ok(html.includes(photo),'hero image: '+locale)
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Harrachov_z_%C4%8Certovy_hory.jpg'),'Commons source: '+locale)
  assert.ok(html.includes('Ondřej Žváček')&&html.includes('CC BY 4.0'),'photo credit: '+locale)
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'),'license URL: '+locale)
  assert.ok(html.includes('width="4161" height="1979"'),'natural image dimensions: '+locale)
  assert.ok(html.includes('view=map&country=CZ&lat='+lat+'&lon='+lon+'&zoom='+zoom+'&lang='+locale),'map deep link: '+locale)
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match,'story: '+locale)
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+' story length '+match[1].length)
 }
})

test('Harrachov participates in the Europe-wide nearest-eight network',async()=>{
 for(const locale of locales){
  const html=await destinationDiscoveryHtml(locale,'cz-harrachov')
  assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
 }
})

test('Harrachov rejects unsupported locales',async()=>assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404))
