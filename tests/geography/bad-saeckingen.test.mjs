import { onRequestGet } from '../../seo-pages/places/germany/bad-saeckingen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('Bad Säckingen localized landing page, story lengths, map deep link and photo attribution render in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, /Bad Säckingen/)
    assert.match(html, /Fridolinsmünster/)
    assert.match(html, /1785/)
    assert.match(html, /view=map&amp;country=DE&amp;lang=/)
    assert.match(html, /rel="canonical"/)
    assert.match(html, /hreflang="nl"/)
    assert.match(html, /Bad_S%C3%A4ckingen_Fridolinsm%C3%BCnster_mit_Grenzfluss\.JPG/)
    assert.match(html, /Memorino/)
    assert.match(html, /CC BY-SA 3\.0/)
    const story = html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, 'editorial story is server-rendered')
    assert.ok(story.length >= 700 && story.length <= 800, `story length for ${locale}: ${story.length}`)
  }
})
