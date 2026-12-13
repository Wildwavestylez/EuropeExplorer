import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/spisska-bela.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/spisska-bela')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-spisska-bela.json', import.meta.url), 'utf8'))

test('Spišská Belá is registered in the Prešov Region and has a seven-locale destination page', async () => {
  assert.ok(page, 'Spišská Belá is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'sk-spisska-bela')
  assert.ok(destination, 'Spišská Belá exists in the destination registry')
  assert.equal(destination.route, '/places/slovakia/spisska-bela')
  assert.equal(destinationPhotos.photos?.['sk-spisska-bela']?.author, 'Petr Vilgus', 'The Church of St Anthony photo is included in the generated destination photo index')
  assert.equal(destinationPhotos.photos?.['sk-spisska-bela']?.license, 'CC BY-SA 3.0')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const region = regions.regions.find(item => item.id === 'sk-presov-region')
  assert.ok(region?.destination_ids.includes('sk-spisska-bela'), 'Spišská Belá belongs to the implemented Prešov Region')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relationShard.locales[locale]?.length, 8, 'generated Nearest 8 contains eight destinations for ' + locale)
    assert.equal(relationShard.locales[locale]?.[0]?.id, 'sk-kezmarok', 'nearest destination is Kežmarok for ' + locale)
  }
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Spišská Belá returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=SK') && html.includes('zoom=16'), 'map deep link is localized and focused for ' + locale)
    assert.ok(html.includes('Spisska_Bela_kostel.JPG'), 'destination-specific hero photograph is present for ' + locale)
    assert.ok(html.includes('Petr Vilgus') && html.includes('CC BY-SA 3.0'), 'photo attribution and licence are present for ' + locale)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/spisska-bela'), 'localized canonical URL is present in sitemap for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'page shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
