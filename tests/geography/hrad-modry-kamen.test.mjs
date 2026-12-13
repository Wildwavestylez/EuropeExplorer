import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/hrad-modry-kamen.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const ID = 'sk-hrad-modry-kamen'
const SLUG = '/places/slovakia/hrad-modry-kamen'
const LAT = '48.243690'
const LON = '19.333280'
const PHOTO_PAGE = 'https://commons.wikimedia.org/wiki/File:Modr%C3%BD_Kame%C5%88_-_hrad.jpg'
const PHOTO_SRC = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Modr%C3%BD_Kame%C5%88_-_hrad.jpg/1280px-Modr%C3%BD_Kame%C5%88_-_hrad.jpg'
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const destination = registry.destinations.find(item => item.id === ID)

test('Modrý Kameň Castle is a standalone global landmark without an invented city parent', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.route, SLUG)
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/hrad-modry-kamen.js')
  assert.deepEqual(destination.coordinates, { lat: Number(LAT), lon: Number(LON) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Modrý Kameň Castle pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug: SLUG, name: destination.localized_names[locale],
      lat: LAT, lon: LON, entityType: 'TouristAttraction'
    }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + LAT + '&lon=' + LON + '&zoom=17&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(PHOTO_PAGE) && html.includes(PHOTO_SRC), locale + ': verified Wikimedia Commons photo')
    assert.ok(html.includes('Ladislav Luppa') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":48.24369,"longitude":19.33328'), locale + ': structured coordinates')
    assert.ok(html.includes('twitter:image:alt'), locale + ': localized social image alt')
    assert.ok(html.includes('href="/' + locale + '/places/slovakia"'), locale + ': country breadcrumb')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Modrý Kameň is included in the Europe-wide nearest-eight network in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, ID)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.ok(html.includes('href="/' + locale + '/places/slovakia/velky-krtis"'), locale + ': nearest nearby city is linked')
  }
})

test('Modrý Kameň Castle is indexed in all seven sitemap locales exactly once', () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + SLUG
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
