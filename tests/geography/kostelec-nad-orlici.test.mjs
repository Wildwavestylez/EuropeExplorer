import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kostelec-nad-orlici.js'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-kostelec-nad-orlici.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Kostelec nad Orlicí is a standalone global East Bohemian city destination', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-kostelec-nad-orlici')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/kostelec-nad-orlici')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 50.1226656, lon: 16.2131833 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
})

test('Kostelec nad Orlicí renders the shared destination contract in all seven locales with verified chateau attribution', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, slug: '/places/czechia/kostelec-nad-orlici', name: 'Kostelec nad Orlicí', lat: '50.1226656', lon: '16.2131833', mapLat: '50.1226656', mapLon: '16.2131833', entityType: 'City' })
    assert.deepEqual(failures, [], locale + ': ' + failures.join(', '))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/east-bohemia"'), locale + ': East Bohemia breadcrumb')
    assert.ok(html.includes('1280px-Kostelec_nad_Orlic%C3%AD%2C_Nov%C3%BD_z%C3%A1mek.jpg'), locale + ': New Chateau hero image')
    assert.ok(html.includes('Stanislav Dusík'), locale + ': photographer attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('"latitude":50.1226656,"longitude":16.2131833'), locale + ': structured coordinates')
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    assert.ok(match[1].length >= 700 && match[1].length <= 800, locale + ': story length ' + match[1].length)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/kostelec-nad-orlici'), locale + ': sitemap entry')
  }
})

test('Kostelec nad Orlicí has eight generated nearest destinations in every supported locale', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ': nearest-eight count')
  }
})
