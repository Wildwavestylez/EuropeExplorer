import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const photos = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/geography/destination-photos.json'), 'utf8')).photos || {}
const entries = Object.entries(photos).filter(([, photo]) => photo && typeof photo.src === 'string' && photo.src.startsWith('https://'))
const concurrency = 8
const maxAttempts = 3
const pause = ms => new Promise(resolve => setTimeout(resolve, ms))
let cursor = 0
const results = []

async function check([id, photo]) {
  let last = null
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(photo.src, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'Range': 'bytes=0-0',
          'User-Agent': 'EuropeExplorer-PhotoHealthAudit/1.0 (https://europe-explorer.org/)'
        },
        signal: AbortSignal.timeout(20000)
      })
      const contentType = response.headers.get('content-type') || ''
      const finalUrl = response.url || photo.src
      const ok = response.ok && /^image\//i.test(contentType)
      last = { id, src: photo.src, finalUrl, status: response.status, contentType, ok }
      try { await response.body?.cancel() } catch {}
      if (ok) return last
      if (![429, 500, 502, 503, 504].includes(response.status)) return last
      const retryAfter = Number(response.headers.get('retry-after') || 0)
      await pause(Math.max(retryAfter * 1000, 1000 * attempt * attempt))
    } catch (error) {
      last = { id, src: photo.src, ok: false, error: String(error?.message || error) }
      if (attempt < maxAttempts) await pause(1000 * attempt * attempt)
    }
  }
  return last || { id, src: photo.src, ok: false, error: 'unknown failure' }
}

async function worker() {
  while (true) {
    const index = cursor++
    if (index >= entries.length) return
    results[index] = await check(entries[index])
    if ((index + 1) % 100 === 0 || index + 1 === entries.length) {
      console.log('Checked ' + (index + 1) + '/' + entries.length + ' photo URLs')
    }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, entries.length) }, worker))
const failed = results.filter(result => !result?.ok)
const summary = { checked: results.length, passed: results.length - failed.length, failed: failed.length, failures: failed }
console.log(JSON.stringify(summary, null, 2))
if (failed.length) process.exitCode = 1
