import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const PATCH_DIR = path.join(ROOT, 'data/geography/pending-registry-patches')
const REGISTRY_FILE = path.join(ROOT, 'data/geography/registry.json')
const PATCH_FILES = ['hr-central-dalmatia.json', 'hr-metkovic.json', 'fr-chaumont.json', 'fr-montpellier.json', 'fr-beziers.json', 'fr-cahors.json', 'fr-figeac.json', 'fr-mende.json', 'fr-marvejols.json', 'fr-perpignan.json', 'fr-canet-en-roussillon.json', 'fr-tarbes.json', 'fr-lourdes.json']

if (!fs.existsSync(PATCH_DIR)) {
  console.log('No pending registry patches.')
  process.exit(0)
}

const patchFiles = PATCH_FILES.filter(name => fs.existsSync(path.join(PATCH_DIR, name)))
if (!patchFiles.length) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'registry_changed=false\n')
  console.log('No targeted pending registry patches.')
  process.exit(0)
}

const registry = JSON.parse(fs.readFileSync(REGISTRY_FILE, 'utf8'))
const allowedFields = new Set([
  'record_status',
  'publication_status',
  'deployment_verified',
  'indexing_status',
  'photo',
  'editorial_notes',
  'discovery_scope',
  'parent_id'
])
let changed = 0

for (const filename of patchFiles) {
  const fullPath = path.join(PATCH_DIR, filename)
  const patch = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
  const item = registry.destinations.find(destination => destination.id === patch.id)
  if (!item) throw new Error('Registry patch target missing: ' + patch.id)

  if (patch.set && typeof patch.set === 'object' && !Array.isArray(patch.set)) {
    for (const [field, value] of Object.entries(patch.set)) {
      if (!allowedFields.has(field)) throw new Error('Unsupported registry patch field: ' + field)
      if (JSON.stringify(item[field]) !== JSON.stringify(value)) {
        item[field] = value
        changed += 1
        console.log('Applied registry field patch ' + patch.id + '.' + field)
      }
    }
  } else if (typeof patch.from === 'string' && typeof patch.to === 'string') {
    if (item.discovery_scope === patch.to) {
      console.log('Registry patch already applied ' + patch.id + ': ' + patch.to)
    } else if (item.discovery_scope === patch.from) {
      item.discovery_scope = patch.to
      changed += 1
      console.log('Applied registry patch ' + patch.id + ': ' + patch.from + ' -> ' + patch.to)
    } else {
      throw new Error('Unexpected discovery_scope for ' + patch.id + ': ' + item.discovery_scope + ' (expected ' + patch.from + ' or ' + patch.to + ')')
    }
  } else {
    throw new Error('Unsupported pending registry patch format: ' + filename)
  }
  fs.rmSync(fullPath)
}

if (changed) {
  registry.registry_version += 1
  registry.updated_at = new Date().toISOString().slice(0, 10)
  fs.writeFileSync(REGISTRY_FILE, JSON.stringify(registry, null, 2) + '\n')
  console.log('Updated registry version to ' + registry.registry_version)
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'registry_changed=true\n')
} else {
  console.log('Targeted pending registry patches were already applied; registry unchanged.')
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'registry_changed=false\n')
}
