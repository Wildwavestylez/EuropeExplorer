import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import(new URL('../../functions/[lang]/places/austria/zeltweg.js', import.meta.url))
const decode = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')

test('Zeltweg has seven complete localized SSR pages, verified heritage photography and the correct map focus', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds')
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), locale + ' document language')
    assert.ok(html.includes('Zeltweg'), locale + ' destination name')
    assert.ok(html.includes('Schloss_Farrach.JPG'), locale + ' representative hero photo')
    assert.ok(html.includes('Guschi') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and license')
    assert.ok(html.includes('lat=47.18760') && html.includes('lon=14.75163') && html.includes('zoom=16'), locale + ' map deep link focuses the town centre')
    const start = html.indexOf('<p class="story-text">')
    const end = html.indexOf('</p>', start)
    assert.ok(start >= 0 && end > start, locale + ' editorial story is rendered')
    const story = decode(html.slice(start + '<p class="story-text">'.length, end))
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('href="/' + locale + '/places/austria/spielberg"'), locale + ' nearest-eight discovery includes nearby Spielberg')
  }
})

test('Zeltweg is registered as a global city and included once in all seven sitemap locales', () => {
  const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
  const destination = registry.destinations.find(item => item.id === 'at-zeltweg')
  assert.ok(destination, 'Zeltweg registry record exists')
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.publication_status, 'source_implemented')
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = '<loc>https://europe-explorer.org/' + locale + '/places/austria/zeltweg</loc>'
    assert.ok(sitemap.includes(url), locale + ' sitemap URL exists')
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL appears once')
  }
})
