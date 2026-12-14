import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/annaberg'
const DESTINATION_ID = 'at-annaberg'
const CENTER = { lat: '47.871659', lon: '15.376866', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Annaberg destination: seven-locale SSR, verified town panorama and the map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Annaberg_-_Ortsansicht.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Annaberg_-_Ortsansicht.jpg',
  author: 'Haeferl',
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
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Annaberg – poutní místo v horách Mostviertelu | Europe Explorer",
    "description": "Poznejte Annaberg v Dolním Rakousku: poutní kostel sv. Anny, středověké kořeny, Via Sacra a horskou krajinu pod Ötscherem.",
    "kicker": "Starobylá poutní zastávka pod vrcholem Ötscher",
    "lead": "V horském sedle Mostviertelských Alp se po staletí zastavovali poutníci na cestě do Mariazellu. Annaberg dodnes spojuje gotické dědictví, příběh svaté Anny a klidnou krajinu Ötscheru.",
    "support": "Otevřete si Annaberg na mapě Europe Exploreru a zorientujte se v jeho horském okolí.",
    "cta": "Prozkoumat Annaberg na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Annaberg se stal samostatnou farností už roku 1380.",
    "imageAlt": "Pohled na Annaberg v Dolním Rakousku s věží poutního kostela svaté Anny.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Na staré cestě poutníků do Mariazellu",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Annabergu",
    "landmarksIntro": "Samostatné průvodce významnými místy obce budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Annabergu zatím připravujeme.",
    "story": "Annaberg leží v sedle Mostviertelských Alp na staré poutní cestě do Mariazellu. Kolem roku 1202 daroval Leopold V. zdejší Tannberg cisterciáckému klášteru v Lilienfeldu. Mniši začali mýtit les a kolem roku 1217 vznikla osada s kaplí zasvěcenou svaté Anně. Poutníci přiváděli do hor další život: kaple byla roku 1327 rozšířena a roku 1380 se Annaberg stal farností. Dominantou je poutní kostel sv. Anny s gotickým chórem a vzácnou skupinou Anny Samotřetí, připisovanou Jakobu Kaschauerovi a datovanou kolem roku 1440. Otevření Mariazellerbahn roku 1907 a horské chaty na Tirolerkogelu o rok později přiblížily zdejší hory turistům. Dnes Annaberg spojuje poutní tradici s výhledy na Ötscher a pěšími trasami přírodním parkem Ötscher-Tormäuer až k vodopádu Lassingfall.",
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
    "title": "Annaberg – Wallfahrtsort in den Bergen des Mostviertels | Europe Explorer",
    "description": "Entdecken Sie Annaberg in Niederösterreich: die Wallfahrtskirche St. Anna, mittelalterliche Wurzeln und die Bergwelt am Ötscher.",
    "kicker": "Ein alter Wallfahrtsort am Weg nach Mariazell",
    "lead": "Auf einem Bergsattel der Mostviertler Alpen machten Pilger seit Jahrhunderten auf dem Weg nach Mariazell Station. Annaberg verbindet bis heute gotisches Erbe, die Verehrung der heiligen Anna und die Landschaft rund um den Ötscher.",
    "support": "Entdecken Sie Annaberg und seine alpine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Annaberg auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Annaberg wurde bereits 1380 zur eigenständigen Pfarre erhoben.",
    "imageAlt": "Ortsansicht von Annaberg in Niederösterreich mit dem Turm der Wallfahrtskirche St. Anna.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Am alten Pilgerweg nach Mariazell",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Annaberg",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Gemeinde werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Annabergs Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Annaberg liegt auf einem Sattel der Mostviertler Alpen an einem alten Pilgerweg nach Mariazell. Um 1202 schenkte Leopold V. das Gebiet am Tannberg dem Zisterzienserstift Lilienfeld. Die Mönche rodeten den Wald; um 1217 entstand eine Siedlung mit einer der heiligen Anna geweihten Kapelle. Der Pilgerverkehr ließ den Ort wachsen: 1327 wurde die Kapelle erweitert, 1380 erhielt Annaberg eine eigene Pfarre. Wahrzeichen ist die Wallfahrtskirche St. Anna mit gotischem Chor und einer Anna-Selbdritt-Gruppe, die traditionell Jakob Kaschauer zugeschrieben und um 1440 datiert wird. Die Mariazellerbahn eröffnete 1907; ein Jahr später entstand das Schutzhaus am Tirolerkogel. Heute treffen in Annaberg Pilgergeschichte, der Blick zum Ötscher und Wanderwege im Naturpark Ötscher-Tormäuer aufeinander.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Ort zum Entdecken"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Lower Austria",
    "country": "Austria",
    "title": "Annaberg – a historic pilgrimage village in the Mostviertel Alps | Europe Explorer",
    "description": "Discover Annaberg in Lower Austria: the pilgrimage church of St Anne, medieval origins and mountain landscapes beneath the Ötscher.",
    "kicker": "A centuries-old stop on the pilgrimage road to Mariazell",
    "lead": "Pilgrims have crossed this mountain pass in the Mostviertel Alps for centuries on their way to Mariazell. Annaberg still brings together Gothic heritage, devotion to Saint Anne and the mountain scenery of the Ötscher region.",
    "support": "Explore Annaberg and its alpine surroundings on the Europe Explorer map.",
    "cta": "Explore Annaberg on the map",
    "factLabel": "Did you know?",
    "fact": "Annaberg became an independent parish as early as 1380.",
    "imageAlt": "View of Annaberg in Lower Austria, with the tower of the pilgrimage church of St Anne.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "On the old pilgrimage road to Mariazell",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by direct distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Annaberg",
    "landmarksIntro": "Dedicated guides to the municipality’s most important places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Annaberg’s landmarks are being prepared.",
    "story": "Annaberg sits on a pass in the Mostviertel Alps, along an old pilgrimage route to Mariazell. Around 1202, Leopold V granted the Tannberg area to the Cistercian monastery of Lilienfeld. The monks cleared the forest, and by about 1217 a settlement had formed around a chapel dedicated to Saint Anne. Pilgrims helped it grow: the chapel was enlarged in 1327 and Annaberg became a parish in 1380. Its landmark is the pilgrimage church of St Anne, with a Gothic choir and an Anna Selbdritt group traditionally attributed to Jakob Kaschauer, dated c. 1440. The Mariazell Railway opened in 1907, followed by a refuge on the Tirolerkogel. Today Annaberg brings together pilgrimage heritage, views of the Ötscher and trails through the Ötscher-Tormäuer Nature Park, including the route to Lassingfall.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum",
      "other": "Place to discover"
    }
  },
  "es": {
    "locale": "es_AT",
    "region": "Baja Austria",
    "country": "Austria",
    "title": "Annaberg – tradición de peregrinación en los Alpes del Mostviertel | Europe Explorer",
    "description": "Descubre Annaberg, en Baja Austria: la iglesia de Santa Ana, sus orígenes medievales y los paisajes alpinos del Ötscher.",
    "kicker": "Una antigua parada de peregrinos camino de Mariazell",
    "lead": "Durante siglos, los peregrinos cruzaron este collado de los Alpes del Mostviertel rumbo a Mariazell. Annaberg conserva la huella de aquella ruta en su iglesia gótica y en el paisaje montañoso del Ötscher.",
    "support": "Explora Annaberg y su entorno alpino en el mapa de Europe Explorer.",
    "cta": "Explorar Annaberg en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Annaberg se convirtió en parroquia independiente en 1380.",
    "imageAlt": "Vista de Annaberg, en Baja Austria, con la torre de la iglesia de peregrinación de Santa Ana.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "En la antigua ruta de peregrinación a Mariazell",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares y monumentos de Annaberg",
    "landmarksIntro": "Las guías dedicadas a los lugares más importantes del municipio se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Annaberg.",
    "story": "Annaberg se encuentra en un collado de los Alpes del Mostviertel, junto a una antigua ruta de peregrinación hacia Mariazell. Hacia 1202, Leopoldo V entregó la zona de Tannberg al monasterio cisterciense de Lilienfeld. Los monjes despejaron los bosques y, hacia 1217, surgió un asentamiento junto a una capilla dedicada a santa Ana. El paso de peregrinos impulsó su crecimiento: la capilla se amplió en 1327 y Annaberg se convirtió en parroquia en 1380. Su símbolo es la iglesia de peregrinación de Santa Ana, con coro gótico y un grupo escultórico atribuido tradicionalmente a Jakob Kaschauer y fechado hacia 1440. Hoy Annaberg une su tradición peregrina con las vistas del Ötscher y las rutas del parque natural Ötscher-Tormäuer, incluida la que conduce a la cascada de Lassingfall.",
    "typeLabels": {
      "city": "Municipio",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Área histórica",
      "museum": "Museo",
      "other": "Lugar por descubrir"
    }
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Basse-Autriche",
    "country": "Autriche",
    "title": "Annaberg – un village de pèlerinage dans les Alpes du Mostviertel | Europe Explorer",
    "description": "Découvrez Annaberg en Basse-Autriche : l’église Sainte-Anne, ses origines médiévales et les paysages alpins de l’Ötscher.",
    "kicker": "Une halte séculaire sur le chemin de Mariazell",
    "lead": "Depuis des siècles, les pèlerins franchissent ce col des Alpes du Mostviertel en direction de Mariazell. Annaberg réunit encore aujourd’hui patrimoine gothique, dévotion à sainte Anne et paysages de montagne autour de l’Ötscher.",
    "support": "Explorez Annaberg et son environnement alpin sur la carte Europe Explorer.",
    "cta": "Explorer Annaberg sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Annaberg est devenue une paroisse indépendante dès 1380.",
    "imageAlt": "Vue d’Annaberg en Basse-Autriche, avec la tour de l’église de pèlerinage Sainte-Anne.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Sur l’ancien chemin de pèlerinage vers Mariazell",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments d’Annaberg",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la commune seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments d’Annaberg sont en préparation.",
    "story": "Annaberg occupe un col des Alpes du Mostviertel, sur un ancien chemin de pèlerinage vers Mariazell. Vers 1202, Léopold V donna la région du Tannberg à l’abbaye cistercienne de Lilienfeld. Les moines défrichèrent les forêts et, vers 1217, un village se forma autour d’une chapelle dédiée à sainte Anne. Le passage des pèlerins favorisa son essor : la chapelle fut agrandie en 1327 et Annaberg devint une paroisse en 1380. Son emblème est l’église de pèlerinage Sainte-Anne, avec son chœur gothique et un groupe sculpté d’Anne trinitaire, traditionnellement attribué à Jakob Kaschauer et daté vers 1440. Aujourd’hui, Annaberg relie son histoire de pèlerinage aux vues sur l’Ötscher et aux sentiers du parc naturel Ötscher-Tormäuer.",
    "typeLabels": {
      "city": "Commune",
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
    "title": "Annaberg – un luogo di pellegrinaggio nelle Alpi del Mostviertel | Europe Explorer",
    "description": "Scopri Annaberg in Bassa Austria: la chiesa di Sant’Anna, le origini medievali e i paesaggi alpini dell’Ötscher.",
    "kicker": "Una tappa secolare sulla via per Mariazell",
    "lead": "Da secoli i pellegrini attraversano questo valico delle Alpi del Mostviertel diretti a Mariazell. Annaberg conserva il legame con il gotico, la devozione a sant’Anna e i paesaggi montani dell’Ötscher.",
    "support": "Esplora Annaberg e i suoi dintorni alpini sulla mappa di Europe Explorer.",
    "cta": "Esplora Annaberg sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Annaberg divenne parrocchia autonoma già nel 1380.",
    "imageAlt": "Veduta di Annaberg in Bassa Austria con la torre della chiesa di pellegrinaggio di Sant’Anna.",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Sull’antica via di pellegrinaggio verso Mariazell",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Annaberg",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti del comune saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Annaberg sono in preparazione.",
    "story": "Annaberg sorge su un valico delle Alpi del Mostviertel, lungo un antico cammino di pellegrinaggio verso Mariazell. Intorno al 1202 Leopoldo V donò la zona del Tannberg all’abbazia cistercense di Lilienfeld. I monaci disboscarono l’area e, verso il 1217, nacque un insediamento attorno a una cappella dedicata a sant’Anna. Il pellegrinaggio favorì la crescita: la cappella fu ampliata nel 1327 e nel 1380 Annaberg divenne parrocchia. Il simbolo del paese è la chiesa di pellegrinaggio di Sant’Anna, con coro gotico e il gruppo scultoreo di Sant’Anna Metterza, attribuito a Jakob Kaschauer e datato intorno al 1440. Oggi Annaberg unisce la storia del pellegrinaggio ai panorami sull’Ötscher e ai sentieri del parco naturale Ötscher-Tormäuer.",
    "typeLabels": {
      "city": "Comune",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo",
      "other": "Luogo da scoprire"
    }
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Neder-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Annaberg – eeuwenoude bedevaartplaats in de Alpen van het Mostviertel | Europe Explorer",
    "description": "Ontdek Annaberg in Neder-Oostenrijk: de bedevaartskerk van Sint-Anna, middeleeuwse wortels en het berglandschap rond de Ötscher.",
    "kicker": "Een historische halte op de pelgrimsroute naar Mariazell",
    "lead": "Al eeuwenlang trekken pelgrims over deze bergpas in de Alpen van het Mostviertel op weg naar Mariazell. Annaberg verbindt gotisch erfgoed en de verering van Sint-Anna met het berglandschap rond de Ötscher.",
    "support": "Ontdek Annaberg en het alpine landschap eromheen op de kaart van Europe Explorer.",
    "cta": "Ontdek Annaberg op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Annaberg werd al in 1380 een zelfstandige parochie.",
    "imageAlt": "Uitzicht op Annaberg in Neder-Oostenrijk met de toren van de bedevaartskerk van Sint-Anna.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Op de oude pelgrimsroute naar Mariazell",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Annaberg",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de gemeente worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Annaberg worden voorbereid.",
    "story": "Annaberg ligt op een bergpas in de Alpen van het Mostviertel, aan een oude pelgrimsroute naar Mariazell. Rond 1202 schonk Leopold V het gebied van de Tannberg aan de cisterciënzerabdij van Lilienfeld. De monniken rooiden het bos en omstreeks 1217 ontstond een nederzetting rond een kapel gewijd aan Sint-Anna. De pelgrimsroute bracht groei: de kapel werd in 1327 vergroot en in 1380 werd Annaberg een zelfstandige parochie. Het herkenningsteken is de bedevaartskerk van Sint-Anna, met een gotisch koor en een beeld van Anna te Drieën, traditioneel toegeschreven aan Jakob Kaschauer en gedateerd rond 1440. Tegenwoordig komen in Annaberg pelgrimserfgoed, uitzicht op de Ötscher en wandelroutes door natuurpark Ötscher-Tormäuer samen.",
    "typeLabels": {
      "city": "Gemeente",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurgebied",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Plek om te ontdekken"
    }
  }
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Annaberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Annaberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Annaberg', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Annaberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4597" height="3065" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
