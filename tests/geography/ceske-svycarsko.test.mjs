import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/ceske-svycarsko.js'

const read = path => fs.readFileSync(new URL(path, import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const regions = JSON.parse(read('../../data/geography/regions.json'))
const destinations = JSON.parse(read('../../data/geography/registry.json'))
const sitemap = read('../../public/sitemap.xml')
const parentPage = read('../../functions/[lang]/places/czechia/north-bohemia.js')
const region = regions.regions.find(item => item.id === 'cz-ceske-svycarsko')
const parent = regions.regions.find(item => item.id === 'cz-north-bohemia')
const destination = destinations.destinations.find(item => item.id === 'cz-ceske-svycarsko')

test('České Švýcarsko is a localized natural subregion and an independent global destination', () => {
  assert.ok(region)
  assert.equal(region.type, 'natural')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.equal(region.parent_region_id, 'cz-north-bohemia')
  assert.deepEqual(region.destination_ids, ['cz-ceske-svycarsko'])
  assert.deepEqual(region.supported_languages, locales)
  assert.ok(parent.child_region_ids.includes('cz-ceske-svycarsko'))

  assert.ok(destination)
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.route, '/places/czechia/ceske-svycarsko')
  assert.deepEqual(destination.coordinates, { lat: 50.85865, lon: 14.348877 })
  assert.deepEqual(destination.supported_languages, locales)
})

test('all seven server-rendered pages contain localized SEO, map, story and licensed landscape photography', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.match(html, new RegExp('<html lang="' + locale + '">'))
    assert.ok(html.includes('rel="canonical"'), locale + ' canonical')
    assert.ok(html.includes('hreflang="' + locale + '"'), locale + ' hreflang')
    assert.ok(html.includes('view=map&amp;country=CZ&amp;lat=50.85865&amp;lon=14.348877&amp;zoom=10&amp;lang=' + locale), locale + ' map deep link')
    assert.ok(html.includes('Nationalpark_B%C3%B6hmische_Schweiz_20260920_Na_Z%C3%A1me%C4%8Dku_Aussicht_10.jpg'), locale + ' hero photograph')
    assert.ok(html.includes('NutzerAusBerlin') && html.includes('CC0 1.0'), locale + ' photo attribution')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' generated nearest-eight section')
    assert.ok(html.includes('Pískovcová') || html.includes('Sandstein') || html.includes('sandstone') || html.includes('arenisca') || html.includes('grès') || html.includes('arenaria') || html.includes('zandsteen'), locale + ' localized editorial story')
  }
})

test('Northern Bohemia links to the national park guide and all seven routes are in the sitemap', () => {
  assert.ok(parentPage.includes('/places/czechia/ceske-svycarsko'))
  for (const locale of locales) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/ceske-svycarsko'), locale + ' sitemap URL')
  }
})
