import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const readJson = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const registry = readJson('../../data/geography/registry.json')
const regions = readJson('../../data/geography/regions.json')
const photos = readJson('../../data/geography/destination-photos.json')
const relations = readJson('../../data/geography/relations/at-bad-gleichenberg.json')

test('Bad Gleichenberg is a standalone global Styria city with verified Kurpark image metadata', () => {
  const destination = registry.destinations.find(item => item.id === 'at-bad-gleichenberg')
  assert.ok(destination)
  assert.equal(destination.route, '/places/austria/bad-gleichenberg')
  assert.equal(destination.type, 'city')
  assert.ok(destination.aliases.includes('Kurpark Bad Gleichenberg'))
  assert.equal(destination.parent_id, null)
  assert.equal(destination.discovery_scope, 'global')
  assert.deepEqual(destination.coordinates, { lat: 46.8729, lon: 15.90916 })
  assert.deepEqual(destination.supported_languages, ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.ok(regions.regions.find(item => item.id === 'at-steiermark')?.destination_ids.includes('at-bad-gleichenberg'))
  assert.deepEqual(photos.photos?.['at-bad-gleichenberg'], {
    src: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Kurpark_Bad_Gleichenberg.JPG',
    filePage: 'https://commons.wikimedia.org/wiki/File:Kurpark_Bad_Gleichenberg.JPG',
    author: 'Zeitblick',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
  })
  for (const locale of ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']) {
    assert.equal(relations.locales?.[locale]?.length, 8, locale + ' has eight nearest destinations')
    assert.ok(!relations.locales[locale].some(item => item.id === 'at-bad-gleichenberg'), locale + ' excludes the page itself')
  }
})
