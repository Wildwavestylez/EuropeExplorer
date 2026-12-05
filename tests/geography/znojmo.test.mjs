import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/znojmo.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Znojmo renders seven localized landing pages with its licensed castle panorama', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '"'), locale + ': localized HTML')
    assert.ok(html.includes('Znojmo_castle.jpg'), locale + ': representative panorama')
    assert.ok(html.includes('Photo: Michal Maňas'), locale + ': author credit')
    assert.ok(html.includes('CC BY 2.5'), locale + ': image license')
    assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Znojmo_castle.jpg'), locale + ': original file page')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('/' + locale + '/places/czechia/south-moravia'), locale + ': South Moravia breadcrumb')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
    assert.ok(html.indexOf('class="map-support"') < html.indexOf('class="cta"'), locale + ': map support precedes CTA')
    assert.ok(html.indexOf('class="cta"') < html.indexOf('class="photo-wrap"'), locale + ': CTA precedes photograph')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': editorial story is present')
    const plain = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(plain.length >= 700 && plain.length <= 800, locale + ': story length ' + plain.length)
  }
})

test('Znojmo is registered in South Moravia and has seven sitemap URLs', () => {
  const destination = registry.destinations.find(item => item.id === 'cz-znojmo')
  assert.ok(destination)
  assert.equal(destination.route, '/places/czechia/znojmo')
  assert.deepEqual(destination.coordinates, { lat: 48.8555, lon: 16.0488 })
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  const region = regions.regions.find(item => item.id === 'cz-south-moravia')
  assert.ok(region.destination_ids.includes('cz-znojmo'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/znojmo'), locale + ': sitemap entry')
  }
})
