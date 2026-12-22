import {getDestinationRelations} from '../../functions/_lib/relations-loader.js'
import destinationPhotoIndex from '../../data/geography/destination-photos.json' with { type: 'json' }


const SITE_PATH = '/places/czechia'
const REGION_PATH = '/places/czechia/west-bohemia'

const COPY = {
  cs: { country: 'Česko', region: 'Západní Čechy', current: 'Právě prohlížíte', heading: 'Pokračujte v objevování Evropy', intro: 'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] },
  de: { country: 'Tschechien', region: 'Westböhmen', current: 'Aktuelle Seite', heading: 'Europa weiter entdecken', intro: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.', places: ['Pilsen', 'Karlsbad', 'Marienbad', 'Eger', 'Taus', 'Přeštice', 'Plasy', 'Rokycany', 'Tachau'] },
  en: { country: 'Czechia', region: 'West Bohemia', current: 'Current page', heading: 'Keep exploring Europe', intro: 'The eight closest other destinations by straight-line distance, regardless of regional or national borders.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] },
  es: { country: 'Chequia', region: 'Bohemia Occidental', current: 'Página actual', heading: 'Sigue descubriendo Europa', intro: 'Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] },
  fr: { country: 'Tchéquie', region: 'Bohême occidentale', current: 'Page actuelle', heading: 'Continuez à explorer l’Europe', intro: 'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] },
  it: { country: 'Cechia', region: 'Boemia occidentale', current: 'Pagina attuale', heading: 'Continua a esplorare l’Europa', intro: 'Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] },
  nl: { country: 'Tsjechië', region: 'West-Bohemen', current: 'Huidige pagina', heading: 'Ontdek verder in Europa', intro: 'De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice', 'Přeštice', 'Plasy', 'Rokycany', 'Tachov'] }
}

const DESTINATIONS = [
  { id: 'cz-domazlice', route: '/domazlice', labelIndex: 4, note: { cs: 'Historické centrum Chodska a Chodský hrad', de: 'Historisches Zentrum des Chodenlandes und Chodenburg', en: 'Historic heart of the Chod region and Chod Castle', es: 'Centro histórico de la región de los chod y castillo Chodský', fr: 'Cœur historique du pays chod et château des Chod', it: 'Cuore storico dei Chod e castello dei Chod', nl: 'Historisch hart van het Chodenland en het Chodenkasteel' } },
  { id: 'cz-plzen', route: '/plzen', labelIndex: 0, note: { cs: 'Královské město a kolébka plzeňského ležáku', de: 'Königsstadt und Heimat des Pilsner Biers', en: 'A royal city and the birthplace of Pilsner lager', es: 'Ciudad real y cuna de la cerveza pilsner', fr: 'Cité royale et berceau de la bière pils', it: 'Città reale e patria della birra pils', nl: 'Koningsstad en bakermat van pils' } },
  { id: 'cz-karlovy-vary', route: '/karlovy-vary', labelIndex: 1, note: { cs: 'Kolonády, Vřídlo a slavná lázeňská tradice', de: 'Kolonnaden, Sprudel und große Kurtradition', en: 'Colonnades, the Hot Spring and spa heritage', es: 'Columnatas, aguas termales y tradición balnearia', fr: 'Colonnades, sources chaudes et tradition thermale', it: 'Colonnati, sorgenti calde e tradizione termale', nl: 'Colonnades, warme bronnen en kuurtraditie' } },
  { id: 'cz-marianske-lazne', route: '/marianske-lazne', labelIndex: 2, note: { cs: 'Parky, Zpívající fontána a minerální prameny', de: 'Parkanlagen, Singende Fontäne und Mineralquellen', en: 'Parks, the Singing Fountain and mineral springs', es: 'Parques, fuente cantarina y manantiales minerales', fr: 'Parcs, fontaine chantante et sources minérales', it: 'Parchi, fontana cantante e sorgenti minerali', nl: 'Parken, zingende fontein en mineraalbronnen' } },
  { id: 'cz-cheb', route: '/cheb', labelIndex: 3, note: { cs: 'Špalíček, hrad a středověké pohraničí', de: 'Špalíček, Burg und mittelalterliches Grenzland', en: 'Špalíček, the castle and medieval borderlands', es: 'Špalíček, el castillo y la frontera medieval', fr: 'Špalíček, château et frontières médiévales', it: 'Špalíček, castello e frontiera medievale', nl: 'Špalíček, kasteel en middeleeuws grensland' } },
  { id: 'cz-prestice', route: '/prestice', labelIndex: 5, note: { cs: 'Monumentální poutní chrám Nanebevzetí Panny Marie', de: 'Monumentale Wallfahrtskirche Mariä Himmelfahrt', en: 'Monumental pilgrimage church of the Assumption', es: 'Monumental iglesia de peregrinación de la Asunción', fr: 'Monumentale église de pèlerinage de l’Assomption', it: 'Monumentale chiesa di pellegrinaggio dell’Assunzione', nl: 'Monumentale bedevaartskerk van Maria-Tenhemelopneming' } },
  { id: 'cz-plasy', route: '/plasy', labelIndex: 6, note: { cs: 'Santiniho konvent na tisících dubových pilotech ve vodě', de: 'Santinis Konvent auf Tausenden Eichenpfählen im Wasser', en: 'Santini’s convent on thousands of oak piles in water', es: 'El convento de Santini sobre miles de pilotes de roble bajo el agua', fr: 'Le couvent de Santini sur des milliers de pilotis de chêne immergés', it: 'Il convento di Santini su migliaia di pali di quercia immersi', nl: 'Santini’s convent op duizenden eiken palen onder water' } },
  { id: 'cz-rokycany', route: '/rokycany', labelIndex: 7, note: { cs: 'Kostel Panny Marie Sněžné a Muchův obraz na radnici', de: 'Kirche Mariä Schnee und Muchas Gemälde im Rathaus', en: 'Church of Our Lady of the Snows and Mucha painting in the town hall', es: 'Iglesia de Nuestra Señora de las Nieves y pintura de Mucha en el ayuntamiento', fr: 'Église Notre-Dame-des-Neiges et tableau de Mucha à l’hôtel de ville', it: 'Chiesa della Madonna della Neve e dipinto di Mucha nel municipio', nl: 'Kerk van Onze-Lieve-Vrouw ter Sneeuw en Mucha-schilderij in het stadhuis' } },
  { id: 'cz-tachov', route: '/tachov', labelIndex: 8, note: { cs: 'Královské město s dochovanými hradbami a jízdárnou ve Světcích', de: 'Königsstadt mit Stadtmauer und Reithalle in Světce', en: 'Royal town with medieval walls and the Světce riding hall', es: 'Ciudad real con murallas y la escuela ecuestre de Světce', fr: 'Cité royale aux remparts et au manège de Světce', it: 'Città reale con mura medievali e maneggio di Světce', nl: 'Koningsstad met middeleeuwse muren en manege in Světce' } },
]


const DISTANCE_LABEL = {
  cs: 'přibližně', de: 'ca.', en: 'approx.', es: 'aprox.', fr: 'env.', it: 'circa', nl: 'ca.'
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

export function westBohemiaBreadcrumb(lang, currentId) {
  const t = COPY[lang]
  const current = DESTINATIONS.find(item => item.id === currentId)
  if (!t || !current) return ''
  return '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + SITE_PATH + '">' + esc(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + esc(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + esc(t.places[current.labelIndex]) + '</span></nav>'
}

export async function westBohemiaRelated(lang, currentId, customIntro = '') {
  const t = COPY[lang]
  if (!t) return ''
  const relations = await getDestinationRelations(currentId)
  const links = relations?.[lang] ?? []
  // Some older destinations do not yet have a generated relation shard. Keep
  // the discovery section complete with the curated West Bohemia destinations
  // rather than silently dropping the Nearest 8 block from all language pages.
  const fallback = DESTINATIONS.filter(item => item.id !== currentId).slice(0, 8).map(item => ({
    route: SITE_PATH + item.route,
    name: t.places[item.labelIndex],
    type: item.note[lang],
    distance_km: null
  }))
  const displayLinks = links.length >= 8 ? links : fallback
  if (displayLinks.length < 8) return ''

  const cards = displayLinks.slice(0, 8).map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo?.src ? '<img src="' + esc(photo.src) + '" alt="" width="320" height="180" loading="lazy" decoding="async" style="display:block;flex:0 0 30%;width:30%;min-width:100px;max-width:180px;aspect-ratio:16/9;height:auto;object-fit:cover;border-radius:8px">' : ''
    return '<a href="/' + lang + esc(item.route) + '" style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none;min-width:0"><span style="display:block;flex:1;min-width:0"><strong style="display:block;margin-bottom:7px;overflow-wrap:anywhere">' + esc(item.name) + '</strong><span style="display:block;color:#aab8c2;font-size:13px;line-height:1.55">' + esc(item.type.replace(/_/g, ' ')) + '</span>' + (item.distance_km != null ? '<span style="display:block;margin-top:12px;color:#e5a45f;font:11px monospace">' + esc(DISTANCE_LABEL[lang]) + ' ' + item.distance_km + ' km</span>' : '') + '</span>' + image + '</a>'
  }).join('')

  return '<section aria-labelledby="west-bohemia-related" style="padding:34px clamp(22px,5.5vw,90px);border-top:1px solid #263647"><div style="max-width:1180px;margin:0 auto"><p style="color:#e5a45f;font:11px monospace;letter-spacing:1.5px;text-transform:uppercase">' + esc(t.region) + '</p><h2 id="west-bohemia-related" style="font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0">' + esc(t.heading) + '</h2><p style="color:#aab8c2;line-height:1.7;max-width:720px">' + esc(t.intro) + '</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0">' + cards + '</div><a href="/' + lang + REGION_PATH + '" style="display:inline-block;color:#f2b36e;text-decoration:none;font-weight:700">' + esc(t.region) + ' – ' + esc(t.current) + ' ↗</a></div></section>'
}

export function westBohemiaBreadcrumbSchema(lang, currentId) {
  const t = COPY[lang]
  const current = DESTINATIONS.find(item => item.id === currentId)
  if (!t || !current) return ''
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: 'https://europe-explorer.org/' + lang + SITE_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: 'https://europe-explorer.org/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: t.places[current.labelIndex], item: 'https://europe-explorer.org/' + lang + SITE_PATH + current.route }
    ]
  }
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>'
}
