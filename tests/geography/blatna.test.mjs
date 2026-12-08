import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/blatna.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Blatná renders its focused seven-locale landing page contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language for ' + locale)
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/blatna'), 'canonical route for ' + locale)
    assert.ok(html.includes('hreflang="' + locale + '"'), 'localized alternate for ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'x-default alternate for ' + locale)
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'), 'indexable robots metadata for ' + locale)
    assert.ok(html.includes('Z%C3%A1mek_Blatn%C3%A1_s_l%C3%A1vkou_p%C5%99es_vodn%C3%AD_p%C5%99%C3%ADkop.jpg'), 'Commons castle photograph for ' + locale)
    assert.ok(html.includes('Ludmila Zellner Rotbauerová'), 'photographer attribution for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license for ' + locale)
    assert.ok(html.includes('width="1280" height="721"'), 'hero image preserves its natural landscape ratio for ' + locale)
    assert.ok(html.includes('og:image:height" content="721"'), 'Open Graph image dimensions match the source for ' + locale)
    assert.ok(html.includes('1465'), 'the defining diplomatic journey is represented for ' + locale)
    assert.ok(html.includes('42'), 'the castle park area is included for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), 'license URL for ' + locale)
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'), 'social image metadata for ' + locale)
    assert.match(html, /<img[^>]+alt="[^"]+"/, 'localized image alt for ' + locale)
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'one H1 for ' + locale)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA for ' + locale)
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story for ' + locale)
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA link for ' + locale)
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '49.42472')
    assert.equal(mapUrl.searchParams.get('lon'), '13.88194')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), 'regional breadcrumb for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'generated nearest-destination section for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations for ' + locale)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes hero photo for mobile layout ' + locale)
  }
})

test('Blatná rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})