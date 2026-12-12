import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import regionRegistry from '../../data/geography/regions.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/czechia/moravske-budejovice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const slug = '/places/czechia/moravske-budejovice'

test('Moravské Budějovice is registered with its verified town-centre coordinates and Vysočina region', () => {
  const item = registry.destinations.find(destination => destination.id === 'cz-moravske-budejovice')
  assert.ok(item)
  assert.equal(item.name, 'Moravské Budějovice')
  assert.equal(item.route, slug)
  assert.deepEqual(item.coordinates, { lat: 49.05209, lon: 15.80864 })
  assert.equal(item.publication_status, 'source_implemented')
  assert.equal(item.deployment_verified, false)
  assert.deepEqual(item.supported_languages, locales)
  const region = regionRegistry.regions.find(entry => entry.id === 'cz-vysocina')
  assert.ok(region)
  assert.ok(region.destination_ids.includes('cz-moravske-budejovice'))
})

test('Moravské Budějovice renders localized stories and eight global discovery cards', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('lat=49.0522&lon=15.8090&zoom=16&lang=' + locale), locale)
    const start = html.indexOf('<section class="story"')
    const storyStart = html.indexOf('<p>', start) + 3
    const storyEnd = html.indexOf('</p>', storyStart)
    const story = html.slice(storyStart, storyEnd)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ': story length ' + story.length)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, locale)
    assert.ok(html.indexOf('class="cta"') < html.indexOf('<figure class="photo-wrap">'), locale + ': map CTA must precede hero photo')
  }
})

test('Moravské Budějovice uses the verified château photograph with full attribution', async () => {
  const html = await (await onRequestGet({ params: { lang: 'cs' } })).text()
  assert.ok(html.includes('Jan Polák'))
  assert.ok(html.includes('CC BY-SA 3.0'))
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'))
  assert.ok(html.includes('https://commons.wikimedia.org/wiki/File:Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg'))
  assert.ok(html.includes('https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg/1280px-Moravsk%C3%A9_Bud%C4%9Bjovice%2C_z%C3%A1mek.jpg'))
  assert.match(html, /class="hero-photo"[^>]+width="1280" height="853" alt=/)
})

test('Moravské Budějovice is included in all seven localized sitemap entries', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of locales) assert.ok(sitemap.includes('https://europe-explorer.org/' + locale + slug), locale)
})
