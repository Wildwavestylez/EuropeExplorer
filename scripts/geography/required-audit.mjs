import fs from 'node:fs'
import path from 'node:path'

const locales = ['cs','de','en','es','fr','it','nl']
const root = process.cwd()
const read = file => JSON.parse(fs.readFileSync(path.join(root,file),'utf8'))
const registry = read('data/geography/registry.json')
const regions = read('data/geography/regions.json').regions
const activeRegionalHubIds = regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status)).map(r=>r.id)
const regionalHubIds = new Set(activeRegionalHubIds)
const publicDestinations = registry.destinations.filter(d => d.record_status === 'active' && ['source_implemented','published'].includes(d.publication_status))
const eligible = publicDestinations.filter(d => d.type !== 'region' && !regionalHubIds.has(d.id))
const mapDestinations = eligible
const ids = new Set(eligible.map(d => d.id))
const routes = new Set(eligible.map(d => d.route))
const errors = []
if (regionalHubIds.size !== activeRegionalHubIds.length) errors.push('Active regional hub registry contains duplicate IDs.')
const sitemap = fs.readFileSync(path.join(root,'public/sitemap.xml'),'utf8')
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]))
const mapManifest = read('public/data/seo-map/manifest.json')
const mapIds = new Set()
for (const cell of mapManifest.cells || []) {
  const shard = read('public/data/seo-map/cells/'+cell.id+'.json')
  for (const destination of shard.destinations || []) mapIds.add(destination.id)
}
if (mapManifest.source_registry_version !== registry.registry_version) errors.push('SEO map manifest registry version is stale')
if (mapManifest.destination_count !== mapDestinations.length) errors.push('SEO map destination count mismatch')
for (const d of publicDestinations) {
  if (!d.id || !d.route || !d.source_file || !fs.existsSync(path.join(root,d.source_file))) errors.push('Missing registry/source registration: '+d.id)
  if (d.type !== 'region' && !regionalHubIds.has(d.id) && !mapIds.has(d.id)) errors.push('Missing SEO map point: '+d.id)
  if ((d.type === 'region' || regionalHubIds.has(d.id)) && mapIds.has(d.id)) errors.push('Regional hub must not be on interactive map: '+d.id)
  for (const locale of locales) {
    const url = 'https://europe-explorer.org/'+locale+d.route
    if (!sitemapUrls.has(url)) errors.push('Missing sitemap locale URL: '+d.id+' '+locale)
  }
}
for (const d of eligible) {
  if (d.discovery_scope === 'local_cluster' && d.local_discovery_mode !== 'nearest_eight') {
    if (fs.existsSync(path.join(root,'data/geography/relations',d.id+'.json'))) errors.push('Local-only destination has a global relation shard: '+d.id)
    continue
  }
  const local = d.discovery_scope === 'local_cluster'
  const file = path.join(root,local?'data/geography/local-relations':'data/geography/relations',d.id+'.json')
  if (!fs.existsSync(file)) { errors.push('Missing '+(local?'local landmark':'global nearest-eight')+' relation shard: '+d.id); continue }
  const shard = JSON.parse(fs.readFileSync(file,'utf8'))
  if (local && fs.existsSync(path.join(root,'data/geography/relations',d.id+'.json'))) errors.push('Local landmark has a global relation shard: '+d.id)
  if (!local && fs.existsSync(path.join(root,'data/geography/local-relations',d.id+'.json'))) errors.push('Global destination has a local-only relation shard: '+d.id)
  for (const locale of locales) {
    const list = shard.locales?.[locale]
    if (local ? (!Array.isArray(list) || list.length > 8) : (!Array.isArray(list) || list.length !== 8)) {
      errors.push((local?'Local graph must have 0–8 peers':'Nearest 8 must have exactly eight entries')+': '+d.id+' '+locale)
      continue
    }
    const seen = new Set()
    for (const relation of list) {
      if (!ids.has(relation.id) || relation.id === d.id || !relation.route || !routes.has(relation.route) || seen.has(relation.id)) errors.push('Invalid/duplicate '+(local?'local':'nearest-eight')+' relation: '+d.id+' '+locale+' -> '+relation.id)
      seen.add(relation.id)
    }
  }
}
for (const region of regions.filter(r=>r.record_status==='active'&&['source_implemented','published'].includes(r.publication_status))) {
  const relationFile=path.join(root,'data/geography/relations',region.id+'.json')
  const localRelationFile=path.join(root,'data/geography/local-relations',region.id+'.json')
  if (fs.existsSync(relationFile)) errors.push('Regional hub must not have global Nearest 8 relation shard: '+region.id)
  if (fs.existsSync(localRelationFile)) errors.push('Regional hub must not have local Nearest 8 relation shard: '+region.id)
  if (mapIds.has(region.id)) errors.push('Regional hub must not be on interactive map: '+region.id)
}
const countryCodes = [...new Set(mapDestinations.map(d=>d.country_code))].sort()
const mapCountries = read('data/geography/map-country-codes.json')
if (JSON.stringify(mapCountries) !== JSON.stringify(countryCodes)) errors.push('Map country-code list must be derived from active registry countries')
if (errors.length) {
  console.error('Required geography audit FAIL ('+errors.length+' findings)')
  console.error(errors.join('\\n'))
  process.exit(1)
}
console.log('Required geography audit PASS: '+eligible.length+' active completed destinations, '+regionalHubIds.size+' active regional hubs excluded from map and global/local nearest-eight graphs, seven-locale sitemap, registry-derived country list, eight valid global nearest relations per locale and isolated local landmark peers.')
