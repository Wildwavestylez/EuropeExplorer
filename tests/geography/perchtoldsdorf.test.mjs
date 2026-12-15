import { installRelationAssetFetch } from './helpers/mock-relation-assets.mjs'
installRelationAssetFetch()
import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Perchtoldsdorf localized editorial stories, defensive tower photo and map focus meet destination requirements', async () => {
  const route = await import(new URL('../../functions/[lang]/places/austria/perchtoldsdorf.js', import.meta.url))
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale + ' route responds successfully')
    const html = await response.text()
    const storyStart = html.indexOf('<section class="story"')
    const headingEnd = html.indexOf('</h2>', storyStart)
    const storyParagraph = '<p class="story-text">'
    const paragraphStart = html.indexOf(storyParagraph, headingEnd)
    const paragraphEnd = html.indexOf('</p>', paragraphStart)
    assert.ok(paragraphStart >= 0 && paragraphEnd > paragraphStart, locale + ' editorial story is rendered')
    const story = html.slice(paragraphStart + storyParagraph.length, paragraphEnd)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('Perchtoldsdorf_Wehrturm.JPG'), locale + ' defensive tower hero photo is present')
    assert.ok(html.includes('Philippschaumann') && html.includes('CC BY-SA 3.0 AT'), locale + ' photo attribution and license are present')
    assert.ok(html.includes('lat=48.119220') && html.includes('lon=16.265080') && html.includes('zoom=17'), locale + ' map deep link focuses the historic centre')
    assert.ok(html.includes('1248') && html.includes('1521'), locale + ' wine and tower history facts are present')
    assert.equal((html.match(/class="related-item"/g) || []).length, 8, locale + ' page renders its generated nearest-eight destinations')
  }
})

import { readFileSync } from 'node:fs'

test('Perchtoldsdorf is indexed in all seven sitemap locales exactly once', () => {
  const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url = '<loc>https://europe-explorer.org/' + locale + '/places/austria/perchtoldsdorf</loc>'
    assert.ok(sitemap.includes(url), locale + ' sitemap URL is present')
    assert.equal(sitemap.split(url).length - 1, 1, locale + ' sitemap URL appears exactly once')
  }
})
