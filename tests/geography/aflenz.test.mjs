import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/aflenz.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'
const page = { slug: '/places/austria/aflenz', name: 'Aflenz', lat: '47.544815', lon: '15.240219', entityType: 'City', storyMinLength: 700, storyMaxLength: 800 }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-aflenz.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })
test('Aflenz has seven localized SSR city pages and global discovery data', async () => {
 const destination = registry.destinations.find(item => item.id === 'at-aflenz')
 assert.ok(destination)
 assert.equal(destination.route, '/places/austria/aflenz')
 assert.equal(destination.type, 'city')
 assert.equal(destination.parent_id, null)
 assert.equal(destination.discovery_scope, 'global')
 assert.equal(destination.publication_status, 'source_implemented')
 assert.equal(destination.deployment_verified, false)
 assert.deepEqual(destination.coordinates, { lat: 47.544815, lon: 15.240219 })
 assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
 assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-aflenz'))
 assert.equal(destinationPhotos.photos?.['at-aflenz']?.src, 'https://upload.wikimedia.org/wikipedia/commons/e/ee/Parish_church_St._Peter%2C_Aflenz.jpg')
 assert.equal(destinationPhotos.photos?.['at-aflenz']?.author, 'Herzi Pinki')
 assert.equal(destinationPhotos.photos?.['at-aflenz']?.license, 'CC BY-SA 3.0')
 for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
  assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
  const ids = relationShard.locales[locale].map(item => item.id)
  assert.equal(new Set(ids).size, 8, locale + ' nearest destinations are unique')
  assert.ok(!ids.includes('at-aflenz'), locale + ' discovery excludes self')
  assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/aflenz'), locale + ' sitemap URL')
  const response = await onRequestGet({ params: { lang: locale } })
  assert.equal(response.status, 200, locale)
  const html = await response.text()
  assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' page contract')
  assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.544815') && html.includes('lon=15.240219') && html.includes('zoom=16'), locale + ' map deep link')
  assert.ok(html.includes('Parish_church_St._Peter'), locale + ' representative hero photograph')
  assert.ok(html.includes('1025') && html.includes('1471') && html.includes('1920'), locale + ' historical details')
  assert.ok(html.includes('Herzi Pinki') && html.includes('CC BY-SA 3.0'), locale + ' photo attribution and licence')
  assert.ok(html.includes('width="3008" height="2000"'), locale + ' original image dimensions')
  assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
  for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
  assert.doesNotMatch(html, /destination-local-landmarks/, locale + ' no invented local landmark cluster')
  const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
  const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
 }
 assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
