import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const route = await import('../../functions/[lang]/places/czechia/kuks.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
test('Kuks renders a complete localized destination page in all seven locales', async () => {
 for (const locale of SUPPORTED_DESTINATION_LOCALES) {
  const response=await route.onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  const failures=inspectDestinationHtml(html,{locale,slug:'/places/czechia/kuks',name:'Kuks',lat:'50.3978323',lon:'15.8898261',mapLat:'50.3978323',mapLon:'15.8898261',entityType:'Place'})
  assert.deepEqual(failures,[],locale+': shared destination page contract')
  assert.ok(html.includes('Vít Luštinec, Wikipedia'),locale+': photo attribution')
  assert.ok(html.includes('CC BY-SA 4.0'),locale+': image license')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': license URL')
  assert.ok(html.includes('class="fact"'),locale+': local fact')
  const s=html.indexOf('<section class="story"'),h=html.indexOf('</h2>',s),p=html.indexOf('<p>',h),e=html.indexOf('</p>',p)
  assert.ok(s>=0&&h>=0&&p>=0&&e>p,locale+': editorial story')
  const n=html.slice(p+3,e).length;assert.ok(n>=700&&n<=800,locale+': story length is '+n)
 }
})
test('Kuks has correct registry, regional membership, coordinates and sitemap entries',()=>{
 const d=registry.destinations.find(x=>x.id==='cz-kuks');assert.ok(d);assert.equal(d.type,'city');assert.equal(d.route,'/places/czechia/kuks')
 assert.equal(d.publication_status,'source_implemented');assert.equal(d.deployment_verified,false);assert.deepEqual(d.coordinates,{lat:50.3978323,lon:15.8898261})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 const r=regions.regions.find(x=>x.id==='cz-east-bohemia');assert.ok(r.destination_ids.includes('cz-kuks'))
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+'/places/czechia/kuks'),locale+': sitemap entry')
})
