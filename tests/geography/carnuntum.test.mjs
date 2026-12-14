import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/carnuntum.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/carnuntum')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/at-carnuntum.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Carnuntum is a standalone landmark in the global discovery network', () => {
  const destination = registry.destinations.find(item => item.id === 'at-carnuntum')
  assert.ok(page, 'Carnuntum is included in the shared destination page contract')
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, '/places/austria/carnuntum')
  assert.deepEqual(destination.coordinates, { lat: 48.113188, lon: 16.861547 })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(relations.destination_id, 'at-carnuntum')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relations.locales[locale].length, 8, locale + ' global nearest-eight relation')
    assert.ok(!relations.locales[locale].some(item => item.id === 'at-carnuntum'), locale + ' excludes itself')
    const url = 'https://europe-explorer.org/' + locale + '/places/austria/carnuntum'
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL')
  }
})

test('Carnuntum renders seven localized SSR pages with its licensed Roman-quarter photograph', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' response')
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' shared page contract')
    assert.ok(html.includes('country=AT') && html.includes('lat=48.113188') && html.includes('lon=16.861547') && html.includes('zoom=15'), locale + ' map deep link')
    assert.ok(html.includes('Petronell_-_Freilichtmuseum.JPG'), locale + ' Carnuntum hero image')
    assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 3.0') && html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale + ' photo attribution and license')
    assert.ok(html.includes('width="4724" height="2964"'), locale + ' full uncropped image dimensions')
    assert.equal((html.match(/class="related-card"/g) || []).length, 8, locale + ' eight nearest destinations')
    const story = html.match(/<section class="story"[\s\S]*?<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})

test('Carnuntum rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
