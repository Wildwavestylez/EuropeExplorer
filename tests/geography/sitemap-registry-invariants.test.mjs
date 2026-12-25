import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'))
const regions=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/regions.json'),'utf8'))
const sitemap=fs.readFileSync(path.join(ROOT,'public/sitemap.xml'),'utf8')
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/g)].map(m=>m[1])
const locales=['cs','de','en','es','fr','it','nl']
const eligible=d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.route
// Keep this audit aligned with scripts/generate-sitemap.mjs: all seven locales
// are generated for eligible destination routes, active regional routes and
// the fixed country hubs, independent of per-record language metadata.
const routes=new Set(registry.destinations.filter(eligible).map(d=>d.route))
for(const region of regions.regions||[])if(region.route)routes.add(region.route)
for(const route of ['/places/czechia','/places/austria','/places/italy','/places/slovakia','/places/vatican','/places/switzerland'])routes.add(route)
const expected=new Set(['https://europe-explorer.org/',...[...routes].flatMap(route=>locales.map(l=>'https://europe-explorer.org/'+l+route))])
const actual=new Set(urls)

test('sitemap matches generator routes across supported locales, with root and no duplicates',()=>{
 assert.equal(urls.length,actual.size,'no duplicate sitemap URLs')
 assert.deepEqual([...actual].sort(),[...expected].sort(),'sitemap route set matches generator registry + region + hub contract')
 for(const d of registry.destinations){
  for(const locale of locales){
   const url='https://europe-explorer.org/'+locale+d.route
   if(!eligible(d))assert.ok(!actual.has(url),'excluded inactive/unpublished route '+d.id+' '+locale)
   else assert.ok(actual.has(url),'included active published route '+d.id+' '+locale)
  }
 }
})
