import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/neustadt-wied.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/neustadt-wied',name:'Neustadt (Wied)',lat:'50.62292',lon:'7.42713',entityType:'Place',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Neustadt (Wied) renders seven localized pages about its medieval roots, Ehrenstein and Wied valley',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=50.62292')&&html.includes('lon=7.42713')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Neustadt%20%28Wied%29%2C%20katholische'),locale+' representative destination photo')
  assert.ok(html.includes('Wolkenkratzer')&&html.includes('CC BY-SA 3.0'),locale+' photo credit and license')
  assert.ok(html.includes('1185')&&html.includes('1229')&&html.includes('Ehrenstein'),locale+' verified historical context')
  assert.ok(html.includes('Bertenauer Kopf')&&html.includes('Bi et fröher wor'),locale+' local heritage and landscape')
  const story=html.match(/<p class="story-text">([\s\S]*?)<\/p>/)?.[1]
  assert.ok(story&&story.length>=700&&story.length<=800,locale+' editorial story length')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
