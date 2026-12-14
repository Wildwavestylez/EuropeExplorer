import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { onRequestGet } from '../../functions/[lang]/places/slovakia/vihorlatsky-prales.js'

const locales=['cs','de','en','es','fr','it','nl']
const id='sk-vihorlatsky-prales'
const slug='/places/slovakia/vihorlatsky-prales'
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const photoSrc='https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Morsk%C3%A9_oko_%28national_nature_reserve%29.jpg/960px-Morsk%C3%A9_oko_%28national_nature_reserve%29.jpg'
const photoPage='https://commons.wikimedia.org/wiki/File:Morsk%C3%A9_oko_%28national_nature_reserve%29.jpg'

test('Vihorlat renders seven localized UNESCO pages with the verified protected-landscape photograph',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.ok(html.includes(photoSrc),locale+' verified image')
  assert.ok(html.includes(photoPage)&&html.includes('Maya K. Photography')&&html.includes('CC BY-SA 4.0')&&html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+' image attribution and licence')
  assert.ok(html.includes('width="960" height="600"'),locale+' natural image dimensions')
  assert.ok(html.includes('view=map')&&html.includes('lat=48.916&')&&html.includes('lon=22.185&')&&html.includes('zoom=12'),locale+' UNESCO component map position')
  const story=html.split('<section class="story"')[1]?.split('<p>')[1]?.split('</p>')[0]||''
  assert.ok(story.length>=700&&story.length<=800,locale+' editorial story length '+story.length)
  assert.ok(story.toLowerCase().includes(({cs:'vojenském obvodu Valaškovce',de:'Militärgebiet Valaškovce',en:'Valaškovce military district',es:'campo militar de Valaškovce',fr:'terrain militaire de Valaškovce',it:'poligono militare di Valaškovce',nl:'militaire oefenterrein Valaškovce'})[locale]),locale+' truthful access restriction')
  assert.ok(html.includes('"@type":"Place"')&&html.includes('https://whc.unesco.org/en/list/1133/'),locale+' UNESCO structured data')
  assert.equal(sitemap.split('https://europe-explorer.org/'+locale+slug).length-1,1,locale+' sitemap URL')
 }
})

test('Vihorlat is an independent global natural destination at UNESCO component coordinates',()=>{
 const matches=registry.destinations.filter(d=>d.id===id||d.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Vihorlatský prales – UNESCO')
 assert.equal(d.country_code,'SK')
 assert.equal(d.type,'natural_place')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/vihorlatsky-prales.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.equal(d.publication_status,'source_implemented')
 assert.equal(d.deployment_verified,false)
 assert.deepEqual(d.coordinates,{lat:48.916,lon:22.185})
 assert.deepEqual(d.supported_languages,locales)
})

test('Vihorlat rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
