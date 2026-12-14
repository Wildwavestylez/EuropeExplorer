import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/aggtelek-slovak-karst.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'

const id='sk-aggtelek-slovak-karst'
const slug='/places/slovakia/aggtelek-slovak-karst'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug===slug)
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const photoSrc='https://upload.wikimedia.org/wikipedia/commons/e/e3/Aggtelek_National_Park%2C_Baradla_Cave.jpg'
const photoPage='https://commons.wikimedia.org/wiki/File:Aggtelek_National_Park,_Baradla_Cave.jpg'

test('Aggtelek and Slovak Karst renders seven localized SSR pages with verified cave photography',async()=>{
 assert.ok(page)
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{...page,locale}),[],locale+' destination contract')
  assert.ok(html.includes(photoSrc),locale+' photo source')
  assert.ok(html.includes(photoPage)&&html.includes('Horvabe')&&html.includes('CC BY-SA 3.0')&&html.includes('https://creativecommons.org/licenses/by-sa/3.0/'),locale+' photo attribution and licence')
  assert.ok(html.includes('width="800" height="600"'),locale+' full photograph dimensions')
  assert.ok(html.includes('view=map')&&html.includes('lat=48.58&')&&html.includes('lon=20.51&')&&html.includes('zoom=9'),locale+' cross-border map deep link')
  const section=html.split('<section class="story"')[1]||''
  const body=section.split('<p>')[1]?.split('</p>')[0]||''
  assert.ok(body.length>=700&&body.length<=800,locale+' story length: '+body.length)
  assert.ok(html.includes('id="destination-discovery"'),locale+' global nearest-eight discovery')
  assert.ok(html.includes('/'+locale+'/places/slovakia'),locale+' country navigation')
  assert.equal(sitemap.split('https://europe-explorer.org/'+locale+slug).length-1,1,locale+' sitemap URL')
 }
})

test('the UNESCO karst is an independent transboundary natural destination in the global network',()=>{
 const matches=registry.destinations.filter(item=>item.id===id||item.route===slug)
 assert.equal(matches.length,1)
 const d=matches[0]
 assert.equal(d.name,'Jeskyně Aggteleckého krasu a Slovenského krasu')
 assert.equal(d.type,'natural_place')
 assert.equal(d.country_code,'SK')
 assert.equal(d.route,slug)
 assert.equal(d.source_file,'functions/[lang]/places/slovakia/aggtelek-slovak-karst.js')
 assert.equal(d.parent_id,null)
 assert.equal(d.discovery_scope,'global')
 assert.ok(['source_implemented','published'].includes(d.publication_status))
 assert.deepEqual(d.coordinates,{lat:48.58,lon:20.51})
 assert.deepEqual(d.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.ok(d.aliases.includes('Caves of Aggtelek Karst and Slovak Karst'))
})

test('Aggtelek and Slovak Karst rejects unsupported locales',async()=>{
 const response=await onRequestGet({params:{lang:'pl'}})
 assert.equal(response.status,404)
})
