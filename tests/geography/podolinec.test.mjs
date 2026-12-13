import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/podolinec.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/podolinec')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const destinationPhotos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const relationShard = JSON.parse(readFileSync(new URL('../../data/geography/relations/sk-podolinec.json', import.meta.url), 'utf8'))

test('Podolínec is registered in the Prešov Region and satisfies the seven-locale destination contract', async () => {
  assert.ok(page, 'Podolínec is included in the shared destination page contract')
  const destination = registry.destinations.find(item => item.id === 'sk-podolinec')
  assert.ok(destination, 'Podolínec exists in the destination registry')
  assert.equal(destination.route, '/places/slovakia/podolinec')
  assert.equal(destination.parent_id, null, 'Podolínec remains an independent city page')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destinationPhotos.photos?.['sk-podolinec']?.author, 'Andrej Macko')
  assert.equal(destinationPhotos.photos?.['sk-podolinec']?.license, 'CC BY-SA 3.0')
  const region = regions.regions.find(item => item.id === 'sk-presov-region')
  assert.ok(region?.destination_ids.includes('sk-podolinec'), 'Podolínec belongs to the implemented Prešov Region')

  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.equal(relationShard.locales[locale]?.length, 8, 'generated Nearest 8 contains eight destinations for ' + locale)
    assert.equal(new Set(relationShard.locales[locale].map(item => item.id)).size, 8, 'Nearest 8 targets are unique for ' + locale)
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Podolínec returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], 'shared page contract for ' + locale)
    assert.ok(html.includes('country=SK') && html.includes('lat=49.2575&lon=20.53417&zoom=16&lang=' + locale), 'map deep link is localized and focused for ' + locale)
    assert.ok(html.includes('Podol%C3%ADnec_0111628.jpg'), 'Podolínec Marian Square hero photograph is present for ' + locale)
    assert.ok(html.includes('Andrej Macko') && html.includes('CC BY-SA 3.0'), 'photo attribution and licence are present for ' + locale)
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/slovakia/podolinec'), 'localized canonical URL is present in sitemap for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'page shows eight nearest destinations for ' + locale)
    const story = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
})
