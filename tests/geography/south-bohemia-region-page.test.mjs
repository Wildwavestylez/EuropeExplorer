import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'

const page = fs.readFileSync(new URL('../../functions/[lang]/places/czechia/south-bohemia.js', import.meta.url), 'utf8')
const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

test('South Bohemia regional guide links to Vimperk in all seven locales', () => {
  for (const locale of locales) assert.match(page, new RegExp('^\\s*' + locale + ': \\{', 'm'), 'missing locale ' + locale)
  const route = '/places/czechia/vimperk'
  assert.ok(page.includes(route), 'missing Vimperk regional card')
  assert.equal(page.split(route).length - 1, 7, 'Vimperk must appear in all seven locales')
})
