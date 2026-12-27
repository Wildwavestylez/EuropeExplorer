import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/registry.json'), 'utf8'))
const pendingRoot = path.join(ROOT, 'data/geography/pending-destination-additions')
const pendingSources = new Set(fs.existsSync(pendingRoot) ? fs.readdirSync(pendingRoot).filter(file => file.endsWith('.json')).flatMap(file => { const parsed = JSON.parse(fs.readFileSync(path.join(pendingRoot, file), 'utf8')); return (Array.isArray(parsed) ? parsed : [parsed]).map(item => item.source_file).filter(Boolean) }) : [])
const routes = new Set(registry.destinations.map(item => item.route))
const sources = new Set(registry.destinations.map(item => item.source_file).filter(Boolean))
const base = path.join(ROOT, 'seo-pages/places/germany')
const guideSlugs = new Set([
  'baden-wuerttemberg','bayern','brandenburg','hessen','mittelfranken',
  'niederbayern','niedersachsen','nordrhein-westfalen','oberbayern',
  'oberfranken','oberpfalz','rheinland-pfalz','sachsen-anhalt',
  'sachsen','schwaben','thueringen','unterfranken'
])
const files = fs.readdirSync(base).filter(file => file.endsWith('.js') && !file.startsWith('_'))
const missing = []
for (const file of files) {
  const slug = file.slice(0, -3)
  if (guideSlugs.has(slug)) continue
  const source = 'seo-pages/places/germany/' + file
  const text = fs.readFileSync(path.join(base, file), 'utf8')
    const hasSevenLanguagePage = ['cs','de','en','es','fr','it','nl'].every(lang => new RegExp('(^|[,{\s])' + lang + '\s*:', 'm').test(text))
  const declaresPageId = /DESTINATION_ID\s*=\s*['\"]de-[a-z0-9-]+['\"]/.test(text) || /\bid:\s*['\"]de-[a-z0-9-]+['\"]/.test(text)
  const hasMapTarget = /CENTER\s*=|coordinates:\s*\[|coordinates:\s*\[/ .test(text)
  if ((hasSevenLanguagePage || declaresPageId || hasMapTarget) && !sources.has(source)) {
    missing.push(source)
  }
}
if (missing.length) {
  throw new Error('Completed German city/landmark pages missing from data/geography/registry.json:\n' + missing.join('\n'))
}
for (const item of registry.destinations) {
  if (item.record_status !== 'active' || !['source_implemented','published'].includes(item.publication_status)) continue
  if (!item.source_file || !fs.existsSync(path.join(ROOT, item.source_file))) {
    throw new Error('Active public destination has no existing page source: ' + item.id)
  }
  if (!item.route || !routes.has(item.route)) throw new Error('Active public destination missing route: ' + item.id)
}

// Global registration contract: every active implemented destination must have
// a real source, unique route, seven locales, valid coordinates and a registry record.
const publicDestinations = registry.destinations.filter(item => item.record_status === 'active' && ['source_implemented','published'].includes(item.publication_status))
for (const item of publicDestinations) {
  if (!item.id || !item.route || !item.source_file || !fs.existsSync(path.join(ROOT, item.source_file))) throw new Error('Active public destination has incomplete page registration: ' + item.id)
  if (!Array.isArray(item.supported_languages) || !['cs','de','en','es','fr','it','nl'].every(lang => item.supported_languages.includes(lang))) throw new Error('Active public destination must support all seven locales: ' + item.id)
  if (!Number.isFinite(item.coordinates?.lat) || !Number.isFinite(item.coordinates?.lon)) throw new Error('Active public destination has no map coordinates: ' + item.id)
}


// Scan all country folders for finished handler-backed destination modules, not
// only Germany. A complete public page must be registered before it can enter
// sitemap/map generation or ship without the relation contract.
const regions = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/regions.json'), 'utf8'))
const registeredPageSources = new Set([
  ...registry.destinations.map(item => item.source_file).filter(Boolean),
  ...(regions.regions || []).map(item => item.source_file).filter(Boolean),
  ...['austria','czechia','germany','italy','liechtenstein','slovakia','switzerland'].map(country => 'seo-pages/places/' + country + '.js')
])
const placesRoot = path.join(ROOT, 'seo-pages/places')
function walkCountryPages(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) { walkCountryPages(absolute); continue }
    if (!entry.isFile() || !entry.name.endsWith('.js')) continue
    const source = path.relative(ROOT, absolute).split(path.sep).join('/')
    if (registeredPageSources.has(source) || pendingSources.has(source)) continue
    const text = fs.readFileSync(absolute, 'utf8')
    const completedPage = (!/Response\.redirect\s*\(/.test(text) && /export\s+(?:async\s+)?function\s+onRequest(?:Get|Post)?\b/.test(text))
      || (/export\s+default\s*\{/.test(text) && /\bid\s*:\s*['"](?:at|ch|cz|de|fr|it|li|sk|va)-[a-z0-9-]+['"]/.test(text) && /coordinates\s*:/.test(text))
    if (completedPage) throw new Error('Completed destination page is not registered: ' + source)
  }
}
for (const entry of fs.readdirSync(placesRoot, { withFileTypes: true })) {
  if (entry.isDirectory() && !entry.name.startsWith('_')) walkCountryPages(path.join(placesRoot, entry.name))
}

console.log('Completed page registration PASS: ' + files.length + ' German sources scanned; all completed destinations registered.')
