import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/sastin-straze.js'
import { onRequest } from '../../functions/[lang]/places/_middleware.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

test('Šaštín-Stráže has localized stories, licensed basilica photo and global nearest-eight links', async () => {
  for (const locale of SUPPORTED_DESTINATION_LOCALES) {
    const response = await onRequestGet({ params: { lang: locale } })
    assert.equal(response.status, 200, 'page returns HTTP 200 for ' + locale)
    const html = await response.text()
    assert.ok(html.includes('1280px-Bazilika_v_%C5%A0a%C5%A1t%C3%ADne-Str%C3%A1%C5%BEach.jpg'), 'basilica photo is present for ' + locale)
    assert.ok(html.includes('Qwerty Qwertik'), 'photo author attribution is present for ' + locale)
    assert.ok(html.includes('CC BY-SA 4.0'), 'photo license is present for ' + locale)
    assert.ok(html.includes('lat=48.6388') && html.includes('lon=17.1429') && html.includes('zoom=16'), 'map deep link is centred on the basilica for ' + locale)
    const start = html.indexOf('<section class="story"'), h2 = html.indexOf('</h2>', start), p = html.indexOf('<p>', h2), end = html.indexOf('</p>', p)
    const story = html.slice(p + 3, end).replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    assert.ok(story.length >= 700 && story.length <= 800, locale + ' story length is ' + story.length)
    const rendered = await onRequest({request:new Request('https://europe-explorer.org/'+locale+'/places/slovakia/sastin-straze'),next:async()=>new Response(html,{headers:{'content-type':'text/html; charset=utf-8'}})})
    const output = await rendered.text()
    assert.ok(output.includes('id="destination-discovery"'), 'global discovery section is rendered for ' + locale)
    assert.equal((output.match(/class="destination-discovery-card"/g)||[]).length,8,'page shows exactly eight generated nearest destinations for '+locale)
  }
})
