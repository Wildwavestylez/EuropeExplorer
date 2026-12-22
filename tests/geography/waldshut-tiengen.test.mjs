import { onRequestGet } from '../../seo-pages/places/germany/waldshut-tiengen.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
test('Waldshut-Tiengen localized story and historic old-town photo attribution render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200);const html=await response.text();assert.match(html,/Waldshut_WT_Altstadt\.JPG/);assert.match(html,/Badener \(Lutz Fischer-Lamprecht\)/);assert.match(html,/CC BY-SA 3\.0/);assert.match(html,/Kaiserstraße/);assert.match(html,/Storchenturm/);}
})
