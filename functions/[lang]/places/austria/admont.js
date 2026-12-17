import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/admont'
const DESTINATION_ID = 'at-admont'
const CENTER = { lat: '47.575176', lon: '14.463254', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Admont town and Benedictine abbey: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Admont_-_Benediktinerstift.JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Admont_-_Benediktinerstift.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const REGION_PATH = '/places/austria/steiermark'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Štýrsko",
    "country": "Rakousko",
    "title": "Admont – benediktinský klášter a barokní knihovna | Europe Explorer",
    "description": "Opatství založené roku 1074, slavná barokní knihovna, muzea a alpská krajina Gesäuse.",
    "kicker": "Městečko mezi přírodou a staletou vzdělaností",
    "lead": "Admont leží v údolí Enns u Gesäuse. Jeho příběh určuje benediktinské opatství s mimořádnou knihovnou, uměním a vzdělaností.",
    "support": "Prozkoumejte klášter, historické centrum a okolí Admontu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Admont na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Opatství vzniklo roku 1074 a knihovna přežila požár kláštera roku 1865.",
    "imageAlt": "Benediktinské opatství Admont ve Štýrsku",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Knihovna, která uchovala paměť Alp",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Admontu",
    "landmarksIntro": "Samostatné průvodce významnými místy Admontu budeme přidávat postupně",
    "story": "Admont leží v údolí Enns, kde se krajina Horního Štýrska otevírá dramatickým horám Gesäuse. Zásadní kapitolu dějin zahájilo roku 1074 založení benediktinského opatství salcburským arcibiskupem Gebhardem, podpořené také odkazem svaté Hemmy. Klášter se stal duchovním a vzdělanostním centrem, proslul skriptoriem, školou i vlivem na reformu dalších opatství. V 18. století získal barokní podobu a architekt Josef Hueber navrhl slavný knihovní sál. Jeho fresky vytvořil Bartolomeo Altomonte a sochařskou výzdobu doplnil Josef Stammel. Knihovna přežila požár roku 1865, který zničil většinu klášterního areálu. Dnes Admont spojuje živou benediktinskou tradici, umělecké sbírky a muzea s krajinou národního parku Gesäuse.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum",
      "other": "Místo"
    }
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Admont – Benediktinerstift und Barockbibliothek | Europe Explorer",
    "description": "Das 1074 gegründete Benediktinerstift, die prachtvolle Barockbibliothek, Museen und das alpine Gesäuse entdecken.",
    "kicker": "Wo alpine Natur auf jahrhundertealte Bildung trifft",
    "lead": "Admont liegt im Ennstal am Eingang zum Gesäuse. Geprägt wird der Ort vom Benediktinerstift mit seiner außergewöhnlichen Bibliothek, Kunst und Gelehrsamkeit.",
    "support": "Entdecken Sie Stiftsanlage, Ortskern und Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Admont auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Das Stift wurde 1074 gegründet; sein Bibliothekssaal überstand den Klosterbrand von 1865.",
    "imageAlt": "Das Benediktinerstift Admont in der Steiermark",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Eine Bibliothek bewahrt das Gedächtnis der Alpen",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Admont",
    "landmarksIntro": "Eigene Führer zu Admonts bedeutenden Orten werden nach und nach ergänzt",
    "story": "Admont liegt im Ennstal, wo sich die offene Landschaft der Obersteiermark den schroffen Bergen des Gesäuses nähert. Seine prägende Geschichte begann 1074 mit der Gründung des Benediktinerstifts durch Erzbischof Gebhard von Salzburg, unterstützt durch eine Schenkung der heiligen Hemma. Das Kloster wurde zu einem geistlichen und gelehrten Zentrum, bekannt für sein Skriptorium, seine Schule und seine Reformwirkung auf andere Abteien. Im 18. Jahrhundert erhielt die Anlage ihr barockes Gepräge; Architekt Josef Hueber entwarf den berühmten Bibliothekssaal. Die Deckenfresken schuf Bartolomeo Altomonte, die Bildhauerkunst prägte Josef Stammel. Die Bibliothek überstand den Brand von 1865, der große Teile des Klosters zerstörte. Heute verbindet Admont lebendige benediktinische Tradition, Kunstsammlungen und Museen mit der Landschaft des Nationalparks Gesäuse.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Admont – Benedictine Abbey and Baroque Library | Europe Explorer",
    "description": "Discover the abbey founded in 1074, its magnificent Baroque library, museums and Alpine setting beside Gesäuse.",
    "kicker": "Where Alpine nature meets centuries of learning",
    "lead": "Admont lies in the Enns Valley at the edge of Gesäuse. Its identity is shaped by a Benedictine abbey, an extraordinary library, art and scholarship.",
    "support": "Explore the abbey, historic town and surroundings on the Europe Explorer map.",
    "cta": "Explore Admont on the map",
    "factLabel": "Did you know?",
    "fact": "Founded in 1074, the abbey’s library hall survived the devastating fire of 1865.",
    "imageAlt": "The historic Benedictine Abbey of Admont in Styria, Austria",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A library preserving the memory of the Alps",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Admont",
    "landmarksIntro": "Dedicated guides to Admont’s major places will be added over time",
    "story": "Admont lies in the Enns Valley, where the open landscapes of Upper Styria meet the dramatic peaks of Gesäuse. Its defining chapter began in 1074, when Archbishop Gebhard of Salzburg founded the Benedictine abbey, supported by an endowment associated with Saint Hemma. The monastery grew into a centre of spiritual life and scholarship, renowned for its scriptorium, school and influence on reform in other abbeys. In the eighteenth century, the complex acquired its Baroque character, and architect Josef Hueber designed the celebrated library hall. Its ceiling paintings were created by Bartolomeo Altomonte, while sculptor Josef Stammel contributed to its artistic splendour. The library survived the fire of 1865 that destroyed much of the monastery. Today Admont brings together a living Benedictine tradition, art collections and museums with the natural drama of Gesäuse National Park.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Nature",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Admont – abadía benedictina y biblioteca barroca | Europe Explorer",
    "description": "Descubra la abadía fundada en 1074, su biblioteca barroca, museos y paisaje alpino de Gesäuse.",
    "kicker": "Donde la naturaleza alpina se encuentra con siglos de cultura",
    "lead": "Admont está en el valle del Enns, junto a Gesäuse. Su identidad la define una abadía benedictina con biblioteca excepcional, arte y conocimiento.",
    "support": "Explore la abadía, el centro histórico y los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Admont en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "La abadía se fundó en 1074 y su biblioteca sobrevivió al incendio de 1865.",
    "imageAlt": "La histórica abadía benedictina de Admont en Estiria, Austria",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Una biblioteca que conserva la memoria alpina",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Admont",
    "landmarksIntro": "Se añadirán guías de los principales lugares de Admont",
    "story": "Admont se encuentra en el valle del Enns, donde los paisajes abiertos de la Alta Estiria se acercan a las montañas de Gesäuse. Su capítulo decisivo comenzó en 1074, cuando el arzobispo Gebhard de Salzburgo fundó la abadía benedictina, favorecida también por una donación vinculada a santa Hemma. El monasterio se convirtió en centro espiritual e intelectual, conocido por su scriptorium, su escuela y su influencia reformadora sobre otras abadías. En el siglo XVIII adquirió su carácter barroco y el arquitecto Josef Hueber diseñó la célebre sala de la biblioteca. Sus frescos fueron obra de Bartolomeo Altomonte y la decoración escultórica se enriqueció con Josef Stammel. La biblioteca sobrevivió al incendio de 1865 que destruyó gran parte del monasterio. Hoy Admont reúne tradición benedictina viva, colecciones artísticas y museos junto al paisaje del Parque Nacional de Gesäuse.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Naturaleza",
      "historic_area": "Zona histórica",
      "museum": "Museo",
      "other": "Lugar"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Admont – abbaye bénédictine et bibliothèque baroque | Europe Explorer",
    "description": "Découvrez l’abbaye fondée en 1074, sa bibliothèque baroque, ses musées et le paysage alpin du Gesäuse.",
    "kicker": "Quand la nature alpine rencontre des siècles de savoir",
    "lead": "Admont se situe dans la vallée de l’Enns, aux portes du Gesäuse. Son identité est marquée par une abbaye bénédictine et une bibliothèque remarquable.",
    "support": "Explorez l’abbaye, le centre historique et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Admont sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Fondée en 1074, l’abbaye a vu sa bibliothèque survivre à l’incendie de 1865.",
    "imageAlt": "L’abbaye bénédictine historique d’Admont en Styrie, Autriche",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une bibliothèque gardienne de la mémoire alpine",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux d’Admont",
    "landmarksIntro": "Des guides des principaux lieux d’Admont seront ajoutés",
    "story": "Admont se situe dans la vallée de l’Enns, là où les paysages ouverts de Haute-Styrie s’approchent des sommets abrupts du Gesäuse. Son histoire décisive commence en 1074, lorsque l’archevêque Gebhard de Salzbourg fonde l’abbaye bénédictine, soutenue notamment par une donation liée à sainte Hemma. Le monastère devient un centre spirituel et savant, réputé pour son scriptorium, son école et son influence réformatrice sur d’autres abbayes. Au XVIIIe siècle, l’ensemble prend son caractère baroque et l’architecte Josef Hueber conçoit la célèbre salle de bibliothèque. Les fresques sont peintes par Bartolomeo Altomonte et la décoration sculptée enrichie par Josef Stammel. La bibliothèque survit à l’incendie de 1865 qui détruit une grande partie du monastère. Aujourd’hui, Admont associe tradition bénédictine vivante, collections d’art et musées aux paysages du parc national du Gesäuse.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Nature",
      "historic_area": "Zone historique",
      "museum": "Musée",
      "other": "Lieu"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Admont – abbazia benedettina e biblioteca barocca | Europe Explorer",
    "description": "Scoprite l’abbazia fondata nel 1074, la biblioteca barocca, i musei e il paesaggio alpino del Gesäuse.",
    "kicker": "Dove la natura alpina incontra secoli di cultura",
    "lead": "Admont si trova nella valle dell’Enns, ai margini del Gesäuse. La sua identità è legata a un’abbazia benedettina e a una biblioteca straordinaria.",
    "support": "Esplorate l’abbazia, il centro storico e i dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora Admont sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "Fondata nel 1074, l’abbazia vide la biblioteca sopravvivere all’incendio del 1865.",
    "imageAlt": "La storica abbazia benedettina di Admont in Stiria, Austria",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Una biblioteca custode della memoria alpina",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Admont",
    "landmarksIntro": "Guide dei principali luoghi di Admont saranno aggiunte",
    "story": "Admont si trova nella valle dell’Enns, dove i paesaggi aperti dell’Alta Stiria si avvicinano alle montagne scoscese del Gesäuse. Il capitolo decisivo iniziò nel 1074, quando l’arcivescovo Gebhard di Salisburgo fondò l’abbazia benedettina, sostenuta anche da una donazione legata a santa Hemma. Il monastero divenne un centro spirituale e culturale, noto per lo scriptorium, la scuola e l’influenza riformatrice su altre abbazie. Nel XVIII secolo il complesso assunse il carattere barocco e l’architetto Josef Hueber progettò la celebre sala della biblioteca. Gli affreschi furono realizzati da Bartolomeo Altomonte e la decorazione scultorea arricchita da Josef Stammel. La biblioteca sopravvisse all’incendio del 1865 che distrusse gran parte del monastero. Oggi Admont unisce tradizione benedettina viva, collezioni d’arte e musei al paesaggio del Parco nazionale del Gesäuse.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Natura",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Admont – benedictijner abdij en barokke bibliotheek | Europe Explorer",
    "description": "Ontdek de abdij uit 1074, de indrukwekkende barokbibliotheek, musea en het Alpenlandschap bij Gesäuse.",
    "kicker": "Waar Alpenlandschap en eeuwenoude kennis samenkomen",
    "lead": "Admont ligt in het Ennsdal aan de rand van Gesäuse. De plaats wordt gekenmerkt door een benedictijner abdij met een uitzonderlijke bibliotheek, kunst en geleerdheid.",
    "support": "Verken de abdij, het historische centrum en de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek Admont op de kaart",
    "factLabel": "Wist u dat?",
    "fact": "De abdij werd in 1074 gesticht; de bibliotheekzaal overleefde de brand van 1865.",
    "imageAlt": "De historische benedictijner abdij van Admont in Stiermarken, Oostenrijk",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een bibliotheek die het geheugen van de Alpen bewaart",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Admont",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken in Admont worden toegevoegd",
    "story": "Admont ligt in het Ennsdal, waar het open landschap van Opper-Stiermarken overgaat in de steile bergen van Gesäuse. Het bepalende hoofdstuk begon in 1074, toen aartsbisschop Gebhard van Salzburg de benedictijner abdij stichtte, mede mogelijk gemaakt door een schenking die met de heilige Hemma verbonden was. Het klooster groeide uit tot een centrum van spiritualiteit en geleerdheid, bekend om zijn scriptorium, school en hervormingsinvloed op andere abdijen. In de achttiende eeuw kreeg het complex zijn barokke uitstraling en architect Josef Hueber ontwierp de beroemde bibliotheekzaal. De plafondfresco’s zijn van Bartolomeo Altomonte en beeldhouwer Josef Stammel droeg bij aan de kunstzinnige inrichting. De bibliotheek overleefde de brand van 1865 die een groot deel van het klooster verwoestte. Vandaag verbindt Admont een levende benedictijnse traditie, kunstcollecties en musea met Nationaal Park Gesäuse.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuur",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plaats"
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Rottenmann</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Admont', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.575176, longitude: 14.463254 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Rottenmann', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Rottenmann</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="679" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
