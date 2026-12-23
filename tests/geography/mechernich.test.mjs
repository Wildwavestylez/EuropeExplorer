import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/mechernich.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Mechernich satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-mechernich.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-mechernich')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Mechernich page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'mechernich.js',
      slug: '/places/germany/mechernich',
      name: 'Mechernich',
      locale,
      lat: '50.591',
      lon: '6.65255',
      mapLat: '50.5910',
      mapLon: '6.65255',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Mechernich (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Burg Satzvey'), 'distinctive castle photo is identified for ' + locale)
    assert.ok(html.includes('Dguendel'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY 4.0'), 'photo license is credited for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Mechernich shows eight generated nearby destinations for ' + locale)
  }
})

test('Mechernich rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
