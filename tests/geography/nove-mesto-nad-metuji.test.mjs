import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/nove-mesto-nad-metuji.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-nove-mesto-nad-metuji.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Nové Město nad Metují is a standalone global East Bohemian city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-nove-mesto-nad-metuji')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/nove-mesto-nad-metuji')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 50.34455, lon: 16.15188 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
})

test('Nové Město nad Metují renders seven localized pages with the verified aerial photo and 700–800 character stories', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/nove-mesto-nad-metuji', name: 'Nové Město nad Metují', lat: '50.34455', lon: '16.15188', mapLat: '50.3442', mapLon: '16.1514', entityType: 'City' })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/east-bohemia"'), locale + ': East Bohemia breadcrumb')
    assert.ok(html.includes('Nov%C3%A9_M%C4%9Bsto_nM_form_air_3.jpg'), locale + ': representative aerial photo')
    assert.ok(html.includes('Karelj'), locale + ': photographer attribution')
    assert.ok(html.includes('Public domain'), locale + ': image license')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/Commons:Licensing#Public_domain'), locale + ': license URL')
    assert.ok(html.includes('"latitude":50.34455,"longitude":16.15188'), locale + ': structured coordinates')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    assert.ok(match[1].length >= 700 && match[1].length <= 800, locale + ': story length ' + match[1].length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/nove-mesto-nad-metuji'), locale + ': sitemap entry')
  }
})

test('Nové Město nad Metují has eight generated nearest destinations in every supported locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': nearest-eight count')
  }
})
