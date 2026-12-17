import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/st-gilgen-am-wolfgangsee.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/st-gilgen-am-wolfgangsee', name: 'St. Gilgen am Wolfgangsee', lat: '47.76674', lon: '13.36570', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-st-gilgen-am-wolfgangsee.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const languages = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('St. Gilgen has a unique registry entry, seven localized SSR pages, licensed photo and map discovery', async () => {
  const destination = registry.destinations.find(item => item.id === 'at-st-gilgen-am-wolfgangsee')
  assert.ok(destination)
  assert.equal(destination.country_code, 'AT')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, page.slug)
  assert.deepEqual(destination.coordinates, { lat: 47.76674, lon: 13.3657 })
  assert.deepEqual(destination.supported_languages, languages)
  assert.equal(registry.destinations.filter(item => item.id === 'at-st-gilgen-am-wolfgangsee' || item.route === page.slug).length, 1)
  assert.equal(destinationPhotos.photos?.['at-st-gilgen-am-wolfgangsee']?.src, 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/St._Gilgen_-_Kirche_mit_Friedhof.JPG/1280px-St._Gilgen_-_Kirche_mit_Friedhof.JPG')
  assert.equal(destinationPhotos.photos?.['at-st-gilgen-am-wolfgangsee']?.author, 'C. Stadler/Bwag')
  assert.equal(destinationPhotos.photos?.['at-st-gilgen-am-wolfgangsee']?.license, 'CC BY-SA 4.0')
  for (const locale of languages) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap route')
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' nearest eight')
    const ids = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(ids).size, 8, locale + ' unique nearest destinations')
    assert.ok(!ids.includes('at-st-gilgen-am-wolfgangsee'), locale + ' excludes self')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' shared page contract')
    assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.76674') && html.includes('lon=13.36570') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('St._Gilgen_-_Kirche_mit_Friedhof.JPG'), locale + ' representative St Aegidius church photo')
    assert.ok(html.includes('C. Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and licence')
    assert.ok(html.includes('1712') && html.includes('1720') && html.includes('1767') && html.includes('1784'), locale + ' Mozart and parish history')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
    for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
    const storyStart = html.indexOf('<p class="story-text">') + '<p class="story-text">'.length
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = storyStart >= 0 && storyEnd >= storyStart ? html.slice(storyStart, storyEnd) : ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
