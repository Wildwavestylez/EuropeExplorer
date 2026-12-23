import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/eschweiler.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Eschweiler satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-eschweiler.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-eschweiler')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Eschweiler page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'eschweiler.js',
      slug: '/places/germany/eschweiler',
      name: 'Eschweiler',
      locale,
      lat: '50.8185',
      lon: '6.2711',
      mapLat: '50.8185',
      mapLon: '6.2711',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Eschweiler (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Eschweiler-Weisweiler'), 'representative Weisweiler castle photo is present for ' + locale)
    assert.ok(html.includes('Eschweiler (Benutzer)'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('Public domain'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/germany/nordrhein-westfalen'), 'localized North Rhine-Westphalia breadcrumb is present for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Eschweiler shows eight generated nearby destinations for ' + locale)
  }
})

test('Eschweiler rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
