import { onRequestGet } from '../../seo-pages/places/germany/donaueschingen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('Donaueschingen Danube spring, palace photo attribution and history render in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, /Donaueschingen-Schloss-2003-gje/)
    assert.match(html, /Gerd Eichmann/)
    assert.match(html, /CC BY-SA 4\.0/)
    assert.match(html, /Donauquelle|Danube spring|fuente del Danubio|source du Danube|sorgente del Danubio|Donaubron/)
    assert.match(html, /Fürstenberg|Fuerstenberg/)
    assert.match(html, /view=map/)
    const story = html.match(/<section class="story"[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, 'editorial story exists')
    const decoded = story.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(decoded.length >= 700 && decoded.length <= 800, `story length for ${locale}: ${decoded.length}`)
  }
})
