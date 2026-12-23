import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/asbach.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/asbach',name:'Asbach',lat:'50.66667',lon:'7.42583',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Asbach renders seven localized pages about its medieval parish history and Bröltalbahn heritage',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=50.66667')&&html.includes('lon=7.42583')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Asbach%20%28Westerwald%29.JPG'),locale+' representative destination photo')
  assert.ok(html.includes('Wolkenkratzer')&&html.includes('CC BY-SA 3.0'),locale+' photo credit and license')
  assert.ok(html.includes('1862')&&html.includes('1869')&&html.includes('Bröltalbahn'),locale+' verified railway history')
  assert.ok(html.includes('Altenwied')&&html.includes('Bröltalbahn'),locale+' local historical context')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
