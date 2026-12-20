import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/passau.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/passau',name:'Passau',lat:'48.5744',lon:'13.4639',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Passau renders seven localized pages about the three-river city, cathedral and Oberhaus',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=48.5744')&&html.includes('lon=13.4639')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Passau-Rathaus-Dom-02-2017-gje.jpg'),locale+' representative cathedral photo')
  assert.ok(html.includes('Gerd Eichmann')&&html.includes('CC BY-SA 4.0'),locale+' photo credit and license')
  assert.ok(/17[.,\\s]?974/.test(html)&&html.includes('233'),locale+' organ facts')
  assert.ok(html.includes('1219')&&html.includes('1662'),locale+' Veste and city fire history')
  assert.ok(html.includes('Dona')||html.includes('Donau')||html.includes('Danube'),locale+' river confluence')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
