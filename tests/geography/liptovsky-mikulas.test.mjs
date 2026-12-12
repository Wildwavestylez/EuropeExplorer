import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/liptovsky-mikulas.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const page = CURRENT_DESTINATION_PAGES.find(item => item.slug === '/places/slovakia/liptovsky-mikulas')

test('Liptovský Mikuláš renders seven localized SSR pages with historic-square photo and global discovery', async () => {
  assert.ok(page, 'Liptovský Mikuláš is included in the shared destination contract')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.deepEqual(inspectDestinationHtml(html, { ...page, locale }), [], locale + ' destination contract')
    assert.ok(html.includes('Liptovsk%C3%BD_Mikul%C3%A1%C5%A1%2C_N%C3%A1m%C4%9Bst%C3%AD_Osvoboditel%C5%AF_%28kv%C4%9Bten_2024%29.jpg'), locale + ' historic-square photograph')
    assert.ok(html.includes('Vojtasekd') && html.includes('CC BY 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('width="4080" height="2296"'), locale + ' uncropped landscape image dimensions')
    assert.ok(html.includes('country=SK') && html.includes('lat=49.084414') && html.includes('lon=19.613536') && html.includes('zoom=17'), locale + ' map deep link')
    const storySection = html.split('<section class="story"')[1] || ''
    const story = storySection.split('<p>')[1]?.split('</p>')[0] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
    assert.ok(html.includes('id="destination-discovery"'), locale + ' global nearest-eight section')
    assert.ok(html.includes('/' + locale + '/places/slovakia/zilina-region'), locale + ' regional breadcrumb')
  }
})

test('Liptovský Mikuláš rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
