import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from '../../data/geography/relations/cz-stramberk.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/stramberk.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/stramberk'
const lat = '49.591325'
const lon = '18.1185847'
const imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/7/78/%C5%A0tramberk_%28CZE%29_-_general_view_of_the_town.jpg'

function storyText(html) {
  const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
  assert.ok(match, 'editorial story is rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Štramberk is an independent city destination without a small-municipality parent page', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-stramberk')
  const region = regions.regions.find(entry => entry.id === 'cz-north-moravia-silesia')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.parent_id, null)
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(item.supported_languages, locales)
  assert.ok(region.destination_ids.includes('cz-stramberk'))
})

test('Štramberk renders seven localized pages with 700–800 character stories and valid map deep links', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const story = storyText(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length ' + story.length)
    assert.ok(html.includes('view=map&country=CZ&lat=' + lat + '&lon=' + lon + '&zoom=16&lang=' + locale), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/north-moravia-silesia"'), locale)
    assert.ok(html.includes('"latitude":49.591325,"longitude":18.1185847'), locale)
    assert.ok(html.includes('"@type":"City"'), locale)
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    for (const alternate of locales) assert.ok(html.includes('hreflang="' + alternate + '"'), locale + ': alternate ' + alternate)
    assert.deepEqual(inspectDestinationHtml(html, {
      locale, slug, name: 'Štramberk', lat, lon, entityType: 'City'
    }), [], locale)
  }
})

test('Štramberk uses the verified, credited and licensed town panorama', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes(imageUrl))
  assert.ok(html.includes('David Paloch (Caroig)'))
  assert.ok(html.includes('CC BY-SA 2.5'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/2.5/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:%C5%A0tramberk_%28CZE%29_-_general_view_of_the_town.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="960" alt=/)
  assert.match(html, /\\.hero-photo\\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Štramberk participates in the automatic Europe-wide nearest-eight network', async () => {
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale)
    assert.equal(new Set(relations.locales[locale].map(item => item.id)).size, 8, locale)
    const html = await destinationDiscoveryHtml(locale, 'cz-stramberk')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap URL')
})
