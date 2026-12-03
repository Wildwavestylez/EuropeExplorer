import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/decin.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Děčín renders its credited castle photograph and localized story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Z%C3%A1mek_v_D%C4%9B%C4%8D%C3%ADn%C4%9B.jpg'), locale + ': representative castle photograph')
    assert.ok(html.includes('Photo: Ondřej Brýdl'), locale + ': author attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="cta"'), locale + ': map CTA')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible image credit')
    assert.ok(html.includes('class="fact"'), locale + ': city-specific fact')
  }
})

test('Děčín uses the castle and Elbe confluence map view and belongs to Northern Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-decin')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/decin')
  assert.deepEqual(destination.coordinates, { lat: 50.78066, lon: 14.21346 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-decin'))
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/decin'), locale + ': sitemap entry')
  }
})
