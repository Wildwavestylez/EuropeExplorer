import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/batuv-kanal.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { readFileSync } from 'node:fs'

const slug = '/places/czechia/batuv-kanal'
const lat = '48.9539'
const lon = '17.37298'
const photo = 'https://commons.wikimedia.org/wiki/File:Plavebn%C3%AD_kan%C3%A1l,_Str%C3%A1%C5%BEnice_-_Vnorovy.jpg'

test('Baťa Canal is an independent global destination cluster, not a small-town child page', () => {
  const matches = registry.destinations.filter(item => item.id === 'cz-batuv-kanal' || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Baťův kanál')
  assert.equal(destination.type, 'destination_cluster')
  assert.equal(destination.significance_tier, 'tier_2')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.source_file, 'functions/[lang]/places/czechia/batuv-kanal.js')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
})

test('All seven Baťa Canal pages satisfy the localized destination contract', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Baťův kanál', lat, lon, entityType: 'Place' }), [], locale)
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=10&lang=' + locale), locale + ': map deep link')
    assert.ok(html.includes(photo), locale + ': Wikimedia Commons source')
    assert.ok(html.includes('Fry72') && html.includes('CC BY-SA 4.0'), locale + ': photo attribution and licence')
    assert.ok(html.includes('"latitude":48.9539,"longitude":17.37298'), locale + ': structured coordinates')
    assert.ok(html.includes('Vnorovy'), locale + ': waterway crossing story')
    const storyStart = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storyStart)
    const paragraphStart = html.indexOf('<p>', headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(storyStart >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ': editorial story')
    const story = html.slice(paragraphStart + 3, paragraphEnd)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    const heroStart = html.indexOf('<section class="hero"')
    const heroEnd = html.indexOf('</section>', heroStart)
    const hero = html.slice(heroStart, heroEnd)
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), locale + ': CTA precedes hero photo')
  }
})

test('Baťa Canal participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html = await destinationDiscoveryHtml(locale, 'cz-batuv-kanal')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
})

test('Baťa Canal is included in all seven sitemap locales', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({ params: { lang: 'pl' } })).status, 404)
})
