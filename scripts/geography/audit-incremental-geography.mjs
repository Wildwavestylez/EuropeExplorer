import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const ids = [...new Set(process.argv.slice(2).flatMap(value => value.split(',')).filter(Boolean))]
if (!ids.length) {
  console.error('Usage: node scripts/geography/audit-incremental-geography.mjs <destination-id[,affected-id...]...>')
  process.exit(2)
}
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'))
const registry = read('data/geography/registry.json')
const active = registry.destinations.filter(item =>
  item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status)
)
const byId = new Map(active.map(item => [item.id, item]))
const routes = new Set(active.map(item => item.route))
const sitemap = new Set([...fs.readFileSync(path.join(root, 'public/sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\\/loc>/g)].map(match => match[1]))
const mapManifest = read('public/data/seo-map/manifest.json')
const mapIds = new Set()
for (const cell of mapManifest.cells || []) {
  const shard = read('public/data/seo-map/cells/' + cell.id + '.json')
  for (const destination of shard.destinations || []) mapIds.add(destination.id)
}
const errors = []
for (const id of ids) {
  const destination = byId.get(id)
  if (!destination) {
    errors.push('Destination is not active and completed: ' + id)
    continue
  }
  if (!destination.source_file || !fs.existsSync(path.join(root, destination.source_file))) errors.push('Missing page source: ' + id)
  if (!mapIds.has(id)) errors.push('Missing SEO map record: ' + id)
  const relationFile = path.join(root, 'data/geography/relations', id + '.json')
  if (!fs.existsSync(relationFile)) {
    errors.push('Missing Nearest 8 shard: ' + id)
    continue
  }
  const shard = JSON.parse(fs.readFileSync(relationFile, 'utf8'))
  for (const locale of locales) {
    const list = shard.locales?.[locale]
    if (!Array.isArray(list) || list.length !== 8) {
      errors.push('Expected exactly 8 Nearest 8 entries: ' + id + ' [' + locale + ']')
      continue
    }
    const seen = new Set()
    for (const relation of list) {
      if (!byId.has(relation.id) || relation.id === id || !routes.has(relation.route) || seen.has(relation.id)) {
        errors.push('Invalid or duplicate Nearest 8 relation: ' + id + ' [' + locale + '] -> ' + relation.id)
      }
      seen.add(relation.id)
    }
    const url = 'https://europe-explorer.org/' + locale + destination.route
    if (!sitemap.has(url)) errors.push('Missing sitemap URL: ' + id + ' [' + locale + ']')
  }
}
if (mapManifest.source_registry_version !== registry.registry_version) errors.push('SEO map registry version is stale')
if (errors.length) {
  console.error('Incremental geography audit FAIL (' + errors.length + ' findings)')
  console.error(errors.join('\\n'))
  process.exit(1)
}
console.log('Incremental geography audit PASS: ' + ids.length + ' changed/affected destinations; source, map, seven sitemap locales and exact Nearest 8 verified.')
