import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/susice.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

function decode(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Sušice renders complete localized SSR pages with verified landmark attribution', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()

    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language for ' + locale)
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/susice'), 'canonical route for ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'x-default alternate for ' + locale)
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'), 'indexable robots metadata for ' + locale)
    assert.ok(html.includes('Special:FilePath/And%C4%9Bl%C3%AD%C4%8Dek_SU%C5%A0ICE.JPG?width=1280'), 'Commons image for ' + locale)
    assert.ok(html.includes('David Sedlecký'), 'photographer attribution for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'license URL for ' + locale)
    assert.ok(html.includes('Kaple') || html.includes('Chapel') || html.includes('Kapelle') || html.includes('capilla') || html.includes('chapelle') || html.includes('cappella'), 'landmark image alt is present for ' + locale)
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'one H1 for ' + locale)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA for ' + locale)

    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story for ' + locale)
    const story = decode(match[1])
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)

    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA link for ' + locale)
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '49.23127')
    assert.equal(mapUrl.searchParams.get('lon'), '13.51978')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
  }
})

test('Sušice rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
