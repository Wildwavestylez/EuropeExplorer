import test from 'node:test'
import assert from 'node:assert/strict'
import registry from '../../data/geography/registry.json' with { type: 'json' }
import { onRequestGet } from '../../seo-pages/places/germany/stadtoldendorf.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/stadtoldendorf',name:'Stadtoldendorf',lat:'51.88535',lon:'9.62753',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Stadtoldendorf renders seven localized pages about its medieval walls and Försterberg tower',async()=>{
 const entry=registry.destinations.find(d=>d.id==='de-stadtoldendorf')
 assert.ok(entry,'Stadtoldendorf is registered')
 assert.equal(entry.route,page.slug)
 assert.deepEqual(entry.supported_languages,locales)
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=51.88535')&&html.includes('lon=9.62753')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Foersterbergturm_Stadtoldendorf_01.jpg'),locale+' representative tower photo')
  assert.ok(html.includes('Dehio')&&html.includes('CC BY-SA 4.0'),locale+' photo credit and license')
  assert.ok(html.includes('1255')&&html.includes('800'),locale+' town rights and preserved wall facts')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
