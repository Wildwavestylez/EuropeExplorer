import test from 'node:test'
import assert from 'node:assert/strict'
import {getStaticSeoCacheBaseline} from '../../scripts/geography/static-seo-cache-baseline.mjs'

test('incremental static SEO baseline excludes destinations rendered in the current run', () => {
  const targets = [
    {id: 'fr-angers'},
    {id: 'fr-cholet'},
    {id: 'fr-nantes'},
    {id: 'fr-pays-de-la-loire'}
  ]
  const incrementalIds = new Set(['fr-cholet', 'fr-nantes', 'fr-pays-de-la-loire'])
  const locales = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
  const result = getStaticSeoCacheBaseline(targets, incrementalIds, locales)
  assert.deepEqual(result.baselineDestinations.map(item => item.id), ['fr-angers'])
  assert.equal(result.expectedBaselineEntries, 7)
})

test('incremental static SEO baseline still requires every unaffected destination locale', () => {
  const targets = [{id: 'fr-angers'}, {id: 'fr-cholet'}]
  const result = getStaticSeoCacheBaseline(targets, new Set(['fr-cholet']), ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.equal(result.expectedBaselineEntries, 7)
  assert.equal(result.baselineDestinations.length, 1)
})

test('empty incremental target set requires the complete existing baseline', () => {
  const targets = [{id: 'fr-angers'}, {id: 'fr-cholet'}]
  const result = getStaticSeoCacheBaseline(targets, new Set(), ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl'])
  assert.equal(result.expectedBaselineEntries, 14)
})
