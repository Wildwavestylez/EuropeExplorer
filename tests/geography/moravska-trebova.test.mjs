import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/moravska-trebova.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Moravská Třebová renders localized stories, licensed château photo and town-centre map focus', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    assert.ok(html.includes('Moravsk%C3%A1_T%C5%99ebov%C3%A1_-_z%C3%A1mek.jpg'), locale + ' château photo')
    assert.ok(html.includes('Opavjaro2') && html.includes('CC BY-SA 4.0'), locale + ' photo attribution')
    assert.ok(html.includes('country=CZ') && html.includes('lat=49.7573931') && html.includes('lon=16.6640139') && html.includes('zoom=16'), locale + ' map deep link')
    const story = html.match(/<section class="story"[^>]*><article><h2[^>]*>[\s\S]*?<\/h2><p>([\s\S]*?)<\/p>/)?.[1] || ''
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length: ' + story.length)
  }
})

test('Moravská Třebová rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
