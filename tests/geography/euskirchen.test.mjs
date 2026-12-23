import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/euskirchen.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Euskirchen satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-euskirchen.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-euskirchen')
  assert.equal(relation.locales.cs[0].id, 'de-bad-neuenahr-ahrweiler', 'generated nearest-eight shard starts with the closest city')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Euskirchen page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'euskirchen.js',
      slug: '/places/germany/euskirchen',
      name: 'Euskirchen',
      locale,
      lat: '50.6606',
      lon: '6.7872',
      mapLat: '50.6606',
      mapLon: '6.7872',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Euskirchen (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Alter Markt'), 'representative market-square photo is identified for ' + locale)
    assert.ok(html.includes('Hans Peter Schaefer'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license is credited for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Euskirchen shows eight generated nearby destinations for ' + locale)
  }
})

test('Euskirchen rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
