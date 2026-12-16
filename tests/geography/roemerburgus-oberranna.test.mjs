import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }
import localShard from '../../data/geography/local-relations/at-roemerburgus-oberranna.json' with { type: 'json' }
import globalParentShard from '../../data/geography/relations/at-engelhartszell.json' with { type: 'json' }
import { buildLocalLandmarkRelations } from '../../scripts/geography/generate-local-relations.mjs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { readFileSync } from 'node:fs'

const locales = ['cs','de','en','es','fr','it','nl']
const id = 'at-roemerburgus-oberranna'
const slug = '/places/austria/roemerburgus-oberranna'
const parentSlug = '/places/austria/engelhartszell'
const parentId = 'at-engelhartszell'
const coordinates = { lat:48.471383, lon:13.773750 }
const photoSrc = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg/1280px-Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg'
const photoPage = 'https://commons.wikimedia.org/wiki/File:Burgus_Oberranna_Pr%C3%A4sentation_Schutzbau_2018.jpg'
const destination = registry.destinations.find(item => item.id === id)
const parent = registry.destinations.find(item => item.id === parentId)
const photo = photos.photos?.[id]
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const landmarkRoute = await import('../../functions/[lang]/places/austria/roemerburgus-oberranna.js')
const parentRoute = await import('../../functions/[lang]/places/austria/engelhartszell.js')

setRelationAssets({
  fetch: async request => new URL(request.url).pathname.endsWith('/at-engelhartszell.json')
    ? new Response(JSON.stringify(globalParentShard), { headers:{'content-type':'application/json'} })
    : new Response('Not found', { status:404 })
})

test('Römerburgus is a local UNESCO landmark belonging to Engelhartszell, not a global city destination', () => {
  assert.ok(destination)
  assert.ok(parent)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.significance_tier, 'tier_1')
  assert.equal(destination.record_status, 'active')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.equal(destination.route, slug)
  assert.equal(destination.source_file, 'functions/[lang]/places/austria/roemerburgus-oberranna.js')
  assert.deepEqual(destination.coordinates, coordinates)
  assert.equal(destination.parent_id, parentId)
  assert.equal(destination.discovery_scope, 'local_cluster')
  assert.equal(destination.local_discovery_mode, 'nearest_eight')
  assert.equal(destination.local_discovery_group, 'landmarks')
  assert.deepEqual(destination.supported_languages, locales)
  assert.equal(parent.type, 'city')
  assert.equal(parent.discovery_scope, 'global')
  assert.equal(localShard.destination_id, id)
  for (const lang of locales) assert.deepEqual(localShard.locales[lang], [], lang + ' has no other Engelhartszell landmark peers yet')
  const generated = buildLocalLandmarkRelations(registry)
  assert.deepEqual(Object.keys(generated.relations[id]).sort(), [...locales].sort())
  assert.ok(photo)
  assert.equal(photo.author, 'Veleius')
  assert.equal(photo.license, 'CC0 1.0')
  assert.equal(photo.licenseUrl, 'https://creativecommons.org/publicdomain/zero/1.0/')
  assert.equal(photo.src, photoSrc)
  for (const lang of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + lang + slug), lang + ' sitemap entry')
})

test('All seven localized landmark pages render their own map, UNESCO context, parent link and local discovery', async () => {
  for (const lang of locales) {
    const response = await landmarkRoute.onRequestGet({ params:{lang} })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ' locale')
    assert.ok(html.includes('<link rel="canonical" href="https://europe-explorer.org/' + lang + slug + '">'), lang + ' canonical')
    assert.ok(html.includes('hreflang="x-default"'), lang + ' x-default')
    assert.ok(html.includes('href="/' + lang + '/places/austria/upper-austria"'), lang + ' region breadcrumb')
    assert.ok(html.includes('href="/' + lang + parentSlug + '"'), lang + ' parent breadcrumb and return link')
    assert.ok(html.includes('view=map') && html.includes('country=AT'), lang + ' map deep link')
    assert.ok(html.includes('lat=48.471383&') && html.includes('lon=13.773750&') && html.includes('zoom=17'), lang + ' precise map coordinates')
    assert.ok(html.includes('id="destination-local-landmarks"'), lang + ' local landmark discovery')
    assert.ok(html.includes('Frontiers of the Roman Empire – The Danube Limes (Western Segment)'), lang + ' UNESCO property context')
    assert.ok(html.includes(photoSrc) && html.includes('Veleius') && html.includes('CC0 1.0'), lang + ' hero image attribution')
    assert.ok(html.includes(photoPage) && html.includes('https://creativecommons.org/publicdomain/zero/1.0/'), lang + ' Commons and CC0 links')
    const story = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1] || ''
    const decoded = story.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, lang + ' editorial story length ' + decoded.length)
    const rendered = await onRequest({
      request:new Request('https://europe-explorer.org/' + lang + slug),
      next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})
    })
    const finalHtml = await rendered.text()
    assert.doesNotMatch(finalHtml,/id="destination-discovery"/,lang + ' landmark excluded from global nearest-eight')
  }
})

test('Engelhartszell hub lists Römerburgus with its verified photo in every locale', async () => {
  for (const lang of locales) {
    const response = await parentRoute.onRequestGet({ params:{lang} })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    const rendered = await onRequest({
      request:new Request('https://europe-explorer.org/' + lang + parentSlug),
      next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})
    })
    const finalHtml = await rendered.text()
    assert.ok(finalHtml.includes('id="destination-local-landmarks"'), lang + ' parent landmark index')
    assert.ok(finalHtml.includes('href="/' + lang + slug + '"'), lang + ' Römerburgus card')
    assert.ok(finalHtml.includes(photoSrc) && finalHtml.includes('Veleius') && finalHtml.includes('CC0 1.0'), lang + ' parent card photo and attribution')
    assert.ok(finalHtml.indexOf('id="destination-local-landmarks"') < finalHtml.indexOf('id="destination-discovery"'), lang + ' landmark index precedes global city discovery')
  }
})
