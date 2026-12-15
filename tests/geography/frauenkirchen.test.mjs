import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/austria/frauenkirchen.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const destination = registry.destinations.find(item => item.id === 'at-frauenkirchen')

test('Frauenkirchen is an independent global city destination', () => {
  assert.ok(destination)
  assert.equal(destination.type, 'city')
  assert.equal(destination.discovery_scope, 'global')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.route, '/places/austria/frauenkirchen')
  assert.deepEqual(destination.coordinates, { lat: 47.83605, lon: 16.92881 })
  assert.deepEqual(destination.supported_languages, locales)
})

test('Frauenkirchen renders seven localized pages with the correct basilica photo and map focus', async () => {
  for (const lang of locales) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + lang + '">'), lang + ' document language')
    assert.ok(html.includes('/' + lang + '/places/austria/frauenkirchen'), lang + ' canonical')
    assert.ok(html.includes('country=AT'), lang + ' country map deep link')
    assert.ok(html.includes('lat=47.836050') && html.includes('lon=16.928810') && html.includes('zoom=17'), lang + ' basilica and historic centre map focus')
    assert.ok(html.includes('Basilika_Frauenkirchen.JPG'), lang + ' representative basilica image')
    assert.ok(html.includes('C.Stadler/Bwag'), lang + ' image author')
    assert.ok(html.includes('CC BY-SA 3.0 AT'), lang + ' image license')
    assert.ok(html.includes('twitter:image:alt'), lang + ' social image alt')
    assert.ok(html.includes('"@type":"City"'), lang + ' City structured data')
    const start = html.indexOf('<p class="story-text">')
    const end = html.indexOf('</p>', start)
    assert.ok(start >= 0 && end > start, lang + ' editorial story')
    const story = html.slice(start + '<p class="story-text">'.length, end)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, lang + ' story length is ' + story.length)
  }
})

test('unsupported locales return 404', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
