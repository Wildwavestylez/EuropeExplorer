import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import { onRequestGet } from '../../functions/[lang]/places/austria/pulkau.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const registrySchema = readJson('../../data/geography/registry.schema.json')
const regions = readJson('../../data/geography/regions.json')
const regionsSchema = readJson('../../data/geography/regions.schema.json')
const relations = readJson('../../data/geography/relations/at-pulkau.json')
const languages = ['cs','de','en','es','fr','it','nl']
const source = readFileSync(new URL('../../functions/[lang]/places/austria/pulkau.js', import.meta.url), 'utf8')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const contractPage = CURRENT_DESTINATION_PAGES.find(page => page.slug === '/places/austria/pulkau')
function visibleText(value) { return value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>') }

test('Pulkau is registered as a global Lower Austrian city destination',()=>{
 const ajv=new Ajv2020({allErrors:true});addFormats(ajv)
 const vr=ajv.compile(registrySchema);assert.equal(vr(registry),true,JSON.stringify(vr.errors,null,2))
 const vg=ajv.compile(regionsSchema);assert.equal(vg(regions),true,JSON.stringify(vg.errors,null,2))
 const d=registry.destinations.find(x=>x.id==='at-pulkau');assert.ok(d)
 assert.equal(d.name,'Pulkau');assert.equal(d.country_code,'AT');assert.equal(d.type,'city')
 assert.equal(d.significance_tier,'tier_3');assert.equal(d.discovery_scope,'global')
 assert.equal(d.record_status,'active');assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false);assert.equal(d.route,'/places/austria/pulkau')
 assert.equal(d.source_file,'functions/[lang]/places/austria/pulkau.js')
 assert.deepEqual(d.coordinates,{lat:48.7058,lon:15.8594});assert.equal(d.parent_id,null)
 assert.deepEqual(d.supported_languages,languages)
 const r=regions.regions.find(x=>x.id==='at-lower-austria');assert.ok(r);assert.ok(r.destination_ids.includes('at-pulkau'))
})

test('Pulkau renders seven-language SSR landing pages with eight nearest destinations',async()=>{
 for(const lang of languages){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang)
  const html=await response.text()
  assert.ok(contractPage,'Pulkau is included in the shared destination contract')
  assert.deepEqual(inspectDestinationHtml(html,{...contractPage,locale:lang}),[],lang+': shared destination contract')
  assert.ok(html.includes('<html lang="'+lang+'">'),lang+': locale')
  assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/'+lang+'/places/austria/pulkau">'),lang+': canonical')
  assert.ok(html.includes('hreflang="x-default"'),lang+': x-default')
  for(const locale of languages)assert.ok(html.includes('hreflang="'+locale+'"'),lang+': alternate '+locale)
  assert.ok(html.includes('href="/'+lang+'/places/austria"'),lang+': country breadcrumb')
  assert.ok(html.includes('href="/'+lang+'/places/austria/lower-austria"'),lang+': region breadcrumb')
  assert.ok(html.includes('Pulkau'),lang+': destination name')
  assert.ok(html.includes('1216'),lang+': wine-growing documented')
  assert.ok(html.includes('1308'),lang+': market rights')
  assert.ok(html.includes('CC BY-SA 4.0'),lang+': photo license')
  assert.ok(sitemap.includes('https://europe-explorer.org/'+lang+'/places/austria/pulkau'),lang+': sitemap entry')
  const match=html.match(/<p class="story-text">([\s\S]*?)<\/p>/);assert.ok(match,lang+': story')
  const story=visibleText(match[1]);assert.ok(story.length>=700&&story.length<=800,lang+': story length '+story.length)
  assert.equal((html.match(/class="related-item"/g)||[]).length,8,lang+': exactly eight global nearest destinations')
  assert.ok(html.includes('id="related-title"'),lang+': nearest eight')
  assert.ok(html.includes('lat=48.7058'),lang+': map deep link centre')
  assert.ok(html.includes('lon=15.8594'),lang+': map deep link longitude')
 }
})

test('Pulkau relation shard contains eight locale-valid nearest destinations',()=>{
 for(const lang of languages){assert.equal(relations.locales[lang].length,8,lang);assert.equal(new Set(relations.locales[lang].map(x=>x.id)).size,8,lang);assert.ok(!relations.locales[lang].some(x=>x.id==='at-pulkau'),lang+': excludes itself')}
})

test('Pulkau hero image attribution and licence are complete',()=>{
 assert.ok(source.includes('GuentherZ_2015-06-04_%2815%29_Pulkau_Pfarrkirche.JPG'))
 assert.ok(source.includes("author: 'GuentherZ'"))
 assert.ok(source.includes("license: 'CC BY-SA 4.0'"))
 assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/4.0/'))
 assert.ok(source.includes('width="6000" height="4000"'))
 assert.ok(source.includes('object-fit:contain'))
})
