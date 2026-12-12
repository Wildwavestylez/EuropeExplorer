import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { pragueBreadcrumb, pragueBreadcrumbSchema, pragueRelated } from '../../functions/_lib/prague-navigation.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const currentId = 'cz-prague-castle'
const localRelations = id => JSON.parse(fs.readFileSync(new URL('../../data/geography/local-relations/' + id + '.json', import.meta.url), 'utf8')).locales

test('Prague destination breadcrumb is localized and matches its structured data', async () => {
  for (const locale of locales) {
    const breadcrumb = pragueBreadcrumb(locale)
    const schema = pragueBreadcrumbSchema(locale)
    assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia'))
    assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia/prague'))
    assert.match(breadcrumb, /aria-current="page"/)
    assert.match(schema, /"@type":"BreadcrumbList"/)
    assert.match(schema, new RegExp('/' + locale + '/places/czechia/prague/castle'))
  }
})

test('Prague Castle renders exactly the generated eight nearest destinations in all locales', async () => {
  for (const locale of locales) {
    const generated = localRelations(currentId)?.[locale] ?? []
    const html = await pragueRelated(locale, currentId)
    assert.equal(generated.length, 8)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8)
    for (const item of generated) {
      assert.ok(html.includes('href="/' + locale + item.route + '"'), item.id + ' route missing for ' + locale)
      assert.ok(html.includes(String(item.distance_km) + ' km'), item.id + ' distance missing for ' + locale)
    }
    assert.ok(html.includes('/places/czechia/prague/old-town-square'))
    assert.ok(!html.includes('/places/czechia/prague/old-town"'))
  }
})

test('Prague Castle page uses the shared Prague navigation helpers', async () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/prague/castle.js', import.meta.url), 'utf8')
  assert.match(source, /pragueBreadcrumb\(lang\)/)
  assert.match(source, /pragueBreadcrumbSchema\(lang\)/)
  assert.match(source, /pragueRelated\(lang, 'cz-prague-castle'\)/)
})


test('Wenceslas Square page uses shared Prague navigation and generated nearest destinations', async () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/prague/wenceslas-square.js', import.meta.url), 'utf8')
  assert.match(source, /pragueBreadcrumb\(lang, 'cz-prague-wenceslas-square'\)/)
  assert.match(source, /pragueBreadcrumbSchema\(lang, 'cz-prague-wenceslas-square'\)/)
  assert.match(source, /pragueRelated\(lang, 'cz-prague-wenceslas-square'\)/)
  for (const locale of locales) {
    assert.match(pragueBreadcrumb(locale, 'cz-prague-wenceslas-square'), /Václavské náměstí|Wenceslas Square|Wenzelsplatz|Plaza de Wenceslao|Place Venceslas|Piazza San Venceslao|Wenceslausplein/)
    assert.match(pragueBreadcrumbSchema(locale, 'cz-prague-wenceslas-square'), /wenceslas-square/)
    const generated = localRelations('cz-prague-wenceslas-square')?.[locale] ?? []
    const html = await pragueRelated(locale, 'cz-prague-wenceslas-square')
    assert.equal(generated.length, 8)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8)
    assert.ok(html.includes('/places/czechia/prague/old-town-square'))
  }
})


test('Charles Bridge page uses shared Prague navigation and generated nearest destinations', async () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/prague/charles-bridge.js', import.meta.url), 'utf8')
  assert.match(source, /pragueBreadcrumb\(lang,ID\)/)
  assert.match(source, /pragueBreadcrumbSchema\(lang,ID\)/)
  assert.match(source, /pragueRelated\(lang,ID\)/)
  for (const locale of locales) {
    const breadcrumb = pragueBreadcrumb(locale, 'cz-prague-charles-bridge')
    const schema = pragueBreadcrumbSchema(locale, 'cz-prague-charles-bridge')
    assert.ok(breadcrumb.includes('Karlův most') || breadcrumb.includes('Karlsbrücke') || breadcrumb.includes('Charles Bridge') || breadcrumb.includes('Puente de Carlos') || breadcrumb.includes('Pont Charles') || breadcrumb.includes('Ponte Carlo') || breadcrumb.includes('Karelsbrug'))
    assert.match(schema, /charles-bridge/)
    const generated = localRelations('cz-prague-charles-bridge')?.[locale] ?? []
    const html = await pragueRelated(locale, 'cz-prague-charles-bridge')
    assert.equal(generated.length, 8)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8)
  }
})
