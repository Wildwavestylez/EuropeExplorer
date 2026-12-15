import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const RELATIONS_DIR = path.join(ROOT, 'data/geography/relations')
const ASSET_HOST = 'europe-explorer.pages.dev'

export function installRelationAssetFetch() {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (input, init) => {
    const url = input instanceof URL
      ? input
      : new URL(typeof input === 'string' ? input : input.url)
    const match = url.hostname === ASSET_HOST
      ? url.pathname.match(/^\/data\/geography\/relations\/([a-z0-9-]+)\.json$/)
      : null

    if (!match) return originalFetch(input, init)

    const file = path.join(RELATIONS_DIR, match[1] + '.json')
    if (!fs.existsSync(file)) return new Response('Not found', { status: 404 })
    return new Response(fs.readFileSync(file, 'utf8'), {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' }
    })
  }
  return () => { globalThis.fetch = originalFetch }
}
