import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/dvur-kralove-nad-labem.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-dvur-kralove-nad-labem.json', import.meta.url), 'utf8'))
const id = 'cz-dvur-kralove-nad-labem'
const page = { slug: '/places/czechia/dvur-kralove-nad-labem', name: 'Dvůr Králové nad Labem', lat: '50.4339', lon: '15.8136' }

test('Dvůr Králové nad Labem is registered as an active seven-language destination', () => {
  const place = registry.destinations.find(item => item.id === id)
  assert.ok(place)
  assert.equal(place.route, page.slug)
  assert.equal(place.publication_status, 'source_implemented')
  assert.equal(place.deployment_verified, false)
  assert.deepEqual(place.supported_languages, SUPPORTED_DESTINATION_LOCALES)
})

test('all seven localized SSR pages satisfy the shared destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale)
    for (const alternate of SUPPORTED_DESTINATION_LOCALES) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ' missing ' + alternate)
    const story = html.match(/id="story-title"[^>]*>.*?<\/h2><p>(.*?)<\/p>/)
    assert.ok(story, 'editorial story missing for ' + locale)
    assert.ok(story[1].length >= 700 && story[1].length <= 800, 'story length ' + story[1].length + ' for ' + locale)
    assert.ok(html.includes('Gabriela Hojná'))
    assert.ok(html.includes('CC BY-SA 4.0'))
    assert.ok(html.includes('John_the_Baptist_church_exterior.jpg'))
  }
})

test('the page uses exactly eight generated nearest destinations in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const links = relationShard.locales?.[locale] ?? []
    assert.equal(links.length, 8, locale)
    const response = await onRequestGet({ params: { lang: locale } })
    const html = await response.text()
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale)
    for (const item of links) assert.ok(html.includes('href="/' + locale + item.route + '"'), item.id + ' missing for ' + locale)
  }
})

test('unsupported locales return 404', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
