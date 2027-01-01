import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const args = process.argv.slice(2)
let files = []

if (args[0] === '--changed') {
  const base = process.env.EE_BASE_SHA || 'HEAD^'
  const head = process.env.EE_HEAD_SHA || 'HEAD'
  files = execFileSync('git', ['diff', '--name-only', base, head], { cwd: root, encoding: 'utf8' })
    .split(/\r?\n/).filter(Boolean)
} else if (args[0] === '--files') {
  files = args.slice(1)
} else if (args[0] === '--all') {
  const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const absolute = path.join(directory, entry.name)
    if (entry.isDirectory()) return walk(absolute)
    return entry.isFile() && entry.name.endsWith('.js') && !entry.name.endsWith('/_middleware.js') ? [path.relative(root, absolute).split(path.sep).join('/')] : []
  })
  files = walk(path.join(root, 'seo-pages/places'))
} else {
  console.error('Usage: node scripts/geography/audit-destination-headings.mjs --changed | --files <page.js...>')
  process.exit(2)
}

const pageFiles = [...new Set(files)].filter(file =>
  /^seo-pages\/places\//.test(file) && file.endsWith('.js') && !file.endsWith('/_middleware.js')
)
if (pageFiles.length === 0) {
  console.log('Destination heading audit: no destination page source changed; skipped.')
  process.exit(0)
}

function decode(value) {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
}
function one(html, pattern, label, file, locale) {
  const match = html.match(pattern)
  if (!match) throw new Error(file + ' [' + locale + '] missing ' + label)
  return decode(match[1].trim())
}
function identity(text, label, file, locale) {
  const match = text.match(/^(.+?)\s+[–—|:]\s+/)
  if (!match) throw new Error(file + ' [' + locale + '] ' + label + ' has no destination identity prefix: ' + text)
  return match[1].trim()
}

let tested = 0
const failures = []
for (const file of pageFiles) {
  const absolute = path.join(root, file)
  if (!fs.existsSync(absolute)) { failures.push(file + ' does not exist'); continue }
  try {
    const route = await import(pathToFileURL(absolute).href + '?heading-audit=' + Date.now())
    if (typeof route.onRequestGet !== 'function') throw new Error(file + ' must export onRequestGet')
    for (const locale of locales) {
      const response = await route.onRequestGet({ params: { lang: locale } })
      if (response.status !== 200) throw new Error(file + ' [' + locale + '] returned HTTP ' + response.status)
      const html = await response.text()
      const h1 = one(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i, 'H1', file, locale).replace(/<[^>]+>/g, '')
      const title = one(html, /<title[^>]*>([\s\S]*?)<\/title>/i, 'SEO title', file, locale)
      const og = one(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["'][^>]*>/i, 'Open Graph title', file, locale)
      const breadcrumbContainerMatch = html.match(/<(nav|div)\b(?=[^>]*(?:aria-label=["']Breadcrumb["']|class=["'][^"']*\b(?:crumb|breadcrumb)\b[^"']*["']))[^>]*>([\s\S]*?)<\/\1>/i)
      if (!breadcrumbContainerMatch) throw new Error(file + ' [' + locale + '] missing breadcrumb container')
      const breadcrumbHtml = breadcrumbContainerMatch[2]
      const currentBreadcrumbMatches = [...breadcrumbHtml.matchAll(/aria-current=["']page["'][^>]*>([\s\S]*?)<\/[^>]+>/gi)]
      let breadcrumb
      if (currentBreadcrumbMatches.length) {
        breadcrumb = decode(currentBreadcrumbMatches[currentBreadcrumbMatches.length - 1][1].trim()).replace(/<[^>]+>/g, '').trim()
      } else {
        const breadcrumbText = decode(breadcrumbHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
        const breadcrumbParts = breadcrumbText.split(/\s*(?:›|»|·|>|→|\/)\s*/).filter(Boolean)
        breadcrumb = (breadcrumbParts[breadcrumbParts.length - 1] || '').trim()
      }
      if (!breadcrumb) throw new Error(file + ' [' + locale + '] missing current breadcrumb label')
      const h1Identity = h1.trim()
      const titleIdentity = identity(title, 'SEO title', file, locale)
      const ogIdentity = identity(og, 'OG title', file, locale)
      if (h1Identity !== titleIdentity) throw new Error(file + ' [' + locale + '] H1/title mismatch: ' + h1Identity + ' vs ' + titleIdentity)
      if (h1Identity !== ogIdentity) throw new Error(file + ' [' + locale + '] H1/OG title mismatch: ' + h1Identity + ' vs ' + ogIdentity)
      if (h1Identity !== breadcrumb.trim()) throw new Error(file + ' [' + locale + '] H1/current breadcrumb mismatch: ' + h1Identity + ' vs ' + breadcrumb.trim())
      const jsonLdMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
      const cityNames = []
      for (const match of jsonLdMatches) {
        try {
          const parsed = JSON.parse(match[1])
          const records = Array.isArray(parsed) ? parsed : [parsed]
          for (const record of records) if (record && (record['@type'] === 'City' || record['@type'] === 'Place' || record['@type'] === 'TouristDestination') && typeof record.name === 'string') cityNames.push(record.name)
        } catch { /* other JSON-LD blocks are validated by the existing page contract */ }
      }
      if (cityNames.length && !cityNames.includes(h1Identity)) throw new Error(file + ' [' + locale + '] structured destination name differs from H1 ' + h1Identity + ': ' + cityNames.join(', '))
      tested++
    }
  } catch (error) { failures.push(error.message) }
}
if (failures.length) {
  console.error('Destination heading identity audit FAILED:\n' + failures.join('\n'))
  process.exit(1)
}
console.log('Destination heading identity audit PASS: ' + pageFiles.length + ' changed destinations × 7 locales = ' + tested + ' SSR HTML variants; H1/title/OG/breadcrumb/structured identity checked.')
