import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eggenburg'
const DESTINATION_ID = 'at-eggenburg'
const CENTER = { lat: '48.64313', lon: '15.81631', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eggenburg_-_Pfarrkirche_hl_Stephanus_und_Stadtmauer.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Eggenburg_-_Pfarrkirche_hl_Stephanus_und_Stadtmauer.jpg',
  author: 'Haeferl',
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
    "title": "Eggenburg – středověké hradby, kostel sv. Štěpána a dávné moře | Europe Explorer",
    "description": "Objevte Eggenburg v Dolním Rakousku: téměř dva kilometry středověkých hradeb, historické náměstí, kostel sv. Štěpána a Krahuletzovo muzeum.",
    "kicker": "Středověké město, které chrání téměř celé hradby",
    "lead": "Eggenburg si zachoval mimořádně souvislé středověké opevnění, rozlehlé historické náměstí a kostel sv. Štěpána s románskými věžemi. Jeho příběh sahá ještě hlouběji – až k pravěkému moři.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, městské hradby, kostel sv. Štěpána i muzea Eggenburgu.",
    "cta": "Prozkoumat Eggenburg na mapě",
    "storyTitle": "Za hradbami středověkého města",
    "factLabel": "Věděli jste?",
    "fact": "Eggenburské městské hradby měří téměř dva kilometry a jejich hlavní obranný systém vznikl ve 14. a 15. století.",
    "imageAlt": "Farní kostel svatého Štěpána a středověké městské hradby v Eggenburgu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Eggenburgu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Eggenburg si dodnes uchovává podobu středověkého města na důležité obchodní cestě severního Dolního Rakouska. Písemné prameny ho zmiňují kolem roku 1140 a Rudolf Habsburský mu 13. srpna 1277 potvrdil městská práva. Nejvýraznější stopou minulosti je téměř dva kilometry dlouhé opevnění, dokončené kolem roku 1400 a dochované v neobvykle souvislém rozsahu. Uvnitř hradeb se otevírá rozlehlé Hauptplatz s měšťanskými domy, pranýřem, kašnami a komplexem Grätzl z 15. století. Nad střechami se zvedá kostel sv. Štěpána: jeho románské věže pocházejí z 12. století, gotický chór ze 14. století a pozdně gotická loď vznikala v letech 1491–1515. Krahuletzovo muzeum připomíná ještě starší minulost. Před 22 miliony let zdejší krajinu zalévalo moře a fosilie vyprávějí o jeho dávném životě."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Eggenburg – mittelalterliche Stadtmauer, Stadtplatz und St. Stephan | Europe Explorer",
    "description": "Entdecken Sie Eggenburg in Niederösterreich: eine fast zwei Kilometer lange Stadtmauer, den historischen Hauptplatz, St. Stephan und das Krahuletz-Museum.",
    "kicker": "Eine mittelalterliche Stadt hinter fast vollständig erhaltenen Mauern",
    "lead": "Eggenburg bewahrt eine ungewöhnlich geschlossene mittelalterliche Befestigung, einen weitläufigen historischen Hauptplatz und die Kirche St. Stephan mit romanischen Türmen. Seine Geschichte reicht noch viel weiter zurück – bis zu einem urzeitlichen Meer.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadtmauer, St. Stephan und die Museen von Eggenburg.",
    "cta": "Eggenburg auf der Karte entdecken",
    "storyTitle": "Hinter den Mauern einer mittelalterlichen Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Eggenburger Stadtmauer ist fast zwei Kilometer lang; ihr wichtigstes Wehrsystem entstand im 14. und 15. Jahrhundert.",
    "imageAlt": "Pfarrkirche St. Stephan und mittelalterliche Stadtmauer in Eggenburg",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Eggenburg",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Eggenburg bewahrt den Charakter einer mittelalterlichen Stadt an einer wichtigen Handelsroute im nördlichen Niederösterreich. Urkundlich erscheint der Ort um 1140; am 13. August 1277 bestätigte Rudolf von Habsburg seine Stadtrechte. Das eindrucksvollste Zeugnis ist die fast zwei Kilometer lange Stadtbefestigung. Sie wurde um 1400 fertiggestellt und ist bis heute ungewöhnlich geschlossen erhalten. Innerhalb der Mauern öffnet sich der weite Hauptplatz mit Bürgerhäusern, Pranger, Brunnen und dem Grätzl, einem Gebäudekomplex aus dem 15. Jahrhundert. Über den Dächern erhebt sich die Pfarrkirche St. Stephan: Ihre romanischen Osttürme stammen aus dem 12. Jahrhundert, der frühgotische Chor aus dem 14. Jahrhundert und das spätgotische Langhaus entstand zwischen 1491 und 1515."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Eggenburg – medieval town walls, historic square and St Stephen’s | Europe Explorer",
    "description": "Explore Eggenburg in Lower Austria: almost two kilometres of medieval town walls, a historic market square, St Stephen’s Church and the Krahuletz Museum.",
    "kicker": "A medieval town still held within its historic walls",
    "lead": "Eggenburg preserves an unusually complete medieval fortification, a broad historic square and St Stephen’s Church with its Romanesque towers. Its story reaches much further back – to a prehistoric sea.",
    "support": "Explore Eggenburg’s historic centre, town walls, St Stephen’s Church and museums on the Europe Explorer map.",
    "cta": "Explore Eggenburg on the map",
    "storyTitle": "Inside the walls of a medieval town",
    "factLabel": "Did you know?",
    "fact": "Eggenburg’s town wall stretches for almost two kilometres, with its main defensive system built in the fourteenth and fifteenth centuries.",
    "imageAlt": "St Stephen’s parish church and the medieval town wall in Eggenburg",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Eggenburg",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Eggenburg preserves the character of a medieval town on an important trading route in northern Lower Austria. Written records mention it around 1140, and Rudolf of Habsburg confirmed its town rights on 13 August 1277. Its most striking legacy is the almost two-kilometre-long town wall, completed around 1400 and surviving as an unusually continuous defensive system. Inside, the broad Hauptplatz is lined with historic town houses, a pillory, fountains and the Grätzl, a distinctive group of buildings from the fifteenth century. Above the rooftops rises St Stephen’s parish church: its Romanesque eastern towers date from the twelfth century, the early Gothic choir from the fourteenth, and the Late Gothic nave was built between 1491 and 1515. The Krahuletz Museum tells a much older story."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Eggenburg – murallas medievales, plaza histórica y San Esteban | Europe Explorer",
    "description": "Descubre Eggenburg, en Baja Austria: casi dos kilómetros de murallas medievales, una plaza histórica, la iglesia de San Esteban y el Museo Krahuletz.",
    "kicker": "Una ciudad medieval protegida por sus antiguas murallas",
    "lead": "Eggenburg conserva un recinto medieval excepcionalmente completo, una amplia plaza histórica y la iglesia de San Esteban con torres románicas. Su historia se remonta aún más atrás, hasta un mar prehistórico.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico, las murallas, San Esteban y los museos de Eggenburg.",
    "cta": "Explorar Eggenburg en el mapa",
    "storyTitle": "Tras las murallas de una ciudad medieval",
    "factLabel": "¿Sabías que…?",
    "fact": "La muralla de Eggenburg tiene casi dos kilómetros; su principal sistema defensivo se construyó en los siglos XIV y XV.",
    "imageAlt": "La iglesia parroquial de San Esteban y las murallas medievales de Eggenburg",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Eggenburg",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Eggenburg conserva el carácter de una ciudad medieval situada en una importante ruta comercial del norte de Baja Austria. Los documentos la mencionan hacia 1140 y Rodolfo de Habsburgo confirmó sus derechos urbanos el 13 de agosto de 1277. Su huella más impresionante es la muralla de casi dos kilómetros, terminada hacia 1400 y conservada como un sistema defensivo de notable continuidad. Dentro se abre la amplia Hauptplatz, rodeada de casas históricas, picota, fuentes y el Grätzl, un singular conjunto de edificios del siglo XV. Sobre los tejados destaca la iglesia de San Esteban: sus torres románicas datan del siglo XII, el coro gótico temprano del XIV y la nave tardogótica se construyó entre 1491 y 1515. El Museo Krahuletz cuenta una historia mucho más antigua."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Eggenburg – remparts médiévaux, place historique et Saint-Étienne | Europe Explorer",
    "description": "Découvrez Eggenburg en Basse-Autriche : près de deux kilomètres de remparts médiévaux, une place historique, Saint-Étienne et le musée Krahuletz.",
    "kicker": "Une ville médiévale encore protégée par ses remparts",
    "lead": "Eggenburg conserve une enceinte médiévale remarquablement complète, une vaste place historique et l’église Saint-Étienne aux tours romanes. Son histoire remonte bien plus loin, jusqu’à une mer préhistorique.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, les remparts, Saint-Étienne et les musées d’Eggenburg.",
    "cta": "Explorer Eggenburg sur la carte",
    "storyTitle": "À l’intérieur des remparts d’une ville médiévale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les remparts d’Eggenburg s’étendent sur près de deux kilomètres ; leur principal système défensif date des XIVe et XVe siècles.",
    "imageAlt": "L’église paroissiale Saint-Étienne et les remparts médiévaux d’Eggenburg",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments d’Eggenburg",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Eggenburg conserve le caractère d’une ville médiévale située sur une importante route commerciale du nord de la Basse-Autriche. Les documents la mentionnent vers 1140 et Rodolphe de Habsbourg confirma ses droits urbains le 13 août 1277. Son témoignage le plus impressionnant est l’enceinte de près de deux kilomètres, achevée vers 1400 et préservée dans un état remarquablement continu. À l’intérieur s’ouvre la vaste Hauptplatz, bordée de maisons anciennes, d’un pilori, de fontaines et du Grätzl, un ensemble du XVe siècle. Au-dessus des toits se distingue l’église Saint-Étienne : ses tours romanes datent du XIIe siècle, le chœur gothique primitif du XIVe, et la nef gothique tardive fut construite entre 1491 et 1515. Le musée Krahuletz raconte une histoire bien plus ancienne."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Eggenburg – mura medievali, piazza storica e chiesa di Santo Stefano | Europe Explorer",
    "description": "Scopri Eggenburg in Bassa Austria: quasi due chilometri di mura medievali, una piazza storica, Santo Stefano e il Museo Krahuletz.",
    "kicker": "Una città medievale ancora racchiusa dalle sue mura",
    "lead": "Eggenburg conserva una fortificazione medievale insolitamente integra, un’ampia piazza storica e la chiesa di Santo Stefano con torri romaniche. La sua storia risale ancora più indietro, fino a un mare preistorico.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le mura, Santo Stefano e i musei di Eggenburg.",
    "cta": "Esplora Eggenburg sulla mappa",
    "storyTitle": "Dentro le mura di una città medievale",
    "factLabel": "Lo sapevi?",
    "fact": "Le mura di Eggenburg si estendono per quasi due chilometri; il principale sistema difensivo risale al XIV e XV secolo.",
    "imageAlt": "La chiesa parrocchiale di Santo Stefano e le mura medievali di Eggenburg",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Eggenburg",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "distance": "circa",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Eggenburg conserva il carattere di una città medievale sorta lungo un’importante via commerciale della Bassa Austria settentrionale. I documenti la citano intorno al 1140 e Rodolfo d’Asburgo confermò i suoi diritti cittadini il 13 agosto 1277. La testimonianza più imponente è la cinta muraria lunga quasi due chilometri, completata intorno al 1400 e ancora oggi conservata in modo insolitamente continuo. All’interno si apre l’ampia Hauptplatz, circondata da case storiche, dalla gogna, da fontane e dal Grätzl, un complesso edilizio del XV secolo. Sopra i tetti domina la chiesa di Santo Stefano: le torri romaniche risalgono al XII secolo, il coro protogotico al XIV e la navata tardogotica fu costruita tra il 1491 e il 1515. Il Museo Krahuletz racconta un’epoca molto più remota."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Eggenburg – middeleeuwse stadsmuren, historisch plein en Sint-Stefanus | Europe Explorer",
    "description": "Ontdek Eggenburg in Neder-Oostenrijk: bijna twee kilometer middeleeuwse stadsmuren, een historisch plein, de kerk van Sint-Stefanus en het Krahuletz Museum.",
    "kicker": "Een middeleeuwse stad binnen haar eeuwenoude muren",
    "lead": "Eggenburg bewaart een uitzonderlijk complete middeleeuwse vesting, een ruim historisch plein en de kerk van Sint-Stefanus met romaanse torens. Het verhaal reikt nog verder terug, tot een prehistorische zee.",
    "support": "Verken op de kaart van Europe Explorer het historische centrum, de stadsmuren, Sint-Stefanus en de musea van Eggenburg.",
    "cta": "Ontdek Eggenburg op de kaart",
    "storyTitle": "Binnen de muren van een middeleeuwse stad",
    "factLabel": "Wist je dat?",
    "fact": "De stadsmuur van Eggenburg is bijna twee kilometer lang; het belangrijkste verdedigingssysteem dateert uit de veertiende en vijftiende eeuw.",
    "imageAlt": "De parochiekerk van Sint-Stefanus en de middeleeuwse stadsmuur in Eggenburg",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regio- of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Eggenburg",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken in de stad worden stap voor stap toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Eggenburg bewaart het karakter van een middeleeuwse stad aan een belangrijke handelsroute in het noorden van Neder-Oostenrijk. Schriftelijke bronnen noemen de plaats rond 1140; op 13 augustus 1277 bevestigde Rudolf van Habsburg de stadsrechten. Het meest indrukwekkende overblijfsel is de bijna twee kilometer lange stadsmuur, voltooid rond 1400 en uitzonderlijk aaneengesloten bewaard gebleven. Binnen ligt het ruime Hauptplatz, omringd door historische huizen, een schandpaal, fonteinen en het Grätzl, een bijzonder gebouwencomplex uit de vijftiende eeuw. Boven de daken torent de parochiekerk van Sint-Stefanus uit: de romaanse oosttorens dateren uit de twaalfde eeuw, het vroeggotische koor uit de veertiende en het laatgotische schip werd tussen 1491 en 1515 gebouwd."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Eggenburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Eggenburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Eggenburg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eggenburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3367" height="4490" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
