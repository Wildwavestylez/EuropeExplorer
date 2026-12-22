import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/reutlingen.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

for (const locale of locales) {
  test('Reutlingen SSR landing page contract: ' + locale, async () => {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200)
    const html = await response.text()
    assert.match(html, new RegExp('<html lang="' + locale + '"'))
    assert.match(html, /<title>[^<]+<\/title>/)
    assert.match(html, /<meta name="description" content="[^"]+"/)
    assert.match(html, /<link rel="canonical" href="https:\/\/europe-explorer\.org\//)
    assert.match(html, /hreflang="x-default"/)
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1)
    assert.equal((html.match(/class="cta"/g) || []).length, 1)
    assert.match(html, /view=map&country=DE&lang=/)
    assert.match(html, /class="hero-photo"[^>]+alt="[^"]+"/)
    assert.match(html, /Wikimedia Commons.*CC BY-SA 3\.0 Germany/)
    const story = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1]
    assert.ok(story, 'editorial story is present')
    assert.ok(story.length >= 700 && story.length <= 800, 'story length is ' + story.length)
    assert.match(html, /"@type":"BreadcrumbList"/)
    assert.match(html, /"@type":"City"/)
  })
}
