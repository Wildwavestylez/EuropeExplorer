// Generated relation-shard loader. Do not edit by hand.
// Relation JSON is published as static Pages assets, not bundled into Functions.
const RELATION_ASSET_ORIGIN = 'https://europe-explorer.pages.dev'
const RELATION_ASSET_PREFIX = '/data/geography/relations/'

export async function getDestinationRelations(id) {
  if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) return null

  try {
    const response = await fetch(
      RELATION_ASSET_ORIGIN + RELATION_ASSET_PREFIX + id + '.json',
      {
        headers: { accept: 'application/json' },
        cf: { cacheTtl: 300, cacheEverything: true }
      }
    )
    if (!response.ok) return null

    const shard = await response.json()
    if (shard?.destination_id !== id || !shard.locales || typeof shard.locales !== 'object') {
      return null
    }
    return shard.locales
  } catch {
    return null
  }
}
