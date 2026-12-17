import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/oberndorf-bei-salzburg.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/oberndorf-bei-salzburg', name: 'Oberndorf bei Salzburg', lat: '47.94555', lon: '12.93655', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationFixture = readJson('../../data/geography/relations/at-abtenau.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationFixture), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Oberndorf has a unique registry entry, seven localized SSR pages, licensed photo and map discovery', async () => {
  const destination = registry.destinations.find(item => item.id === 'at-oberndorf-bei-salzburg')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, page.slug)
  assert.deepEqual(destination.coordinates, { lat: 47.94555, lon: 12.93655 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.equal(registry.destinations.filter(item => item.id === 'at-oberndorf-bei-salzburg' || item.route === page.slug).length, 1)
  assert.equal(destinationPhotos.photos?.['at-oberndorf-bei-salzburg']?.src, 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Oberndorf_Stille_Nacht_Kapelle.JPG/960px-Oberndorf_Stille_Nacht_Kapelle.JPG')
  assert.equal(destinationPhotos.photos?.['at-oberndorf-bei-salzburg']?.author, 'Peter g at szg')
  assert.equal(destinationPhotos.photos?.['at-oberndorf-bei-salzburg']?.license, 'CC BY-SA 3.0 AT')
  for (const locale of languages) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap route')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' shared page contract')
    assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.94555') && html.includes('lon=12.93655') && html.includes('zoom=16.5'), locale + ' map deep link')
    assert.ok(html.includes('Oberndorf_Stille_Nacht_Kapelle.JPG'), locale + ' chapel photo')
    assert.ok(html.includes('Peter g at szg') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and licence')
    assert.ok(html.includes('1818') && html.includes('1937') && html.includes('Joseph Mohr') && html.includes('Franz Xaver Gruber'), locale + ' Silent Night history')
    const storyStart = html.indexOf('<p class="story-text">') + '<p class="story-text">'.length
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = storyStart >= 0 && storyEnd >= storyStart ? html.slice(storyStart, storyEnd) : ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
