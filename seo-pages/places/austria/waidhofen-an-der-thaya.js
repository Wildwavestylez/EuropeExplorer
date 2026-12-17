import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/waidhofen-an-der-thaya'
const DESTINATION_ID = 'at-waidhofen-an-der-thaya'
const CENTER = { lat: '48.814886', lon: '15.286512', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/WT_Hauptplatz.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:WT_Hauptplatz.jpg',
  author: 'Woodguy',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Waidhofen an der Thaya – opevněné město Waldviertelu | Europe Explorer",
    "description": "Objevte Waidhofen an der Thaya: středověké městské hradby, trojiční sloup na hlavním náměstí a barokní kostel Nanebevzetí Panny Marie.",
    "kicker": "Město za hradbami na staré hranici s Čechami",
    "lead": "Na skalnatém ostrohu nad řekou Thayou si Waidhofen uchovalo trojúhelníkové historické jádro, středověké opevnění a výrazný barokní kostel.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, městské hradby i další místa Waldviertelu.",
    "cta": "Prozkoumat Waidhofen na mapě",
    "storyTitle": "Město, které stále střeží středověké hradby",
    "factLabel": "Věděli jste?",
    "fact": "Dochované městské opevnění měří přibližně tři kilometry a na některých místech dosahuje tloušťky až dvou metrů.",
    "imageAlt": "Hlavní náměstí ve Waidhofen an der Thaya s trojičním sloupem a historickými domy",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Waidhofen an der Thaya",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Waidhofen an der Thaya zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Waidhofen an der Thaya vyrostl na skalnatém ostrohu nad řekou Thayou jako opevněné město na někdejší hranici s Čechami. První písemná zmínka pochází z roku 1171 a kolem roku 1230 získalo sídlo městská práva. Trojúhelníkový půdorys historického jádra a zbytky středověkých hradeb dodnes připomínají strategickou polohu i neklidné časy pohraničí. Na nejvyšším místě města stojí barokní farní kostel Nanebevzetí Panny Marie. Jeho stavba začala roku 1713 a nový chrám byl neobvykle budován kolem starší gotické svatyně, která zůstala uvnitř až do dokončení obvodových zdí. Později město prosperovalo díky textilní výrobě a obchodu. Jeho charakter dnes tvoří staré městské zdi, hlavní náměstí s trojičním sloupem a klidná krajina Waldviertelu.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo k objevování"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Niederösterreich",
    "country": "Österreich",
    "title": "Waidhofen an der Thaya – mittelalterliche Stadtmauerstadt im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Waidhofen an der Thaya mit mittelalterlicher Stadtmauer, Dreifaltigkeitssäule am Hauptplatz und barocker Stadtpfarrkirche.",
    "kicker": "Eine Stadt hinter Mauern an der alten Grenze zu Böhmen",
    "lead": "Auf einem Felsplateau über der Thaya bewahrt Waidhofen einen dreieckigen historischen Stadtkern, mittelalterliche Befestigungen und eine markante Barockkirche.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Stadtmauer und weitere Orte im Waldviertel.",
    "cta": "Waidhofen auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Mauern Geschichte erzählen",
    "factLabel": "Schon gewusst?",
    "fact": "Die erhaltene Stadtbefestigung ist rund drei Kilometer lang und an manchen Stellen bis zu zwei Meter dick.",
    "imageAlt": "Hauptplatz in Waidhofen an der Thaya mit Dreifaltigkeitssäule und historischen Häusern",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Waidhofen an der Thaya",
    "landmarksIntro": "Eigene Guides zu bedeutenden Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Waidhofen an der Thaya sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Waidhofen an der Thaya entstand auf einem Felsplateau über der Thaya als befestigte Stadt im einst umkämpften Grenzland zu Böhmen. Erstmals urkundlich erwähnt wurde der Ort 1171; um 1230 erhielt er Stadtrechte. Der dreieckige Grundriss der Altstadt und die erhaltenen mittelalterlichen Mauern erinnern an die strategische Lage. Am höchsten Punkt des Zentrums erhebt sich die barocke Stadtpfarrkirche Mariä Himmelfahrt. Ihr Neubau begann 1713. Bemerkenswert ist, dass das neue Kirchenschiff zunächst um die ältere gotische Kirche herum errichtet wurde, die erst nach Fertigstellung der Außenmauern abgetragen wurde. Heute prägen die Stadtmauer, der Hauptplatz mit der Dreifaltigkeitssäule und die ruhige Landschaft des Waldviertels das Bild von Waidhofen.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historischer Ort",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Waidhofen an der Thaya – a walled town in the Waldviertel | Europe Explorer",
    "description": "Explore Waidhofen an der Thaya, with its medieval town walls, Trinity Column on the main square and Baroque parish church.",
    "kicker": "A walled town on the old Bohemian frontier",
    "lead": "Set on a rocky rise above the Thaya, Waidhofen preserves a triangular old town, medieval fortifications and a distinctive Baroque church.",
    "support": "Explore the historic centre, town walls and other places in the Waldviertel on the Europe Explorer map.",
    "cta": "Explore Waidhofen on the map",
    "storyTitle": "A town whose walls still tell its story",
    "factLabel": "Did you know?",
    "fact": "The surviving town fortifications extend for about three kilometres and are up to two metres thick in places.",
    "imageAlt": "Main square in Waidhofen an der Thaya with the Trinity Column and historic houses",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Waidhofen an der Thaya",
    "landmarksIntro": "Dedicated guides to significant places in the town will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Waidhofen an der Thaya are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Waidhofen an der Thaya grew on a rocky rise above the Thaya River as a fortified town on the historic border between Austria and Bohemia. It was first recorded in 1171 and had gained town status by around 1230. The old centre’s triangular layout and surviving medieval walls still reveal its strategic role on the northern frontier. At the highest point of the historic town stands the Baroque parish church of the Assumption of Mary. Construction began in 1713, and the new church was built around its Gothic predecessor, which remained inside until the outer walls were complete. The town later prospered through textile production and trade. Today, its character is defined by the old fortifications, the main square with its Trinity Column, and the quiet wooded landscape of the Waldviertel.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic place",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Waidhofen an der Thaya – ciudad amurallada del Waldviertel | Europe Explorer",
    "description": "Descubre Waidhofen an der Thaya, sus murallas medievales, la columna de la Trinidad y su iglesia parroquial barroca.",
    "kicker": "Una ciudad amurallada en la antigua frontera con Bohemia",
    "lead": "Sobre un promontorio rocoso junto al río Thaya, Waidhofen conserva un casco antiguo triangular, fortificaciones medievales y una iglesia barroca.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, las murallas y otros lugares del Waldviertel.",
    "cta": "Explorar Waidhofen en el mapa",
    "storyTitle": "Una ciudad protegida por sus murallas",
    "factLabel": "¿Sabías que…?",
    "fact": "Las fortificaciones conservadas tienen unos tres kilómetros de longitud y alcanzan hasta dos metros de grosor en algunos puntos.",
    "imageAlt": "Plaza principal de Waidhofen an der Thaya con la columna de la Trinidad y casas históricas",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Waidhofen an der Thaya",
    "landmarksIntro": "Las guías dedicadas a los lugares más importantes de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Waidhofen an der Thaya están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "story": "Waidhofen an der Thaya nació sobre un promontorio rocoso junto al río Thaya como ciudad fortificada en la antigua frontera entre Austria y Bohemia. La primera mención documental data de 1171 y hacia 1230 ya tenía rango de ciudad. El trazado triangular del casco antiguo y los restos de sus murallas medievales recuerdan su posición estratégica. En el punto más elevado se alza la iglesia parroquial barroca de la Asunción de María. Las obras comenzaron en 1713 y el nuevo templo se construyó alrededor de la antigua iglesia gótica, que permaneció en su interior hasta terminar los muros exteriores. Hoy, las fortificaciones, la plaza principal con su columna de la Trinidad y los paisajes del Waldviertel definen la identidad de la ciudad.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Waidhofen an der Thaya – cité fortifiée du Waldviertel | Europe Explorer",
    "description": "Découvrez Waidhofen an der Thaya, ses remparts médiévaux, sa colonne de la Trinité et son église paroissiale baroque.",
    "kicker": "Une ville fortifiée sur l’ancienne frontière de Bohême",
    "lead": "Sur un éperon rocheux dominant la Thaya, Waidhofen conserve un centre ancien triangulaire, des fortifications médiévales et une église baroque.",
    "support": "Explorez le centre historique, les remparts et les autres lieux du Waldviertel sur la carte Europe Explorer.",
    "cta": "Explorer Waidhofen sur la carte",
    "storyTitle": "Une ville dont les remparts racontent l’histoire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les fortifications conservées s’étendent sur environ trois kilomètres et atteignent jusqu’à deux mètres d’épaisseur par endroits.",
    "imageAlt": "Place principale de Waidhofen an der Thaya avec la colonne de la Trinité et des maisons historiques",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Waidhofen an der Thaya",
    "landmarksIntro": "Des guides consacrés aux lieux importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages indépendantes des monuments de Waidhofen an der Thaya sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Waidhofen an der Thaya s’est développée sur un promontoire rocheux dominant la rivière Thaya, comme ville fortifiée de l’ancienne frontière entre l’Autriche et la Bohême. Le lieu est mentionné pour la première fois en 1171 et obtient le statut de ville vers 1230. Le plan triangulaire du centre ancien et les vestiges des remparts médiévaux rappellent sa position stratégique. Au point culminant se dresse l’église paroissiale baroque de l’Assomption. Sa reconstruction commence en 1713 : la nouvelle nef est élevée autour de l’ancienne église gothique, conservée à l’intérieur jusqu’à l’achèvement des murs extérieurs. Aujourd’hui, les fortifications, la place principale et sa colonne de la Trinité composent un paysage urbain singulier au cœur du Waldviertel.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Site historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Bassa Austria",
    "country": "Austria",
    "title": "Waidhofen an der Thaya – città fortificata nel Waldviertel | Europe Explorer",
    "description": "Scopri Waidhofen an der Thaya, le mura medievali, la colonna della Trinità nella piazza principale e la chiesa barocca.",
    "kicker": "Una città murata sull’antico confine con la Boemia",
    "lead": "Su uno sperone roccioso sopra il fiume Thaya, Waidhofen conserva un centro storico triangolare, fortificazioni medievali e una chiesa barocca.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il centro storico, le mura e altri luoghi del Waldviertel.",
    "cta": "Esplora Waidhofen sulla mappa",
    "storyTitle": "Una città che conserva la memoria delle sue mura",
    "factLabel": "Lo sapevi?",
    "fact": "Le fortificazioni ancora conservate si estendono per circa tre chilometri e in alcuni punti raggiungono due metri di spessore.",
    "imageAlt": "Piazza principale di Waidhofen an der Thaya con la colonna della Trinità e case storiche",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Waidhofen an der Thaya",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Waidhofen an der Thaya sono in preparazione.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Waidhofen an der Thaya sorse su uno sperone roccioso sopra il fiume Thaya come città fortificata nell’antica zona di confine tra Austria e Boemia. La prima attestazione risale al 1171 e intorno al 1230 il centro ottenne i diritti di città. La pianta triangolare del nucleo storico e i resti delle mura medievali ricordano la sua posizione strategica. Nel punto più alto si innalza la chiesa parrocchiale barocca dell’Assunzione di Maria. La ricostruzione iniziò nel 1713 e la nuova navata fu edificata attorno alla precedente chiesa gotica, demolita solo dopo il completamento delle pareti esterne. Oggi le fortificazioni, la piazza principale con la colonna della Trinità e il paesaggio del Waldviertel definiscono il carattere della città.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Luogo storico",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Waidhofen an der Thaya – ommuurde stad in het Waldviertel | Europe Explorer",
    "description": "Ontdek Waidhofen an der Thaya met middeleeuwse stadsmuren, de Drievuldigheidszuil op het centrale plein en een barokke parochiekerk.",
    "kicker": "Een ommuurde stad aan de oude grens met Bohemen",
    "lead": "Op een rotsplateau boven de Thaya bewaart Waidhofen een driehoekige historische binnenstad, middeleeuwse verdedigingswerken en een markante barokkerk.",
    "support": "Ontdek op de Europe Explorer-kaart de historische binnenstad, de stadsmuren en andere plekken in het Waldviertel.",
    "cta": "Waidhofen op de kaart ontdekken",
    "storyTitle": "Een stad waar de muren het verleden bewaren",
    "factLabel": "Wist je dat?",
    "fact": "De bewaard gebleven stadsversterking is ongeveer drie kilometer lang en op sommige plaatsen tot twee meter dik.",
    "imageAlt": "Het centrale plein van Waidhofen an der Thaya met de Drievuldigheidszuil en historische huizen",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Waidhofen an der Thaya",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Waidhofen an der Thaya zijn in voorbereiding.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Waidhofen an der Thaya ontstond op een rotsplateau boven de rivier de Thaya als versterkte stad in het vroegere grensgebied tussen Oostenrijk en Bohemen. De plaats wordt voor het eerst vermeld in 1171 en kreeg rond 1230 stadsrechten. De driehoekige plattegrond van de oude stad en de bewaard gebleven middeleeuwse muren herinneren aan haar strategische ligging. Op het hoogste punt staat de barokke parochiekerk Maria-Tenhemelopneming. De bouw begon in 1713; bijzonder is dat het nieuwe kerkgebouw om de oudere gotische kerk heen werd opgetrokken, die pas na voltooiing van de buitenmuren werd afgebroken. Vandaag bepalen de stadsmuren, het centrale plein met de Drievuldigheidszuil en het rustige landschap van het Waldviertel het karakter van Waidhofen.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historische plaats",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}


function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  return t.typeLabels[type] || t.typeLabels.other
}

function renderRelatedCards(items, lang, t) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo
      ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Waidhofen an der Thaya</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Waidhofen an der Thaya', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Waidhofen an der Thaya', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card:hover{border-color:#e5a45f}.landmark-name{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.landmark-name span{color:#e5a45f}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}.region-back:hover{text-decoration:underline}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none;transition:border-color .15s,transform .15s}.related-card:hover{border-color:#e5a45f;transform:translateY(-2px)}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.related-credit a:hover{text-decoration:underline}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:620px){.related-grid{grid-template-columns:1fr}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Waidhofen an der Thaya</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4592" height="3056" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
