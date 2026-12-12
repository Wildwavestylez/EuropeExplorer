import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/broumov.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-broumov.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Broumov is published as a standalone global destination with verified deployment', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-broumov')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/broumov')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'published')
  assert.equal(destination.deployment_verified, true)
  assert.deepEqual(destination.coordinates, { lat: 50.58566, lon: 16.33181 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
})

test('Broumov renders a complete localized page, credited town-square photo and 700–800 character story in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/broumov', name: 'Broumov', lat: '50.58566', lon: '16.33181', entityType: 'City' })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('Broumov,_n%C3%A1m%C4%9Bst%C3%AD,_2017_(01).jpg'), locale + ': representative Mírové Square photo')
    assert.ok(html.includes('Draceane'), locale + ': photographer attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    assert.ok(match[1].length >= 700 && match[1].length <= 800, locale + ': story length ' + match[1].length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/broumov'), locale + ': sitemap entry')
  }
})

test('Broumov has eight generated nearest destinations in every supported locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': nearest-eight count')
  }
})
