import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/veseli-nad-luznici.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Veselí nad Lužnicí renders its seven-locale landing page and discovery contract', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language')
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/veseli-nad-luznici'), 'canonical URL')
    assert.ok(html.includes('hreflang="' + locale + '"') && html.includes('hreflang="x-default"'), 'localized alternates')
    assert.ok(html.includes('Vesel%C3%AD_nad_Lu%C5%BEnic%C3%AD%2C_T._G._Masaryka_Square_No110%2B111'), 'Veselí nad Lužnicí landmark hero photo')
    assert.ok(html.includes('Czeva') && html.includes('CC BY-SA 4.0'), 'photo attribution and license')
    assert.ok(html.includes('width="960" height="1440"'), 'hero image preserves portrait source ratio')
    assert.ok(html.includes('og:image:height" content="1440"'), 'Open Graph dimensions match source')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), 'license URL')
    assert.ok(html.includes('1259') && html.includes('Weis'), 'town history is represented')
    assert.ok(html.includes('Mezimostí'), 'two historic settlements are represented')
    assert.ok(html.includes('1493'), 'historic bell fact')
    assert.ok(html.includes('og:image:secure_url') && html.includes('twitter:image:alt'), 'social image metadata')
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, 'one primary CTA')
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'editorial story is rendered')
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 1300, locale + ' story length is ' + story.length)
    const mapLink = html.match(/<a class="cta" href="([^"]+)"/)
    assert.ok(mapLink, 'map CTA')
    const mapUrl = new URL(mapLink[1], 'https://europe-explorer.org')
    assert.equal(mapUrl.searchParams.get('view'), 'map')
    assert.equal(mapUrl.searchParams.get('country'), 'CZ')
    assert.equal(mapUrl.searchParams.get('lat'), '49.1874')
    assert.equal(mapUrl.searchParams.get('lon'), '14.6990')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)
    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), 'South Bohemia breadcrumb')
    assert.ok(html.includes('id="destination-discovery"'), 'generated global nearest-eight section')
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'eight nearest destinations')
    const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>'))
    assert.ok(hero.indexOf('class="cta"') >= 0 && hero.indexOf('class="cta"') < hero.indexOf('class="photo-wrap"'), 'CTA precedes hero photo on mobile')
  }
})

test('Veselí nad Lužnicí rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
