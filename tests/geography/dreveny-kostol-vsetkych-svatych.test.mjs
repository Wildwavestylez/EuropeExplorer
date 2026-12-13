import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/dreveny-kostol-vsetkych-svatych.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/slovakia/dreveny-kostol-vsetkych-svatych'
const lat = '49.3366667'
const lon = '19.5591667'
const photo = 'https://commons.wikimedia.org/wiki/File:Wooden_Church,_Tvrdo%C5%A1%C3%ADn.jpg'

test('Tvrdošín All Saints wooden church is an independent global landmark', () => {
  const matches = registry.destinations.filter(item => item.id === 'sk-dreveny-kostol-vsetkych-svatych' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Dřevěný kostel Všech svatých')
  assert.equal(destination.type, 'landmark')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.source_file, 'functions/[lang]/places/slovakia/dreveny-kostol-vsetkych-svatych.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven localized pages satisfy SSR, SEO, map and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Dřevěný kostel Všech svatých', lat, lon, entityType: 'TouristAttraction' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat=' + lat + '&lon=' + lon + '&zoom=17&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Commons file source')
    assert.ok(html.includes('János Korom Dr.') && html.includes('CC BY-SA 2.0'), locale + ': photo author and licence')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/2.0/'), locale + ': licence URL')
    assert.ok(html.includes('"latitude":49.3366667,"longitude":19.5591667'), locale + ': structured coordinates')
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

test('The church participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'sk-dreveny-kostol-vsetkych-svatych')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('The church is present in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = 'https://europe-explorer.org/' + locale + slug
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'), locale)
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
