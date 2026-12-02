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


test('Cheb, Marianske Lazne and Karlovy Vary follow the Plzen landing-page structure', () => {
  const pages = [
    { file: 'cheb.js', id: 'cz-cheb', lat: '50.0796', lon: '12.3739', name: 'Cheb' },
    { file: 'marianske-lazne.js', id: 'cz-marianske-lazne', lat: '49.9775', lon: '12.7000', name: 'Mariánské Lázně' },
    { file: 'karlovy-vary.js', id: 'cz-karlovy-vary', lat: '50.22386', lon: '12.88249', name: 'Karlovy Vary' }
  ]
  for (const page of pages) {
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + page.file, import.meta.url), 'utf8')
    assert.match(source, /const LANGS = \{/)
    for (const locale of locales) assert.match(source, new RegExp(locale + ':|"' + locale + '":'))
    assert.match(source, /from ['"]\.\.\/\.\.\/\.\.\/_lib\/west-bohemia-navigation\.js['"]/)
    assert.match(source, /<section class="hero">/)
    assert.match(source, /class="art"/)
    assert.ok(source.includes("westBohemiaBreadcrumbSchema(lang, '" + page.id + "')"))
    assert.ok(source.includes("westBohemiaRelated(lang, '" + page.id + "')"))
    assert.match(source, /view: 'map', country: 'CZ', lat: CENTER\.lat, lon: CENTER\.lon, zoom: CENTER\.zoom, lang/)
    assert.ok(source.includes(page.lat) && source.includes(page.lon), page.name + ' must use its own map centre')
    assert.ok(!source.includes('49.7475') && !source.includes('13.3776'), page.name + ' must not retain Plzen map coordinates')
    assert.match(source, new RegExp('<h1>' + page.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</h1>'))
  }
})

test('destination pages include map support before one localized map CTA and complete editorial discovery', () => {
  const pages = ['cheb.js', 'marianske-lazne.js', 'karlovy-vary.js']
  for (const file of pages) {
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + file, import.meta.url), 'utf8')
    assert.match(source, /class="map-support"/)
    assert.match(source, /MAP_SUPPORT\[lang\]/)
    assert.ok(source.indexOf('class="map-support"') < source.indexOf('class="hero-action"'))
    assert.equal((source.match(/class="hero-action"/g) || []).length, 1, file + ' must have exactly one primary map CTA')
    assert.equal((source.match(/<h1>/g) || []).length, 1, file + ' must have one H1')
    assert.match(source, /<meta name="description"/)
    assert.match(source, /rel="canonical"/)
    assert.match(source, /hreflang="x-default"/)
    assert.match(source, /property="og:title"/)
    assert.match(source, /westBohemiaBreadcrumbSchema\(lang,/)
  }
})

test('related destination cards have localized destination-specific introductions and approximate distances', () => {
  for (const locale of locales) {
    for (const id of ['cz-cheb', 'cz-marianske-lazne', 'cz-karlovy-vary']) {
      const html = westBohemiaRelated(locale, id)
      assert.ok(html.includes('approx.') || html.includes('přibližně') || html.includes('ca.') || html.includes('aprox.') || html.includes('env.') || html.includes('circa'))
      assert.match(html, /km/)
      assert.ok(!html.includes('Four distinctive towns') && !html.includes('Vier unterschiedliche Städte'))
    }
  }
})

test('destination map links use query parameters supported by the existing map deep-link parser', () => {
  const app = fs.readFileSync(new URL('../../src/App.jsx', import.meta.url), 'utf8')
  for (const parameter of ['view', 'country', 'lat', 'lon', 'zoom', 'lang']) {
    assert.ok(app.includes("params.get('" + parameter + "')"), 'map parser must read ' + parameter)
  }
  assert.match(app, /!\['CZ', 'IT', 'SK'\]\.includes\(country\)/)
})
