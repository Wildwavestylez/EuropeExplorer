import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../functions/_lib/west-bohemia-navigation.js'
import relationsData from '../../data/geography/relations.json' with { type: 'json' }

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destinations = ['cz-cheb', 'cz-karlovy-vary', 'cz-marianske-lazne', 'cz-plzen']

test('destination navigation renders generated geographic relationships, not a fixed city list', () => {
  for (const locale of locales) {
    for (const id of destinations) {
      const breadcrumb = westBohemiaBreadcrumb(locale, id)
      const related = westBohemiaRelated(locale, id)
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

test('shared regional navigation is used by pages that still follow the West Bohemia template', () => {
  const pages = ['cheb.js', 'marianske-lazne.js', 'plzen.js']
  for (const file of pages) {
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + file, import.meta.url), 'utf8')
    assert.match(source, /westBohemiaBreadcrumb/)
    assert.match(source, /westBohemiaRelated/)
    if (file !== 'plzen.js') assert.match(source, /westBohemiaBreadcrumbSchema/)
  }
})

test('Marianske Lazne uses the landmark-photo layout and its own map centre', () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/marianske-lazne.js', import.meta.url), 'utf8')
  assert.match(source, /const LANGS = \\{/)
  for (const locale of locales) assert.match(source, new RegExp(locale + ':|"'+ locale + '":'))
  assert.match(source, /westBohemiaBreadcrumbSchema/)
  assert.match(source, /westBohemiaRelated/)
  assert.match(source, /<section class="hero">/)
  assert.match(source, /class="hero-grid"/)
  assert.match(source, /class="hero-photo"/)
  assert.match(source, /class="photo-credit"/)
  assert.match(source, /Kolonnade_Eingang_Marianske_Lazne\\.jpg/)
  assert.match(source, /Superbass/)
  assert.ok(source.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'photo license URL must be present')
  assert.match(source, /class="map-support"/)
  assert.match(source, /support:/)
  assert.match(source, /class="hero-action"/)
  assert.ok(source.includes('49.9773') && source.includes('12.7065'), 'Marianske Lazne must use its own map centre')
  assert.ok(!source.includes('49.7475') && !source.includes('13.3776'), 'Marianske Lazne must not retain Plzen map coordinates')
  assert.ok(source.includes("westBohemiaRelated(lang, 'cz-marianske-lazne')"))
})
test('Karlovy Vary uses its own landmark-photo layout while retaining generated destination discovery', () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/karlovy-vary.js', import.meta.url), 'utf8')
  assert.match(source, /const LANGS = \{/)
  for (const locale of locales) assert.match(source, new RegExp(locale + ':|"'+ locale + '":'))
  assert.match(source, /westBohemiaBreadcrumb\(lang,\s*'cz-karlovy-vary'\)/)
  assert.match(source, /westBohemiaRelated\(lang,\s*'cz-karlovy-vary'\)/)
  assert.match(source, /<section class="hero">/)
  assert.match(source, /class="hero-grid"/)
  assert.match(source, /class="map-support"/)
  assert.match(source, /class="hero-action"/)
  assert.match(source, /class="hero-photo"/)
  assert.match(source, /class="photo-credit"/)
  assert.match(source, /creativecommons\.org\/licenses\/by\/4\.0/)
  assert.match(source, /Mill_Colonnade_in_Karlovy_Vary\.jpg/)
  assert.ok(source.includes("50.22585") && source.includes("12.8820"), 'Karlovy Vary must use its own map centre')
  assert.equal((source.match(/<h1>/g) || []).length, 1, 'Karlovy Vary must have one H1')
  assert.match(source, /rel="canonical"/)
  assert.match(source, /hreflang="x-default"/)
})

test('Cheb uses the landmark-photo destination layout with correct Commons attribution', () => {
  const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/cheb.js', import.meta.url), 'utf8')
  assert.match(source, /<section class="hero">/)
  assert.match(source, /class="hero-grid"/)
  assert.match(source, /class="hero-photo"/)
  assert.match(source, /class="photo-credit"/)
  assert.match(source, /commons\.wikimedia\.org\/wiki\/File:%C5%A0pal%C3%AD%C4%8Dek\.JPG/)
  assert.match(source, /Ondřej Žváček/)
  assert.match(source, /creativecommons\.org\/licenses\/by-sa\/3\.0/)
  assert.match(source, /class="map-support"/)
  assert.match(source, /class="cta"/)
  assert.match(source, /factLabel/)
  assert.match(source, /fact/)
  assert.ok(source.includes('50.0796') && source.includes('12.3739'), 'Cheb must use its own map centre')
})

test('destination pages include map support before one localized map CTA and complete SEO metadata', () => {
  const pages = ['cheb.js', 'marianske-lazne.js', 'karlovy-vary.js']
  for (const file of pages) {
    const source = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/' + file, import.meta.url), 'utf8')
    assert.match(source, /class="map-support"/)
    const ctaIndex = source.search(/class="(?:hero-action|cta)"/)
    assert.ok(ctaIndex >= 0, file + ' must have a primary map CTA')
    assert.ok(source.indexOf('class="map-support"') < ctaIndex)
    assert.equal((source.match(/<a class="cta"/g) || []).length, 1, file + ' must have exactly one primary map CTA link')
    assert.equal((source.match(/<h1>/g) || []).length, 1, file + ' must have one H1')
    assert.match(source, /<meta name="description"/)
    assert.match(source, /rel="canonical"/)
    assert.match(source, /hreflang="x-default"/)
    assert.match(source, /property="og:title"/)
  }
})

test('destination map links use query parameters supported by the existing map deep-link parser', () => {
  const app = fs.readFileSync(new URL('../../src/App.jsx', import.meta.url), 'utf8')
  for (const parameter of ['view', 'country', 'lat', 'lon', 'zoom', 'lang']) {
    assert.ok(app.includes("params.get('" + parameter + "')"), 'map parser must read ' + parameter)
  }
  assert.match(app, /!\['CZ', 'IT', 'SK'\]\.includes\(country\)/)
})
