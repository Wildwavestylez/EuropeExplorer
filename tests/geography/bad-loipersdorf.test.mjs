// The geography sync step creates the relation shard before this focused test runs.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/bad-loipersdorf.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/bad-loipersdorf', name: 'Bad Loipersdorf', lat: '47.01454', lon: '16.10165', mapLat: '47.012922', mapLon: '16.101151', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const relationShard = readJson('../../data/geography/relations/at-bad-loipersdorf.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Bad Loipersdorf has seven localized SSR city pages and global discovery data', async () => {
 const destination = registry.destinations.find(item => item.id === 'at-bad-loipersdorf')
 assert.ok(destination)
 assert.equal(destination.route, '/places/austria/bad-loipersdorf')
 assert.equal(destination.type, 'city')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.publication_status, 'source_implemented')
 assert.equal(destination.deployment_verified, false)
 assert.deepEqual(destination.coordinates, { lat: 47.01454, lon: 16.10165 })
 assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
 assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-bad-loipersdorf'))
 for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
  assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
  const ids = relationShard.locales[locale].map(item => item.id)
  assert.equal(new Set(ids).size, 8, locale + ' nearest destinations are unique')
  assert.ok(!ids.includes('at-bad-loipersdorf'), locale + ' discovery excludes self')
  assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + page.slug), locale + ' sitemap URL')
  const response = await onRequestGet({ params: { lang: locale } })
  assert.equal(response.status, 200, locale)
  const html = await response.text()
  assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' page contract')
  assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.012922') && html.includes('lon=16.101151') && html.includes('zoom=16'), locale + ' map deep link')
  assert.ok(html.includes('3840px-Bad_Loipersdorf_-_Therme.JPG'), locale + ' representative hero photograph')
  assert.ok(html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution and licence')
  assert.ok(html.includes('width="3840" height="2160"'), locale + ' original image dimensions')
  assert.ok(html.includes('1972') && html.includes('1978') && html.includes('1981') && html.includes('2020'), locale + ' historical details')
  assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
  for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
  assert.doesNotMatch(html, /destination-local-landmarks/, locale + ' no invented local landmark cluster')
  const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
  const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
 }
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
