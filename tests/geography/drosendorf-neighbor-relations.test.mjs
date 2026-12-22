import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'

const ids = [
  'at-eggenburg',
  'at-hardegg',
  'at-horn',
  'at-pulkau',
  'at-retz',
  'at-waidhofen-an-der-thaya',
  'cz-dacice',
  'cz-hrad-bitov',
  'cz-hrad-vranov-nad-dyji',
  'cz-moravske-budejovice',
  'cz-slavonice'
]
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const readShard = id => JSON.parse(readFileSync(new URL('../../data/geography/relations/' + id + '.json', import.meta.url), 'utf8'))

test('Drosendorf nearest-eight update preserves all affected neighbour relation shards', async () => {
  for (const id of ids) {
    const shard = readShard(id)
    const loaded = await getDestinationRelations(id)
    for (const locale of locales) {
      const items = shard.locales[locale]
      assert.equal(items.length, 8, id + ' ' + locale + ': exactly eight destinations')
      assert.equal(new Set(items.map(item => item.id)).size, 8, id + ' ' + locale + ': unique destinations')
      assert.ok(!items.some(item => item.id === id), id + ' ' + locale + ': excludes itself')
      assert.deepEqual(loaded[locale], items, id + ' ' + locale + ': production loader matches shard')
      for (let i = 1; i < items.length; i++) {
        assert.ok(items[i - 1].distance_km <= items[i].distance_km, id + ' ' + locale + ': nearest-first order')
      }
    }
  }
  for (const locale of locales) {
    assert.ok(readShard('at-eggenburg').locales[locale].some(item => item.id === 'at-drosendorf-zissersdorf'), locale + ': Drosendorf enters Eggenburg nearest eight')
  }
})
