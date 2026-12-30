import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const page=fs.readFileSync(new URL('../../seo-pages/places/slovenia/ilirska-bistrica.js',import.meta.url),'utf8')
const locales=['cs','de','en','es','fr','it','nl']

test('Ilirska Bistrica landing source contains complete seven-locale editorial and map implementation',()=>{
 for(const locale of locales)assert.ok(page.includes(locale+':{locale:'),'missing locale '+locale)
 assert.ok(page.includes("SLUG='/places/slovenia/ilirska-bistrica'"))
 assert.ok(page.includes("DESTINATION_ID='si-ilirska-bistrica'"))
 assert.ok(page.includes("REGION_PATH='/places/slovenia/primorsko-notranjska'"))
 assert.ok(page.includes('view=map&country=SI&lang='))
 assert.ok(page.includes('Hodnik'))
 assert.ok(page.includes('Snežnik'))
 assert.ok(page.includes('Škoromati'))
 assert.ok(page.includes('Prem'))
 assert.ok(page.includes('destinationDiscoveryHtml(lang,DESTINATION_ID)'))
})

test('Ilirska Bistrica page keeps one hero map CTA, localized SSR metadata and accessible breadcrumb',()=>{
 assert.ok(page.includes('aria-label="Breadcrumb"'))
 assert.ok(page.includes('rel="canonical"'))
 assert.ok(page.includes('hreflang="x-default"'))
 assert.ok(page.includes('application/ld+json'))
 assert.ok(page.includes('<h1>Ilirska Bistrica</h1>'))
 assert.ok(page.includes('<a class="cta" href='))
 assert.equal((page.match(/class="cta"/g)||[]).length,1)
 assert.ok(page.includes('@media(max-width:520px)'))
 assert.ok(page.includes('DM Sans'))
 assert.ok(page.includes('Manrope'))
 assert.ok(page.includes('#101c2b'))
 assert.ok(page.includes('#f2a65a'))
})
