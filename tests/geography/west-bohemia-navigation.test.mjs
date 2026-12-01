import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../functions/_lib/west-bohemia-navigation.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destinations = ['cz-cheb', 'cz-karlovy-vary', 'cz-marianske-lazne', 'cz-plzen']
const routes = {
  'cz-cheb': '/cheb',
  'cz-karlovy-vary': '/karlovy-vary',
  'cz-marianske-lazne': '/marianske-lazne',
  'cz-plzen': '/plzen'
}

test('West Bohemia destination navigation is localized for all supported locales', () => {
  for (const locale of locales) {
    for (const id of destinations) {
      const breadcrumb = westBohemiaBreadcrumb(locale, id)
      const related = westBohemiaRelated(locale, id)
      const schema = westBohemiaBreadcrumbSchema(locale, id)
      assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia'))
      assert.match(breadcrumb, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
      assert.match(related, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
      assert.match(schema, /"@type":"BreadcrumbList"/)
      assert.match(schema, new RegExp('/' + locale + '/places/czechia/west-bohemia'))
      assert.ok(!related.includes('/' + locale + '/places/czechia' + routes[id]), 'related cards must not link to the current page')
      for (const [otherId, route] of Object.entries(routes)) {
        if (otherId !== id) assert.ok(related.includes('/' + locale + '/places/czechia' + route))
      }
    }
  }
})

test('all four destination route sources use the shared regional breadcrumb and related-place navigation', () => {
  for (const id of destinations) {
    const slug = id.replace('cz-', '')
    const file = slug === 'karlovy-vary' ? 'karlovy-vary' : slug === 'marianske-lazne' ? 'marianske-lazne' : slug
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + file + '.js', import.meta.url), 'utf8')
    assert.match(source, /westBohemiaBreadcrumb/)
    assert.match(source, /westBohemiaRelated/)
    if (id !== 'cz-plzen') assert.match(source, /westBohemiaBreadcrumbSchema/)
  }
})
