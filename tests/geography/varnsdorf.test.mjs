import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/varnsdorf.js'
import { onRequestGet as onNorthBohemiaGet } from '../../functions/[lang]/places/czechia/north-bohemia.js'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'
import relationsData from '../../data/geography/relations-data.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Varnsdorf satisfies the destination-page contract, regional navigation and nearest-eight discovery in all seven locales', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const failures = inspectDestinationHtml(html, {
      locale,
      slug: '/places/czechia/varnsdorf',
      name: 'Varnsdorf',
      entityType: 'TouristDestination',
      lat: '50.9121494',
      lon: '14.6205708'
    })
    assert.deepEqual(failures, [], locale)
    const storyMatch = html.match(/<section class="story"[\s\S]*?<p>([\s\S]*?)<\/p>/)
    assert.ok(storyMatch, locale + ': editorial story exists')
    const storyText = storyMatch[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(storyText.length >= 700 && storyText.length <= 800, locale + ': story length ' + storyText.length)

    const regionResponse = await onNorthBohemiaGet({ params: { lang: locale } })
    assert.equal(regionResponse.status, 200, locale + ': Northern Bohemia page')
    const regionHtml = await regionResponse.text()
    assert.ok(regionHtml.includes('href="/' + locale + '/places/czechia/varnsdorf"'), locale + ': Varnsdorf regional card link')

    assert.ok(html.includes('Draceane'), locale + ': image author credit')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': image license credit')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': image license URL')

    const discovery = await destinationDiscoveryHtml(locale, 'cz-varnsdorf')
    assert.ok(discovery.includes('destination-discovery'), locale + ': generated discovery section exists')
    assert.equal((discovery.match(/class="destination-discovery-card"/g) || []).length, 8, locale + ': exactly eight nearby cards')
    assert.ok(!discovery.includes('/places/czechia/varnsdorf"'), locale + ': no self-link in nearby cards')
    assert.equal(relationsData.relations['cz-varnsdorf'][locale].length, 8, locale + ': generated eight-nearest data')
  }
})
