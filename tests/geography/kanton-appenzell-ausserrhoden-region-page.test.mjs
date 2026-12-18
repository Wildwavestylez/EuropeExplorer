import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import regionRegistry from '../../data/geography/regions.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/switzerland/kanton-appenzell-ausserrhoden.js'

const REGION_ID = 'ch-kanton-appenzell-ausserrhoden'
const SLUG = '/places/switzerland/kanton-appenzell-ausserrhoden'
const SITE = 'https://europe-explorer.org'
const LANGUAGES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Appenzell Ausserrhoden region registry has the correct active canton record', () => {
  const region = regionRegistry.regions.find(item => item.id === REGION_ID)
  assert.ok(region, 'Appenzell Ausserrhoden region record exists')
  assert.equal(region.name, 'Kanton Appenzell Ausserrhoden')
  assert.equal(region.route, SLUG)
  assert.equal(region.source_file, 'seo-pages/places/switzerland/kanton-appenzell-ausserrhoden.js')
  assert.equal(region.type, 'administrative')
  assert.equal(region.record_status, 'active')
  assert.equal(region.publication_status, 'source_implemented')
  assert.deepEqual(region.supported_languages, LANGUAGES)
  assert.equal(region.destination_ids.length, 0)
  assert.deepEqual(region.map_scope.country_codes, ['CH'])
  assert.deepEqual(region.map_scope.bbox, [9.12, 47.23, 9.58, 47.52])
})

test('Appenzell Ausserrhoden server-renders localized SEO, map CTA, photo and structured data in all seven locales', async () => {
  const names = {
    cs: 'Kanton Appenzell Ausserrhoden',
    de: 'Kanton Appenzell Ausserrhoden',
    en: 'Canton of Appenzell Ausserrhoden',
    es: 'Cantón de Appenzell Ausserrhoden',
    fr: 'Canton d’Appenzell Rhodes-Extérieures',
    it: 'Canton Appenzello Esterno',
    nl: 'Kanton Appenzell Ausserrhoden'
  }
  for (const lang of LANGUAGES) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, lang + ': status')
    const html = await response.text()
    const canonical = SITE + '/' + lang + SLUG
    assert.match(html, new RegExp('<html lang="' + lang + '">'), lang + ': document language')
    assert.ok(html.includes('<title>') && html.includes('Europe Explorer</title>'), lang + ': SEO title')
    assert.ok(html.includes('<meta name="description"'), lang + ': meta description')
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), lang + ': canonical')
    assert.ok(html.includes('hreflang="' + lang + '"'), lang + ': localized hreflang')
    assert.ok(html.includes('property="og:title"') && html.includes('property="og:description"'), lang + ': Open Graph')
    assert.ok(html.includes('Blick_auf_Trogen_AR_(2010).jpg'), lang + ': representative image')
    assert.ok(html.includes('JoachimKohler-HB') && html.includes('CC BY-SA 4.0'), lang + ': photo attribution')
    assert.ok(html.includes('aria-label="Breadcrumb"'), lang + ': breadcrumb')
    assert.ok(html.includes('country=CH&amp;lat=47.37&amp;lon=9.35&amp;zoom=10&amp;lang=' + lang), lang + ': map deep link')
    assert.ok(html.includes('href="/' + lang + '/places/switzerland"'), lang + ': country guide link')
    assert.ok(html.includes('schema.org'), lang + ': structured data')
    assert.ok(html.includes('hreflang="x-default"'), lang + ': x-default hreflang')
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
    assert.ok(jsonLd, lang + ': JSON-LD script exists')
    const structured = JSON.parse(jsonLd[1])
    assert.equal(structured[0]['@type'], 'AdministrativeArea', lang + ': region schema type')
    assert.equal(structured[0].name, names[lang], lang + ': localized region name')
    assert.equal(structured[1]['@type'], 'BreadcrumbList', lang + ': breadcrumb schema')
    assert.equal(structured[1].itemListElement[1].item, canonical, lang + ': breadcrumb canonical')
    assert.equal((html.match(/<h1\\b/g) || []).length, 1, lang + ': one H1')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, lang + ': one primary map CTA')
    assert.ok(html.indexOf('class="hero-action"') < html.indexOf('<figure class="hero-photo">'), lang + ': CTA before hero image')
  }
})

test('Appenzell Ausserrhoden rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pt' } })
  assert.equal(response.status, 404)
})

test('Appenzell Ausserrhoden has canonical sitemap URLs in every supported locale', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const lang of LANGUAGES) assert.ok(sitemap.includes('<loc>' + SITE + '/' + lang + SLUG + '</loc>'), lang + ': sitemap URL')
})
