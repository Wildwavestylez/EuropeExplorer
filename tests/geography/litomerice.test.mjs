import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/litomerice.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Litoměřice renders its credited cathedral photograph and localized story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Litom%C4%9B%C5%99ice_Sv_%C5%A0t%C4%9Bp%C3%A1n.jpg'), locale + ': representative cathedral photograph')
    assert.ok(html.includes('Photo: Karelj'), locale + ': author attribution')
    assert.ok(html.includes('Public domain'), locale + ': public-domain license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.ok(html.includes('class="cta"'), locale + ': map CTA')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible image credit')
  }
})

test('Litoměřice uses the Mírové Square map centre and belongs to Northern Bohemia', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-litomerice')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/litomerice')
  assert.deepEqual(destination.coordinates, { lat: 50.53348, lon: 14.13181 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-litomerice'))
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/litomerice'), locale + ': sitemap entry')
  }
})
