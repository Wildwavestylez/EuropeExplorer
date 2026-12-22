import { onRequestGet } from '../../seo-pages/places/germany/lahr-schwarzwald.js'
import { CURRENT_DESTINATION_PAGES, SUPPORTED_DESTINATION_LOCALES, inspectDestinationHtml } from './destination-page-contract.mjs'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug==='/places/germany/lahr-schwarzwald')
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const destinationPhotos=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const destination=registry.destinations.find(item=>item.id==='de-lahr-schwarzwald')
test('Lahr/Schwarzwald renders seven localized pages about its medieval landmark, trading history and Chrysanthema',async()=>{
 assert.ok(page);assert.ok(destination);assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.route,page.slug);assert.equal(destination.source_file,'seo-pages/places/germany/lahr-schwarzwald.js')
 assert.equal(destination.coordinates.lat,48.3379);assert.equal(destination.coordinates.lon,7.8716);assert.ok(destinationPhotos['de-lahr-schwarzwald'])
 for(const lang of SUPPORTED_DESTINATION_LOCALES){const response=await onRequestGet({params:{lang}});assert.equal(response.status,200);const html=await response.text();inspectDestinationHtml(html,{...page,lang});assert.match(html,/Storchenturm/);assert.match(html,/Chrysanthema/);assert.match(html,/Wikimedia Commons/);assert.match(html,/CC BY-SA 4\.0/)}
})
