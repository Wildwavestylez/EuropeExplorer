// Focused integration coverage for the eight pages whose global nearest-eight shards changed when Bad Hall was added.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setRelationAssets } from '../../functions/_lib/relations-loader.js'

const TARGETS = [
  ['at-kirchdorf-an-der-krems', 'kirchdorf-an-der-krems'],
  ['at-kremsmuenster', 'kremsmuenster'],
  ['at-nationalpark-kalkalpen', 'nationalpark-kalkalpen'],
  ['at-spital-am-pyhrn', 'spital-am-pyhrn'],
  ['at-steyr', 'steyr'],
  ['at-stift-schlierbach', 'stift-schlierbach'],
  ['at-wels', 'wels'],
  ['at-windischgarsten', 'windischgarsten']
]
const LOCALES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const SHARDS = new Map(TARGETS.map(([id]) => [
  id,
  JSON.parse(readFileSync(new URL('../../data/geography/relations/' + id + '.json', import.meta.url), 'utf8'))
]))
const ROUTES = new Map(await Promise.all(TARGETS.map(async ([id, slug]) => [
  id,
  await import('../../functions/[lang]/places/austria/' + slug + '.js')
])))
setRelationAssets({
  fetch: async request => {
    const id = new URL(request.url).pathname.split('/').pop().replace(/\.json$/, '')
    const shard = SHARDS.get(id)
    return shard
      ? new Response(JSON.stringify(shard), { headers: { 'content-type': 'application/json' } })
      : new Response('Not found', { status: 404 })
  }
})

test('Bad Hall incremental update preserves eight localized nearest destinations on every affected page', async () => {
  for (const [id] of TARGETS) {
    const shard = SHARDS.get(id)
    assert.equal(shard.destination_id, id)
    for (const lang of LOCALES) {
      const peers = shard.locales[lang]
      assert.equal(peers.length, 8, id + ' ' + lang + ' has eight nearest destinations')
      assert.equal(new Set(peers.map(item => item.id)).size, 8, id + ' ' + lang + ' has no duplicates')
      assert.ok(peers.some(item => item.id === 'at-bad-hall'), id + ' ' + lang + ' includes Bad Hall')
      const response = await ROUTES.get(id).onRequestGet({ params: { lang } })
      assert.equal(response.status, 200, id + ' ' + lang + ' route')
      const html = await response.text()
      assert.match(html, /id="destination-discovery"/, id + ' ' + lang + ' discovery section')
      assert.equal((html.match(/class="destination-discovery-item"/g) || []).length, 8, id + ' ' + lang + ' renders eight cards')
      for (const peer of peers) {
        assert.ok(html.includes('href="/' + lang + peer.route + '"'), id + ' ' + lang + ' links to ' + peer.id)
      }
    }
  }
})
