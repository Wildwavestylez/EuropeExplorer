import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const page=fs.readFileSync(new URL('../../seo-pages/places/slovenia/primorsko-notranjska.js',import.meta.url),'utf8')
const locales=['cs','de','en','es','fr','it','nl']
test('Primorsko-notranjska regional page has all seven locales, unique destination identity and map deep link',()=>{for(const locale of locales)assert.match(page,new RegExp('^\\s*'+locale+': \\{','m'),'missing locale '+locale);assert.ok(page.includes("const SLUG='/places/slovenia/primorsko-notranjska'"));assert.ok(page.includes("REGION_ID='si-primorsko-notranjska'"));assert.ok(page.includes('Lake Cerknica'));assert.ok(page.includes('Postojna'));assert.ok(page.includes('Rakov Škocjan'));assert.ok(page.includes('view=map&amp;country=SI'));assert.ok(page.includes('t.cards.map(c=>'))})
test('Primorsko-notranjska regional page uses compact responsive regional layout and localized breadcrumb',()=>{assert.ok(page.includes('.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))'));assert.ok(page.includes('@media(max-width:850px)'));assert.ok(page.includes('@media(max-width:520px)'));assert.ok(page.includes('aria-label="Breadcrumb"'))})
