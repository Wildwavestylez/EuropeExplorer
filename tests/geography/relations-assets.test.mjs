import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import assert from 'node:assert/strict'
import { copyRelationAssets } from '../../scripts/geography/copy-relations-to-public.mjs'

test('relation asset preparation publishes only current JSON shards and removes stale copies', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'europe-explorer-relations-'))
  const source = path.join(root, 'source')
  const destination = path.join(root, 'public', 'data', 'geography', 'relations')
  fs.mkdirSync(source, { recursive: true })
  fs.mkdirSync(destination, { recursive: true })
  fs.writeFileSync(path.join(source, 'cz-one.json'), '{"destination_id":"cz-one","locales":{}}')
  fs.writeFileSync(path.join(source, 'README.md'), 'not a shard')
  fs.writeFileSync(path.join(source, 'invalid id.json'), '{}')
  fs.writeFileSync(path.join(destination, 'stale.json'), '{}')

  try {
    const result = copyRelationAssets(source, destination)
    assert.equal(result.count, 1)
    assert.equal(fs.existsSync(path.join(destination, 'cz-one.json')), true)
    assert.equal(fs.existsSync(path.join(destination, 'stale.json')), false)
    assert.equal(fs.readdirSync(destination).join(','), 'cz-one.json')
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
})
