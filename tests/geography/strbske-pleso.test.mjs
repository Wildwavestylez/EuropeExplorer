import test from 'node:test'
import assert from 'node:assert/strict'

const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

function storyText(html) {
  const start = html.indexOf('<section class="story"')
  const headingEnd = html.indexOf('</h2>', start)
  const paragraphStart = html.indexOf('<p>', headingEnd)
  const paragraphEnd = html.indexOf('</p>', paragraphStart)
  assert.ok(start >= 0 && headingEnd >= 0 && paragraphStart >= 0 && paragraphEnd > paragraphStart, 'localized editorial story is rendered')
  return html.slice(paragraphStart + 3, paragraphEnd)
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

test('Štrbské pleso renders a localized seven-language lake destination with verified history and map framing', async () => {
  const route = await import(new URL('../../functions/[lang]/places/slovakia/strbske-pleso.js', import.meta.url))
  for (const locale of locales) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'Štrbské pleso returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('country=SK'), 'map deep link targets Slovakia for ' + locale)
    assert.ok(html.includes('lat=49.12222') && html.includes('lon=20.05777') && html.includes('zoom=15'), 'map is framed on the lake for ' + locale)
    assert.ok(html.includes('Strbske_pleso_lake.jpg'), 'representative lake photograph is present for ' + locale)
    assert.ok(html.includes('Martin Baran') && html.includes('CC BY-SA 2.5'), 'photo author and licence are credited for ' + locale)
    assert.ok(html.includes('"@type":"BodyOfWater"'), 'lake structured data is present for ' + locale)
    const story = storyText(html)
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    for (const year of ['1872', '1896', '1906', '1925', '1935', '1970']) assert.ok(story.includes(year), locale + ' story includes ' + year)
    assert.ok(story.includes('Štrba'), 'administrative relationship to Štrba is clear for ' + locale)
  }
})
