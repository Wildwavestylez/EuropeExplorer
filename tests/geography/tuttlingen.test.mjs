import { onRequestGet } from '../../seo-pages/places/germany/tuttlingen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('Tuttlingen localized landing page, story lengths, map deep link and image attribution render in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, /Tuttlingen/)
    assert.match(html, /Honberg/)
    assert.match(html, /Donautal/)
    assert.match(html, /view=map&amp;country=DE&amp;lang=/)
    assert.match(html, /rel="canonical"/)
    assert.match(html, /hreflang="nl"/)
    assert.match(html, /Tuttlingen_Honberg\.jpg/)
    assert.match(html, /CC BY-SA 3\.0/)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, 'editorial story is server-rendered')
    assert.ok(story.length >= 700 && story.length <= 800, `story length for ${locale}: ${story.length}`)
  }
})
