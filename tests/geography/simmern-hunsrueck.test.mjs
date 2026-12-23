import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/simmern-hunsrueck.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/simmern-hunsrueck',name:'Simmern/Hunsrück',lat:'49.982716',lon:'7.519605',entityType:'Place',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Simmern/Hunsrück renders seven localized pages about its princely past, palace and historic town',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=49.982716')&&html.includes('lon=7.519605')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Simmern-schloss01.jpg'),locale+' representative destination photo')
  assert.ok(html.includes('Markus Braun')&&html.includes('Public domain'),locale+' photo credit and license')
  assert.ok(html.includes('1330')&&html.includes('1410')&&html.includes('1689'),locale+' researched history')
  const museumTerms=['Hunsrückské muzeum','Hunsrück-Museum','Hunsrück Museum','Museo del Hunsrück','musée du Hunsrück','Museo dell’Hunsrück','Hunsrückmuseum']
  const towerTerms=['Schinderhannesturmu','Schinderhannesturm','Schinderhannes Tower','torre Schinderhannes','tour Schinderhannes','torre Schinderhannes','Schinderhannesturm']
  assert.ok(html.includes(museumTerms[locales.indexOf(locale)])&&html.includes(towerTerms[locales.indexOf(locale)]),locale+' localized regional museum and local heritage')
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story&&story.length>=700&&story.length<=800,locale+' editorial story length')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
