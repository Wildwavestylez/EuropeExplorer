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
  '/places/czechia/klatovy',
  '/places/czechia/susice',
  '/places/czechia/prestice',
  '/places/czechia/plasy',
  '/places/czechia/rokycany',
  '/places/czechia/tachov',
  '/places/czechia/sokolov',
  '/places/czechia/kraslice',
  '/places/czechia/ostrov',
  '/places/czechia/kralovice'
]

test('West Bohemia regional page keeps all seven localized variants and existing destination links', () => {
  for (const locale of locales) {
    assert.match(page, new RegExp('^\\s*' + locale + ': \\{', 'm'), 'missing locale ' + locale)
  }
  for (const route of routes) {
    assert.ok(page.includes(route), 'missing West Bohemia destination card ' + route)
    assert.equal(page.split(route).length - 1, 7, route + ' must appear in all seven locales')
  }
  assert.ok(page.includes("const SLUG = '/places/czechia/west-bohemia'"))
  assert.ok(page.includes("const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']"))
})

test('West Bohemia destination cards use the compact responsive regional layout', () => {
  assert.ok(page.includes('.place-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}'))
  assert.ok(page.includes('@media(max-width:950px){.place-grid{grid-template-columns:repeat(2,minmax(0,1fr))}'))
  assert.ok(page.includes('@media(max-width:520px)'))
  assert.ok(page.includes('.place-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'))
  assert.ok(page.includes('.place-card{position:relative;display:flex;align-items:center;min-height:50px'))
  assert.ok(page.includes('const cards = t.cards.map(([name, description, route]) =>'))
  assert.ok(!page.includes('<span class="place-description">'))
})

test('Kralovice is included as a localized destination card with its Renaissance church focus', () => {
  assert.equal(page.split('/places/czechia/kralovice').length - 1, 7)
  assert.ok(page.includes('Renesanční kostel sv. Petra a Pavla'))
  assert.ok(page.includes('Renaissancekirche St. Peter und Paul'))
  assert.ok(page.includes('Renaissance church of St Peter and St Paul'))
})
