// Focused city-specific checks; shared SSR requirements live in destination-page-contract.mjs.
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/austria/ansfelden.js')

test('Ansfelden page links to Anton Bruckner and renders a localized map deep link in all seven languages', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Ansfelden returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('https://www.ansfelden.at/freizeit-sport-und-kultur/anton-bruckner'), 'official Anton Bruckner link exists for ' + locale)
    assert.ok(html.includes('Anton-Bruckner-Geburtshaus'), 'birthplace image metadata is present for ' + locale)
    assert.ok(html.includes('lat=48.209443') && html.includes('lon=14.291004'), 'map deep link points to the Bruckner birthplace for ' + locale)
    const marker = '<p class="story-text">'
    const start = html.indexOf(marker)
    const end = html.indexOf('</p>', start + marker.length)
    assert.ok(start >= 0 && end > start, 'editorial story is rendered for ' + locale)
    const story = html.slice(start + marker.length, end)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
  }
})
