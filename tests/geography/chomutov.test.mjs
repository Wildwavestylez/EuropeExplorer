import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/chomutov.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Chomutov renders its Teutonic commandery story, credited landmark photo and Northern Bohemia breadcrumb in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Chomutov_M%C4%9Bstsk%C3%A1_V%C4%9B%C5%BE_-_panoramio'), locale + ': representative Commons image')
    assert.ok(html.includes('https://upload.wikimedia.org/wikipedia/commons/7/75/Chomutov_M%C4%9Bstsk%C3%A1_V%C4%9B%C5%BE_-_panoramio.jpg'), locale + ': verified original Wikimedia image URL')
    assert.ok(html.includes('Photo: samsonet dodo'), locale + ': creator attribution')
    assert.ok(html.includes('CC BY 3.0'), locale + ': exact image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), locale + ': license URL')
    assert.ok(html.includes('/' + locale + '/places/czechia/north-bohemia'), locale + ': Northern Bohemia breadcrumb')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('Alum Lake') || locale === 'cs' || locale === 'de' || locale === 'es' || locale === 'fr' || locale === 'it' || locale === 'nl', locale + ': localized story')
    assert.ok(html.includes('class="story"'), locale + ': separate editorial story')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible photo credit')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
  }
})

test('Chomutov map framing, historical facts, regional membership and sitemap entries are exact', async () => {
  const response = await route.onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('lat=50.46083&lon=13.41722&zoom=17'), '1 May Square map focus')
  assert.ok(html.includes('1252'), 'first written record')
  assert.ok(html.includes('1809'), 'Alum Lake formation')
  assert.ok(html.includes('16 hektarů'), 'Alum Lake area')
  const destination = registry.destinations.find(item => item.id === 'cz-chomutov')
  assert.ok(destination, 'central destination registry entry')
  assert.deepEqual(destination.coordinates, { lat: 50.46083, lon: 13.41722 })
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-chomutov'), 'Northern Bohemia destination membership')
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/chomutov'), locale + ': sitemap entry')
  }
})
