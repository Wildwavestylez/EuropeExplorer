import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/kadan.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Kadaň renders its royal-town story, credited landmark photo and Northern Bohemia breadcrumb in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Kaaden-Ringplatz-2.jpg'), locale + ': representative Commons image')
    assert.ok(html.includes('/thumb/b/b3/'), locale + ': verified Wikimedia thumbnail path')
    assert.ok(html.includes('Photo: SchiDD'), locale + ': creator attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': exact image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('/' + locale + '/places/czechia/north-bohemia'), locale + ': Northern Bohemia breadcrumb')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('class="story"'), locale + ': separate editorial story')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible photo credit')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
  }
})

test('Kadaň map framing, historical facts, regional membership and sitemap entries are exact', async () => {
  const response = await route.onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('lat=50.375918&lon=13.270654&zoom=17'), 'Mírové náměstí map focus')
  assert.ok(html.includes('1186'), 'donation to the Knights Hospitaller')
  assert.ok(html.includes('1362'), 'town fire and recovery')
  assert.ok(html.includes('66 centimetrů'), 'Executioner’s Lane width')
  const destination = registry.destinations.find(item => item.id === 'cz-kadan')
  assert.ok(destination, 'central destination registry entry')
  assert.deepEqual(destination.coordinates, { lat: 50.375918, lon: 13.270654 })
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-kadan'), 'Northern Bohemia destination membership')
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/kadan'), locale + ': sitemap entry')
  }
})
