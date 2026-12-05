import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/czechia/svitavy.js'

const supported = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Svitavy landing page renders all seven localized SEO routes', async () => {
  for (const lang of supported) {
    const response = await onRequestGet({ params: { lang } })
    assert.equal(response.status, 200, `unexpected status for ${lang}`)
    const html = await response.text()
    assert.match(html, new RegExp(`<html lang="${lang}"`))
    assert.match(html, /rel="canonical"/)
    assert.match(html, new RegExp(`hreflang="${lang}" href="https:\/\/europe-explorer\.org\/${lang}\/places\/czechia\/svitavy"`))
    assert.match(html, /class="cta"/)
    assert.match(html, /view=map/)
    assert.match(html, /Ottendorfer/)
    assert.match(html, /esperant|espéranto/i)
    assert.match(html, /photo-credit/)
    assert.match(html, /CC BY-SA 4\.0/)
  }
})

test('Svitavy rejects unsupported locales', async () => {
  const response = await onRequestGet({ params: { lang: 'pl' } })
  assert.equal(response.status, 404)
})
