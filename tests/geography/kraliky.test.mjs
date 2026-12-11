import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kraliky.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-kraliky.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Králíky is a standalone global East Bohemian city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-kraliky')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/kraliky')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 50.083843, lon: 16.760541 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8')).regions.find(item => item.id === 'cz-east-bohemia')
  assert.ok(region.destination_ids.includes('cz-kraliky'))
})

test('Králíky renders seven localized pages with the verified Hora Matky Boží photograph and 700–800 character stories', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/kraliky',
      name: 'Králíky',
      lat: '50.083843',
      lon: '16.760541',
      mapLat: '50.083843',
      mapLon: '16.760541',
      entityType: 'City'
    })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/east-bohemia"'), locale + ': East Bohemia breadcrumb')
    assert.ok(html.includes('Hora_Matky_Bo%C5%BE%C3%AD_Kr%C3%A1l%C3%ADky_Czech_Republic_%282026-09-20%29_1.jpg'), locale + ': representative pilgrimage-site photo')
    assert.ok(html.includes('Olgierd Rudak'), locale + ': photographer attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('"latitude":50.083843,"longitude":16.760541'), locale + ': structured coordinates')
    assert.ok(html.includes('lat=50.083843&amp;lon=16.760541&amp;zoom=15') || html.includes('lat=50.083843&lon=16.760541&zoom=15'), locale + ': map deep link')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    assert.ok(match[1].length >= 700 && match[1].length <= 800, locale + ': story length ' + match[1].length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/kraliky'), locale + ': sitemap entry')
  }
})

test('Králíky has eight generated nearest destinations in every supported locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': nearest-eight count')
  }
})
