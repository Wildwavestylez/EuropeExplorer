import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regions from '../../data/geography/regions.json' assert { type: 'json' }
import relations from '../../data/geography/relations/cz-odry.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import { onRequestGet } from '../../functions/[lang]/places/czechia/odry.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/odry'
const imageUrl = 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Odry%2C_n%C3%A1m%C4%9Bst%C3%AD%2C_v%C3%BDchod.jpg'

function storyText(html) {
  const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
  assert.ok(match, 'editorial story is rendered')
  return match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Odry is an independent city destination in the existing North Moravia and Silesia region', () => {
  const item = registry.destinations.find(entry => entry.id === 'cz-odry')
  const region = regions.regions.find(entry => entry.id === 'cz-north-moravia-silesia')
  assert.ok(item)
  assert.equal(item.type, 'city')
  assert.equal(item.parent_id, null)
  assert.deepEqual(item.coordinates, { lat: 49.6625, lon: 17.83083 })
  assert.equal(item.route, slug)
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  assert.ok(region.destination_ids.includes('cz-odry'))
})

test('Odry editorial stories meet the 700–800 character target in all seven locales', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const story = storyText(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('view=map&country=CZ&lat=49.6625&lon=17.83083&zoom=17&lang=' + locale))
    assert.ok(html.includes('hreflang="x-default"'))
    assert.ok(html.includes('"@type":"City"'))
  }
})

test('Odry uses a credited, licensed photograph of its historic Masaryk Square', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes(imageUrl))
  assert.ok(html.includes('Palickap'))
  assert.ok(html.includes('CC BY 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by/3.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Odry,_n%C3%A1m%C4%9Bst%C3%AD,_v%C3%BDchod.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="4000" height="3000" alt=/)
  assert.match(html, /\.hero-photo\{display:block;width:100%;height:auto;object-fit:contain/)
})

test('Odry participates in the automatic Europe-wide nearest-eight network', async () => {
  for (const locale of locales) {
    assert.equal(relations.locales[locale].length, 8, locale)
    assert.equal(new Set(relations.locales[locale].map(item => item.id)).size, 8, locale)
    const html = await destinationDiscoveryHtml(locale, 'cz-odry')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
  }
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale + ': sitemap URL')
})
