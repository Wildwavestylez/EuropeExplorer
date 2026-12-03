import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/most.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))

test('Most renders seven complete localized SSR landing pages with the moved church photograph', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '"'), locale + ': localized HTML')
    assert.ok(html.includes('Church_of_the_Annunciation_of_the_Virgin_Mary'), locale + ': representative church photograph')
    assert.ok(html.includes('Photo: Jan Suchý'), locale + ': image author')
    assert.ok(html.includes('Public domain'), locale + ': image license')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Church_of_the_Annunciation_of_the_Virgin_Mary_(Most).jpg'), locale + ': original file page')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    assert.ok(html.indexOf('class="map-support"') < html.indexOf('class="cta"'), locale + ': map support precedes CTA')
    assert.ok(html.indexOf('class="cta"') < html.indexOf('class="photo-wrap"'), locale + ': CTA precedes hero photograph')
  }
})

test('Most has verified representative coordinates, Northern Bohemia membership and seven sitemap URLs', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-most')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/most')
  assert.deepEqual(destination.coordinates, { lat: 50.503066, lon: 13.64035 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-most'))
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/most'), locale + ': sitemap entry')
  }
})
