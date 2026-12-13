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

test('Vranov nad Topľou localized pages, map link, photo attribution and editorial stories satisfy the destination contract', async () => {
  const route = await import(new URL('../../functions/[lang]/places/slovakia/vranov-nad-toplou.js', import.meta.url))
  for (const locale of locales) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Vranov nad Topľou returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('country=SK'), 'map deep link targets Slovakia for ' + locale)
    assert.ok(html.includes('lat=48.892110') && html.includes('lon=21.680580') && html.includes('zoom=17'), 'map is centred on the basilica for ' + locale)
    assert.ok(html.includes('Basilica_Vranov_nad_Top%C4%BEou_front_side.JPG'), 'basilica hero photo is present for ' + locale)
    assert.ok(html.includes('3pa3ck3') && html.includes('Public domain'), 'photo author and public-domain status are credited for ' + locale)
    assert.ok(html.includes('id="destination-discovery"'), 'Europe-wide discovery section is rendered for ' + locale)
    assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, 'Vranov shows eight generated nearest destinations for ' + locale)
    const story = extractStory(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    assert.ok(story.includes('1270'), 'first written record is included for ' + locale)
  }
})
