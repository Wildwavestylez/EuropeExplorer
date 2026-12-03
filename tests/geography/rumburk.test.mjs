import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/rumburk.js'
import { onRequestGet as onNorthBohemiaGet } from '../../functions/[lang]/places/czechia/north-bohemia.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

// Keep the city check scoped to Rumburk while also verifying its regional card.\ntest('Rumburk satisfies the destination-page contract and regional navigation in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/rumburk',
      name: 'Rumburk',
      entityType: 'TouristDestination',
      lat: '50.9515918',
      lon: '14.5593316'
    })
    assert.deepEqual(failures, [], locale)
    const storyMatch = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, locale + ': editorial story exists')
    const storyText = storyMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(storyText.length >= 700 && storyText.length <= 800, locale + ': story length ' + storyText.length)
    const regionResponse = await onNorthBohemiaGet({ params: { lang: locale } })
    assert.equal(regionResponse.status, 200, locale + ': Northern Bohemia page')
    const regionHtml = await regionResponse.text()
    assert.ok(regionHtml.includes('href=\"/' + locale + '/places/czechia/rumburk\"'), locale + ': Rumburk regional card link')
  }
})
