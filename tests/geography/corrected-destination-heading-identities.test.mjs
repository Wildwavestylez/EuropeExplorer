import test from 'node:test'
import { execFileSync } from 'node:child_process'

test('seven corrected Italian destination headings render consistently in all SSR locales', () => {
  execFileSync(process.execPath, ['scripts/geography/audit-destination-headings.mjs', '--files',
    'seo-pages/places/italy/belluno.js', 'seo-pages/places/italy/muggia.js',
    'seo-pages/places/italy/monfalcone.js', 'seo-pages/places/italy/feltre.js',
    'seo-pages/places/italy/padova.js', 'seo-pages/places/italy/albignasego.js',
    'seo-pages/places/italy/rovigo.js'], { stdio: 'inherit' })
})
