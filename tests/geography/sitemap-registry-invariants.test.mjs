import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..')
const registry=JSON.parse(fs.readFileSync(path.join(ROOT,'data/geography/registry.json'),'utf8'))
const sitemap=fs.readFileSync(path.join(ROOT,'public/sitemap.xml'),'utf8')
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\\/loc>/g)].map(m=>m[1])
const localeSet=new Set(registry.supported_languages)
const eligible=d=>d.record_status==='active'&&['source_implemented','published'].includes(d.publication_status)&&d.route
const expected=new Set(registry.destinations.filter(eligible).flatMap(d=>d.supported_languages.filter(l=>localeSet.has(l)).map(l=>'https://europe-explorer.org/'+l+d.route)))
const actual=new Set(urls)

test('sitemap is exactly active implemented/published registry routes for every supported locale',()=>{
 assert.equal(urls.length,actual.size,'no duplicate sitemap URLs')
 assert.deepEqual([...actual].sort(),[...expected].sort(),'sitemap contains exactly registry-eligible localized routes')
 for(const d of registry.destinations){
  const shouldIndex=eligible(d)
  for(const locale of registry.supported_languages){
   const url='https://europe-explorer.org/'+locale+d.route
   if(!d.route||!d.supported_languages.includes(locale)||!shouldIndex)assert.ok(!actual.has(url),'excluded paused/unpublished/unsupported route '+d.id+' '+locale)
   else assert.ok(actual.has(url),'included active published route '+d.id+' '+locale)
  }
 }
})
