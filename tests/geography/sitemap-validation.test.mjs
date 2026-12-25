import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const sitemap=readFileSync(new URL('../../public/sitemap.xml',import.meta.url),'utf8')
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),records=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m=>m[1])
test('single valid urlset; one loc per url and no nesting',()=>{assert.match(sitemap,/^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset\b/);assert.match(sitemap,/<\/urlset>\s*$/);assert.equal((sitemap.match(/<urlset\b/g)||[]).length,1);assert.equal((sitemap.match(/<\/urlset>/g)||[]).length,1);assert.equal((sitemap.match(/<url>/g)||[]).length,records.length);assert.ok(records.length>1000);for(const r of records){assert.doesNotMatch(r,/<url\b|<\/url\b/);assert.equal((r.match(/<loc>/g)||[]).length,1);assert.equal((r.match(/<\/loc>/g)||[]).length,1)}})
test('unique absolute canonical production HTTPS locs only',()=>{assert.equal(new Set(urls).size,urls.length);for(const v of urls){const u=new URL(v);assert.equal(u.protocol,'https:');assert.equal(u.hostname,'europe-explorer.org');assert.equal(u.port,'');assert.match(v,/^https:\/\/europe-explorer\.org\//);assert.doesNotMatch(v,/pages\.dev|\*\.pages\.dev/)}})
test('Trnava and Senec each have all seven sitemap locale URLs exactly once',()=>{const ls=['cs','de','en','es','fr','it','nl'];for(const route of ['/places/slovakia/trnava','/places/slovakia/senec'])for(const locale of ls){const url='https://europe-explorer.org/'+locale+route;assert.equal(urls.filter(item=>item===url).length,1,url)}})
