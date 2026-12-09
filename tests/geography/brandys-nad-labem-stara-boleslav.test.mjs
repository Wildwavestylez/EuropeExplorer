import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/brandys-nad-labem-stara-boleslav.js'
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const id = 'cz-brandys-nad-labem-stara-boleslav'
const slug = '/places/czechia/brandys-nad-labem-stara-boleslav'
const registry = JSON.parse(readFileSync(new URL('../../data/geography/registry.json', import.meta.url), 'utf8'))
const regions = JSON.parse(readFileSync(new URL('../../data/geography/regions.json', import.meta.url), 'utf8'))
const relations = JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-brandys-nad-labem-stara-boleslav.json', import.meta.url), 'utf8'))
const photos = JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json', import.meta.url), 'utf8'))
const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
function story(html) {
 const start=html.indexOf('<section class="story"'),a=html.indexOf('<p>',start)+3,b=html.indexOf('</p>',a)
 assert.ok(start>=0&&a>=3&&b>a)
 return html.slice(a,b).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
}
test('Brandýs nad Labem-Stará Boleslav is registered as a seven-language Central Bohemian city',()=>{
 const city=registry.destinations.find(x=>x.id===id);assert.ok(city);assert.equal(city.type,'city');assert.equal(city.route,slug);assert.equal(city.publication_status,'source_implemented');assert.equal(city.deployment_verified,false);assert.deepEqual(city.supported_languages,locales);assert.deepEqual(city.coordinates,{lat:50.18709,lon:14.66326});assert.ok(regions.regions.find(x=>x.id==='cz-central-bohemia').destination_ids.includes(id))
})
test('all seven editorial stories meet the 700–800 character target',async()=>{
 for(const locale of locales){const html=await(await onRequestGet({params:{lang:locale}})).text();const n=story(html).length;assert.ok(n>=700&&n<=800,locale+': '+n);assert.ok(html.includes('lat=50.191&lon=14.668&zoom=13'));assert.ok(html.includes('hreflang="'+locale+'"'));assert.ok(html.includes('class="map-support"'));assert.ok(html.includes('class="crumb"'))}
})
test('hero photograph source, creator and license are present and reusable',async()=>{
 const html=await(await onRequestGet({params:{lang:'cs'}})).text();assert.ok(html.includes('Special:FilePath/Brand%C3%BDs_nad_Labem'));assert.ok(html.includes('Photo: Palickap'));assert.ok(html.includes('File:Brand%C3%BDs_nad_Labem'));assert.ok(html.includes('CC BY-SA 4.0'));assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'));assert.ok(html.includes('width="1280" height="960"'));assert.ok(photos.photos[id]);assert.equal(photos.photos[id].filePage,'https://commons.wikimedia.org/wiki/File:Brand%C3%BDs_nad_Labem,_z%C3%A1mek,_br%C3%A1na_u_%C5%99eky.jpg');assert.equal(photos.photos[id].author,'Palickap');assert.equal(photos.photos[id].license,'CC BY-SA 4.0');assert.equal(photos.photos[id].licenseUrl,'https://creativecommons.org/licenses/by-sa/4.0/')
})
test('eight nearest destinations and seven sitemap routes are generated',()=>{
 assert.equal(relations.destination_id,id);for(const locale of locales){assert.equal(relations.locales[locale].length,8,locale);assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+slug))}
})
