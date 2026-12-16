import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }
import relationShard from '../../data/geography/relations/at-engelhartszell.json' with { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const route = await import('../../functions/[lang]/places/austria/engelhartszell.js')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === 'at-engelhartszell')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const photo = photos.photos?.['at-engelhartszell']
const slug = '/places/austria/engelhartszell'
const mapLat = '48.502600'
const mapLon = '13.733700'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Engelhartszell_-_Stift_Engelszell.jpg/1280px-Engelhartszell_-_Stift_Engelszell.jpg'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Engelhartszell_-_Stift_Engelszell.jpg'

setRelationAssets({
  fetch: async request => new URL(request.url).pathname.endsWith('/at-engelhartszell.json')
    ? new Response(JSON.stringify(relationShard), { headers: { 'content-type': 'application/json' } })
    : new Response('Not found', { status:404 })
})

test('Engelhartszell is an independent global town destination in Upper Austria', () => {
  assert.ok(destination)
  assert.equal(registry.destinations.filter(item => item.id === 'at-engelhartszell' || item.route === slug).length, 1)
  assert.equal(destination.type, 'city')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/engelhartszell.js')
  assert.deepEqual(destination.coordinates, { lat:48.505735, lon:13.733079 })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(region && region.destination_ids.includes('at-engelhartszell'))
  assert.equal(relationShard.destination_id, 'at-engelhartszell')
  assert.ok(photo)
  assert.equal(photo.author, 'Wolfgang Sauber')
  assert.equal(photo.license, 'CC BY-SA 4.0')
  assert.equal(photo.licenseUrl, 'https://creativecommons.org/licenses/by-sa/4.0/')
  assert.equal(photo.src, photoSrc)
})

test('All seven Engelhartszell pages satisfy localized SSR, map, photo, sitemap and discovery contracts', async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params:{lang} })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale:lang,slug,name:'Engelhartszell',
      lat:'48.505735',lon:'13.733079',mapLat,mapLon,
      entityType:'City',storyMinLength:700,storyMaxLength:800
    }), [], lang + ' shared page contract')
    assert.ok(html.includes('country=AT&amp;lat=' + mapLat + '&amp;lon=' + mapLon + '&amp;zoom=15&amp;lang=' + lang), lang + ' map deep link')
    assert.ok(html.includes(photoSrc) && html.includes('Wolfgang Sauber') && html.includes('CC BY-SA 4.0'), lang + ' hero photo attribution')
    assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), lang + ' Commons and license links')
    assert.ok(html.includes('href="/' + lang + '/places/austria"'), lang + ' country breadcrumb')
    assert.ok(html.includes('href="/' + lang + '/places/austria/upper-austria"'), lang + ' regional breadcrumb')
    assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug), lang + ' sitemap entry')
    assert.equal(relationShard.locales[lang]?.length, 8, lang + ' has eight nearest destinations')
    const rendered = await onRequest({
      request:new Request('https://europe-explorer.org/' + lang + slug),
      next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})
    })
    const finalHtml = await rendered.text()
    assert.match(finalHtml,/id="destination-discovery"/,lang + ' global nearest-eight section')
    assert.doesNotMatch(finalHtml,/<section class="landmarks"/,lang + ' no artificial child landmark cluster')
    for (const peer of relationShard.locales[lang]) assert.ok(finalHtml.includes('href="/' + lang + peer.route + '"'),lang + ' nearest destination ' + peer.id)
  }
})
