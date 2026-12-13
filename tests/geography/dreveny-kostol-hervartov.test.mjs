import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import registry from '../../data/geography/registry.json' assert { type: 'json' }
import { onRequestGet } from '../../functions/[lang]/places/slovakia/dreveny-kostol-hervartov.js'
import { inspectDestinationHtml, SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'
const ID='sk-dreveny-kostol-hervartov',SLUG='/places/slovakia/dreveny-kostol-hervartov',LAT='49.246944',LON='21.205'
const PHOTO_PAGE='https://commons.wikimedia.org/wiki/File:Hervartov,_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Franciszka_z_Asy%C5%BCu_(HB5).jpg'
const PHOTO_SRC='https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Hervartov%2C_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Franciszka_z_Asy%C5%BCu_%28HB5%29.jpg/1280px-Hervartov%2C_ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Franciszka_z_Asy%C5%BCu_%28HB5%29.jpg'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const matches=registry.destinations.filter(item=>item.id===ID||item.route===SLUG),destination=matches[0]
test('Hervartov wooden church is an independent global landmark, not a village hub',()=>{
 assert.equal(matches.length,1);assert.ok(destination);assert.equal(destination.name,'Dřevěný kostel v Hervartově')
 assert.equal(destination.type,'landmark');assert.equal(destination.parent_id,null);assert.equal(destination.discovery_scope,'global')
 assert.equal(destination.route,SLUG);assert.equal(destination.source_file,'functions/[lang]/places/slovakia/dreveny-kostol-hervartov.js')
 assert.deepEqual(destination.coordinates,{lat:Number(LAT),lon:Number(LON)});assert.deepEqual(destination.supported_languages,SUPPORTED_DESTINATION_LOCALES)
 assert.equal(destination.publication_status,'source_implemented');assert.equal(destination.deployment_verified,false)
})
test('All seven Hervartov pages satisfy localized SSR, SEO, map, photo and story requirements',async()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES){
  const response=await onRequestGet({params:{lang:locale}});assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,slug:SLUG,name:destination.localized_names[locale],lat:LAT,lon:LON,mapLat:LAT,mapLon:LON,entityType:'TouristAttraction'}),[],locale)
  assert.ok(html.includes('view=map&country=SK&lat='+LAT+'&lon='+LON+'&zoom=17&lang='+locale),locale+': map deep link')
  assert.ok(html.includes(PHOTO_PAGE)&&html.includes(PHOTO_SRC),locale+': verified Commons image')
  assert.ok(html.includes('Henryk Bielamowicz')&&html.includes('CC BY-SA 4.0'),locale+': photo attribution and licence')
  assert.ok(html.includes('https://creativecommons.org/licenses/by-sa/4.0/'),locale+': licence URL')
  assert.ok(html.includes('UNESCO'),locale+': UNESCO heritage reference')
  assert.ok(html.includes('1655')&&html.includes('1805'),locale+': verified mural dates')
  const match=html.match(/<section class="story"[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)
  assert.ok(match,locale+': editorial story');assert.ok(match[1].length>=500&&match[1].length<=1000,locale+': story length '+match[1].length)
  assert.ok(html.includes('twitter:title')&&html.includes('twitter:description')&&html.includes('twitter:image:alt'),locale+': social metadata')
 }
})
test('Hervartov has seven localized sitemap URLs',()=>{
 for(const locale of SUPPORTED_DESTINATION_LOCALES)assert.ok(sitemap.includes('https://europe-explorer.org/'+locale+SLUG),locale+': sitemap')
})
