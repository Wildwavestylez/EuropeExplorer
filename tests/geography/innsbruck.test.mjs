import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const route = await import('../../functions/[lang]/places/austria/innsbruck.js')
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
const PAGE = { file:'austria/innsbruck.js', slug:'/places/austria/innsbruck', name:'Innsbruck', lat:'47.2692', lon:'11.4041', mapLat:'47.2692', mapLon:'11.4041' }

function storyText(html) {
 const m=html.match(/<section class="story"[^>]*><article><h2[^>]*>[\\s\\S]*?<\\/h2><p>([\\s\\S]*?)<\\/p>/)
 assert.ok(m,'Innsbruck story rendered')
 return m[1].replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}

test('Innsbruck renders destination contract, localized story and photo attribution in seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await route.onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...PAGE,locale}),[],locale+' contract')
  assert.ok(html.includes('Maria-Theresien-Stra%C3%9Fe_and_the_Nordkette_in_winter'),locale+' hero photo')
  assert.ok(html.includes('Wilfredor'),locale+' photo author')
  assert.ok(html.includes('CC0 1.0'),locale+' photo license')
  const story=storyText(html)
  assert.ok(story.length>=700&&story.length<=800,locale+' story length '+story.length)
  assert.ok(html.includes('2.657'),locale+' Golden Roof historical fact')
 }
})

test('Innsbruck registry and seven localized sitemap routes are complete',()=>{
 const item=registry.destinations.find(d=>d.id==='at-innsbruck')
 assert.ok(item)
 assert.equal(item.country_code,'AT')
 assert.equal(item.route,PAGE.slug)
 assert.equal(item.source_file,'functions/[lang]/places/austria/innsbruck.js')
 assert.equal(item.publication_status,'source_implemented')
 assert.equal(item.deployment_verified,false)
 assert.deepEqual(item.coordinates,{lat:47.2692,lon:11.4041})
 for(const locale of SUPPORTED_DESTINATION_LOCALES) assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+PAGE.slug),locale+' sitemap')
})
