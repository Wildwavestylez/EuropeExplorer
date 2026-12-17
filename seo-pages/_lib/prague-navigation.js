import {getLocalLandmarkRelations} from './local-relations-loader.js'

const SITE = 'https://europe-explorer.org'
const COUNTRY_PATH = '/places/czechia'
const REGION_PATH = '/places/czechia/prague'
const COPY = {
  cs: { country: 'Česká republika', region: 'Praha', current: 'Právě prohlížíte', heading: 'Pokračujte v objevování Evropy', intro: 'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.', back: 'Praha – právě prohlížíte' },
  de: { country: 'Tschechien', region: 'Prag', current: 'Aktuelle Seite', heading: 'Europa weiter entdecken', intro: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.', back: 'Prag – aktuelle Seite' },
  en: { country: 'Czechia', region: 'Prague', current: 'Current page', heading: 'Keep exploring Europe', intro: 'The eight closest other destinations by straight-line distance, regardless of regional or national borders.', back: 'Prague – current page' },
  es: { country: 'Chequia', region: 'Praga', current: 'Página actual', heading: 'Sigue descubriendo Europa', intro: 'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.', back: 'Praga – página actual' },
  fr: { country: 'Tchéquie', region: 'Prague', current: 'Page actuelle', heading: 'Continuez à explorer l’Europe', intro: 'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.', back: 'Prague – page actuelle' },
  it: { country: 'Cechia', region: 'Praga', current: 'Pagina attuale', heading: 'Continua a esplorare l’Europa', intro: 'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.', back: 'Praga – pagina attuale' },
  nl: { country: 'Tsjechië', region: 'Praag', current: 'Huidige pagina', heading: 'Ontdek verder in Europa', intro: 'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.', back: 'Praag – huidige pagina' }
}
const DISTANCE = { cs: 'přibližně', de: 'ca.', en: 'approx.', es: 'aprox.', fr: 'env.', it: 'circa', nl: 'ca.' }
const TYPE = {
  cs: { city: 'město', landmark: 'památka', historic_area: 'historická oblast', museum: 'muzeum', natural_place: 'přírodní místo', other: 'destinace' },
  de: { city: 'Stadt', landmark: 'Sehenswürdigkeit', historic_area: 'historisches Gebiet', museum: 'Museum', natural_place: 'Naturgebiet', other: 'Reiseziel' },
  en: { city: 'city', landmark: 'landmark', historic_area: 'historic area', museum: 'museum', natural_place: 'natural place', other: 'destination' },
  es: { city: 'ciudad', landmark: 'monumento', historic_area: 'zona histórica', museum: 'museo', natural_place: 'espacio natural', other: 'destino' },
  fr: { city: 'ville', landmark: 'monument', historic_area: 'quartier historique', museum: 'musée', natural_place: 'site naturel', other: 'destination' },
  it: { city: 'città', landmark: 'monumento', historic_area: 'area storica', museum: 'museo', natural_place: 'luogo naturale', other: 'destinazione' },
  nl: { city: 'stad', landmark: 'bezienswaardigheid', historic_area: 'historisch gebied', museum: 'museum', natural_place: 'natuurgebied', other: 'bestemming' }
}
const CURRENT = {
  'cz-prague-castle': { names: { cs: 'Pražský hrad', de: 'Prager Burg', en: 'Prague Castle', es: 'Castillo de Praga', fr: 'Château de Prague', it: 'Castello di Praga', nl: 'Praagse Burcht' }, slug: '/castle' },
  'cz-prague-wenceslas-square': { names: { cs: 'Václavské náměstí', de: 'Wenzelsplatz', en: 'Wenceslas Square', es: 'Plaza de Wenceslao', fr: 'Place Venceslas', it: 'Piazza San Venceslao', nl: 'Wenceslausplein' }, slug: '/wenceslas-square' },
  'cz-prague-charles-bridge': { names: { cs: 'Karlův most', de: 'Karlsbrücke', en: 'Charles Bridge', es: 'Puente de Carlos', fr: 'Pont Charles', it: 'Ponte Carlo', nl: 'Karelsbrug' }, slug: '/charles-bridge' }
}
function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
export function pragueBreadcrumb(lang, currentId = 'cz-prague-castle') {
  const t = COPY[lang]
  if (!t) return ''
  return '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + esc(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + esc(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(CURRENT[currentId]?.names?.[lang] || CURRENT['cz-prague-castle'].names[lang]) + '</span></nav>'
}
export function pragueBreadcrumbSchema(lang, currentId = 'cz-prague-castle') {
  const t = COPY[lang]
  if (!t) return ''
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: CURRENT[currentId]?.names?.[lang] || CURRENT['cz-prague-castle'].names[lang], item: SITE + '/' + lang + REGION_PATH + (CURRENT[currentId]?.slug || '/castle') }
    ]
  }
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>'
}
export async function pragueRelated(lang, currentId = 'cz-prague-castle') {
  const t = COPY[lang]
  if (!t) return ''
  const relations = await getLocalLandmarkRelations(currentId)
  const links = relations?.[lang] ?? []
  if (!links.length) return ''
  const cards = links.map(item => {
    const type = TYPE[lang][item.type] || TYPE[lang].other
    return '<a href="/' + lang + esc(item.route) + '" class="related-card"><strong>' + esc(item.name) + '</strong><span>' + esc(type) + '</span><small>' + esc(DISTANCE[lang]) + ' ' + item.distance_km + ' km</small></a>'
  }).join('')
  return '<section id="destination-local-landmarks" class="related" aria-labelledby="related-title"><div class="related-inner"><p class="region-label">' + esc(t.region) + '</p><h2 id="related-title">' + esc(t.heading) + '</h2><p class="related-intro">' + esc(t.intro) + '</p><div class="related-grid">' + cards + '</div><a class="region-link" href="/' + lang + REGION_PATH + '">' + esc(t.back) + ' ↗</a></div></section>'
}
