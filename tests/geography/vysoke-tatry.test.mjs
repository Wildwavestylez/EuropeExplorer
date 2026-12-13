import test from 'node:test'
import assert from 'node:assert/strict'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

function extractStory(html) {
  const sectionStart = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', sectionStart)
  const paragraphStart = html.indexOf('<p>', headingEnd)
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(sectionStart >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd >= paragraphStart, 'localized story is rendered')
  return html.slice(paragraphStart + 3, paragraphEnd)
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Vysoké Tatry localized pages, map link, photo attribution and editorial stories satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/slovakia/vysoke-tatry.js', import.meta.url))
  for (const locale of locales) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Vysoké Tatry returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('country=SK'), 'map deep link targets Slovakia for ' + locale)
    assert.ok(html.includes('lat=49.140556') && html.includes('lon=20.223611') && html.includes('zoom=13'), 'map is centred on Starý Smokovec for ' + locale)
    assert.ok(html.includes('Vysok%C3%A9_Tatry_panorama.jpg'), 'High Tatras panorama hero photo is present for ' + locale)
    assert.ok(html.includes('Midnight Runner') && html.includes('CC BY-SA 4.0'), 'photo author and licence are credited for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Vysoké Tatry shows eight generated nearest destinations for ' + locale)
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(story.includes('1793') && story.includes('1947') && story.includes('1908'), 'settlement, town and railway dates are included for ' + locale)
  }
})
