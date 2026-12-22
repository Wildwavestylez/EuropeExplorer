import { onRequestGet } from '../../seo-pages/places/germany/schramberg.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('Schramberg city story, Junghans landmark photo and attribution render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200)
  const html=await response.text()
  assert.match(html,/Landappbw%20216871%201823%20Terrassenbau%20Junghans%20Schramberg/)
  assert.match(html,/Martin Hahn/)
  assert.match(html,/CC0 1\.0/)
  assert.match(html,/Junghans/)
  assert.match(html,/Hohenschramberg/)
  assert.match(html,/Bach-na-Fahrt/)
  assert.match(html,/view=map/)
 }
})
