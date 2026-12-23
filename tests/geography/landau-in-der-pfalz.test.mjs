import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/landau-in-der-pfalz.js'
import { inspectDestinationHtml } from './destination-page-contract.mjs'

const page={slug:'/places/germany/landau-in-der-pfalz',name:'Landau in der Pfalz',lat:'49.19828',lon:'8.11230',entityType:'City',storyMinLength:700,storyMaxLength:800}
const locales=['cs','de','en','es','fr','it','nl']

test('Landau in der Pfalz renders seven localized pages about Vauban fortress and wine culture',async()=>{
 for(const locale of locales){
  const response=await onRequestGet({params:{lang:locale}})
  assert.equal(response.status,200,locale)
  const html=await response.text()
  assert.deepEqual(inspectDestinationHtml(html,{locale,...page}),[],locale+' shared destination contract')
  assert.ok(html.includes('view=map')&&html.includes('country=DE')&&html.includes('lat=49.19828')&&html.includes('lon=8.11230')&&html.includes('zoom=16'),locale+' map deep link')
  assert.ok(html.includes('Landau-Rathausplatz-12-Nordostecke-2025-gje.jpg'),locale+' representative Rathausplatz photo')
  assert.ok(html.includes('Gerd Eichmann')&&html.includes('CC BY 4.0'),locale+' photo credit and license')
  assert.ok(html.includes('1688')&&html.includes('Vauban'),locale+' fortress history')
  const localTerms={cs:['Rathausplatz','vin'],de:['Rathausplatz','Wein'],en:['Town Hall Square','wine'],es:['plaza del Ayuntamiento','viñed'],fr:['place de l’hôtel de ville','vignobl'],it:['piazza del municipio','vign'],nl:['Raadhuisplein','wijngaard']}[locale]\n  assert.ok(localTerms.every(term=>html.toLowerCase().includes(term.toLowerCase())),locale+' town square and wine culture')
 }
 assert.equal((await onRequestGet({params:{lang:'xx'}})).status,404)
})
