import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/groebming'
const DESTINATION_ID = 'at-groebming'
const CENTER = { lat: '47.4390', lon: '13.9010', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Gröbming town and Benedictine abbey: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Ev._Pfarrkirche_Gr%C3%B6bming.jpg?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ev._Pfarrkirche_Gr%C3%B6bming.jpg",
  "author": "Peter Lauppert",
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
    "title": "Gröbming – historické tržní městečko v Ennstalu | Europe Explorer",
    "description": "Poznejte historické tržní městečko Gröbming, pozdně gotický kostel a apoštolský oltář i horský Stoderzinken.",
    "kicker": "Tržní městečko mezi Ennstalem a alpskými vrcholy",
    "lead": "Gröbming spojuje staletou tržní historii, pozdně gotický kostel s monumentálním apoštolským oltářem a horskou krajinu nad údolím Ennsu.",
    "support": "Prozkoumejte historické centrum Gröbmingu a okolní alpské zajímavosti na mapě Europe Exploreru.",
    "cta": "Prozkoumat Gröbming na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Apoštolský oltář v místním kostele je největším dochovaným křídlovým oltářem ve Štýrsku.",
    "imageAlt": "Evangelický kostel v historickém městečku Gröbming ve Štýrsku",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Tržní práva, gotický oltář a horský horizont",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Poznejte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Gröbmingu",
    "landmarksIntro": "Samostatné průvodce významnými místy Gröbmingu budeme přidávat postupně",
    "story": "Gröbming leží na slunném svahu nad údolím Ennsu a jeho označení Marktgemeinde připomíná dlouhou tradici obchodu i místních práv. První statky se v pramenech objevují už v 11. století; salcburský urbář z roku 1177 zachycuje zdejší hospodářství a městečko po staletí patřilo pod salcburské arcibiskupství. Nejvýraznější památkou je kostel Nanebevzetí Panny Marie, jehož pozdně gotická podoba vznikla v letech 1459–1500. Na počátku 16. století si místní objednali u mistra Lienharta Astla monumentální apoštolský oltář, největší dochovaný křídlový oltář ve Štýrsku. Gröbming ale není jen historickým tržištěm: železnice, mlékárenské družstvo a raný alpský turismus propojily obec s moderním Ennstalem. Nad střechami se zvedá Stoderzinken, kde stojí ikonické Friedenskircherl.",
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
    "title": "Gröbming – historischer Markt im Ennstal | Europe Explorer",
    "description": "Entdecken Sie Gröbming mit spätgotischer Pfarrkirche, Apostelaltar und dem Bergpanorama des Stoderzinken.",
    "kicker": "Ein traditionsreicher Markt zwischen Ennstal und Alpen",
    "lead": "Gröbming vereint jahrhundertealte Marktgeschichte, eine spätgotische Kirche mit monumentalem Apostelaltar und die Bergwelt über dem Ennstal.",
    "support": "Entdecken Sie den historischen Ortskern und alpine Ausflugsziele auf der Europe-Explorer-Karte.",
    "cta": "Gröbming auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Apostelaltar in der Pfarrkirche ist der größte erhaltene Flügelaltar der Steiermark.",
    "imageAlt": "Evangelische Kirche im historischen Markt Gröbming in der Steiermark",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Marktrecht, gotischer Altar und alpine Kulisse",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Gröbming",
    "landmarksIntro": "Eigene Führer zu Gröbmings bedeutenden Orten werden nach und nach ergänzt",
    "story": "Gröbming liegt auf einer sonnigen Anhöhe über dem Ennstal. Der Titel Marktgemeinde erinnert an die lange Tradition von Handel und lokalen Rechten. Erste Höfe sind seit dem 11. Jahrhundert belegt; ein Salzburger Urbar von 1177 beschreibt das Wirtschaftsleben der Gegend. Über Jahrhunderte gehörte der Markt zum Erzstift Salzburg. Sein markantestes Bauwerk ist die Pfarrkirche Mariä Himmelfahrt, deren spätgotischer Bau zwischen 1459 und 1500 entstand. Um 1513 bis 1523 bestellten Gröbminger Bauern beim Meister Lienhart Astl den Apostelaltar – den größten erhaltenen Flügelaltar der Steiermark. Bahnanschluss und Molkereigenossenschaft prägten den Wandel des Ennstaler Marktes. Über den Dächern erhebt sich der Stoderzinken mit dem berühmten Friedenskircherl, das Geschichte und Berglandschaft verbindet.",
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
    "title": "Gröbming – historic market town in the Enns Valley | Europe Explorer",
    "description": "Explore Gröbming’s historic market centre, late Gothic church, Apostles’ altarpiece and Stoderzinken mountain setting.",
    "kicker": "A historic market town framed by the Alps",
    "lead": "Gröbming brings together centuries of market-town history, a late Gothic church with a monumental Apostles’ altarpiece and the mountains above the Enns Valley.",
    "support": "Explore Gröbming’s historic centre and Alpine surroundings on the Europe Explorer map.",
    "cta": "Explore Gröbming on the map",
    "factLabel": "Did you know?",
    "fact": "The parish church’s Apostles’ altarpiece is the largest surviving winged altar in Styria.",
    "imageAlt": "The Evangelical church in the historic market town of Gröbming, Styria",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Market rights, a Gothic altar and an Alpine skyline",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Landmarks and places in Gröbming",
    "landmarksIntro": "Dedicated guides to Gröbming’s major places will be added over time",
    "story": "Gröbming sits on a sunny rise above the Enns Valley, and its title as a market town points to a long tradition of trade and local civic rights. Farmsteads are recorded from the eleventh century, while a Salzburg estate register from 1177 offers a glimpse of the area's medieval economy. For centuries, the town belonged to the archbishopric of Salzburg. Its striking parish church of the Assumption was rebuilt in late Gothic form between 1459 and 1500. Around 1513–1523, local farmers commissioned master Lienhart Astl to create an Apostles’ altarpiece, the largest surviving winged altar in Styria. The railway and dairy cooperative helped transform Gröbming into a regional centre in the Enns Valley. Above its rooftops rises Stoderzinken, crowned by the distinctive Friedenskircherl chapel.",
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
    "title": "Gröbming – histórico pueblo de mercado en el valle del Enns | Europe Explorer",
    "description": "Descubra el centro histórico de Gröbming, su iglesia gótica, el retablo de los Apóstoles y Stoderzinken.",
    "kicker": "Un mercado histórico rodeado de montañas alpinas",
    "lead": "Gröbming reúne siglos de historia comercial, una iglesia gótica con un monumental retablo de los Apóstoles y las montañas sobre el valle del Enns.",
    "support": "Explore el centro histórico y los paisajes alpinos de Gröbming en el mapa de Europe Explorer.",
    "cta": "Explorar Gröbming en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "El retablo de los Apóstoles es el mayor retablo alado conservado de Estiria.",
    "imageAlt": "La iglesia evangélica en el histórico pueblo de mercado de Gröbming, Estiria",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Derechos de mercado, altar gótico y horizonte alpino",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Gröbming",
    "landmarksIntro": "Se añadirán guías de los principales lugares de Gröbming",
    "story": "Gröbming se alza en una ladera soleada sobre el valle del Enns. Su condición de Marktgemeinde recuerda una larga tradición de mercado, comercio y autonomía local. Las primeras granjas aparecen documentadas desde el siglo XI, y un registro de Salzburgo de 1177 ofrece una imagen de la economía medieval. Durante siglos, la localidad perteneció al arzobispado de Salzburgo. Su edificio más destacado es la iglesia parroquial de la Asunción, reconstruida en estilo gótico tardío entre 1459 y 1500. Hacia 1513–1523, los campesinos encargaron al maestro Lienhart Astl un retablo de los Apóstoles, el mayor retablo alado conservado en Estiria. El ferrocarril y la cooperativa lechera transformaron Gröbming en un centro regional del valle. Sobre sus tejados se eleva Stoderzinken, con la singular capilla Friedenskircherl, donde patrimonio y montaña se encuentran.",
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
    "title": "Gröbming – bourg historique de marché dans la vallée de l’Enns | Europe Explorer",
    "description": "Découvrez le centre historique de Gröbming, son église gothique, le retable des Apôtres et le Stoderzinken.",
    "kicker": "Un bourg de marché historique au pied des Alpes",
    "lead": "Gröbming associe une longue histoire commerciale, une église gothique tardive avec un monumental retable des Apôtres et les montagnes de la vallée de l’Enns.",
    "support": "Explorez le centre historique et les paysages alpins de Gröbming sur la carte Europe Explorer.",
    "cta": "Explorer Gröbming sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le retable des Apôtres est le plus grand retable à volets conservé de Styrie.",
    "imageAlt": "L’église évangélique du bourg historique de Gröbming en Styrie",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Droits de marché, retable gothique et horizon alpin",
    "relatedHeading": "Continuer à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux des environs et de toute l’Europe.",
    "landmarksHeading": "Monuments et lieux de Gröbming",
    "landmarksIntro": "Des guides dédiés aux lieux majeurs de Gröbming seront ajoutés progressivement",
    "story": "Gröbming s’étend sur un versant ensoleillé au-dessus de la vallée de l’Enns. Son statut de Marktgemeinde rappelle une longue histoire de marché, de commerce et de droits locaux. Les premières fermes sont attestées dès le XIe siècle, tandis qu’un registre de Salzbourg daté de 1177 témoigne de l’économie médiévale. Pendant des siècles, la localité dépendit de l’archevêché de Salzbourg. Son monument le plus remarquable est l’église paroissiale de l’Assomption, reconstruite dans le style gothique tardif entre 1459 et 1500. Vers 1513–1523, les paysans commandèrent au maître Lienhart Astl un retable des Apôtres, le plus grand retable à volets conservé en Styrie. Le chemin de fer et la coopérative laitière ont fait de Gröbming un centre régional. Au-dessus des toits se dresse le Stoderzinken et sa singulière chapelle Friedenskircherl, entre patrimoine et montagne.",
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
    "title": "Gröbming – storico borgo di mercato nella valle dell’Enns | Europe Explorer",
    "description": "Scoprite il centro storico di Gröbming, la chiesa tardogotica, l’altare degli Apostoli e lo Stoderzinken.",
    "kicker": "Un borgo storico tra la valle dell’Enns e le Alpi",
    "lead": "Gröbming unisce secoli di storia del mercato, una chiesa tardogotica con un monumentale altare degli Apostoli e le montagne sopra la valle dell’Enns.",
    "support": "Esplorate il centro storico e i paesaggi alpini di Gröbming sulla mappa Europe Explorer.",
    "cta": "Esplora Gröbming sulla mappa",
    "factLabel": "Lo sapevate?",
    "fact": "L’altare degli Apostoli è il più grande altare a sportelli conservato della Stiria.",
    "imageAlt": "La chiesa evangelica nel borgo storico di mercato di Gröbming, in Stiria",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Diritti di mercato, altare gotico e orizzonte alpino",
    "relatedHeading": "Continuate a scoprire l’Europa",
    "relatedIntro": "Scoprite altri luoghi nei dintorni e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Gröbming",
    "landmarksIntro": "Saranno aggiunte gradualmente guide dedicate ai luoghi più importanti di Gröbming",
    "story": "Gröbming sorge su un pendio soleggiato sopra la valle dell’Enns. Il titolo di Marktgemeinde richiama una lunga tradizione di mercato, commercio e autonomia locale. Le prime fattorie sono documentate dall’XI secolo, mentre un registro salisburghese del 1177 racconta l’economia medievale della zona. Per secoli il borgo appartenne all’arcivescovado di Salisburgo. Il suo edificio storico più significativo è la chiesa parrocchiale dell’Assunzione, ricostruita in forme tardogotiche tra il 1459 e il 1500. Intorno al 1513–1523 i contadini commissionarono al maestro Lienhart Astl un altare degli Apostoli, il più grande altare a sportelli conservato in Stiria. La ferrovia e la cooperativa lattiera trasformarono Gröbming in un centro regionale. Sopra i tetti si innalza lo Stoderzinken, con la singolare cappella Friedenskircherl, dove storia locale e paesaggio montano si incontrano.",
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
    "title": "Gröbming – historisch marktstadje in het Ennsdal | Europe Explorer",
    "description": "Ontdek het historische marktcentrum van Gröbming, de laatgotische kerk, het apostelaltaar en de Stoderzinken.",
    "kicker": "Een historisch marktstadje aan de voet van de Alpen",
    "lead": "Gröbming verbindt eeuwen marktgeschiedenis met een laatgotische kerk en monumentaal apostelaltaar, tegen het bergdecor boven het Ennsdal.",
    "support": "Verken het historische centrum en de Alpenomgeving van Gröbming op de Europe Explorer-kaart.",
    "cta": "Gröbming op de kaart ontdekken",
    "factLabel": "Wist u dat?",
    "fact": "Het apostelaltaar is het grootste bewaard gebleven vleugelaltaar van Stiermarken.",
    "imageAlt": "De evangelische kerk in het historische marktstadje Gröbming in Stiermarken",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Marktrecht, gotisch altaar en een Alpenhorizon",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de omgeving en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Gröbming",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken in Gröbming worden toegevoegd",
    "story": "Gröbming ligt op een zonnige helling boven het Ennsdal. De titel Marktgemeinde verwijst naar een lange traditie van handel, marktrecht en lokaal bestuur. De eerste hoeven worden al in de elfde eeuw vermeld; een Salzburger goederenregister uit 1177 geeft inzicht in de middeleeuwse economie. Eeuwenlang viel het stadje onder het aartsbisdom Salzburg. Het opvallendste historische gebouw is de parochiekerk Maria-Tenhemelopneming, die tussen 1459 en 1500 in laatgotische vorm werd gebouwd. Rond 1513–1523 bestelden boeren bij meester Lienhart Astl een apostelaltaar, het grootste bewaard gebleven vleugelaltaar van Stiermarken. De spoorlijn en zuivelcoöperatie maakten Gröbming tot regionaal centrum in het Ennsdal. Boven de daken rijst de Stoderzinken op, met het bijzondere Friedenskircherl waar erfgoed en berglandschap samenkomen.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gröbming</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gröbming', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4390, longitude: 13.9010 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gröbming', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gröbming</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
