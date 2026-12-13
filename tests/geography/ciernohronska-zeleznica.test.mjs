import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import registry from '../../data/geography/registry.json' with {type:'json'};
import {CURRENT_DESTINATION_PAGES,SUPPORTED_DESTINATION_LOCALES,inspectDestinationHtml} from './destination-page-contract.mjs';
import {onRequestGet} from '../../functions/[lang]/places/slovakia/ciernohronska-zeleznica.js';
const page=CURRENT_DESTINATION_PAGES.find(item=>item.slug==='/places/slovakia/ciernohronska-zeleznica');
const destination=registry.destinations.find(item=>item.id==='sk-ciernohronska-zeleznica');
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8');
test('Čiernohronská railway and forestry museum has seven complete localized destination pages',async()=>{
 assert.ok(page);assert.ok(destination);
 assert.equal(destination.type,'landmark');assert.equal(destination.discovery_scope,'global');assert.equal(destination.parent_id,null);
 assert.equal(destination.route,page.slug);assert.deepEqual(destination.coordinates,{lat:48.746208,lon:19.657336});
 assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES);
 for(const lang of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang}});assert.equal(response.status,200,lang);
  const html=await response.text();
  assert.deepEqual(inspectDestinationHtml(html,{locale:lang,slug:page.slug,name:page.name,lat:page.lat,lon:page.lon,mapLat:page.mapLat,mapLon:page.mapLon,entityType:'TouristAttraction'}),[],lang+' page contract');
  const story=html.match(/<section class="story"[^>]*><article><h2[^>]*>.*?<\/h2><p>(.*?)<\/p>/)?.[1];
  assert.ok(story&&story.length>=700&&story.length<=800,lang+' editorial story length '+(story?.length||0));
  assert.ok(html.includes('Pe3kZA')&&html.includes('CC BY-SA 4.0'),lang+' photo author and licence');
  assert.ok(html.includes('chz.sk/en/schedules')&&html.includes('chz.sk/sk/muzeum'),lang+' official railway visitor links');
  assert.ok(html.includes('slovakia.travel/en/the-ciernohronska-railway-cierny-balog'),lang+' tourism source');
  assert.ok(html.includes('view=map')&&html.includes('country=SK'),lang+' map deep link');
  assert.ok(html.includes('remains closed')||html.includes('geschlossen')||html.includes('zůstává uzavřená')||html.includes('permanece cerrada')||html.includes('reste fermée')||html.includes('resta chiuso')||html.includes('blijft gesloten')||html.includes('blijft de toegangspoort'),lang+' current 2026 access note');
  assert.ok(sitemap.includes('https://europe-explorer.org/'+lang+page.slug),lang+' sitemap entry');
 }
});
