import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/dobruska.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-dobruska.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Dobruška is a standalone global East Bohemian city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-dobruska')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/dobruska')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.deepEqual(destination.coordinates, { lat: 50.29216, lon: 16.16056 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
})

test('Dobruška renders seven localized pages with the verified Renaissance town hall photo and 700–800 character stories', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/dobruska', name: 'Dobruška', lat: '50.29216', lon: '16.16056', mapLat: '50.29216', mapLon: '16.16056', entityType: 'City' })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/east-bohemia"'), locale + ': East Bohemia breadcrumb')
    assert.ok(html.includes('N%C3%A1m%C4%9Bst%C3%AD_F._L._V%C4%9Bka_s_renesan%C4%8Dn%C3%AD_radnic%C3%AD_v_Dobru%C5%A1ce.jpg'), locale + ': representative town hall photo')
    assert.ok(html.includes('Aleš Moravec, Pavla Žďárková'), locale + ': photographer attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('"latitude":50.29216,"longitude":16.16056'), locale + ': structured coordinates')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    assert.ok(match[1].length >= 700 && match[1].length <= 800, locale + ': story length ' + match[1].length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/dobruska'), locale + ': sitemap entry')
  }
})

test('Dobruška has eight generated nearest destinations in every supported locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': nearest-eight count')
  }
})
