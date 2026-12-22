import { onRequestGet } from '../../seo-pages/places/germany/karlsruhe.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
test('Karlsruhe fan-shaped city story and licensed palace aerial render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200);const html=await response.text();assert.match(html,/Schloss_Karlsruhe_und_F%C3%A4cherstadt\.jpg/);assert.match(html,/Carsten Naber/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/1715/);assert.match(html,/ZKM/);assert.match(html,/Fächerstadt|fan-shaped|abanico|éventail|ventaglio|waaier/);}
})
