import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/neuwied.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/neuwied',name:'Neuwied',lat:'50.4289',lon:'7.4612',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Neuwied renders seven localized pages about its tolerant foundation and Rhine flood wall',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=50.4289')&&html.includes('lon=7.4612')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Neuwied%2C_Schloss_Neuwied.jpg'),locale+' representative castle photo')
  assert.ok(html.includes('Wolkenkratzer')&&html.includes('CC BY-SA 3.0'),locale+' photo credit and license')
  assert.ok(html.includes('1653')&&['Rhein','Rhine','Rin','Rhin','Reno','Rijn','Rýn'].some(word=>html.includes(word)),locale+' foundation and river history')
  assert.ok(html.includes('1928')&&html.includes('7,5')||html.includes('7.5'),locale+' flood embankment facts')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
