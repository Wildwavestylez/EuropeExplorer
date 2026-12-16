// Targeted SSR, map and discovery contract for the Ottensheim city landing page.
import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const route = await import('../../functions/[lang]/places/austria/ottensheim.js')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === 'at-ottensheim')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const slug = '/places/austria/ottensheim'
const mapLat = '48.332170'
const mapLon = '14.175590'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Ottensheim_-_Ortsansicht_%28a%29.JPG/960px-Ottensheim_-_Ortsansicht_%28a%29.JPG'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Ottensheim_-_Ortsansicht_(a).JPG'

const peers = Array.from({length:8}, (_, index) => ({
  id:'test-peer-' + (index + 1),
  name:'Test destination ' + (index + 1),
  route:'/places/austria/test-peer-' + (index + 1),
  country_code:'AT',
  type:'city',
  distance_km:index + 1
}))
const testRelations = Object.fromEntries(SUPPORTED_DESTINATION_LOCALES.map(lang => [lang, peers]))

setRelationAssets({
  fetch: async request => new URL(request.url).pathname.endsWith('/at-ottensheim.json')
    ? new Response(JSON.stringify({ destination_id:'at-ottensheim', locales:testRelations }), { headers: { 'content-type': 'application/json' } })
    : new Response('Not found', { status:404 })
})

test('Ottensheim is an independent global city destination in Upper Austria', () => {
  assert.ok(destination)
  assert.equal(registry.destinations.filter(item => item.id === 'at-ottensheim' || item.route === slug).length, 1)
  assert.equal(destination.type, 'city')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/ottensheim.js')
  assert.deepEqual(destination.coordinates, { lat:48.332170, lon:14.175590 })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(region && region.route === '/places/austria/upper-austria')
})

test('All seven Ottensheim pages satisfy localized SSR, map, town panorama photo, sitemap and discovery contracts', async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params:{lang} })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale:lang,slug,name:'Ottensheim',
      lat:'48.332170',lon:'14.175590',mapLat,mapLon,
      entityType:'City',storyMinLength:700,storyMaxLength:800
    }), [], lang + ' shared page contract')
    assert.ok(html.includes('country=AT&amp;lat=' + mapLat + '&amp;lon=' + mapLon + '&amp;zoom=16&amp;lang=' + lang), lang + ' map deep link')
    assert.ok(html.includes(photoSrc) && html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 4.0'), lang + ' town panorama hero photo attribution')
    assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), lang + ' Commons and license links')
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + ' country breadcrumb')
    assert.ok(html.includes('href="/' + lang + '/places/austria/upper-austria"'), lang + ' regional breadcrumb')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug), lang + ' sitemap entry')
    const rendered = await onRequest({
      request:new Request('https://europe-explorer.org/' + lang + slug),
      next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})
    })
    const finalHtml = await rendered.text()
    assert.match(finalHtml,/id="destination-discovery"/,lang + ' global nearest-eight section')
    for (const peer of testRelations[lang]) assert.ok(finalHtml.includes('href="/' + lang + peer.route + '"'),lang + ' nearest destination ' + peer.id)
  }
})

test('Ottensheim rejects unsupported locales', async () => {
  const response = await route.onRequestGet({ params:{lang:'pl'} })
  assert.equal(response.status, 404)
})
