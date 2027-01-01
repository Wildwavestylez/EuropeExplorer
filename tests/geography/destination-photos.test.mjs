import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import photos from '../../data/geography/destination-photos.json' with { type: 'json' }

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

// Keep the checked-in image index synchronized with reusable hero-photo metadata; reject incomplete Commons licensing and stale source mappings.
test('generated destination photo index matches the source landing-page PHOTO metadata', () => {
  assert.ok(Object.keys(photos.photos).length > 0)
  assert.ok(photos.photos['cz-kralovice'], 'Kralovice hero photo must be present in the generated index')
  assert.doesNotThrow(() => execFileSync(process.execPath, ['scripts/geography/generate-destination-photos.mjs', '--check'], { stdio: 'pipe' }))
})

test('incremental photo addition preserves optional metadata on every existing index entry', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'ee-photo-index-'))
  try {
    const scriptDir = path.join(tempRoot, 'scripts', 'geography')
    const dataDir = path.join(tempRoot, 'data', 'geography')
    const pagesDir = path.join(tempRoot, 'seo-pages')
    fs.mkdirSync(scriptDir, { recursive: true })
    fs.mkdirSync(dataDir, { recursive: true })
    fs.mkdirSync(pagesDir, { recursive: true })
    fs.copyFileSync(
      path.join(ROOT, 'scripts/geography/generate-destination-photos.mjs'),
      path.join(scriptDir, 'generate-destination-photos.mjs')
    )

    const existing = {
      src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Existing.jpg',
      filePage: 'https://commons.wikimedia.org/wiki/File:Existing.jpg',
      author: 'Existing Author',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      width: 2304,
      height: 1536
    }
    fs.writeFileSync(path.join(dataDir, 'registry.json'), JSON.stringify({
      registry_version: 1,
      destinations: [{
        id: 'test-new',
        record_status: 'active',
        publication_status: 'source_implemented',
        source_file: 'seo-pages/test-new.js'
      }]
    }, null, 2))
    fs.writeFileSync(path.join(dataDir, 'regions.json'), JSON.stringify({ regions: [] }, null, 2))
    fs.writeFileSync(path.join(dataDir, 'destination-photos.json'), JSON.stringify({
      photos: { 'sk-banska-stiavnica': existing }
    }, null, 2))
    fs.writeFileSync(path.join(pagesDir, 'test-new.js'), `const PHOTO = {
      src: "https://upload.wikimedia.org/wikipedia/commons/b/b0/New.jpg",
      filePage: "https://commons.wikimedia.org/wiki/File:New.jpg",
      author: "New Author",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    };`)

    execFileSync(process.execPath, [
      path.join(scriptDir, 'generate-destination-photos.mjs'),
      '--add',
      'test-new'
    ], { cwd: tempRoot, stdio: 'pipe' })

    const result = JSON.parse(fs.readFileSync(path.join(dataDir, 'destination-photos.json'), 'utf8'))
    assert.deepEqual(result.photos['sk-banska-stiavnica'], existing)
    assert.deepEqual(result.photos['test-new'], {
      src: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/New.jpg',
      filePage: 'https://commons.wikimedia.org/wiki/File:New.jpg',
      author: 'New Author',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
    })
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true })
  }
})
