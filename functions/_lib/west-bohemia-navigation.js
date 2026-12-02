const SITE_PATH = '/places/czechia'
const REGION_PATH = '/places/czechia/west-bohemia'

const COPY = {
  cs: { country: 'Česko', region: 'Západní Čechy', current: 'Právě prohlížíte', heading: 'Pokračujte v objevování Západních Čech', intro: 'Čtyři rozdílná města, která společně vyprávějí příběh západních Čech. Vyberte si další zastávku.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] },
  de: { country: 'Tschechien', region: 'Westböhmen', current: 'Aktuelle Seite', heading: 'Westböhmen weiter entdecken', intro: 'Vier unterschiedliche Städte erzählen gemeinsam die Geschichte Westböhmens. Wählen Sie Ihren nächsten Halt.', places: ['Pilsen', 'Karlsbad', 'Marienbad', 'Eger'] },
  en: { country: 'Czechia', region: 'West Bohemia', current: 'Current page', heading: 'Discover more of West Bohemia', intro: 'Four distinctive towns come together to tell the story of western Bohemia. Choose your next stop.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] },
  es: { country: 'Chequia', region: 'Bohemia Occidental', current: 'Página actual', heading: 'Sigue descubriendo Bohemia Occidental', intro: 'Cuatro ciudades diferentes cuentan juntas la historia del oeste de Bohemia. Elige la próxima parada.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] },
  fr: { country: 'Tchéquie', region: 'Bohême occidentale', current: 'Page actuelle', heading: 'Poursuivez la découverte de la Bohême occidentale', intro: 'Quatre villes singulières racontent ensemble l’histoire de la Bohême occidentale. Choisissez votre prochaine étape.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] },
  it: { country: 'Cechia', region: 'Boemia occidentale', current: 'Pagina attuale', heading: 'Continua a scoprire la Boemia occidentale', intro: 'Quattro città diverse raccontano insieme la storia della Boemia occidentale. Scegli la prossima tappa.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] },
  nl: { country: 'Tsjechië', region: 'West-Bohemen', current: 'Huidige pagina', heading: 'Ontdek meer van West-Bohemen', intro: 'Vier verschillende steden vertellen samen het verhaal van West-Bohemen. Kies uw volgende bestemming.', places: ['Plzeň', 'Karlovy Vary', 'Mariánské Lázně', 'Cheb'] }
}

const DESTINATIONS = [
  { id: 'cz-plzen', route: '/plzen', labelIndex: 0, note: { cs: 'Královské město a kolébka plzeňského ležáku', de: 'Königsstadt und Heimat des Pilsner Biers', en: 'A royal city and the birthplace of Pilsner lager', es: 'Ciudad real y cuna de la cerveza pilsner', fr: 'Cité royale et berceau de la bière pils', it: 'Città reale e patria della birra pils', nl: 'Koningsstad en bakermat van pils' } },
  { id: 'cz-karlovy-vary', route: '/karlovy-vary', labelIndex: 1, note: { cs: 'Kolonády, Vřídlo a slavná lázeňská tradice', de: 'Kolonnaden, Sprudel und große Kurtradition', en: 'Colonnades, the Hot Spring and spa heritage', es: 'Columnatas, aguas termales y tradición balnearia', fr: 'Colonnades, sources chaudes et tradition thermale', it: 'Colonnati, sorgenti calde e tradizione termale', nl: 'Colonnades, warme bronnen en kuurtraditie' } },
  { id: 'cz-marianske-lazne', route: '/marianske-lazne', labelIndex: 2, note: { cs: 'Parky, Zpívající fontána a minerální prameny', de: 'Parkanlagen, Singende Fontäne und Mineralquellen', en: 'Parks, the Singing Fountain and mineral springs', es: 'Parques, fuente cantarina y manantiales minerales', fr: 'Parcs, fontaine chantante et sources minérales', it: 'Parchi, fontana cantante e sorgenti minerali', nl: 'Parken, zingende fontein en mineraalbronnen' } },
  { id: 'cz-cheb', route: '/cheb', labelIndex: 3, note: { cs: 'Špalíček, hrad a středověké pohraničí', de: 'Špalíček, Burg und mittelalterliches Grenzland', en: 'Špalíček, the castle and medieval borderlands', es: 'Špalíček, el castillo y la frontera medieval', fr: 'Špalíček, château et frontières médiévales', it: 'Špalíček, castello e frontiera medievale', nl: 'Špalíček, kasteel en middeleeuws grensland' } }
]


const DISTANCES = {
  'cz-plzen': { 'cz-karlovy-vary': 64, 'cz-marianske-lazne': 55, 'cz-cheb': 81 },
  'cz-cheb': { 'cz-plzen': 81, 'cz-marianske-lazne': 26, 'cz-karlovy-vary': 40 },
  'cz-marianske-lazne': { 'cz-plzen': 55, 'cz-cheb': 26, 'cz-karlovy-vary': 30 },
  'cz-karlovy-vary': { 'cz-plzen': 64, 'cz-cheb': 40, 'cz-marianske-lazne': 30 }
}

const DISTANCE_LABEL = {
  cs: 'přibližně', de: 'ca.', en: 'approx.', es: 'aprox.', fr: 'env.', it: 'circa', nl: 'ca.'
}

const DISCOVERY_INTRO = {
  'cz-cheb': {
    cs: 'Chebský příběh pokračuje za hranicemi historického náměstí – v lázeňských městech, která vyrostla z minerálních pramenů, i v Plzni, jejíž středověký půdorys vypráví jinou kapitolu českých dějin.',
    de: 'Die Geschichte von Cheb reicht über den historischen Marktplatz hinaus – zu den Kurorten der Mineralquellen und nach Pilsen, dessen mittelalterlicher Stadtgrundriss ein anderes Kapitel böhmischer Geschichte erzählt.',
    en: 'Cheb’s story continues beyond its historic square: towards spa towns shaped by mineral springs and Plzeň, whose medieval plan tells another chapter of Bohemian history.',
    es: 'La historia de Cheb continúa más allá de su plaza histórica: hacia ciudades termales nacidas de manantiales minerales y Plzeň, cuyo trazado medieval cuenta otro capítulo de la historia bohemia.',
    fr: 'L’histoire de Cheb se prolonge au-delà de sa place historique : vers les villes thermales nées des sources minérales et Plzeň, dont le plan médiéval raconte un autre chapitre de l’histoire de Bohême.',
    it: 'La storia di Cheb continua oltre la piazza storica: verso le città termali nate dalle sorgenti minerali e Plzeň, il cui impianto medievale racconta un altro capitolo della storia boema.',
    nl: 'Het verhaal van Cheb gaat verder dan het historische plein: naar kuuroorden rond mineraalbronnen en Plzeň, waarvan het middeleeuwse stratenplan een ander hoofdstuk uit de Boheemse geschiedenis vertelt.'
  },
  'cz-marianske-lazne': {
    cs: 'Mariánské Lázně jsou součástí širšího příběhu západočeského lázeňství. Nedaleké Karlovy Vary sdílejí evropské dědictví lázeňské kultury, zatímco Cheb nabízí výrazný kontrast středověkého pohraničního města.',
    de: 'Mariánské Lázně sind Teil der größeren Geschichte des westböhmischen Bäderwesens. Das nahe Karlsbad teilt das europäische Erbe der Kurkultur, während Eger einen markanten Kontrast als mittelalterliche Grenzstadt bietet.',
    en: 'Mariánské Lázně belongs to the wider story of West Bohemian spa culture. Nearby Karlovy Vary shares its European spa heritage, while Cheb offers a striking contrast as a medieval border town.',
    es: 'Mariánské Lázně forma parte de la historia más amplia del termalismo de Bohemia occidental. La cercana Karlovy Vary comparte su patrimonio balneario europeo, mientras que Cheb ofrece el contraste de una ciudad fronteriza medieval.',
    fr: 'Mariánské Lázně s’inscrit dans la grande histoire du thermalisme en Bohême occidentale. Karlovy Vary partage cet héritage thermal européen, tandis que Cheb offre le contraste d’une ville frontière médiévale.',
    it: 'Mariánské Lázně appartiene alla più ampia storia del termalismo della Boemia occidentale. La vicina Karlovy Vary condivide il patrimonio termale europeo, mentre Cheb offre il contrasto di una città medievale di confine.',
    nl: 'Mariánské Lázně maakt deel uit van de bredere geschiedenis van de kuuroorden in West-Bohemen. Het nabijgelegen Karlovy Vary deelt het Europese kuurerfgoed, terwijl Cheb juist het contrast biedt van een middeleeuwse grensstad.'
  },
  'cz-karlovy-vary': {
    cs: 'Lázeňská tradice Karlových Varů je nejsrozumitelnější v širším kontextu západočeského lázeňského trojúhelníku. Mariánské Lázně nabízejí jinou podobu stejné kultury a Cheb připomíná starší středověké dějiny regionu.',
    de: 'Die Kurtradition von Karlsbad wird im größeren Zusammenhang des westböhmischen Bäderdreiecks besonders deutlich. Marienbad zeigt eine andere Ausprägung derselben Kultur, während Eger an die ältere mittelalterliche Geschichte der Region erinnert.',
    en: 'Karlovy Vary’s spa tradition makes most sense in the wider context of the West Bohemian spa region. Mariánské Lázně offers another expression of the same culture, while Cheb recalls the region’s older medieval history.',
    es: 'La tradición termal de Karlovy Vary se entiende mejor en el contexto más amplio de la región balnearia de Bohemia occidental. Mariánské Lázně ofrece otra expresión de esa cultura y Cheb recuerda la historia medieval más antigua de la región.',
    fr: 'La tradition thermale de Karlovy Vary prend tout son sens dans le contexte plus large des villes d’eaux de Bohême occidentale. Mariánské Lázně en offre une autre expression, tandis que Cheb rappelle l’histoire médiévale plus ancienne de la région.',
    it: 'La tradizione termale di Karlovy Vary si comprende meglio nel contesto più ampio della regione termale della Boemia occidentale. Mariánské Lázně ne offre un’altra espressione, mentre Cheb ricorda la storia medievale più antica della regione.',
    nl: 'De kuurtraditie van Karlovy Vary komt het best tot haar recht in de bredere context van de kuuroorden in West-Bohemen. Mariánské Lázně toont een andere vorm van dezelfde cultuur, terwijl Cheb herinnert aan de oudere middeleeuwse geschiedenis van de regio.'
  }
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

export function westBohemiaRelated(lang, currentId) {
  const t = COPY[lang]
  if (!t) return ''
  const cards = DESTINATIONS.filter(item => item.id !== currentId).map(item => {
    const distance = DISTANCES[currentId]?.[item.id]
    return '<a href="/' + lang + SITE_PATH + item.route + '" style="display:block;padding:18px;border:1px solid #34495b;border-radius:12px;background:#142437;color:#eef2f4;text-decoration:none"><strong style="display:block;margin-bottom:7px">' + esc(t.places[item.labelIndex]) + '</strong><span style="display:block;color:#aab8c2;font-size:13px;line-height:1.55">' + esc(item.note[lang]) + '</span><span style="display:block;margin-top:12px;color:#e5a45f;font:11px monospace">' + esc(DISTANCE_LABEL[lang]) + ' ' + distance + ' km</span></a>'
  }).join('')
  return '<section aria-labelledby="west-bohemia-related" style="padding:34px clamp(22px,5.5vw,90px);border-top:1px solid #263647"><div style="max-width:1180px;margin:0 auto"><p style="color:#e5a45f;font:11px monospace;letter-spacing:1.5px;text-transform:uppercase">' + esc(t.region) + '</p><h2 id="west-bohemia-related" style="font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0">' + esc(t.heading) + '</h2><p style="color:#aab8c2;line-height:1.7;max-width:720px">' + esc(DISCOVERY_INTRO[currentId]?.[lang] || t.intro) + '</p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin:22px 0">' + cards + '</div><a href="/' + lang + REGION_PATH + '" style="display:inline-block;color:#f2b36e;text-decoration:none;font-weight:700">' + esc(t.region) + ' – ' + esc(t.current) + ' ↗</a></div></section>'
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
