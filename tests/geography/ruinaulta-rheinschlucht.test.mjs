import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/switzerland/ruinaulta-rheinschlucht.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Ruinaulta satisfies the destination-page contract in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ request: new Request('https://europe-explorer.org/' + locale + '/places/switzerland/ruinaulta-rheinschlucht'), params: { lang: locale } })
    assert.equal(response.status, 200, 'Ruinaulta must return HTTP 200 for ' + locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      file: 'switzerland/ruinaulta-rheinschlucht.js',
      slug: '/places/switzerland/ruinaulta-rheinschlucht',
      name: 'Ruinaulta – Rheinschlucht',
      locale,
      lat: '46.8333',
      lon: '9.3333',
      entityType: 'TouristDestination'
    })
    assert.deepEqual(failures, [], 'Ruinaulta (' + locale + ') violates the shared contract: ' + failures.join(', '))
    assert.ok(html.includes('Ruinaulta.jpg'), 'representative gorge photograph is present for ' + locale)
    assert.ok(html.includes('Thomas Krucker'), 'photo author is credited for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo licence is credited for ' + locale)
    assert.ok(html.includes('/' + locale + '/places/switzerland'), 'localized Switzerland breadcrumb is present for ' + locale)
    const storyMatch = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p class="story-text">([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, 'Ruinaulta editorial story is rendered for ' + locale)
    const story = storyMatch[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(html.includes('view=map') || html.includes('view%3Dmap'), 'map deep link is present for ' + locale)
  }
})
