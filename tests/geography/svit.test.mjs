import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/svit.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/svit')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))

test('Svit is registered in the Prešov Region and has a seven-locale destination page', async () => {
  assert.ok(page, 'Svit is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'sk-svit')
  assert.ok(destination, 'Svit exists in the destination registry')
  assert.equal(destination.route, '/places/slovakia/svit')
  assert.equal(destinationPhotos.photos?.['sk-svit']?.author, 'Ing. Mgr. Jozef Kotulič', 'Svit photo is included in the generated discovery photo index')
  assert.equal(destinationPhotos.photos?.['sk-svit']?.license, 'CC BY-SA 4.0')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'sk-presov-region')
  assert.ok(region?.destination_ids.includes('sk-svit'), 'Svit belongs to the implemented Prešov Region')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Svit returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=SK') && html.includes('zoom=15'), 'map deep link is localized and focused for ' + locale)
    assert.ok(html.includes('Mesto_Svit_20_Slovakia.jpg'), 'Svit-specific hero photograph is present for ' + locale)
    assert.ok(html.includes('Ing. Mgr. Jozef Kotulič') && html.includes('CC BY-SA 4.0'), 'photo attribution and licence are present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Svit shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
