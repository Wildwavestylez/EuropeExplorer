import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/lomnicky-stit.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import { destinationDiscoveryHtml } from '../../functions/_lib/destination-discovery.js'

const id = 'sk-lomnicky-stit'
const slug = '/places/slovakia/lomnicky-stit'
const lat = '49.195214'
const lon = '20.213405'

test('Lomnický štít is an independent global natural mountain destination', () => {
  const matches = registry.destinations.filter(item => item.id === id || item.route === slug)
  assert.equal(matches.length, 1)
  const destination = matches[0]
  assert.equal(destination.name, 'Lomnický štít')
  assert.equal(destination.type, 'natural_place')
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: Number(lat), lon: Number(lon) })
  assert.deepEqual(destination.supported_languages, SUPPORTED_DESTINATION_LOCALES)
  assert.equal(destination.publication_status, 'source_implemented')
  assert.equal(destination.deployment_verified, false)
  assert.ok(destination.aliases.includes('Lomnický Peak'))
})

test('All seven localized pages satisfy SSR, SEO, map, mountain schema and photo requirements', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, locale)
    const html = await response.text()
    const names = {cs:'Lomnický štít',de:'Lomnický štít',en:'Lomnický Peak',es:'Pico Lomnický',fr:'Pic Lomnický',it:'Cima Lomnický',nl:'Lomnický-berg'}
    assert.deepEqual(inspectDestinationHtml(html, { locale, slug, name:names[locale], lat, lon, mapLat:lat, mapLon:lon, entityType:'Mountain' }), [], locale)
    assert.ok(html.includes('view=map&country=SK&lat='+lat+'&lon='+lon+'&zoom=14&lang='+locale), locale+': map deep link')
    assert.ok(html.includes('Lomnick%C3%BD_%C5%A1t%C3%ADt') && html.includes('Michal Klajban'), locale+': representative Commons photo')
    assert.ok(html.includes('CC BY-SA 3.0') && html.includes('https://creativecommons.org/licenses/by-sa/3.0/'), locale+': photo licence')
    assert.ok(html.includes('"latitude":49.195214,"longitude":20.213405,"elevation":2634'), locale+': structured mountain elevation')
    const sectionStart=html.indexOf('<section class="story"'), headingEnd=html.indexOf('</h2>',sectionStart), paragraphStart=html.indexOf('<p>',headingEnd), paragraphEnd=html.indexOf('</p>',paragraphStart)
    assert.ok(sectionStart>=0 && headingEnd>=0 && paragraphStart>=0 && paragraphEnd>paragraphStart, locale+': editorial story')
    const story=html.slice(paragraphStart+3,paragraphEnd).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
    assert.ok(story.length>=700 && story.length<=800, locale+': story length '+story.length)
  }
})

test('Lomnický štít participates in the Europe-wide nearest-eight network', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const html=await destinationDiscoveryHtml(locale,id)
    assert.equal((html.match(/class="destination-discovery-card"/g)||[]).length,8,locale)
  }
})

test('The destination is present in all seven sitemap locales exactly once', async () => {
  const {readFileSync}=await import('node:fs')
  const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const url='https://europe-explorer.org/'+locale+slug
    assert.ok(sitemap.includes('<loc>'+url+'</loc>'),locale)
    assert.equal(sitemap.split('<loc>'+url+'</loc>').length-1,1,locale)
  }
})

test('Unsupported locales are rejected', async () => {
  assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)
})
