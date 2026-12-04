import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../functions/_lib/west-bohemia-navigation.js'
import relationsData from '../../data/geography/relations.json' with { type: 'json' }

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destinations = ['cz-cheb', 'cz-karlovy-vary', 'cz-marianske-lazne', 'cz-plzen', 'cz-prestice', 'cz-plasy', 'cz-rokycany', 'cz-tachov']

test('destination navigation renders generated geographic relationships, not a fixed city list', async () => {
  for (const locale of locales) {
    for (const id of destinations) {
      const breadcrumb = westBohemiaBreadcrumb(locale, id)
      const related = await westBohemiaRelated(locale, id)
      const schema = westBohemiaBreadcrumbSchema(locale, id)
      assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia'))
      assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
      assert.match(schema, /"@type":"BreadcrumbList"/)
      assert.match(schema, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
      const generated = relationsData.relations?.[id]?.[locale] ?? []
      if (generated.length) {
        assert.match(related, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
        for (const item of generated) {
          assert.ok(related.includes('/' + locale + item.route), id + ' must render generated target ' + item.id)
          assert.ok(related.includes(String(item.distance_km) + ' km'))
        }
      } else {
        assert.equal(related, '', id + ' must not invent relationships absent from generated data')
      }
    }
  }
})

test('current West Bohemia destination routes use shared regional navigation helpers', async () => {
  const pages = ['cheb.js', 'karlovy-vary.js', 'marianske-lazne.js', 'plzen.js', 'prestice.js', 'plasy.js', 'rokycany.js', 'tachov.js']
  for (const file of pages) {
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + file, import.meta.url), 'utf8')
    assert.match(source, /westBohemiaBreadcrumb/)
    assert.match(source, /westBohemiaRelated/)
  }
})

test('destination map links use query parameters supported by the existing map deep-link parser', async () => {
  const app = fs.readFileSync(new URL('../../src/App.jsx', import.meta.url), 'utf8')
  for (const parameter of ['view', 'country', 'lat', 'lon', 'zoom', 'lang']) {
    assert.ok(app.includes("params.get('" + parameter + "')"), 'map parser must read ' + parameter)
  }
  assert.match(app, /!\['CZ', 'IT', 'SK'\]\.includes\(country\)/)
})
