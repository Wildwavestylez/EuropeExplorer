import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { SUPPORTED_DESTINATION_LOCALES } from './destination-page-contract.mjs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const affectedIds = ["at-drosendorf-zissersdorf","at-eggenburg","at-geras","at-hardegg","at-horn","at-pulkau","at-retz","at-waidhofen-an-der-thaya","cz-hrad-bitov","cz-hrad-vranov-nad-dyji","cz-znojmo"]
const shards = Object.fromEntries(affectedIds.map(id => [
  id,
  readJson('../../data/geography/relations/' + id + '.json')
]))

test('Geras nearest-eight update preserves every affected neighbour relation shard', async () => {
  for (const id of affectedIds) {
    const shard = shards[id]
    assert.equal(shard.destination_id, id, id + ' shard identifies its own destination')
    const loaded = await getDestinationRelations(id)
    assert.deepEqual(loaded, shard.locales, id + ' production loader matches the committed shard')

    for (const locale of SUPPORTED_DESTINATION_LOCALES) {
      const items = shard.locales[locale]
      assert.equal(items.length, 8, id + ' has eight destinations for ' + locale)
      assert.equal(new Set(items.map(item => item.id)).size, 8, id + ' has unique IDs for ' + locale)
      assert.ok(items.every(item => item.id !== id), id + ' excludes itself for ' + locale)
      assert.ok(items.every(item => Number.isFinite(item.distance_km)), id + ' has numeric distances for ' + locale)
      assert.deepEqual(
        items.map(item => item.distance_km),
        [...items].map(item => item.distance_km).sort((a, b) => a - b),
        id + ' is ordered by distance for ' + locale
      )
    }
  }
})
