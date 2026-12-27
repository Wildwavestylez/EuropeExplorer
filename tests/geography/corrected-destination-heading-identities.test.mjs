import test from 'node:test'
import { execFileSync } from 'node:child_process'

test('corrected destination headings render consistently in all seven SSR locales', () => {
  execFileSync(process.execPath, ['scripts/geography/audit-destination-headings.mjs', '--files',
    'seo-pages/places/austria/lienz.js', 'seo-pages/places/austria/rattenberg.js',
    'seo-pages/places/germany/aschersleben.js', 'seo-pages/places/germany/bad-bentheim.js',
    'seo-pages/places/germany/bad-saulgau.js', 'seo-pages/places/germany/bergen.js',
    'seo-pages/places/germany/biberach-an-der-riss.js', 'seo-pages/places/germany/contwig.js',
    'seo-pages/places/germany/einbeck.js', 'seo-pages/places/germany/friesoythe.js',
    'seo-pages/places/germany/gifhorn.js', 'seo-pages/places/germany/hildburghausen.js',
    'seo-pages/places/germany/kirn.js', 'seo-pages/places/germany/luebbenau-spreewald.js',
    'seo-pages/places/germany/nordhorn.js',
    'seo-pages/places/italy/belluno.js', 'seo-pages/places/italy/muggia.js',
    'seo-pages/places/italy/monfalcone.js', 'seo-pages/places/italy/feltre.js',
    'seo-pages/places/italy/padova.js', 'seo-pages/places/italy/albignasego.js',
    'seo-pages/places/italy/rovigo.js'], { stdio: 'inherit' })
})
