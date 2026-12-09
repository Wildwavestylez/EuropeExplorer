import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { onRequestGet } from '../../functions/[lang]/places/czechia/caslav.js'
const locales=['cs','de','en','es','fr','it','nl'],id='cz-caslav',slug='/places/czechia/caslav'
const registry=JSON.parse(readFileSync(new URL('../../data/geography/registry.json',import.meta.url),'utf8'))
const regions=JSON.parse(readFileSync(new URL('../../data/geography/regions.json',import.meta.url),'utf8'))
const relations=JSON.parse(readFileSync(new URL('../../data/geography/relations/cz-caslav.json',import.meta.url),'utf8'))
const photos=JSON.parse(readFileSync(new URL('../../data/geography/destination-photos.json',import.meta.url),'utf8'))
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const regionSource=readFileSync(new URL('../../functions/[lang]/places/czechia/central-bohemia.js',import.meta.url),'utf8')
const source=readFileSync(new URL('../../functions/[lang]/places/czechia/caslav.js',import.meta.url),'utf8')
function story(html){const s=html.indexOf('<section class="story"'),a=html.indexOf('<p>',s)+3,b=html.indexOf('</p>',a);assert.ok(s>=0&&a>=3&&b>a);return html.slice(a,b).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')}
test('Čáslav is registered as a seven-language Central Bohemia city',()=>{const d=registry.destinations.find(x=>x.id===id);assert.ok(d);assert.equal(d.type,'city');assert.equal(d.route,slug);assert.equal(d.publication_status,'published');assert.equal(d.deployment_verified,true);assert.deepEqual(d.supported_languages,locales);assert.deepEqual(d.coordinates,{lat:49.91096,lon:15.39057});assert.ok(regions.regions.find(x=>x.id==='cz-central-bohemia').destination_ids.includes(id))})
test('Čáslav renders seven localized SSR pages and 700–800 character stories',async()=>{for(const lang of locales){const r=await onRequestGet({params:{lang}});assert.equal(r.status,200,lang);const h=await r.text();assert.ok(h.includes('<html lang="'+lang+'">'),lang);assert.ok(h.includes('rel="canonical"'),lang);assert.ok(h.includes('hreflang="'+lang+'"'),lang);assert.ok(h.includes('class="map-support"'),lang);assert.ok(h.includes('class="cta"'),lang);assert.ok(h.includes('view=map'),lang);assert.ok(h.includes('lat=49.91096'),lang);assert.ok(h.includes('lon=15.39057'),lang);assert.ok(story(h).length>=700&&story(h).length<=800,lang+': '+story(h).length)}})
test('Čáslav hero photo attribution, metadata and public URLs are complete',async()=>{const h=await(await onRequestGet({params:{lang:'cs'}})).text();assert.ok(source.includes("author: 'VitVit'"));assert.ok(source.includes("license: 'CC BY-SA 4.0'"));assert.ok(h.includes('%C4%8C%C3%A1slav_od_Filipova_1.jpg'));assert.ok(h.includes('Photo: VitVit'));assert.ok(h.includes('CC BY-SA 4.0'));assert.ok(h.includes('width="1280" height="853"'));assert.ok(h.includes('og:image:width" content="1280"'));assert.ok(h.includes('og:image:height" content="853"'));assert.equal(photos.photos[id].author,'VitVit');assert.equal(photos.photos[id].license,'CC BY-SA 4.0');for(const lang of locales){assert.ok(sitemap.includes('https://europe-explorer.org/'+lang+slug),lang);assert.equal(relations.locales[lang].length,8,lang)}})
test('Central Bohemia regional guide links to Čáslav in every locale',()=>{assert.equal(regionSource.split('/places/czechia/caslav').length-1,7)})
test('global nearest-eight shard excludes Čáslav itself and has eight unique destinations',()=>{for(const lang of locales){const a=relations.locales[lang];assert.ok(a.every(x=>x.id!==id));assert.equal(new Set(a.map(x=>x.id)).size,8)}})
test('unsupported locales return 404',async()=>{assert.equal((await onRequestGet({params:{lang:'pl'}})).status,404)})
