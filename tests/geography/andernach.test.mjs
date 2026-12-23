import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/andernach.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/andernach',name:'Andernach',lat:'50.44085',lon:'7.40232',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Andernach renders seven localized pages about its Roman heritage and Round Tower',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=50.44085')&&html.includes('lon=7.40232')&&html.includes('zoom=17'),locale+' map deep link')
  assert.ok(html.includes('Stadt_Andernach_Runder_Turm.jpg'),locale+' representative Round Tower photo')
  assert.ok(html.includes('Asif Masimov masimovasif.net')&&html.includes('CC BY-SA 3.0'),locale+' photo credit and license')
  assert.ok(html.includes('1453')&&html.includes('56'),locale+' Round Tower facts')
  assert.ok(html.includes('1689')&&html.includes('Rhein'),locale+' city history and river')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
