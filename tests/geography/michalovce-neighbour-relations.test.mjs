import test from 'node:test'
import assert from 'node:assert/strict'
import { getDestinationRelations } from '../../functions/_lib/relations-loader.js'
import { destinationDiscoveryHtml } from '../../seo-pages/_lib/destination-discovery.js'

const affectedNeighbours = ["sk-hrad-jasenov","sk-humenne","sk-vranov-nad-toplou","sk-snina","sk-poloniny-karpatske-bukove-pralesy","sk-dreveny-chram-topola"]
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('Michalovce updates only the affected neighbours with valid global nearest-eight relations', async () => {
  for (const id of affectedNeighbours) {
    const relations = await getDestinationRelations(id)
    assert.ok(relations, id + ' relation shard exists')
    for (const locale of locales) {
      const links = relations[locale]
      assert.ok(Array.isArray(links), id + ' has ' + locale + ' relations')
      assert.equal(links.length, 8, id + ' keeps exactly eight nearest destinations in ' + locale)
      assert.equal(new Set(links.map(item => item.id)).size, 8, id + ' has no duplicate destinations in ' + locale)
      assert.ok(links.every(item => item.id !== id), id + ' excludes itself in ' + locale)
      assert.ok(links.every(item => typeof item.distance_km === 'number' && item.route.startsWith('/places/')), id + ' has valid target metadata in ' + locale)
      assert.deepEqual(links.map(item => item.distance_km), [...links].map(item => item.distance_km).sort((a, b) => a - b), id + ' remains distance ordered in ' + locale)

      const html = await destinationDiscoveryHtml(locale, id)
      assert.match(html, /id="destination-discovery"/, id + ' renders discovery in ' + locale)
      assert.equal((html.match(/class="destination-discovery-card"/g) || []).length, 8, id + ' renders eight crawlable cards in ' + locale)
    }
  }
})
