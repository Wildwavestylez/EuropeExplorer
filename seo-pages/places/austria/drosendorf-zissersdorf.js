// Shared SSR contract: seven localized Drosendorf-Zissersdorf variants.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/drosendorf-zissersdorf'
const DESTINATION_ID = 'at-drosendorf-zissersdorf'
const CENTER = { lat: '48.868000', lon: '15.621300', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stadtmauer_Drosendorf_S%C3%BCdseite_2013_II.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stadtmauer_Drosendorf_S%C3%BCdseite_2013_II.jpg',
  author: 'Duke of W4',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'


function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Drosendorf-Zissersdorf – město s jedinečným okruhem středověkých hradeb | Europe Explorer",
    "description": "Objevte Drosendorf-Zissersdorf v Dolním Rakousku: uzavřené středověké hradby, historické náměstí, zámek a údolí Dyje.",
    "kicker": "Město, které stále obepínají středověké hradby",
    "lead": "Drosendorf-Zissersdorf ukrývá staré město na skalním ostrohu nad Dyjí. Souvislý pás středověkých hradeb kolem něj patří k nejvýraznějším historickým památkám Rakouska.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, městské hradby, zámek Drosendorf i údolí Dyje.",
    "cta": "Prozkoumat Drosendorf na mapě",
    "storyTitle": "Za hradbami nad údolím Dyje",
    "factLabel": "Věděli jste?",
    "fact": "V roce 1278 odolával Drosendorf českému vojsku šestnáct dní a zdržel jeho tažení.",
    "imageAlt": "Jižní část úplně uzavřených středověkých hradeb města Drosendorf",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Drosendorfu",
    "landmarksIntro": "Samostatné průvodce jednotlivými památkami města budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Drosendorf se zvedá na skalním ostrohu nad Dyjí, kterou zdejší údolí obtáčí téměř dokola. Už mezi lety 1170 a 1200 tu páni z Perneku založili opevněné tržní sídlo; kamenný pás hradeb vznikl ve 13. století a dodnes obepíná staré město v délce přibližně 1 750 metrů. Právě jeho souvislost je výjimečná: Drosendorf bývá označován za jediné rakouské město s plně zachovaným uzavřeným městským opevněním. Roku 1278 se za hradbami odehrála důležitá epizoda konfliktu Přemysla Otakara II. s Rudolfem Habsburským. Město odolávalo českému vojsku šestnáct dní a zdrželo jeho tažení. Dnes lze okruh hradeb projít po letní a zimní promenádě; mezi věžemi se otevírají výhledy do údolí, na střechy historických domů i na zelené svahy Waldviertelu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Drosendorf-Zissersdorf – die Stadt mit dem geschlossenen mittelalterlichen Mauerring | Europe Explorer",
    "description": "Entdecken Sie Drosendorf-Zissersdorf in Niederösterreich: die geschlossene Stadtmauer, den historischen Hauptplatz, Schloss Drosendorf und das Thayatal.",
    "kicker": "Eine Stadt vollständig hinter mittelalterlichen Mauern",
    "lead": "Drosendorf-Zissersdorf bewahrt eine Altstadt auf einem Felsvorsprung über der Thaya. Ihr geschlossener mittelalterlicher Mauerring zählt zu den markantesten historischen Anlagen Österreichs.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadtmauer, Schloss Drosendorf und das Thayatal.",
    "cta": "Drosendorf auf der Karte entdecken",
    "storyTitle": "Hinter den Mauern über dem Thayatal",
    "factLabel": "Schon gewusst?",
    "fact": "Im Jahr 1278 hielt Drosendorf dem böhmischen Heer sechzehn Tage stand und verzögerte dessen Feldzug.",
    "imageAlt": "Südlicher Abschnitt der vollständig geschlossenen mittelalterlichen Stadtmauer von Drosendorf",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Drosendorf",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Drosendorf liegt auf einem Felssporn über der Thaya, deren Flussschleife den Felsen beinahe umschließt. Zwischen 1170 und 1200 ließen die Grafen von Pernegg hier eine befestigte Marktsiedlung anlegen. Der steinerne Mauerring entstand im 13. Jahrhundert und umgibt die Altstadt bis heute auf rund 1.750 Metern. Drosendorf gilt als einzige Stadt Österreichs mit einer vollständig geschlossenen Stadtmauer. 1278 wurde sie zum Schauplatz des Konflikts zwischen Přemysl Ottokar II. und Rudolf von Habsburg. Die Stadt hielt dem böhmischen Heer sechzehn Tage stand und verzögerte dessen Feldzug. Heute führen Sommer- und Winterpromenade rund um die Mauern. Zwischen Türmen und Zinnen öffnen sich Ausblicke ins Thayatal, auf historische Dächer und die bewaldeten Höhen des Waldviertels."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Drosendorf-Zissersdorf – a town enclosed by a remarkable medieval wall | Europe Explorer",
    "description": "Explore Drosendorf-Zissersdorf in Lower Austria: a completely enclosed medieval town wall, historic square, castle and the Thaya valley.",
    "kicker": "A small town still enclosed by medieval walls",
    "lead": "Drosendorf-Zissersdorf preserves an old town on a rocky spur above the Thaya. Its continuous medieval wall is one of Austria’s most distinctive historic fortifications.",
    "support": "Explore the historic centre, town wall, Drosendorf Castle and the Thaya valley on the Europe Explorer map.",
    "cta": "Explore Drosendorf on the map",
    "storyTitle": "Behind the walls above the Thaya valley",
    "factLabel": "Did you know?",
    "fact": "In 1278, Drosendorf resisted the Bohemian army for sixteen days, delaying its campaign.",
    "imageAlt": "The southern stretch of Drosendorf’s completely enclosed medieval town wall",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Drosendorf",
    "landmarksIntro": "Dedicated guides to the town’s individual landmarks will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Drosendorf stands on a rocky spur above the Thaya, whose great bend almost encircles the hill. Between 1170 and 1200, the Counts of Pernegg established a fortified market settlement here. The stone circuit wall followed in the thirteenth century and still encloses the old town for about 1,750 metres. Drosendorf is regarded as Austria’s only town with a completely closed medieval wall. In 1278, the defences became part of the conflict between Přemysl Ottokar II and Rudolf of Habsburg. The town resisted the Bohemian army for sixteen days, delaying its campaign. Today, the Summer and Winter Promenades trace the old perimeter. Their paths pass towers and gardens, opening views across the Thaya valley, historic roofs and the wooded hills of the Waldviertel."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Drosendorf-Zissersdorf – la ciudad rodeada por una muralla medieval única | Europe Explorer",
    "description": "Descubre Drosendorf-Zissersdorf, en Baja Austria: murallas medievales cerradas, plaza histórica, castillo y valle del Thaya.",
    "kicker": "Una pequeña ciudad aún protegida por sus murallas medievales",
    "lead": "Drosendorf-Zissersdorf conserva un casco antiguo sobre un espolón rocoso junto al Thaya. Su recinto medieval continuo es una de las fortificaciones históricas más singulares de Austria.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las murallas, el castillo de Drosendorf y el valle del Thaya.",
    "cta": "Explorar Drosendorf en el mapa",
    "storyTitle": "Tras las murallas sobre el valle del Thaya",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1278, Drosendorf resistió durante dieciséis días al ejército bohemio y retrasó su campaña.",
    "imageAlt": "Tramo sur de la muralla medieval completamente cerrada de Drosendorf",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Drosendorf",
    "landmarksIntro": "Las guías independientes de los principales lugares de la ciudad se incorporarán gradualmente.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Drosendorf se alza sobre un espolón rocoso por encima del río Thaya, cuyo gran meandro casi rodea la colina. Entre 1170 y 1200, los condes de Pernegg fundaron aquí un mercado fortificado. La muralla de piedra se construyó en el siglo XIII y todavía cierra el casco antiguo a lo largo de unos 1.750 metros. Drosendorf se considera la única ciudad de Austria con un recinto medieval completamente cerrado. En 1278, las defensas fueron escenario del conflicto entre Přemysl Otakar II y Rodolfo de Habsburgo. La ciudad resistió dieciséis días al ejército bohemio y retrasó su campaña. Hoy, los paseos de verano e invierno recorren el perímetro. Entre torres y jardines aparecen vistas al valle del Thaya, a los tejados antiguos y a las colinas boscosas del Waldviertel."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Drosendorf-Zissersdorf – la ville entourée de remparts médiévaux remarquables | Europe Explorer",
    "description": "Découvrez Drosendorf-Zissersdorf en Basse-Autriche : remparts médiévaux fermés, place historique, château et vallée de la Thaya.",
    "kicker": "Une petite ville toujours ceinte de remparts médiévaux",
    "lead": "Drosendorf-Zissersdorf conserve une vieille ville sur un éperon rocheux au-dessus de la Thaya. Son enceinte médiévale continue compte parmi les fortifications historiques les plus singulières d’Autriche.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les remparts, le château de Drosendorf et la vallée de la Thaya.",
    "cta": "Explorer Drosendorf sur la carte",
    "storyTitle": "Derrière les remparts au-dessus de la vallée de la Thaya",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1278, Drosendorf résista seize jours à l’armée de Bohême et retarda sa campagne.",
    "imageAlt": "La partie sud de l’enceinte médiévale entièrement fermée de Drosendorf",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Drosendorf",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Drosendorf s’élève sur un éperon rocheux au-dessus de la Thaya, dont le méandre contourne presque la colline. Entre 1170 et 1200, les comtes de Pernegg y établirent un marché fortifié. L’enceinte de pierre fut construite au XIIIe siècle et entoure encore la vieille ville sur environ 1 750 mètres. Drosendorf est considérée comme la seule ville d’Autriche à avoir conservé un rempart médiéval entièrement fermé. En 1278, ces fortifications furent au cœur du conflit entre Přemysl Ottokar II et Rodolphe de Habsbourg. La ville résista seize jours à l’armée de Bohême et retarda sa campagne. Aujourd’hui, les promenades d’été et d’hiver suivent les remparts. Entre tours et jardins, elles ouvrent des vues sur la vallée de la Thaya, les toits anciens et les collines boisées du Waldviertel."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Drosendorf-Zissersdorf – la città cinta da mura medievali ancora integre | Europe Explorer",
    "description": "Scopri Drosendorf-Zissersdorf in Bassa Austria: mura medievali chiuse, piazza storica, castello e valle della Thaya.",
    "kicker": "Una piccola città ancora racchiusa dalle mura medievali",
    "lead": "Drosendorf-Zissersdorf conserva un centro storico su uno sperone roccioso sopra la Thaya. La sua cinta medievale continua è una delle fortificazioni storiche più particolari dell’Austria.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le mura, il castello di Drosendorf e la valle della Thaya.",
    "cta": "Esplora Drosendorf sulla mappa",
    "storyTitle": "Dietro le mura sopra la valle della Thaya",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1278 Drosendorf resistette per sedici giorni all’esercito boemo, rallentandone la campagna.",
    "imageAlt": "Il tratto meridionale della cinta muraria medievale completamente chiusa di Drosendorf",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Drosendorf",
    "landmarksIntro": "Le guide dedicate ai principali luoghi della città saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Drosendorf sorge su uno sperone roccioso sopra la Thaya, il cui meandro avvolge quasi il colle. Tra il 1170 e il 1200 i conti di Pernegg vi fondarono un mercato fortificato. La cinta in pietra fu costruita nel XIII secolo e racchiude ancora il centro storico per circa 1.750 metri. Drosendorf è considerata l’unica città austriaca con una cinta muraria medievale completamente chiusa. Nel 1278 le fortificazioni furono teatro del conflitto tra Přemysl Ottocaro II e Rodolfo d’Asburgo. La città resistette sedici giorni all’esercito boemo, rallentandone la campagna. Oggi le passeggiate estiva e invernale seguono il perimetro delle mura. Tra torri e giardini si aprono vedute sulla valle della Thaya, sui tetti storici e sui boschi del Waldviertel."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Drosendorf-Zissersdorf – het stadje met een volledig gesloten middeleeuwse muur | Europe Explorer",
    "description": "Ontdek Drosendorf-Zissersdorf in Neder-Oostenrijk: gesloten middeleeuwse stadsmuren, historisch plein, kasteel en het Thayadal.",
    "kicker": "Een klein stadje dat nog altijd door middeleeuwse muren wordt omsloten",
    "lead": "Drosendorf-Zissersdorf bewaart een oude stad op een rotsachtige uitloper boven de Thaya. De aaneengesloten middeleeuwse omwalling behoort tot de bijzonderste historische verdedigingswerken van Oostenrijk.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, stadsmuur, burcht Drosendorf en het Thayadal.",
    "cta": "Ontdek Drosendorf op de kaart",
    "storyTitle": "Achter de muren boven het Thayadal",
    "factLabel": "Wist je dat?",
    "fact": "In 1278 hield Drosendorf het Boheemse leger zestien dagen tegen en vertraagde zo de veldtocht.",
    "imageAlt": "Het zuidelijke deel van de volledig gesloten middeleeuwse stadsmuur van Drosendorf",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Drosendorf",
    "landmarksIntro": "Afzonderlijke gidsen voor de belangrijkste plekken in de stad worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Drosendorf ligt op een rotsachtige uitloper boven de Thaya, waarvan een rivierbocht de heuvel bijna omsluit. Tussen 1170 en 1200 stichtten de graven van Pernegg hier een versterkte marktplaats. De stenen stadsmuur volgde in de dertiende eeuw en omsluit de oude stad nog altijd over ongeveer 1.750 meter. Drosendorf geldt als de enige stad in Oostenrijk met een volledig gesloten middeleeuwse stadsmuur. In 1278 vormden de verdedigingswerken het decor van het conflict tussen Přemysl Ottokar II en Rudolf van Habsburg. De stad hield het Boheemse leger zestien dagen tegen en vertraagde de veldtocht. Vandaag lopen de zomer- en winterpromenade langs de muren. Tussen torens en tuinen openen zich uitzichten over het Thayadal, de historische daken en de beboste heuvels van het Waldviertel."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  const labels = localized[t.locale.slice(0,2)] || localized.en
  return labels[type] || labels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
      : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, t)) + '</span><span class="related-distance">' + escapeHtml(t.distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Drosendorf-Zissersdorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Drosendorf-Zissersdorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Drosendorf-Zissersdorf', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang, t)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented', 'published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length
    ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + escapeHtml(t.landmarksHeading) + '</h2><p>' + escapeHtml(t.landmarksIntro) + '</p><div class="landmark-grid">' + landmarkCards + '</div></section>'
    : ''
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Drosendorf-Zissersdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="6800" height="3000" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
