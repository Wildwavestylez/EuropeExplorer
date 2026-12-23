import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/dueren.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Düren satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-dueren.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-dueren')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Düren page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'dueren.js',
      slug: '/places/germany/dueren',
      name: 'Düren',
      locale,
      lat: '50.8035',
      lon: '6.4825',
      mapLat: '50.8035',
      mapLon: '6.4825',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Düren (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Schloss Burgau'), 'representative Burgau castle photo is present for ' + locale)
    assert.ok(html.includes('Einfallslos'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0 Germany'), 'photo license is credited for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Düren shows eight generated nearby destinations for ' + locale)
  }
})

test('Düren rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
