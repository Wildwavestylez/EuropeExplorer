import test from 'node:test'
import assert from 'node:assert/strict'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const requested = process.env.EE_CONTRACT_SLUGS
  ? process.env.EE_CONTRACT_SLUGS.split(',').filter(Boolean)
  : null
const pages = !requested || requested.includes('*')
  ? CURRENT_DESTINATION_PAGES
  : CURRENT_DESTINATION_PAGES.filter(page => requested.includes(page.slug))

if (requested && !requested.includes('*') && pages.length !== requested.length) {
  const found = new Set(pages.map(page => page.slug))
  const missing = requested.filter(slug => !found.has(slug))
  test('requested destination contract slugs exist in the shared registry', () => {
    assert.deepEqual(missing, [], 'No shared destination contract entry for: ' + missing.join(', '))
  })
}

for (const page of pages) {
  test(page.name + ' renders the shared destination contract in all seven locales', async () => {
    const route = await import(new URL('../../functions/[lang]/places/czechia/' + page.file, import.meta.url))
    assert.equal(typeof route.onRequestGet, 'function', page.file + ' must export onRequestGet')

    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      assert.equal(response.status, 200, page.file + ' must return HTTP 200 for ' + locale)
      const html = await response.text()
      const failures = inspectDestinationHtml(html, { ...page, locale })
      assert.deepEqual(failures, [], page.file + ' (' + locale + ') violates destination contract: ' + failures.join(', '))

      for (const alternate of SUPPORTED_DESTINATION_LOCALES) {
        assert.ok(html.includes('hreflang="' + alternate + '"'), page.file + ' (' + locale + ') is missing hreflang ' + alternate)
      }
    }
  })
}
