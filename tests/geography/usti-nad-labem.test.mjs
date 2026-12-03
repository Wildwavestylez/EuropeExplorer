import test from 'node:test'
import assert from 'node:assert/strict'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/czechia/usti-nad-labem.js')

test('Ústí nad Labem keeps its verified Střekov photograph and regional identity in every locale', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await route.onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()

    assert.ok(html.includes('File:%C3%9Ast%C3%AD_nad_Labem,_d%C4%9Bkansk%C3%BD_kostel_Panny_Marie_a_sv._Vojt%C4%9Bcha.JPG'), locale + ': original Commons file page')
    assert.ok(html.includes('Photo: Dobroš'), locale + ': creator attribution')
    assert.ok(html.includes('CC BY-SA 4.0'), locale + ': exact image license')
    assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'), locale + ': license URL')
    assert.ok(html.includes('/' + locale + '/places/czechia/north-bohemia'), locale + ': Northern Bohemia breadcrumb')
    assert.ok(html.includes('"@type":"City"'), locale + ': City structured data')
    assert.ok(html.includes('"@type":"BreadcrumbList"'), locale + ': breadcrumb structured data')
    assert.ok(html.includes('class="story"'), locale + ': separate editorial story')
    assert.ok(html.includes('class="photo-credit"'), locale + ': visible photo credit')
    assert.equal((html.match(/class="cta"/g) || []).length, 1, locale + ': exactly one primary CTA')
  }
})

test('Ústí nad Labem map framing and locally documented leaning-tower fact remain exact', async () => {
  const response = await route.onRequestGet({ params: { lang: 'cs' } })
  const html = await response.text()
  assert.ok(html.includes('lat=50.66016&lon=14.04105&zoom=16'), 'Mírové náměstí map focus')
  assert.ok(html.includes('2,09 metru'), 'documented tower inclination')
  assert.ok(html.includes('Střekov'), 'defining city landmark')
})
