import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/jablonec-nad-nisou.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Jablonec nad Nisou renders the credited town hall photograph and localized story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Jablonec_nad_Nisou_-_M%C3%ADrov%C3%A9_n%C3%A1m%C4%9Bst%C3%AD_s_novou_radnic%C3%AD'), locale + ': town hall photograph')
    assert.ok(html.includes('Photo: MartinVeselka'), locale + ': attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': license')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': single map CTA')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible image credit')
    assert.ok(html.includes('class="fact"'), locale + ': city fact')
    assert.ok(html.includes('hreflang="nl"'), locale + ': language alternates')
    assert.ok(html.includes('view=map&country=CZ&lat=50.72405&lon=15.17045&zoom=16&lang=' + locale), locale + ': map focus')
  }
})

test('Jablonec nad Nisou is registered in Northern Bohemia, sitemap and global nearest-eight network', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-jablonec-nad-nisou')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/jablonec-nad-nisou')
  assert.deepEqual(destination.coordinates, { lat: 50.72405, lon: 15.17045 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-north-bohemia')
  assert.ok(region.destination_ids.includes('cz-jablonec-nad-nisou'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/jablonec-nad-nisou'), locale + ': sitemap')
    assert.equal(relations.relations['cz-jablonec-nad-nisou'][locale].length, 8, locale + ': exactly eight nearest')
  }
  assert.equal(relations.source_registry_version, registry.registry_version)
  assert.equal(relations.destination_count, Object.keys(relations.relations).length)
})
