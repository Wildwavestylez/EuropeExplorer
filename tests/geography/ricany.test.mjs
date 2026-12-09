import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { onRequestGet } from '../../functions/[lang]/places/czechia/ricany.js'

const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')

test('Říčany renders a complete localized city story and credited Commons photograph', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Ricany_kostel_petra_a_pavla_od_jv.jpg'), locale + ': hero image')
    assert.ok(html.includes('Photo: Lukáš Kalista'), locale + ': image author')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('"@type":"City"'), locale + ': City schema')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb schema')
    assert.ok(html.includes('class="story"'), locale + ': editorial story')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': one primary CTA')
    const story = html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, locale + ': story paragraph')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
  }
})

test('Říčany has the correct map focus, Central Bohemia membership and seven sitemap routes', async () => {
  const response = await onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('lat=49.99184&lon=14.65559&zoom=16'))
  const destination = registry.destinations.find(item => item.id === 'cz-ricany')
  assert.ok(destination)
  assert.deepEqual(destination.coordinates, { lat: 49.99184, lon: 14.65559 })
  assert.equal(destination.route, '/places/czechia/ricany')
  const region = regions.regions.find(item => item.id === 'cz-central-bohemia')
  assert.ok(region.destination_ids.includes('cz-ricany'))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + '/places/czechia/ricany'), locale + ': sitemap entry')
  }
})
