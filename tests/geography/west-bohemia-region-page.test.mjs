import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const page = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/west-bohemia.js', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const routes = [
  '/places/czechia/plzen',
  '/places/czechia/karlovy-vary',
  '/places/czechia/marianske-lazne',
  '/places/czechia/cheb',
  '/places/czechia/domazlice',
  '/places/czechia/klatovy'
]

test('West Bohemia regional page keeps all seven localized variants and existing destination links', () => {
  for (const locale of locales) {
    assert.match(page, new RegExp('^\\s*' + locale + ': \\{', 'm'), 'missing locale ' + locale)
  }
  for (const route of routes) {
    assert.ok(page.includes(route), 'missing West Bohemia destination card ' + route)
    assert.equal(page.split(route).length - 1, 7, route + ' must appear in all seven locales')
  }
  assert.match(page, /const SLUG = '\\/places\\/czechia\\/west-bohemia'/)
  assert.match(page, /const SUPPORTED = \\['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'\\]/)
})

test('West Bohemia destination cards use the compact responsive regional layout', () => {
  assert.match(page, /\\.place-grid\\{display:grid;grid-template-columns:repeat\\(3,minmax\\(0,1fr\\)\\);gap:9px\\}/)
  assert.match(page, /@media\\(max-width:950px\\)[\\s\\S]*?\\.place-grid\\{grid-template-columns:repeat\\(2,minmax\\(0,1fr\\)\\)\\}/)
  assert.match(page, /@media\\(max-width:520px\\)[\\s\\S]*?\\.place-grid\\{grid-template-columns:repeat\\(2,minmax\\(0,1fr\\)\\);gap:8px\\}/)
  assert.match(page, /\\.place-card\\{position:relative;display:flex;align-items:center;min-height:50px/)
  assert.match(page, /const cards = t\\.cards\\.map\\(\\(\\[name, description, route\\]\\) =>/)
  assert.doesNotMatch(page, /<span class="place-description">/)
})
