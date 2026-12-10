import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jilemnice.js'
const locales=['cs','de','en','es','fr','it','nl']
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
test('Jilemnice is registered once in Northern Bohemia with representative centre coordinates',()=>{
 const matches=registry.destinations.filter(item=>item.id==='cz-jilemnice'||item.route==='/places/czechia/jilemnice')
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Jilemnice')
 assert.equal(d.type,'city')
 assert.equal(d.source_file,'functions/[lang]/places/czechia/jilemnice.js')
 assert.deepEqual(d.coordinates,{lat:50.60901,lon:15.50669})
 assert.deepEqual(d.supported_languages,locales)
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 for(const locale of locales)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+'/places/czechia/jilemnice'),locale)
 assert.ok(regions.regions.find(item=>item.id==='cz-north-bohemia').destination_ids.includes('cz-jilemnice'))
})
test('All seven pages render localized metadata, credited hero photo and 700–800 character stories',async()=>{
 const photo='https://commons.wikimedia.org/wiki/Special:FilePath/Kostel_sv_Vavrince_Jilemnice_celkovy_pohled.jpg?width=1600'
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.equal(html.includes('\\n'),false,'no escaped newline sequence: '+locale)
  assert.ok(html.includes(photo),'hero image: '+locale)
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Kostel_sv_Vavrince_Jilemnice_celkovy_pohled.jpg'),'Commons source: '+locale)
  assert.ok(html.includes('Vít Luštinec, Wikipedia')&&html.includes('CC BY-SA 4.0'),'photo credit: '+locale)
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),'license URL: '+locale)
  const match=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match,'story: '+locale)
  assert.ok(match[1].length>=700&&match[1].length<=800,locale+' story length '+match[1].length)
 }
 const html=await(await onRequestGet({params:{lang:'cs'}})).text()
 assert.ok(html.includes('roku 1892'),'ski history')
 assert.ok(html.includes('lat=50.60901&lon=15.50669&zoom=17'),'map centre')
})
test('Jilemnice rejects unsupported locales',async()=>assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404))
