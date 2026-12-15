import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequestGet } from '../../functions/[lang]/places/austria/maria-lankowitz.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page = { slug: '/places/austria/maria-lankowitz', name: 'Maria Lankowitz', lat: '47.06250', lon: '15.06250', entityType: 'City' }
const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const destinationPhotos = readJson('../../data/geography/destination-photos.json')
const relationShard = readJson('../../data/geography/relations/at-maria-lankowitz.json')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
setRelationAssets({ fetch: async () => new Response(JSON.stringify(relationShard), { status: 200, headers: { 'content-type': 'application/json' } }) })

test('Maria Lankowitz has seven localized SSR city pages and global discovery data', async () => {
  const destination = registry.destinations.find(item => item.id === 'at-maria-lankowitz')
  assert.ok(destination)
  assert.equal(destination.route, '/places/austria/maria-lankowitz')
  assert.equal(destination.type, 'city')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.deepEqual(destination.coordinates, { lat: 47.06250, lon: 15.06250 })
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-maria-lankowitz'))
  assert.equal(destinationPhotos.photos?.['at-maria-lankowitz']?.author, 'Isiwal')
  assert.equal(destinationPhotos.photos?.['at-maria-lankowitz']?.license, 'CC BY-SA 3.0 AT')
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    assert.equal(relationShard.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
    const neighbourIds = relationShard.locales[locale].map(item => item.id)
    assert.equal(new Set(neighbourIds).size, 8, locale + ' nearest destinations are unique')
    assert.ok(!neighbourIds.includes('at-maria-lankowitz'), locale + ' discovery excludes the current destination')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/austria/maria-lankowitz'), locale + ': sitemap entry')
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, ...page }), [], locale + ' page contract')
    assert.ok(html.includes('view=map') && html.includes('country=AT') && html.includes('lat=47.064173') && html.includes('lon=15.062188') && html.includes('zoom=16'), locale + ' map deep link')
    assert.ok(html.includes('Maria Lankowitz_Marktort_03.jpg'), locale + ' hero photograph')
    assert.ok(html.includes('Isiwal') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and licence')
    assert.ok(html.includes('width="4288" height="2848"'), locale + ' uncropped hero image dimensions')
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global discovery section')
    for (const neighbour of relationShard.locales[locale]) assert.ok(html.includes('href="/' + locale + neighbour.route + '"'), locale + ' links to ' + neighbour.id)
    assert.doesNotMatch(html, /destination-local-landmarks/, locale + ' no invented local landmark cluster')
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1] || ''
    const plainStory = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plainStory.length >= 700 && plainStory.length <= 800, locale + ' story length is ' + plainStory.length)
  }
  assert.equal((await onRequestGet({ params: { lang: 'xx' } })).status, 404)
})
