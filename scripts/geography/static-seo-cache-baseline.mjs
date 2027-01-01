export function getStaticSeoCacheBaseline(targets, incrementalIds, locales) {
  if (!Array.isArray(targets) || !(incrementalIds instanceof Set) || !Array.isArray(locales)) {
    throw new TypeError('Static SEO baseline requires targets, a Set of incremental IDs, and locales.')
  }
  const baselineDestinations = targets.filter(destination => !incrementalIds.has(destination.id))
  return {
    baselineDestinations,
    expectedBaselineEntries: baselineDestinations.length * locales.length
  }
}
