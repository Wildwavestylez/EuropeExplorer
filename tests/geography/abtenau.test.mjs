import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/abtenau.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/abtenau', name: 'Abtenau', lat: '47.5639', lon: '13.3465', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-abtenau.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Abtenau has a unique registry entry, seven localized SSR pages, photo metadata and map discovery', async () => {
  const destination = registry.destinations.find(item => item.id === 'at-abtenau')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, page.slug)
  assert.deepEqual(destination.coordinates, { lat: 47.5639, lon: 13.3465 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.equal(registry.destinations.filter(item => item.id === 'at-abtenau' || item.route === page.slug).length, 1)
  assert.equal(destinationPhotos.photos?.['at-abtenau']?.src, 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Abtenau_Kirche_2697C1.jpg/960px-Abtenau_Kirche_2697C1.jpg')
  assert.equal(destinationPhotos.photos?.['at-abtenau']?.author, 'Herbert r')
  assert.equal(destinationPhotos.photos?.['at-abtenau']?.license, 'CC BY-SA 3.0 AT')
  for (const locale of languages) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap route')
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-abtenau'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' shared page contract')
    assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.5639') && html.includes('lon=13.3465') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('Abtenau_Kirche_2697C1.jpg'), locale + ' representative St Blaise church photo')
    assert.ok(html.includes('Herbert r') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and licence')
    assert.ok(html.includes('1124') && html.includes('1191') && html.includes('1501') && html.includes('1525') && html.includes('1684'), locale + ' historical details')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
    for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
