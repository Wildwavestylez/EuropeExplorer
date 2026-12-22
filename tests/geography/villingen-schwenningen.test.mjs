import { onRequestGet } from '../../seo-pages/places/germany/villingen-schwenningen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'

test('Villingen-Schwenningen Münster photo, license and twin-city editorial render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200)
  const html=await response.text()
  assert.match(html,/Villingen-Schwenningen%2C_Villingen%2C_M%C3%BCnster/)
  assert.match(html,/Dietmar Rabich/)
  assert.match(html,/CC BY-SA 4\.0/)
  assert.match(html,/Villingen/)
  assert.match(html,/Schwenningen/)
  assert.match(html,/Magdalenenberg|Uhrenindustriemuseum|Clock Industry Museum|Museo de la Industria Relojera|musée de l’industrie horlogère|Museo dell’Industria Orologiera|Klokkenindustriemuseum/)
  assert.match(html,/view=map/)
 }
})
