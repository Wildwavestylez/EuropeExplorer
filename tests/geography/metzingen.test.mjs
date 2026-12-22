import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/metzingen.js'

test('Metzingen SSR uses verified Seven Wine Presses photo and Kelternplatz map focus', async () => {
  const response = await onRequestGet({ params: { lang: 'de' } })
  assert.equal(response.status, 200)
  const html = await response.text()
  assert.match(html, /lat=48\.54075&lon=9\.28664&zoom=17/)
  assert.match(html, /Metzingen%2C_7K_-_Herrschaftkelter_von_S%C3%BCd-Osten\.jpg/)
  assert.match(html, /File:Metzingen,_7K_-_Herrschaftkelter_von_S%C3%BCd-Osten\.jpg/)
  assert.match(html, /Vux/)
  assert.match(html, /CC BY-SA 3\.0/)
  assert.match(html, /Sieben Keltern/)
})
