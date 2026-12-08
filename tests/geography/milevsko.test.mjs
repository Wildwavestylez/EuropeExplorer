import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/milevsko.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Milevsko renders its focused seven-locale landing page contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language for ' + locale)
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/milevsko'), 'canonical route for ' + locale)
    assert.ok(html.includes('hreflang="' + locale + '"'), 'localized alternate for ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'x-default alternate for ' + locale)
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'), 'indexable robots metadata for ' + locale)
    assert.ok(html.includes('Milevsko-kl%C3%A1%C5%A1ter2009b.jpg'), 'Commons Freedom Square and church photo for ' + locale)
    assert.ok(html.includes('Ben Skála'), 'photographer attribution for ' + locale)
    assert.ok(html.includes('CC BY-SA 3.0'), 'photo license for ' + locale)
    assert.ok(html.includes('width="1280" height="932"'), 'hero image preserves its natural landscape ratio for ' + locale)
    assert.ok(html.includes('og:image:height" content="932"'), 'Open Graph image dimensions match the source for ' + locale)
    assert.ok(html.includes('1187'), 'the monastery foundation is represented for ' + locale)
    assert.ok(html.includes('1862'), 'the carnival tradition is included for ' + locale)
    assert.ok(html.includes('Jarlochovo Milevsko'), 'Jarloch’s historical association is included in structured data for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), 'license URL for ' + locale)
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'), 'social image metadata for ' + locale)
    assert.match(html, /<img[^>]+alt="[^"]+"/, 'localized image alt for ' + locale)
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'one H1 for ' + locale)
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA for ' + locale)
    const match = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(match, 'editorial story for ' + locale)
    const story = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 1300, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA link for ' + locale)
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '49.450300')
    assert.equal(mapUrl.searchParams.get('lon'), '14.359322')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), 'regional breadcrumb for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'generated nearest-destination section is loaded from the committed Milevsko relation shard for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations for ' + locale)
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes hero photo for mobile layout ' + locale)
  }
})

test('Milevsko rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})