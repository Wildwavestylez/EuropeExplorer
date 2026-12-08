import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }

test('generated destination photo index matches the source landing-page PHOTO metadata', () => {
  assert.ok(Object.keys(photos.photos).length > 0)
  assert.doesNotThrow(() => execFileSync(process.execPath, ['scripts/geography/generate-destination-photos.mjs', '--check'], { stdio: 'pipe' }))
})
