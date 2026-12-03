import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/zatec.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Žatec renders its UNESCO hop landscape story and credited Commons photograph in all locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Zatec_-_view_from_Town_Hall_Square'), locale + ': representative Commons image')
    assert.ok(html.includes('Photo: samsonet dodo'), locale + ': creator attribution')
    assert.ok(html.includes('CC BY 3.0'), locale + ': exact image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'), locale + ': license URL')
    assert.ok(html.includes('UNESCO'), locale + ': localized UNESCO story')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('class="story"'), locale + ': separate editorial story')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible photo credit')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
  }
})

test('Žatec map framing, historical dates, regional membership and sitemap entries are exact', async () => {
  const response = await route.onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('lat=50.33004&lon=13.54424&zoom=16'), 'Svobody Square map focus')
  assert.ok(html.includes('1004'), 'first written mention')
  assert.ok(html.includes('1265'), 'royal town privileges')
  assert.ok(html.includes('1348'), 'first written hop garden record')
  assert.ok(html.includes('2023'), 'UNESCO inscription')
  const destination = registry.destinations.find(item => item.id === 'cz-zatec')
  assert.ok(destination, 'destination registry entry')
  assert.deepEqual(destination.coordinates, { lat: 50.33004, lon: 13.54424 })
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-zatec'), 'Northern Bohemia destination membership')
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/zatec'), locale + ': sitemap entry')
  }
})
