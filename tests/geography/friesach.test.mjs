import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/austria/friesach.js'
import { CURRENT_DESTINATION_PAGES, inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/austria/friesach')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Friesach is a global Carinthian city page and satisfies the seven-locale contract', async () => {
  assert.ok(page, 'Friesach is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'at-friesach')
  assert.ok(destination, 'Friesach exists in the destination registry')
  assert.equal(destination.route, page.slug)
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'at-kaernten')
  assert.ok(region?.destination_ids.includes('at-friesach'), 'Friesach belongs to the implemented Carinthia region')
  assert.equal(destinationPhotos.photos?.['at-friesach']?.author, 'Herzi Pinki')
  assert.equal(destinationPhotos.photos?.['at-friesach']?.license, 'CC BY-SA 3.0 AT')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), 'Friesach is included in the sitemap for ' + locale)

  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Friesach must return HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, { locale, ...page })
    assert.deepEqual(failures, [], 'Friesach (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('country=AT') && html.includes('zoom=16'), 'localized map deep link is focused on Friesach for ' + locale)
    assert.ok(html.includes('Granary_and_city_moat'), 'Friesach moat photograph is present for ' + locale)
    assert.ok(html.includes('Herzi Pinki') && html.includes('CC BY-SA 3.0 AT'), 'photo author and licence are credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/austria/kaernten'), 'localized Carinthia breadcrumb is present for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Friesach shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
