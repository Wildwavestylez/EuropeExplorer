import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/vimperk.js'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Vimperk renders complete localized SSR pages with verified castle photography', async () => {
  for (const locale of locales) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('<html lang="' + locale + '">'), 'localized document language for ' + locale)
    assert.ok(html.includes('https://europe-explorer.org/' + locale + '/places/czechia/vimperk'), 'canonical route for ' + locale)
    assert.ok(html.includes('hreflang="x-default"'), 'x-default alternate for ' + locale)
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'), 'indexable robots metadata for ' + locale)
    assert.ok(html.includes('1280px-Vimperk%2C_z%C3%A1mek_z_Pivovarsk%C3%BDch_teras.jpg'), 'Commons castle image for ' + locale)
    assert.ok(html.includes('og:image:secure_url'), 'secure Open Graph image URL for ' + locale)
    assert.ok(html.includes('Palickap'), 'photographer attribution for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license for ' + locale)
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), 'license URL for ' + locale)
    assert.match(html, /<img[^>]+alt="[^"]+"/, 'localized landmark image alt for ' + locale)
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
    assert.equal(mapUrl.searchParams.get('lat'), '49.05232')
    assert.equal(mapUrl.searchParams.get('lon'), '13.77316')
    assert.equal(mapUrl.searchParams.get('zoom'), '16')
    assert.equal(mapUrl.searchParams.get('lang'), locale)

    assert.ok(html.includes('href="/' + locale + '/places/czechia/south-bohemia"'), 'localized regional breadcrumb for ' + locale)
    const jsonMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(jsonMatch, 'JSON-LD for ' + locale)
    const structured = JSON.parse(jsonMatch[1])
    const breadcrumb = structured.find(item => item['@type'] === 'BreadcrumbList')
    assert.ok(breadcrumb, 'BreadcrumbList for ' + locale)
    assert.equal(breadcrumb.itemListElement[1].name, locale === 'cs' ? 'Jižní Čechy' : locale === 'de' ? 'Südböhmen' : locale === 'en' ? 'South Bohemia' : locale === 'es' ? 'Bohemia del Sur' : locale === 'fr' ? 'Bohême du Sud' : locale === 'it' ? 'Boemia meridionale' : 'Zuid-Bohemen')
  }
})

test('Vimperk rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
