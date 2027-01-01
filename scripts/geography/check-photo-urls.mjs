import fs from 'node:fs'
import path from 'node:path'

// Blocking live audit for active destination photos: 404, 429 and unverified responses remain failures.

const ROOT = process.cwd()
const registry = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/registry.json'), 'utf8'))
const photos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/destination-photos.json'), 'utf8')).photos || {}
const activeIds = new Set((registry.destinations || [])
  .filter(d => d.record_status === 'active' && ['source_implemented', 'published'].includes(d.publication_status))
  .map(d => d.id))
const entries = Object.entries(photos).filter(([id, photo]) =>
  activeIds.has(id) && photo && typeof photo.src === 'string' && photo.src.startsWith('https://')
)
const concurrency = 2
const maxAttempts = 3
const requestGapMs = 500
const timeoutMs = 12000
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
let nextRequestAt = 0
let cursor = 0
const results = []

async function pace() {
  const now = Date.now()
  const wait = Math.max(0, nextRequestAt - now)
  nextRequestAt = Math.max(now, nextRequestAt) + requestGapMs
  if (wait) await pause(wait)
}

async function requestImage(url, method) {
  await pace()
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    headers: {
      ...(method === 'GET' ? { Range: 'bytes=0-0' } : {}),
      'User-Agent': 'EuropeExplorer-PhotoHealthAudit/1.1 (https://europe-explorer.org/)'
    },
    signal: AbortSignal.timeout(timeoutMs)
  })
  const contentType = response.headers.get('content-type') || ''
  const result = {
    status: response.status,
    contentType,
    finalUrl: response.url || url,
    retryAfter: response.headers.get('retry-after') || null,
    ok: response.ok && /^image\//i.test(contentType)
  }
  try { await response.body?.cancel() } catch {}
  return result
}

function retryDelay(result, attempt) {
  const raw = result.retryAfter || ''
  const seconds = Number(raw)
  if (Number.isFinite(seconds) && seconds > 0) return Math.min(60000, seconds * 1000)
  const date = Date.parse(raw)
  if (Number.isFinite(date)) return Math.max(1000, Math.min(60000, date - Date.now()))
  return Math.min(30000, 3000 * attempt * attempt)
}

async function check([id, photo]) {
  let last = null
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      last = await requestImage(photo.src, 'HEAD')
      if (last.ok || last.status === 404) return { id, src: photo.src, ...last, classification: last.ok ? 'passed' : 'broken' }

      // Some image hosts reject HEAD or return an HTML response for it; verify with a one-byte GET.
      if ([403, 405, 501].includes(last.status) || !last.contentType || !/^image\//i.test(last.contentType)) {
        const getResult = await requestImage(photo.src, 'GET')
        last = getResult
        if (last.ok || last.status === 404) return { id, src: photo.src, ...last, classification: last.ok ? 'passed' : 'broken' }
      }

      if (last.status === 429 || [500, 502, 503, 504].includes(last.status)) {
        if (attempt < maxAttempts) await pause(retryDelay(last, attempt))
        continue
      }
      if (last.status === 403) return { id, src: photo.src, ...last, classification: 'unverified' }
      return { id, src: photo.src, ...last, classification: 'broken' }
    } catch (error) {
      last = { ok: false, error: String(error?.message || error), classification: 'unverified' }
      if (attempt < maxAttempts) await pause(3000 * attempt * attempt)
    }
  }
  const classification = last?.status === 429 ? 'rate-limited' : 'unverified'
  return { id, src: photo.src, ...last, ok: false, classification }
}

async function worker() {
  while (true) {
    const index = cursor++
    if (index >= entries.length) return
    results[index] = await check(entries[index])
    if ((index + 1) % 100 === 0 || index + 1 === entries.length) {
      console.log('Checked ' + (index + 1) + '/' + entries.length + ' active photo URLs')
    }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, entries.length) }, worker))
const broken = results.filter(result => result?.classification === 'broken')
const rateLimited = results.filter(result => result?.classification === 'rate-limited')
const unverified = results.filter(result => result?.classification === 'unverified')
const passed = results.filter(result => result?.classification === 'passed')
const summary = {
  checked: results.length,
  passed: passed.length,
  confirmedBroken: broken.length,
  rateLimited: rateLimited.length,
  unverified: unverified.length,
  failures: [...broken, ...rateLimited, ...unverified]
}
console.log(JSON.stringify(summary, null, 2))
if (broken.length || rateLimited.length || unverified.length) process.exitCode = 1
