import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import photos from '../../data/geography/destination-photos.json' assert { type: 'json' }

// Keep the checked-in image index synchronized with reusable hero-photo metadata; reject incomplete Commons licensing and stale source mappings.
test('generated destination photo index matches the source landing-page PHOTO metadata', () => {
  assert.ok(Object.keys(photos.photos).length > 0)
  assert.ok(photos.photos['cz-kralovice'], 'Kralovice hero photo must be present in the generated index')
  assert.doesNotThrow(() => execFileSync(process.execPath, ['scripts/geography/generate-destination-photos.mjs', '--check'], { stdio: 'pipe' }))
})
