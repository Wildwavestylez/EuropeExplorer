import { onRequestGet } from '../../seo-pages/places/germany/rottweil.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
test('Rottweil city story and Test Tower image attribution render in all seven locales',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200);const html=await response.text();assert.match(html,/ThyssenKrupp_Test_Tower,_Rottweil\.jpg/);assert.match(html,/Olga Ernst/);assert.match(html,/CC BY-SA 4\.0/);assert.match(html,/Arae Flaviae/);assert.match(html,/TK[- ]Elevator/);assert.match(html,/232/);}
})
