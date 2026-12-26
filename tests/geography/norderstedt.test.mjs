import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const source=fs.readFileSync(path.resolve('seo-pages/places/germany/norderstedt.js'),'utf8')
test('Norderstedt landing page has seven localized variants, correct map target and verified photo metadata',()=>{
 for(const lang of ['cs','de','en','es','fr','it','nl'])assert.match(source,new RegExp('(^|[,{\\s])'+lang+'\\s*:'),lang+' locale')
 assert.match(source,/ID='de-norderstedt'/)
 assert.match(source,/SLUG='\/places\/germany\/norderstedt'/)
 assert.match(source,/lat:'53\\.7064',lon:'9\\.9928',zoom:'15'/)
 assert.match(source,/country='DE'/)
 assert.match(source,/destinationDiscoveryHtml\\(key,ID\\)/)
 assert.match(source,/export async function onRequestGet\\(context\\)/)
 assert.match(source,/File:Stadtpark_Norderstedt\\.jpg/)
 assert.match(source,/Karbohut/)
 assert.match(source,/CC BY-SA 4\\.0/)
 assert.match(source,/https:\\/\\/creativecommons\\.org\\/licenses\\/by-sa\\/4\\.0\\//)
 assert.match(source,/Norderstedt entstand am 1\\. Januar 1970/)
 assert.match(source,/Norderstedt was created on 1 January 1970/)
})
