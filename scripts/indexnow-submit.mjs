import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'

const HOST = 'europe-explorer.org'
const ORIGIN = 'https://europe-explorer.org'
const KEY_FILE = 'public/9b3eb9678024a44846927e4b122c3f50.txt'
const API = 'https://api.indexnow.org/indexnow'
const BASE = process.env.INDEXNOW_BASE_SHA || ''

function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)]
    .map(match => match[1].trim().replaceAll('&amp;', '&'))
}

function productionUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === HOST && !url.port
      && !url.username && !url.password && url.href.startsWith(ORIGIN + '/')
      ? url.href : null
  } catch { return null }
}

if (!/^[a-f0-9]{40}$/i.test(BASE)) {
  console.log('IndexNow: no valid previous main commit; skipping incremental submission.')
  process.exit(0)
}

let previousXml
try {
  previousXml = execFileSync('git', ['show', BASE + ':public/sitemap.xml'], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']})
} catch {
  // The first commit after sitemap generation may have no sitemap in its parent.
  // Do not turn a missing baseline into a full-site submission or a failed deploy.
  console.log('IndexNow: previous commit has no tracked sitemap.xml; safely skipping this first comparison.')
  process.exit(0)
}
const currentXml = readFileSync('public/sitemap.xml', 'utf8')
const previous = new Set(sitemapUrls(previousXml).map(productionUrl).filter(Boolean))
const candidates = [...new Set(sitemapUrls(currentXml).map(productionUrl).filter(Boolean))]
  .filter(url => !previous.has(url))

if (!candidates.length) {
  console.log('IndexNow: no newly added production sitemap URLs.')
  process.exit(0)
}

// A successful deploy must be visible on the canonical production sitemap first.
const liveResponse = await fetch(ORIGIN + '/sitemap.xml', {redirect: 'error'})
if (!liveResponse.ok) throw new Error('Production sitemap check failed: HTTP ' + liveResponse.status)
const liveXml = await liveResponse.text()
const liveUrls = new Set(sitemapUrls(liveXml).map(productionUrl).filter(Boolean))
const published = candidates.filter(url => liveUrls.has(url))
if (!published.length) {
  console.log('IndexNow: no new candidate URLs are live yet; skipping (deployment may have been skipped).')
  process.exit(0)
}

const key = readFileSync(KEY_FILE, 'utf8').trim()
if (!/^[a-f0-9]{32}$/i.test(key)) throw new Error('Invalid IndexNow key file content.')

for (let offset = 0; offset < published.length; offset += 10000) {
  const urlList = published.slice(offset, offset + 10000)
  const response = await fetch(API, {
    method: 'POST',
    headers: {'content-type': 'application/json; charset=utf-8'},
    body: JSON.stringify({host: HOST, key, keyLocation: ORIGIN + '/' + key + '.txt', urlList}),
  })
  if (response.status !== 200 && response.status !== 202) {
    const detail = await response.text()
    throw new Error('IndexNow rejected batch: HTTP ' + response.status + ' ' + detail)
  }
  console.log('IndexNow accepted ' + urlList.length + ' production URLs (HTTP ' + response.status + ').')
}
