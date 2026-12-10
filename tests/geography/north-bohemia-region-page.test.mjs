import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/north-bohemia.js'

const regions = JSON.parse(fs.readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinations = JSON.parse(fs.readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
const page = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/north-bohemia.js', import.meta.url), 'utf8')

test('Northern Bohemia is registered as a geographic travel region, not an administrative region', () => {
  assert.ok(region)
  assert.equal(region.type, 'geographic')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.equal(region.deployment_verified, false)
  assert.deepEqual(region.country_codes, ['CZ'])
  assert.ok(['cz-ceska-lipa', 'cz-chomutov', 'cz-decin', 'cz-frydlant', 'cz-jablonec-nad-nisou', 'cz-kadan', 'cz-liberec', 'cz-litomerice', 'cz-louny', 'cz-most', 'cz-semily', 'cz-turnov', 'cz-usti-nad-labem', 'cz-zatec', 'cz-rumburk', 'cz-varnsdorf'].every(id => region.destination_ids.includes(id)))
  assert.ok(region.child_region_ids.includes('cz-ceske-svycarsko'))
  assert.deepEqual(region.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.equal(region.route, '/places/czechia/north-bohemia')
  assert.deepEqual(region.map_scope.bbox, [12, 50.4, 15.6, 51.1])
})

test('Northern Bohemia page has seven localized variants, metadata and the regional map link', async () => {
  for (const lang of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang)
    assert.ok(html.includes('rel="canonical"'), lang)
    assert.ok(html.includes('hreflang="x-default"'), lang)
    assert.ok(html.includes('view=map&country=CZ&lat=50.72&lon=14.2&zoom=7.5&lang=' + lang), lang)
    assert.ok(html.includes('/' + lang + '/places/czechia'), lang)
    assert.ok(html.includes('application/ld+json'), lang)
    assert.ok(html.includes('TouristDestination'), lang)
    assert.ok(html.includes('BreadcrumbList'), lang)
    assert.ok(html.includes('Ústí nad Labem') || lang === 'de', lang)
    assert.ok(html.includes(lang === 'de' ? 'Komotau' : 'Chomutov'), lang + ': localized Chomutov card')
    assert.ok(html.includes(lang === 'de' ? 'Kaaden' : 'Kadaň'), lang + ': localized Kadaň card')
    assert.ok(html.includes(lang === 'de' ? 'Saaz' : 'Žatec'), lang + ': localized Žatec card')
    assert.ok(html.includes(lang === 'de' ? 'Laun' : 'Louny'), lang + ': localized Louny card')
    assert.ok(html.includes(lang === 'de' ? 'Reichenberg' : 'Liberec'), lang + ': localized Liberec card')
  }
})

test('Northern Bohemia links only to registered implemented destination pages', () => {
  const routes = ['/places/czechia/usti-nad-labem', '/places/czechia/chomutov', '/places/czechia/kadan', '/places/czechia/zatec', '/places/czechia/louny', '/places/czechia/decin', '/places/czechia/ceska-lipa', '/places/czechia/liberec', '/places/czechia/frydlant', '/places/czechia/jablonec-nad-nisou', '/places/czechia/rumburk', '/places/czechia/varnsdorf', '/places/czechia/semily', '/places/czechia/turnov', '/places/czechia/ceske-svycarsko']
  for (const route of routes) {
    assert.ok(destinations.destinations.some(item => item.route === route && item.publication_status === 'source_implemented'))
    assert.equal(page.split(route).length - 1, 7, route + ' must be linked in all seven locales')
  }
  assert.ok(region.destination_ids.every(id => destinations.destinations.some(item => item.id === id)))
})

test('Czechia country hub links to the Northern Bohemia guide', () => {
  const countryHub = fs.readFileSync(new URL('../../functions/[lang]/places/czechia.js', import.meta.url), 'utf8')
  assert.ok(countryHub.includes("regionCard(t.north, '/' + lang + '/places/czechia/north-bohemia')"))
})

test('Northern Bohemia guide keeps the responsive regional card layout', () => {
  assert.match(page, /\.area-grid\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/)
  assert.match(page, /@media\(max-width:520px\)[\s\S]*?\.area-grid\{grid-template-columns:1fr/)
  assert.match(page, /class="area-card"/)
  assert.match(page, /class="place-card"/)
})
