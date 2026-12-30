import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const page=fs.readFileSync(new URL('../../seo-pages/places/slovenia/osrednjeslovenska.js',import.meta.url),'utf8')
const registry=JSON.parse(fs.readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const locales=['cs','de','en','es','fr','it','nl']

test('Osrednjeslovenska regional page has all seven localized editorial variants and registry entry',()=>{
 for(const locale of locales)assert.ok(page.includes(locale+':{locale:'),'missing locale '+locale)
 const region=registry.regions.find(item=>item.id==='si-osrednjeslovenska')
 assert.ok(region)
 assert.equal(region.route,'/places/slovenia/osrednjeslovenska')
 assert.equal(region.source_file,'seo-pages/places/slovenia/osrednjeslovenska.js')
 assert.deepEqual(region.supported_languages,locales)
 assert.equal(region.type,'administrative')
 assert.ok(page.includes("REGION_ID='si-osrednjeslovenska'"))
 assert.ok(page.includes("SLUG='/places/slovenia/osrednjeslovenska'"))
 assert.ok(page.includes('REGION.destination_ids'))
 assert.ok(page.includes('Osrednjeslovenska'))
 assert.ok(page.includes('Ljubljansko barje'))
 assert.ok(page.includes('Kamnik'))
})

test('Osrednjeslovenska page provides localized SSR metadata, map CTA and regional content',()=>{
 assert.ok(page.includes('rel="canonical"'))
 assert.ok(page.includes('hreflang="x-default"'))
 assert.ok(page.includes('application/ld+json'))
 assert.ok(page.includes('view=map&amp;country=SI&amp;lat='))
 assert.ok(page.includes('aria-label="Breadcrumb"'))
 assert.ok(page.includes('class="cta"'))
 assert.equal((page.match(/class="cta"/g)||[]).length,1)
 assert.ok(page.includes('aria-labelledby="areas-heading"'))
 assert.ok(page.includes('aria-labelledby="story-heading"'))
 assert.ok(page.includes('DM Sans'))
 assert.ok(page.includes('Manrope'))
 assert.ok(page.includes('#101c2b'))
 assert.ok(page.includes('#f2a65a'))
})
