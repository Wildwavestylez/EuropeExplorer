// Relation loader with registry-based nearest-eight fallback for stale or missing generated shards.
import registry from '../../data/geography/registry.json' with { type: 'json' }
const eligible = d => d.record_status === 'active' && ['source_implemented','published'].includes(d.publication_status) && d.discovery_scope !== 'local_cluster' && d.source_file && d.route && d.coordinates
const rad = n => n * Math.PI / 180
const distance = (a,b) => { const p=rad(b.lat-a.lat),q=rad(b.lon-a.lon),x=Math.sin(p/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(q/2)**2;return 6371.0088*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x)) }
function fallbackRelations(id) { const source=registry.destinations.find(d=>d.id===id&&eligible(d));if(!source)return null;const peers=registry.destinations.filter(d=>eligible(d)&&d.id!==id);const locales={};for(const lang of source.supported_languages){locales[lang]=peers.filter(d=>d.supported_languages.includes(lang)).map(d=>({d,km:distance(source.coordinates,d.coordinates)})).sort((a,b)=>a.km-b.km||a.d.id.localeCompare(b.d.id)).slice(0,8).map(({d,km})=>({id:d.id,name:d.localized_names?.[lang]||d.name,route:d.route,country_code:d.country_code,type:d.type,distance_km:Math.round(km)}))}return locales}
// Relation JSON is published as static Pages assets, not bundled into Functions.
const RELATION_ASSET_ORIGIN = 'https://europe-explorer.pages.dev'
const RELATION_ASSET_PREFIX = '/data/geography/relations/'
let relationAssets = null
const relationCache = new Map()

export function setRelationAssets(binding) {
  if (binding && typeof binding.fetch === 'function') relationAssets = binding
}

export async function getDestinationRelations(id) {
  if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) return null
  const cached = relationCache.get(id)
  if (cached) return cached

  const pending = (async () => {
    try {
      const origin = relationAssets ? 'https://europe-explorer.org' : RELATION_ASSET_ORIGIN
      const request = new Request(origin + RELATION_ASSET_PREFIX + id + '.json', {
        headers: { accept: 'application/json' }
      })
      const response = relationAssets
        ? await relationAssets.fetch(request)
        : await fetch(request, { cf: { cacheTtl: 300, cacheEverything: true } })
      if (!response.ok) return fallbackRelations(id)

      const shard = await response.json()
      if (shard?.destination_id !== id || !shard.locales || typeof shard.locales !== 'object') {
        return fallbackRelations(id)
      }
      const valid = Object.values(shard.locales).every(links => Array.isArray(links) && links.every(link => { const target=registry.destinations.find(d=>d.id===link.id&&eligible(d));return target&&target.route===link.route }))
      if (!valid) return fallbackRelations(id)
      return shard.locales
    } catch {
      return fallbackRelations(id)
    }
  })()

  relationCache.set(id, pending)
  const result = await pending
  if (!result) relationCache.delete(id)
  return result
}
