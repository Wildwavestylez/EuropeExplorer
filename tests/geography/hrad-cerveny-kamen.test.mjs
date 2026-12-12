import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/cerveny-kamen.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/slovakia/cerveny-kamen'
const lat = '48.391944'
const lon = '17.335'
const mapLon = '17.335000'
const photo = 'https://commons.wikimedia.org/wiki/File:%C4%8Cerven%C3%BD_Kame%C5%88.JPG'

test('Hrad Červený Kameň is an independent global landmark with no town parent', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-cerveny-kamen' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Hrad Červený Kameň')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/cerveny-kamen.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Červený Kameň landmark pages satisfy localized SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Hrad Červený Kameň', lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + mapLon + '&zoom=16&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Commons file source')
    assert.ok(html.includes('Feťour') && html.includes('Public domain'), locale + ': photo author and licence')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/Template:PD-self'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":48.391944,"longitude":17.335'), locale + ': structured coordinates')
    assert.ok(html.includes('/' + locale + '/places/slovakia/bratislava-region'), locale + ': regional breadcrumb without town parent')
    assert.ok(html.includes('Tencalla'), locale + ': architectural history')
    const match = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(match, locale + ': editorial story')
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    const heroStart = html.indexOf('<section class="hero"')
    const heroEnd = html.indexOf('</section>', heroStart)
    const hero = html.slice(heroStart, heroEnd)
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), locale + ': CTA before hero image')
  }
})

test('Červený Kameň landmark participates in Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'sk-cerveny-kamen')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Červený Kameň landmark is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
