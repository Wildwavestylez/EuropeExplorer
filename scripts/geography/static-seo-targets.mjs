export const LOCALES = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']

// Prague and its active registered landmarks are selected dynamically by ID prefix.
export const PRAGUE_HUB_ID = 'cz-prague'
export const PRAGUE_LANDMARK_PREFIX = 'cz-prague-'

// Current district-seat destinations in Central Bohemia, South Bohemia and South Moravia.
export const DISTRICT_SEAT_IDS = [
  'cz-benesov',
  'cz-beroun',
  'cz-kladno',
  'cz-kolin',
  'cz-kutna-hora',
  'cz-melnik',
  'cz-mlada-boleslav',
  'cz-nymburk',
  'cz-pribram',
  'cz-rakovnik',
  'cz-ricany',
  'cz-cernosice',
  'cz-ceske-budejovice',
  'cz-cesky-krumlov',
  'cz-jindrichuv-hradec',
  'cz-pisek',
  'cz-prachatice',
  'cz-strakonice',
  'cz-tabor',
  'cz-brno',
  'cz-blansko',
  'cz-breclav',
  'cz-hodonin',
  'cz-vyskov',
  'cz-znojmo'
]

// Explicit landmark and tourism priorities. Lednice currently has only the
// registered Lednice-Valtice Area guide, not a standalone Lednice destination.
export const EXTRA_DESTINATION_IDS = [
  'cz-lednice',
  'cz-lednicko-valticky-areal',
  'cz-trebon',
  'cz-hluboka-nad-vltavou',
  'cz-karlstejn'
]

export function resolveStaticSeoTargets(registry) {
  const destinations = Array.isArray(registry?.destinations) ? registry.destinations : []
  const byId = new Map(destinations.map(destination => [destination.id, destination]))
  const ids = new Set([
    PRAGUE_HUB_ID,
    ...destinations.filter(destination => destination.id.startsWith(PRAGUE_LANDMARK_PREFIX)).map(destination => destination.id),
    ...DISTRICT_SEAT_IDS,
    ...EXTRA_DESTINATION_IDS
  ])
  return [...ids].map(id => byId.get(id)).filter(Boolean)
}

export function missingStaticSeoTargetIds(registry) {
  const destinations = Array.isArray(registry?.destinations) ? registry.destinations : []
  const existing = new Set(destinations.map(destination => destination.id))
  const ids = new Set([
    PRAGUE_HUB_ID,
    ...DISTRICT_SEAT_IDS,
    ...EXTRA_DESTINATION_IDS
  ])
  return [...ids].filter(id => !existing.has(id))
}
