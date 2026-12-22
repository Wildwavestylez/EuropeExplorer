import { onRequestGet } from '../../seo-pages/places/germany/trossingen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
test('Trossingen city story and Test Tower image attribution render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200);const html=await response.text();assert.match(html,/HOHNER_in_Trossingen\.JPG/);assert.match(html,/Gabriel Rinaldi/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/Hohner/);assert.match(html,/Hohner/);assert.match(html,/1857/);}
})
