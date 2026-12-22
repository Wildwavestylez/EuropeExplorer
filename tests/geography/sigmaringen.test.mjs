import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestGet } from '../../seo-pages/places/germany/sigmaringen.js'
test('Sigmaringen SSR uses castle photo, CC0 credit and map focus', async () => { const response=await onRequestGet({params:{lang:'de'}});assert.equal(response.status,200);const html=await response.text();assert.match(html,/lat=48\.0850&lon=9\.2165&zoom=17/);assert.match(html,/Schloss_Sigmaringen_HH1\.jpg/);assert.match(html,/File:Schloss_Sigmaringen_HH1\.jpg/);assert.match(html,/Helmlechner/);assert.match(html,/CC0 1\.0/);assert.match(html,/Hohenzollern/);})
