import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { onRequestGet } from '../../seo-pages/places/germany/hohr-grenzhausen.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Höhr-Grenzhausen satisfies the shared destination-page contract in all seven locales', async () => {
  const relation = JSON.parse(await readFile(new URL('../../data/geography/relations/de-hohr-grenzhausen.json', import.meta.url), 'utf8'))
  assert.equal(relation.destination_id, 'de-hohr-grenzhausen')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relation.locales[locale]?.length, 8, locale + ' has exactly eight nearest destinations')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Höhr-Grenzhausen page returns HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'hohr-grenzhausen.js',
      slug: '/places/germany/hohr-grenzhausen',
      name: 'Höhr-Grenzhausen',
      locale,
      lat: '50.4350',
      lon: '7.6711',
      mapLat: '50.4350',
      mapLon: '7.6711',
      entityType: 'City',
      storyMinLength: 700,
      storyMaxLength: 800
    })
    assert.deepEqual(failures, [], 'Höhr-Grenzhausen (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('HoehrGrenzhausenGrenzhausenKeramikmuseum2.jpg'), 'representative ceramics museum photo is present for ' + locale)
    assert.ok(html.includes('LigaDue'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/germany/rheinland-pfalz'), 'localized Rhineland-Palatinate breadcrumb is present for ' + locale)
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, 'Höhr-Grenzhausen shows eight generated nearby destinations for ' + locale)
  }
})

test('Höhr-Grenzhausen rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
