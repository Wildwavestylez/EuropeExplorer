// Shared SSR contract: seven localized Leobendorf variants. The map opens on Burg Kreuzenstein; the hero photograph shows its southwest facade.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/leobendorf'
const DESTINATION_ID = 'at-leobendorf'
const CENTER = { lat: '48.379165', lon: '16.309054', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Leobendorf_-_Burg_Kreuzenstein_%284%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Leobendorf_-_Burg_Kreuzenstein_%284%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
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
    "title": "Leobendorf – Burg Kreuzenstein: hradní příběh u Vídně | Europe Explorer",
    "description": "Objevte Leobendorf, hrad Kreuzenstein, kostel sv. Marka s gotickými freskami a vinařskou krajinu Weinviertelu severně od Vídně.",
    "kicker": "Romantický hrad na zalesněném návrší nad Weinviertlem",
    "lead": "Leobendorf spojuje historickou obec, čtyři místní části a hrad Kreuzenstein, který se stal výraznou dominantou severně od Vídně.",
    "support": "Na mapě prozkoumáte hradní návrší Kreuzenstein i historické centrum Leobendorfu.",
    "cta": "Prozkoumat Leobendorf na mapě",
    "storyTitle": "Od středověké pevnosti k romantickému hradnímu muzeu",
    "factLabel": "Věděli jste?",
    "fact": "Současný hrad vznikal v letech 1874–1906 a využil historické stavební prvky z různých evropských sídel.",
    "imageAlt": "Jihozápadní pohled na hrad Kreuzenstein nad obcí Leobendorf v Dolním Rakousku",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Leobendorfu",
    "landmarksIntro": "Samostatné průvodce jednotlivými místy obce budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Leobendorf leží severně od Vídně v krajině Weinviertelu a jeho dějiny jsou spojené s hradem Kreuzenstein. Sídlo je doloženo od 12. století, školu připomínají záznamy už roku 1544. Středověkou pevnost zničila roku 1645 švédská vojska; panství získal roku 1702 rod Wilczek. V letech 1874–1906 nechal hrabě Johann Nepomuk Wilczek vybudovat dnešní romantický hrad a muzeum z historických stavebních článků z různých evropských sídel. Obec tvoří Leobendorf, Tresdorf, Oberrohrbach a Unterrohrbach; spojily se roku 1981 a Leobendorf získal status tržní obce v roce 1983. Farní kostel sv. Marka uchovává gotické fresky ze 14. století a pozdně gotickou madonu. Rohrwald, vinařské cesty a cyklotrasy propojují hrad s okolními vesnicemi."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Leobendorf – Burg Kreuzenstein: romantische Schauburg im Weinviertel | Europe Explorer",
    "description": "Entdecke Leobendorf und die Burg Kreuzenstein, die Fresken der Pfarrkirche St. Markus und die Weinviertler Landschaft nördlich von Wien.",
    "kicker": "Eine romantische Schauburg auf einem bewaldeten Hügel über dem Weinviertel",
    "lead": "Leobendorf verbindet vier Ortsteile mit der weithin sichtbaren Burg Kreuzenstein und ihrer ungewöhnlichen Wiederaufbaugeschichte.",
    "support": "Entdecke auf der Europe-Explorer-Karte den Burgberg von Kreuzenstein und den historischen Ortskern von Leobendorf.",
    "cta": "Leobendorf auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Festung zum romantischen Museumsschloss",
    "factLabel": "Schon gewusst?",
    "fact": "Der heutige Bau entstand zwischen 1874 und 1906 und enthält historische Bauteile aus verschiedenen europäischen Burgen.",
    "imageAlt": "Südwestansicht der Burg Kreuzenstein über der Marktgemeinde Leobendorf in Niederösterreich",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Leobendorf",
    "landmarksIntro": "Eigene Guides zu einzelnen Orten der Gemeinde werden nach und nach ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Leobendorf liegt nördlich von Wien im Weinviertel und ist mit der Burg Kreuzenstein verbunden. Der Ort reicht bis ins 12. Jahrhundert zurück; eine Schule ist 1544 belegt. Schwedische Truppen zerstörten die mittelalterliche Burg 1645, 1702 ging die Herrschaft an die Familie Wilczek über. Zwischen 1874 und 1906 ließ Graf Johann Nepomuk Wilczek die heutige romantische Schauburg mit Museum aus Bauteilen europäischer Burgen errichten. Zur Marktgemeinde gehören Leobendorf, Tresdorf, Oberrohrbach und Unterrohrbach. Die Orte wurden 1981 vereint; 1983 erhielt Leobendorf das Marktrecht. Die Pfarrkirche St. Markus bewahrt Fresken aus dem 14. Jahrhundert und eine spätgotische Madonna. Wege führen durch den Rohrwald und die Weinviertler Landschaft und verbinden den Burgberg mit den Dörfern."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Leobendorf – Kreuzenstein Castle: a romantic castle above the Weinviertel | Europe Explorer",
    "description": "Discover Leobendorf, Kreuzenstein Castle, the Gothic frescoes of St Mark’s Church and the vineyard landscape north of Vienna.",
    "kicker": "A romantic show castle on a wooded hill above the Weinviertel",
    "lead": "Leobendorf brings together four village communities and Kreuzenstein Castle, a striking landmark just north of Vienna.",
    "support": "Explore the castle hill at Kreuzenstein and Leobendorf’s historic village centre on the Europe Explorer map.",
    "cta": "Explore Leobendorf on the map",
    "storyTitle": "From medieval stronghold to romantic castle museum",
    "factLabel": "Did you know?",
    "fact": "The present castle was built between 1874 and 1906 using historic architectural elements from across Europe.",
    "imageAlt": "Southwest view of Kreuzenstein Castle above Leobendorf in Lower Austria",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Leobendorf",
    "landmarksIntro": "Dedicated guides to individual places in the municipality will be added over time.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Leobendorf lies north of Vienna in the Weinviertel and is linked to Kreuzenstein Castle. The village dates to the twelfth century; a school is recorded in 1544. Swedish forces destroyed the medieval stronghold in 1645, and the Wilczek family acquired the estate in 1702. Between 1874 and 1906, Count Johann Nepomuk Wilczek created the romantic show castle and museum seen today, incorporating historic architectural elements from across Europe. The municipality includes Leobendorf, Tresdorf, Oberrohrbach and Unterrohrbach; the villages united in 1981, and Leobendorf became a market town in 1983. St Mark’s Parish Church preserves Gothic frescoes and a late-Gothic Madonna. Walking and cycling routes cross the Rohrwald and vineyards, linking the castle hill with the surrounding villages."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Leobendorf – castillo de Kreuzenstein: historia y paisaje del Weinviertel | Europe Explorer",
    "description": "Descubre Leobendorf, el castillo de Kreuzenstein, los frescos góticos de San Marcos y los viñedos al norte de Viena.",
    "kicker": "Un castillo romántico sobre una colina boscosa del Weinviertel",
    "lead": "Leobendorf reúne cuatro localidades y el castillo de Kreuzenstein, una silueta emblemática al norte de Viena.",
    "support": "Explora en el mapa de Europe Explorer la colina del castillo y el centro histórico de Leobendorf.",
    "cta": "Explorar Leobendorf en el mapa",
    "storyTitle": "De fortaleza medieval a castillo-museo romántico",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo actual se construyó entre 1874 y 1906 con elementos arquitectónicos históricos de toda Europa.",
    "imageAlt": "Vista suroeste del castillo de Kreuzenstein sobre Leobendorf, en Baja Austria",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Leobendorf",
    "landmarksIntro": "Se añadirán progresivamente guías específicas de los distintos lugares del municipio.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Leobendorf se encuentra al norte de Viena, en el Weinviertel, y está ligado al castillo de Kreuzenstein. La localidad se remonta al siglo XII; una escuela ya aparece en los registros de 1544. Las tropas suecas destruyeron la fortaleza medieval en 1645 y la propiedad pasó a la familia Wilczek en 1702. Entre 1874 y 1906, el conde Johann Nepomuk Wilczek creó el castillo-museo actual, incorporando elementos históricos de edificios europeos. El municipio reúne Leobendorf, Tresdorf, Oberrohrbach y Unterrohrbach; las localidades se unieron en 1981 y Leobendorf obtuvo la categoría de mercado en 1983. La iglesia de San Marcos conserva frescos góticos y una Virgen tardogótica. Senderos y rutas ciclistas atraviesan el bosque de Rohrwald y los viñedos, conectando el castillo con los pueblos vecinos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Leobendorf – château de Kreuzenstein : histoire et vignobles | Europe Explorer",
    "description": "Découvrez Leobendorf, le château de Kreuzenstein, les fresques gothiques de Saint-Marc et les paysages viticoles au nord de Vienne.",
    "kicker": "Un château romantique sur une colline boisée du Weinviertel",
    "lead": "Leobendorf associe quatre villages et le château de Kreuzenstein, silhouette emblématique au nord de Vienne.",
    "support": "Explorez sur la carte Europe Explorer la colline du château et le centre historique de Leobendorf.",
    "cta": "Explorer Leobendorf sur la carte",
    "storyTitle": "D’une forteresse médiévale à un château-musée romantique",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château actuel fut construit entre 1874 et 1906 avec des éléments architecturaux historiques venus de toute l’Europe.",
    "imageAlt": "Vue sud-ouest du château de Kreuzenstein au-dessus de Leobendorf en Basse-Autriche",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Leobendorf",
    "landmarksIntro": "Des guides consacrés aux différents lieux de la commune seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Leobendorf se trouve au nord de Vienne, dans le Weinviertel, et son histoire est liée au château de Kreuzenstein. Le village remonte au XIIe siècle ; une école est déjà mentionnée en 1544. Les troupes suédoises détruisirent la forteresse en 1645, puis le domaine passa à la famille Wilczek en 1702. De 1874 à 1906, le comte Johann Nepomuk Wilczek fit bâtir le château-musée romantique actuel avec des éléments anciens provenant d’édifices européens. La commune réunit Leobendorf, Tresdorf, Oberrohrbach et Unterrohrbach ; ces localités furent regroupées en 1981 et Leobendorf obtint le statut de bourg en 1983. L’église Saint-Marc conserve des fresques du XIVe siècle et une Vierge tardomédiévale. Des sentiers traversent le bois de Rohrwald et les vignobles, reliant le château aux villages voisins."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Leobendorf – castello di Kreuzenstein: storia e vigneti | Europe Explorer",
    "description": "Scopri Leobendorf, il castello di Kreuzenstein, gli affreschi gotici di San Marco e i vigneti a nord di Vienna.",
    "kicker": "Un castello romantico su una collina boscosa del Weinviertel",
    "lead": "Leobendorf riunisce quattro località e il castello di Kreuzenstein, un profilo inconfondibile a nord di Vienna.",
    "support": "Esplora sulla mappa Europe Explorer il colle del castello e il centro storico di Leobendorf.",
    "cta": "Esplora Leobendorf sulla mappa",
    "storyTitle": "Da fortezza medievale a castello-museo romantico",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello attuale fu costruito tra il 1874 e il 1906 riutilizzando elementi architettonici storici provenienti da tutta Europa.",
    "imageAlt": "Veduta da sud-ovest del castello di Kreuzenstein sopra Leobendorf, in Bassa Austria",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Leobendorf",
    "landmarksIntro": "Le guide dedicate ai singoli luoghi del comune saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Leobendorf si trova a nord di Vienna, nel Weinviertel, ed è legata al castello di Kreuzenstein. Il paese risale al XII secolo; una scuola è documentata già nel 1544. Le truppe svedesi distrussero la fortezza nel 1645 e nel 1702 la proprietà passò alla famiglia Wilczek. Tra il 1874 e il 1906 il conte Johann Nepomuk Wilczek realizzò l’attuale castello-museo romantico, riutilizzando elementi storici provenienti da edifici europei. Il comune comprende Leobendorf, Tresdorf, Oberrohrbach e Unterrohrbach; i centri furono riuniti nel 1981 e Leobendorf ottenne il titolo di Marktgemeinde nel 1983. La chiesa di San Marco conserva affreschi gotici e una Madonna tardogotica. Sentieri e piste ciclabili attraversano il bosco di Rohrwald e i vigneti, collegando il castello ai villaggi vicini."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Leobendorf – kasteel Kreuzenstein: geschiedenis en wijngaarden | Europe Explorer",
    "description": "Ontdek Leobendorf, kasteel Kreuzenstein, de gotische fresco’s van de Sint-Marcuskerk en het wijnlandschap ten noorden van Wenen.",
    "kicker": "Een romantisch museumkasteel op een beboste heuvel in het Weinviertel",
    "lead": "Leobendorf verbindt vier dorpen met kasteel Kreuzenstein, een markant herkenningspunt ten noorden van Wenen.",
    "support": "Ontdek de kasteelheuvel van Kreuzenstein en het historische dorpscentrum van Leobendorf op de Europe Explorer-kaart.",
    "cta": "Ontdek Leobendorf op de kaart",
    "storyTitle": "Van middeleeuwse burcht tot romantisch museumkasteel",
    "factLabel": "Wist je dat?",
    "fact": "Het huidige kasteel werd tussen 1874 en 1906 gebouwd met historische bouwdelen uit heel Europa.",
    "imageAlt": "Zuidwestelijk aanzicht van kasteel Kreuzenstein boven Leobendorf in Neder-Oostenrijk",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Leobendorf",
    "landmarksIntro": "Speciale gidsen voor afzonderlijke plekken in de gemeente worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Leobendorf ligt ten noorden van Wenen in het Weinviertel en is nauw verbonden met kasteel Kreuzenstein. Het dorp gaat terug tot de twaalfde eeuw; een school wordt al in 1544 vermeld. Zweedse troepen verwoestten de middeleeuwse burcht in 1645 en in 1702 kwam het landgoed in handen van de familie Wilczek. Tussen 1874 en 1906 liet graaf Johann Nepomuk Wilczek het huidige romantische museumkasteel bouwen met historische bouwdelen uit Europa. De gemeente bestaat uit Leobendorf, Tresdorf, Oberrohrbach en Unterrohrbach; de plaatsen werden in 1981 samengevoegd en Leobendorf kreeg in 1983 de status van Marktgemeinde. De Sint-Marcuskerk bewaart gotische fresco’s en een laatgotisch Mariabeeld. Routes voeren door het Rohrwald en langs de wijngaarden en verbinden de kasteelheuvel met de dorpen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Leobendorf</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Leobendorf', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Leobendorf', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Leobendorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3886" height="2722" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
