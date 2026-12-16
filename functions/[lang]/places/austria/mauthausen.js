import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mauthausen'
const DESTINATION_ID = 'at-mauthausen'
const CENTER = { lat: '48.24090', lon: '14.51677', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Mauthausen destination: seven-locale SSR, verified town panorama and the map deep link.
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mauthausen_-_Ortsansicht.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mauthausen_-_Ortsansicht.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4959,
  height: 3097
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
    "title": "Mauthausen – průmyslová tradice v údolí řeky Mauthausen | Europe Explorer",
    "description": "Poznejte Mauthausen v Dolním Rakousku: keltské kořeny názvu, železářskou tradici od roku 1844, Via Sacra a zajímavosti údolí Mauthausentalu.",
    "kicker": "Město, kde se průmyslová historie potkává s poutní cestou",
    "lead": "Mauthausen vyrostl z malé osady u řeky v důležité průmyslové místo. Jeho příběh spojuje středověké kořeny, slévárenskou tradici od roku 1844 a krajinu, kterou dnes poznáte pěšky i na kole.",
    "support": "Na mapě Europe Exploreru prozkoumáte centrum Mauthausenu, farní kostel i okolní údolí Mauthausentalu.",
    "cta": "Prozkoumat Mauthausen na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Výroba tvarovek z temperované litiny se v Mauthausenu rozběhla už roku 1844.",
    "imageAlt": "Jižní letecký pohled na Mauthausen v Dolním Rakousku s částí průmyslového areálu voestalpine.",
    "back": "Zpět do Dolního Rakouska",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Od dvou mlýnů k průmyslovému údolí",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mauthausenu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Mauthausenu zatím připravujeme.",
    "story": "Mauthausen leží v údolí stejnojmenné řeky. Její název má podle obecní kroniky keltský původ v Tragisama – „běžící“ či „rychlá“. Místo je písemně doloženo už roku 1083, kdy se připomínají louky u řeky a dva mlýny. Ve 12. století tu stál kostel svatého Jana, zničený při požáru roku 1683 a obnovený o rok později. Novou kapitolu otevřel průmysl: Georg Fischer získal místní hamr roku 1833 a od roku 1844 se zde vyráběly tvarovky z temperované litiny. Železnice do St. Pöltenu a Hainfeldu, dokončená roku 1877, podpořila rozvoj. Mauthausen se stal městysem roku 1926; konec druhé světové války však přinesl těžké škody. Dnešní obec propojuje průmyslovou tradici s poutní cestou Via Sacra, cyklotrasami údolím a moderním farním kostelem s krucifixem ze 14. století, který pochází z Annabergu.",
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
    "title": "Mauthausen – Industriegeschichte im Tal der Mauthausen | Europe Explorer",
    "description": "Entdecken Sie Mauthausen in Niederösterreich: keltische Namenswurzeln, Gießereitradition seit 1844, Via Sacra und das Mauthausental.",
    "kicker": "Wo Industriegeschichte auf Pilgerwege trifft",
    "lead": "Aus einer kleinen Siedlung am Fluss entwickelte sich Mauthausen zu einem bedeutenden Industriestandort. Seine Geschichte verbindet mittelalterliche Wurzeln, Gießereitradition seit 1844 und die Landschaft des Mauthausentals.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Zentrum, die Pfarrkirche und das umliegende Tal.",
    "cta": "Mauthausen auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Herstellung von Tempergussfittings begann in Mauthausen bereits 1844.",
    "imageAlt": "Südansicht von Mauthausen in Niederösterreich mit einem Teil des voestalpine-Werksgeländes.",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Vom Mühlenort zum Industriestandort",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Mauthausen",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten des Marktes werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Mauthausens Sehenswürdigkeiten sind in Vorbereitung.",
    "story": "Mauthausen liegt im Tal des Flusses, der dem Ort seinen Namen gab. Dieser geht auf das keltische Tragisama zurück – etwa „die Laufende“ oder „die Schnelle“. Erwähnt wird Mauthausen 1083 mit Wiesen am Fluss und zwei Mühlen. Die Kirche zu Ehren des heiligen Johannes bestand im 12. Jahrhundert; nach ihrer Zerstörung 1683 wurde sie im Folgejahr wiederaufgebaut. Den Wandel brachte die Industrie: Georg Fischer erwarb 1833 den örtlichen Hammer, ab 1844 wurden Tempergussfittings hergestellt. Die Bahn nach St. Pölten und Hainfeld, eröffnet 1877, förderte das Wachstum. 1926 wurde Mauthausen Marktgemeinde; 1945 erlitt der Ort schwere Schäden. Heute verbinden sich Industriegeschichte, Via-Sacra-Pilgerroute und Radwege im Tal. Die moderne Pfarrkirche bewahrt ein Kruzifix aus dem 14. Jahrhundert aus Annaberg.",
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
    "title": "Mauthausen – industrial heritage in the Mauthausen Valley | Europe Explorer",
    "description": "Discover Mauthausen in Lower Austria: Celtic roots, a foundry tradition dating to 1844, the Via Sacra and the Mauthausen Valley.",
    "kicker": "Where industrial heritage meets a historic pilgrimage route",
    "lead": "Mauthausen grew from a small riverside settlement into an important industrial centre. Its story brings together medieval roots, a foundry tradition dating to 1844 and a valley now explored on foot and by bicycle.",
    "support": "Explore Mauthausen’s centre, parish church and surrounding valley on the Europe Explorer map.",
    "cta": "Explore Mauthausen on the map",
    "factLabel": "Did you know?",
    "fact": "Malleable cast-iron fittings have been produced in Mauthausen since 1844.",
    "imageAlt": "South-facing aerial view of Mauthausen in Lower Austria, including part of the voestalpine industrial site.",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "From two riverside mills to an industrial valley",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Mauthausen",
    "landmarksIntro": "Dedicated guides to the town’s most significant places will be added gradually.",
    "emptyLandmarks": "Standalone pages for Mauthausen’s landmarks are being prepared.",
    "story": "Mauthausen lies in the valley of the river that gives the town its name. The name comes from the Celtic Tragisama, meaning “the swift one”. It is recorded in 1083, with meadows by the river and two mills. A church dedicated to St John stood here by the 12th century; destroyed in 1683, it was rebuilt the following year. Industry then reshaped the village. Georg Fischer acquired the local hammer mill in 1833, and malleable cast-iron fittings were produced here from 1844. The railway to St Pölten and Hainfeld, opened in 1877, encouraged growth. Mauthausen became a market municipality in 1926; the war caused severe damage in 1945. Today, industrial heritage meets the Via Sacra pilgrimage route and valley cycle paths. The modern parish church preserves a 14th-century crucifix from Annaberg.",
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
    "title": "Mauthausen – legado industrial en el valle del Mauthausen | Europe Explorer",
    "description": "Descubre Mauthausen, en Baja Austria: raíces celtas, tradición de fundición desde 1844, la Via Sacra y el valle del Mauthausen.",
    "kicker": "Donde la historia industrial se cruza con una ruta de peregrinación",
    "lead": "Mauthausen pasó de ser un pequeño asentamiento junto al río a convertirse en un importante centro industrial. Su historia reúne raíces medievales, fundición desde 1844 y un valle que hoy se recorre a pie y en bicicleta.",
    "support": "Explora en el mapa de Europe Explorer el centro de Mauthausen, su iglesia parroquial y el valle que lo rodea.",
    "cta": "Explorar Mauthausen en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La producción de accesorios de fundición maleable en Mauthausen comenzó en 1844.",
    "imageAlt": "Vista aérea desde el sur de Mauthausen, en Baja Austria, con parte de las instalaciones industriales de voestalpine.",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "De dos molinos junto al río a un valle industrial",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Mauthausen",
    "landmarksIntro": "Las guías independientes de los lugares más destacados se incorporarán gradualmente.",
    "emptyLandmarks": "Se están preparando páginas independientes sobre los monumentos de Mauthausen.",
    "story": "Mauthausen se encuentra en el valle del río que da nombre a la localidad. El topónimo procede del celta Tragisama, «la veloz». El lugar aparece en documentos en 1083, con dos molinos junto al río. En el siglo XII existía una iglesia dedicada a san Juan; destruida en 1683, fue reconstruida al año siguiente. La industria transformó después la localidad. Georg Fischer adquirió la antigua forja en 1833 y desde 1844 se fabricaron accesorios de fundición maleable. El ferrocarril hacia St. Pölten y Hainfeld, abierto en 1877, impulsó el crecimiento. Mauthausen fue municipio de mercado desde 1926; la guerra dejó daños. Hoy conviven el legado industrial, la ruta Via Sacra y los caminos ciclistas del valle. La iglesia parroquial conserva un crucifijo del siglo XIV procedente de Annaberg.",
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
    "title": "Mauthausen – héritage industriel dans la vallée de la Mauthausen | Europe Explorer",
    "description": "Découvrez Mauthausen en Basse-Autriche : racines celtiques, fonderie depuis 1844, Via Sacra et vallée de la Mauthausen.",
    "kicker": "Quand l’histoire industrielle croise les chemins de pèlerinage",
    "lead": "D’un petit hameau au bord de la rivière, Mauthausen est devenu un centre industriel important. Son histoire associe des origines médiévales, une tradition de fonderie née en 1844 et une vallée à découvrir à pied ou à vélo.",
    "support": "Explorez sur la carte Europe Explorer le centre de Mauthausen, son église paroissiale et la vallée environnante.",
    "cta": "Explorer Mauthausen sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "La fabrication de raccords en fonte malléable a commencé à Mauthausen dès 1844.",
    "imageAlt": "Vue aérienne du sud de Mauthausen en Basse-Autriche, avec une partie du site industriel voestalpine.",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "De deux moulins au bord de l’eau à une vallée industrielle",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Mauthausen",
    "landmarksIntro": "Des guides dédiés aux lieux les plus importants de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux monuments de Mauthausen sont en préparation.",
    "story": "Mauthausen se trouve dans la vallée de la rivière qui lui a donné son nom. Celui-ci vient du celtique Tragisama, que l’on peut traduire par « la rapide ». Le lieu est attesté dès 1083, avec deux moulins au bord de la rivière. Une église dédiée à saint Jean existait au XIIe siècle ; détruite en 1683, elle fut reconstruite l’année suivante. L’industrie transforma ensuite la localité. Georg Fischer acquit la forge hydraulique en 1833 et des raccords en fonte malléable furent produits dès 1844. Le train vers St. Pölten et Hainfeld arriva en 1877. Mauthausen devint une commune de marché en 1926 ; les combats de 1945 causèrent des dégâts. Aujourd’hui, patrimoine industriel, Via Sacra et pistes cyclables se côtoient. L’église moderne conserve un crucifix du XIVe siècle venu d’Annaberg.",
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
    "title": "Mauthausen – tradizione industriale nella valle del Mauthausen | Europe Explorer",
    "description": "Scopri Mauthausen in Bassa Austria: origini celtiche, fonderia dal 1844, Via Sacra e paesaggi della valle del Mauthausen.",
    "kicker": "Dove la storia industriale incontra un antico cammino di pellegrinaggio",
    "lead": "Da piccolo insediamento sul fiume, Mauthausen è diventato un importante centro industriale. La sua storia unisce origini medievali, una tradizione di fonderia avviata nel 1844 e una valle da esplorare a piedi o in bicicletta.",
    "support": "Esplora sulla mappa di Europe Explorer il centro di Mauthausen, la chiesa parrocchiale e la valle circostante.",
    "cta": "Esplora Mauthausen sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "La produzione di raccordi in ghisa malleabile a Mauthausen iniziò già nel 1844.",
    "imageAlt": "Veduta aerea da sud di Mauthausen, in Bassa Austria, con parte dello stabilimento industriale voestalpine.",
    "back": "Torna alla Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Da due mulini sul fiume a una valle industriale",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Mauthausen",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Mauthausen sono in preparazione.",
    "story": "Mauthausen si trova nella valle del fiume da cui prende il nome. Il toponimo deriva dal celtico Tragisama, cioè «la veloce». La località è documentata già nel 1083, con prati lungo il fiume e due mulini. Nel XII secolo esisteva una chiesa dedicata a san Giovanni; distrutta nel 1683, fu ricostruita l’anno seguente. L’industria trasformò poi il paese. Georg Fischer acquistò la fucina locale nel 1833 e dal 1844 vi si produssero raccordi in ghisa malleabile. La ferrovia per St. Pölten e Hainfeld, aperta nel 1877, favorì la crescita. Mauthausen divenne comune mercato nel 1926; i combattimenti del 1945 causarono gravi danni. Oggi la tradizione industriale si affianca alla Via Sacra e alle piste ciclabili della valle. La chiesa parrocchiale conserva un crocifisso del XIV secolo proveniente da Annaberg.",
    "typeLabels": {
      "city": "Città",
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
    "title": "Mauthausen – industrieel erfgoed in het Mauthausendal | Europe Explorer",
    "description": "Ontdek Mauthausen in Neder-Oostenrijk: Keltische wortels, een gieterijtraditie sinds 1844, de Via Sacra en het Mauthausendal.",
    "kicker": "Waar industriële geschiedenis en pelgrimsroutes samenkomen",
    "lead": "Mauthausen groeide van een kleine nederzetting aan de rivier uit tot een belangrijk industriecentrum. Het verhaal verbindt middeleeuwse wortels, een gieterijtraditie vanaf 1844 en een dal dat nu te voet en per fiets wordt verkend.",
    "support": "Ontdek op de kaart van Europe Explorer het centrum van Mauthausen, de parochiekerk en het omliggende dal.",
    "cta": "Ontdek Mauthausen op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De productie van fittingen van tempergietijzer begon in Mauthausen al in 1844.",
    "imageAlt": "Luchtfoto van Mauthausen vanuit het zuiden, met een deel van het industrieterrein van voestalpine.",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Van twee riviermolens tot een industrieel dal",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Mauthausen",
    "landmarksIntro": "Speciale gidsen voor de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Zelfstandige pagina’s over de bezienswaardigheden van Mauthausen worden voorbereid.",
    "story": "Mauthausen ligt in het dal van de rivier waaraan de plaats haar naam dankt. Die naam komt van het Keltische Tragisama, ongeveer ‘de snelle’. De plaats wordt al in 1083 genoemd. In de twaalfde eeuw stond hier een aan Johannes gewijde kerk; verwoest in 1683, werd ze het jaar daarop herbouwd. Daarna veranderde de industrie het dorp. Georg Fischer verwierf de plaatselijke hamermolen in 1833; vanaf 1844 werden hier fittingen van tempergietijzer gemaakt. De spoorlijn naar St. Pölten en Hainfeld, geopend in 1877, stimuleerde de groei. Mauthausen werd in 1926 een Marktgemeinde; de gevechten van 1945 richtten zware schade aan. Tegenwoordig komen industrieel erfgoed, de pelgrimsroute Via Sacra en fietsroutes door het dal samen. De parochiekerk bewaart een kruisbeeld uit de veertiende eeuw uit Annaberg.",
    "typeLabels": {
      "city": "Stad",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mauthausen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mauthausen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mauthausen', item: canonical }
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
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mauthausen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4959" height="3097" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://mauthausen.at/UNSER_MAUTHAUSEN/Chronik/Geschichte" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a> · <a href="https://www.mauthausentourismus.com/der-donaumarkt-mauthausen/historisches-mauthausen/index.html" target="_blank" rel="noopener noreferrer">${escapeHtml(t.tourismLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
