import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import regions from '../../data/geography/regions.json' with { type: 'json' }
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }
import relationShard from '../../data/geography/relations/at-andorf.json' with { type: 'json' }
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'

const route = await import('../../functions/[lang]/places/austria/andorf.js')
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === 'at-andorf')
const region = regions.regions.find(item => item.id === 'at-upper-austria')
const photo = photos.photos?.['at-andorf']
const slug = '/places/austria/andorf'
const mapLat = '48.371525'
const mapLon = '13.577788'
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Andorf_-_Pfarrkirche.JPG/1280px-Andorf_-_Pfarrkirche.JPG'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Andorf_-_Pfarrkirche.JPG'

setRelationAssets({
  fetch: async request => new URL(request.url).pathname.endsWith('/at-andorf.json')
    ? new Response(JSON.stringify(relationShard), { headers: { 'content-type': 'application/json' } })
    : new Response('Not found', { status:404 })
})

test('Andorf is an independent global town destination in Upper Austria', () => {
  assert.ok(destination)
  assert.equal(registry.destinations.filter(item => item.id === 'at-andorf' || item.route === slug).length, 1)
  assert.equal(destination.type, 'city')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/andorf.js')
  assert.deepEqual(destination.coordinates, { lat:48.371525, lon:13.577788 })
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.ok(region && region.destination_ids.includes('at-andorf'))
  assert.equal(relationShard.destination_id, 'at-andorf')
  assert.ok(photo)
  assert.equal(photo.author, 'C.Stadler/Bwag')
  assert.equal(photo.license, 'CC BY-SA 3.0 AT')
  assert.equal(photo.licenseUrl, 'https://creativecommons.org/licenses/by-sa/3.0/at/')
  assert.equal(photo.src, photoSrc)
})

test('All seven Andorf pages satisfy localized SSR, map, photo, sitemap and discovery contracts', async () => {
  for (const lang of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params:{lang} })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale:lang,slug,name:'Andorf',
      lat:'48.371525',lon:'13.577788',mapLat,mapLon,
      entityType:'City',storyMinLength:700,storyMaxLength:800
    }), [], lang + ' shared page contract')
    assert.ok(html.includes('country=AT&amp;lat=' + mapLat + '&amp;lon=' + mapLon + '&amp;zoom=16&amp;lang=' + lang), lang + ' map deep link')
    assert.ok(html.includes(photoSrc) && html.includes('C.Stadler/Bwag') && html.includes('CC BY-SA 3.0 AT'), lang + ' hero photo attribution')
    assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/licenses/by-sa/3.0/at/'), lang + ' Commons and license links')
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
