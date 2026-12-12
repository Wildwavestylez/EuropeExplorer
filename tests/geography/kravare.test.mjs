import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from '../../data/geography/relations/cz-kravare.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/kravare.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/kravare'
const lat = '49.9325'
const lon = '18.004166667'
const imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Krava%C5%99e%2C_z%C3%A1mek%2C_n%C3%A1dvo%C5%99%C3%AD_%281%29.jpg'

test('Kravaře is an independent city destination in the existing North Moravia and Silesia region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-kravare')
  const region = regions.regions.find(entry => entry.id === 'cz-north-moravia-silesia')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.parent_id, null)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.ok(region.destination_ids.includes('cz-kravare'))
})

test('Kravaře renders the complete localized destination contract in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale))
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'))
    assert.ok(html.includes('"latitude":49.9325,"longitude":18.004166667'), locale + ': structured coordinates')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name: 'Kravaře', lat, lon }), [], locale)
  }
})

test('Kravaře uses the verified, credited château courtyard photograph', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes(imageUrl))
  assert.ok(html.includes('Palickap'))
  assert.ok(html.includes('CC BY 4.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/4.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Krava%C5%99e,_z%C3%A1mek,_n%C3%A1dvo%C5%99%C3%AD_(1).jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="4896" height="3672" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Kravaře participates in the automatic Europe-wide nearest-eight network', async () => {
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale)
    assert.equal(new Set(relations.locales[locale].map(item => item.id)).size, 8, locale)
    const html = await destinationDiscoveryHtml(locale, 'cz-kravare')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap URL')
})
