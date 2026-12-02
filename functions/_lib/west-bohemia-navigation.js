import relationsData from '../../data/geography/relations.json' with { type: 'json' }

const SITE_PATH = '/places/czechia'
const REGION_PATH = '/places/czechia/west-bohemia'

const COPY = {
  cs: { country: 'Česko', region: 'Západní Čechy', current: 'Právě prohlížíte', heading: 'Pokračujte v objevování Západních Čech', intro: 'Objevujte další místa propojená geografickými a redakčními souvislostmi napříč regiony.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] },
  de: { country: 'Tschechien', region: 'Westböhmen', current: 'Aktuelle Seite', heading: 'Westböhmen weiter entdecken', intro: 'Entdecken Sie weitere Orte, die geografisch und redaktionell über Regionen hinweg miteinander verbunden sind.', places: ['Pilsen', 'Karlsbad', 'Marienbad', 'Eger', 'Taus'] },
  en: { country: 'Czechia', region: 'West Bohemia', current: 'Current page', heading: 'Discover more of West Bohemia', intro: 'Explore other destinations connected through geographic and editorial relationships across regions.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] },
  es: { country: 'Chequia', region: 'Bohemia Occidental', current: 'Página actual', heading: 'Sigue descubriendo Bohemia Occidental', intro: 'Descubre otros destinos conectados por relaciones geográficas y editoriales más allá de una sola región.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] },
  fr: { country: 'Tchéquie', region: 'Bohême occidentale', current: 'Page actuelle', heading: 'Poursuivez la découverte de la Bohême occidentale', intro: 'Découvrez d’autres destinations reliées par des liens géographiques et éditoriaux au-delà d’une seule région.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] },
  it: { country: 'Cechia', region: 'Boemia occidentale', current: 'Pagina attuale', heading: 'Continua a scoprire la Boemia occidentale', intro: 'Scopri altre destinazioni collegate da relazioni geografiche ed editoriali anche oltre i confini regionali.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] },
  nl: { country: 'Tsjechië', region: 'West-Bohemen', current: 'Huidige pagina', heading: 'Ontdek meer van West-Bohemen', intro: 'Ontdek andere bestemmingen die via geografische en redactionele relaties over regiogrenzen heen verbonden zijn.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb', 'Domažlice'] }
}

const DESTINATIONS = [
  { id: 'cz-domazlice', route: '/domazlice', labelIndex: 4, note: { cs: 'Historické centrum Chodska a Chodský hrad', de: 'Historisches Zentrum des Chodenlandes und Chodenburg', en: 'Historic heart of the Chod region and Chod Castle', es: 'Centro histórico de la región de los chod y castillo Chodský', fr: 'Cœur historique du pays chod et château des Chod', it: 'Cuore storico dei Chod e castello dei Chod', nl: 'Historisch hart van het Chodenland en het Chodenkasteel' } },
  { id: 'cz-plzen', route: '/plzen', labelIndex: 0, note: { cs: 'Královské město a kolébka plzeňského ležáku', de: 'Königsstadt und Heimat des Pilsner Biers', en: 'A royal city and the birthplace of Pilsner lager', es: 'Ciudad real y cuna de la cerveza pilsner', fr: 'Cité royale et berceau de la bière pils', it: 'Città reale e patria della birra pils', nl: 'Koningsstad en bakermat van pils' } },
  { id: 'cz-karlovy-vary', route: '/karlovy-vary', labelIndex: 1, note: { cs: 'Kolonády, Vřídlo a slavná lázeňská tradice', de: 'Kolonnaden, Sprudel und große Kurtradition', en: 'Colonnades, the Hot Spring and spa heritage', es: 'Columnatas, aguas termales y tradición balnearia', fr: 'Colonnades, sources chaudes et tradition thermale', it: 'Colonnati, sorgenti calde e tradizione termale', nl: 'Colonnades, warme bronnen en kuurtraditie' } },
  { id: 'cz-marianske-lazne', route: '/marianske-lazne', labelIndex: 2, note: { cs: 'Parky, Zpívající fontána a minerální prameny', de: 'Parkanlagen, Singende Fontäne und Mineralquellen', en: 'Parks, the Singing Fountain and mineral springs', es: 'Parques, fuente cantarina y manantiales minerales', fr: 'Parcs, fontaine chantante et sources minérales', it: 'Parchi, fontana cantante e sorgenti minerali', nl: 'Parken, zingende fontein en mineraalbronnen' } },
  { id: 'cz-cheb', route: '/cheb', labelIndex: 3, note: { cs: 'Špalíček, hrad a středověké pohraničí', de: 'Špalíček, Burg und mittelalterliches Grenzland', en: 'Špalíček, the castle and medieval borderlands', es: 'Špalíček, el castillo y la frontera medieval', fr: 'Špalíček, château et frontières médiévales', it: 'Špalíček, castello e frontiera medievale', nl: 'Špalíček, kasteel en middeleeuws grensland' } }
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

export function westBohemiaRelated(lang, currentId, customIntro = '') {
  const t = COPY[lang]
  if (!t) return ''
  const links = relationsData.relations?.[currentId]?.[lang] ?? []
  if (!links.length) return ''

  const cards = links.map(item => '<a href="/' + lang + esc(item.route) + '" style="display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none"><strong style="display:block;margin-bottom:7px">' + esc(item.name) + '</strong><span style="display:block;color:#aab8c2;font-size:13px;line-height:1.55">' + esc(item.type.replace(/_/g, ' ')) + '</span><span style="display:block;margin-top:12px;color:#e5a45f;font:11px monospace">' + esc(DISTANCE_LABEL[lang]) + ' ' + item.distance_km + ' km</span></a>').join('')

  return '<section aria-labelledby="west-bohemia-related" style="padding:34px clamp(22px,5.5vw,90px);border-top:1px solid #263647"><div style="max-width:1180px;margin:0 auto"><p style="color:#e5a45f;font:11px monospace;letter-spacing:1.5px;text-transform:uppercase">' + esc(t.region) + '</p><h2 id="west-bohemia-related" style="font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0">' + esc(t.heading) + '</h2><p style="color:#aab8c2;line-height:1.7;max-width:720px">' + esc(customIntro || t.intro) + '</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0">' + cards + '</div><a href="/' + lang + REGION_PATH + '" style="display:inline-block;color:#f2b36e;text-decoration:none;font-weight:700">' + esc(t.region) + ' – ' + esc(t.current) + ' ↗</a></div></section>'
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
