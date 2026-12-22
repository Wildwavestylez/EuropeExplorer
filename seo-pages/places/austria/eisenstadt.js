import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/eisenstadt'
const DESTINATION_ID = 'at-eisenstadt'
const CENTER = { lat: '47.846000', lon: '16.522000', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Eisenstadt_-_Schloss_Esterhazy.JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Eisenstadt_-_Schloss_Esterhazy.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 2308,
  height: 1632
}
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Eisenstadt – zámek Esterházy a hudební dědictví Josepha Haydna | Europe Explorer",
    "description": "Objevte Eisenstadt, hlavní město Burgenlandska: zámek Esterházy, Haydnův sál, historické centrum, zámecký park a Haydnkirche.",
    "kicker": "Barokní rezidence a město Josepha Haydna",
    "lead": "Eisenstadt spojuje zámeckou eleganci rodu Esterházyů s hudebním odkazem Josepha Haydna a kompaktním historickým centrem hlavního města Burgenlandska.",
    "support": "Na mapě Europe Exploreru prozkoumáte zámek Esterházy, historické ulice, zámecký park i poutní Haydnkirche.",
    "cta": "Prozkoumat Eisenstadt na mapě",
    "storyTitle": "Ve stopách Esterházyů a Josepha Haydna",
    "factLabel": "Věděli jste?",
    "fact": "Slavné varhany v Haydnkirche byly postaveny roku 1797 podle Haydnova dispozičního návrhu.",
    "imageAlt": "Barokní zámek Esterházy na náměstí Esterházyplatz v Eisenstadtu.",
    "back": "Zpět na Burgenlandsko",
    "story": "Eisenstadt se v písemných pramenech objevuje roku 1264. Zásadní změna přišla roku 1648, kdy získalo postavení svobodného královského města a zámek přešel do majetku Esterházyů. Jejich dvůr vtiskl sídlu barokní tvář, patrnou dodnes v měšťanských domech, kostelech i zámeckém parku. Nejslavnější kapitolu napsal Joseph Haydn: od roku 1761 působil ve službách Esterházyů a přibližně tři desetiletí žil a pracoval v Eisenstadtu. V zámku připomíná jeho odkaz slavný Haydnův sál. Na Oberbergu stojí poutní kostel známý jako Haydnkirche; pod jeho severní věží se nachází skladatelovo mauzoleum a vedle kostela se rozkládá barokní Kalvárie. Procházka městem tak propojuje šlechtickou reprezentaci, hudební dějiny i živé ulice dnešního hlavního města Burgenlandska.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Eisenstadtu",
    "landmarksIntro": "Zámek, sakrální památky a hudební místa tvoří historickou tvář města.",
    "emptyLandmarks": "Samostatné stránky místních památek zatím nejsou publikovány.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Eisenstadt – Schloss Esterházy und Joseph Haydns musikalisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Eisenstadt, die Landeshauptstadt des Burgenlands, mit Schloss Esterházy, Haydnsaal, Altstadt, Schlosspark und Haydnkirche.",
    "kicker": "Barocke Residenz und Stadt Joseph Haydns",
    "lead": "Eisenstadt verbindet die Schlosswelt der Esterházy mit Joseph Haydns musikalischem Erbe und einer kompakten historischen Altstadt.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie Schloss Esterházy, die Altstadt, den Schlosspark und die Haydnkirche.",
    "cta": "Eisenstadt auf der Karte entdecken",
    "storyTitle": "Auf den Spuren der Esterházy und Joseph Haydns",
    "factLabel": "Schon gewusst?",
    "fact": "Die berühmte Orgel der Haydnkirche wurde 1797 nach Haydns Disposition erbaut.",
    "imageAlt": "Das barocke Schloss Esterházy am Esterházyplatz in Eisenstadt.",
    "back": "Zurück ins Burgenland",
    "story": "Eisenstadt ist 1264 erstmals urkundlich belegt. Eine neue Epoche begann 1648, als die Stadt den Status einer königlichen Freistadt erhielt und das Schloss an die Familie Esterházy kam. Ihr Hof prägte das barocke Stadtbild mit Bürgerhäusern, Kirchen und Schlosspark. Die berühmteste Verbindung führt zu Joseph Haydn: Ab 1761 stand er im Dienst der Esterházy und lebte rund drei Jahrzehnte in Eisenstadt. Im Schloss erinnert der berühmte Haydnsaal an dieses Erbe. Auf dem Oberberg erhebt sich die Wallfahrtskirche, bekannt als Haydnkirche. Unter ihrem Nordturm liegt das Mausoleum des Komponisten; daneben führt der barocke Kalvarienberg durch Grotten und Kapellen. Ein Rundgang verbindet fürstliche Geschichte, Musik und das lebendige Zentrum der burgenländischen Landeshauptstadt.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie – unabhängig von Landes- und Regionsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Eisenstadt",
    "landmarksIntro": "Schloss, Kirchen und musikalische Orte prägen das historische Stadtbild.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten der Stadt sind noch nicht veröffentlicht.",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Eisenstadt – Esterházy Palace and the musical legacy of Joseph Haydn | Europe Explorer",
    "description": "Discover Eisenstadt, Burgenland’s capital, with Esterházy Palace, Haydn Hall, the historic centre, palace gardens and Haydn Church.",
    "kicker": "A Baroque residence and the city of Joseph Haydn",
    "lead": "Eisenstadt brings together the Esterházy family’s Baroque residence, Joseph Haydn’s musical legacy and a compact historic centre.",
    "support": "Explore Esterházy Palace, historic streets, the palace park and Haydn Church on the Europe Explorer map.",
    "cta": "Explore Eisenstadt on the map",
    "storyTitle": "Following the Esterházy family and Joseph Haydn",
    "factLabel": "Did you know?",
    "fact": "The famous organ in Haydn Church was built in 1797 to a design specified by Haydn.",
    "imageAlt": "The Baroque Esterházy Palace on Esterházyplatz in Eisenstadt.",
    "back": "Back to Burgenland",
    "story": "Eisenstadt first appears in a written record in 1264. A defining change came in 1648, when it became a royal free city and the castle passed to the Esterházy family. Their court shaped the Baroque character still visible in houses, churches and the palace park. Its best-known story is musical: Joseph Haydn entered Esterházy service in 1761 and spent around three decades living and working in Eisenstadt. The palace’s Haydn Hall keeps that legacy alive. On Oberberg, the pilgrimage church is widely known as the Haydn Church; the composer’s mausoleum lies beneath its north tower, while the adjoining Baroque Calvary leads through chapels and grottoes. A walk through Eisenstadt brings together aristocratic history, musical heritage and the everyday rhythm of Burgenland’s compact capital.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places to discover in Eisenstadt",
    "landmarksIntro": "The palace, churches and musical landmarks shape the city’s historic character.",
    "emptyLandmarks": "Dedicated pages for local landmarks have not yet been published.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Eisenstadt – palacio Esterházy y el legado musical de Joseph Haydn | Europe Explorer",
    "description": "Descubre Eisenstadt, capital de Burgenland: el palacio Esterházy, la Sala Haydn, el casco histórico, el parque y la iglesia de Haydn.",
    "kicker": "Residencia barroca y ciudad de Joseph Haydn",
    "lead": "Eisenstadt reúne la residencia barroca de los Esterházy, el legado musical de Joseph Haydn y un compacto centro histórico.",
    "support": "Explora en el mapa de Europe Explorer el palacio Esterházy, las calles históricas, el parque y la iglesia de Haydn.",
    "cta": "Explorar Eisenstadt en el mapa",
    "storyTitle": "Tras las huellas de los Esterházy y Joseph Haydn",
    "factLabel": "¿Sabías que…?",
    "fact": "El famoso órgano de la iglesia de Haydn se construyó en 1797 siguiendo las indicaciones del compositor.",
    "imageAlt": "El palacio barroco Esterházy en la plaza Esterházyplatz de Eisenstadt.",
    "back": "Volver a Burgenland",
    "story": "Eisenstadt aparece por primera vez en un documento de 1264. Un cambio decisivo llegó en 1648, cuando obtuvo el rango de ciudad libre real y el castillo pasó a la familia Esterházy. Su corte dio forma al carácter barroco visible en las casas burguesas, las iglesias y el parque del palacio. La música marca la ciudad: Joseph Haydn entró al servicio de los Esterházy en 1761 y vivió y trabajó en Eisenstadt unos treinta años. La célebre Sala Haydn del palacio conserva ese legado. En el Oberberg se alza la iglesia de peregrinación conocida como iglesia de Haydn; bajo su torre norte está el mausoleo del compositor y, junto al templo, el Calvario barroco reúne capillas y grutas. Recorrer Eisenstadt enlaza historia principesca, música y vida cotidiana en la capital de Burgenland.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares que descubrir en Eisenstadt",
    "landmarksIntro": "El palacio, las iglesias y los espacios musicales definen el carácter histórico de la ciudad.",
    "emptyLandmarks": "Todavía no se han publicado páginas independientes de los monumentos locales.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Eisenstadt – palais Esterházy et héritage musical de Joseph Haydn | Europe Explorer",
    "description": "Découvrez Eisenstadt, capitale du Burgenland : palais Esterházy, salle Haydn, centre historique, parc du palais et église Haydn.",
    "kicker": "Résidence baroque et ville de Joseph Haydn",
    "lead": "Eisenstadt associe la résidence baroque des Esterházy, l’héritage musical de Joseph Haydn et un centre historique à taille humaine.",
    "support": "Explorez sur la carte Europe Explorer le palais Esterházy, les rues anciennes, le parc et l’église Haydn.",
    "cta": "Explorer Eisenstadt sur la carte",
    "storyTitle": "Sur les traces des Esterházy et de Joseph Haydn",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le célèbre orgue de l’église Haydn a été construit en 1797 selon les indications de Haydn.",
    "imageAlt": "Le palais baroque Esterházy sur l’Esterházyplatz à Eisenstadt.",
    "back": "Retour au Burgenland",
    "story": "Eisenstadt apparaît pour la première fois dans un document de 1264. En 1648, la ville obtient le statut de ville libre royale et le château passe à la famille Esterházy. Leur cour façonne le caractère baroque visible dans les maisons bourgeoises, les églises et le parc du palais. L’histoire la plus célèbre est musicale : Joseph Haydn entre au service des Esterházy en 1761 et vit environ trente ans à Eisenstadt. La célèbre salle Haydn du palais perpétue cet héritage. Sur l’Oberberg, l’église de pèlerinage est connue sous le nom d’église Haydn. Le mausolée du compositeur se trouve sous sa tour nord et, tout près, le Calvaire baroque déroule chapelles et grottes. Une promenade relie histoire princière, patrimoine musical et vie quotidienne de la capitale du Burgenland.",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "À découvrir à Eisenstadt",
    "landmarksIntro": "Le palais, les églises et les lieux de mémoire musicale façonnent la ville historique.",
    "emptyLandmarks": "Les pages consacrées aux monuments locaux ne sont pas encore publiées.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Eisenstadt – palazzo Esterházy e l’eredità musicale di Joseph Haydn | Europe Explorer",
    "description": "Scopri Eisenstadt, capitale del Burgenland: palazzo Esterházy, Sala Haydn, centro storico, parco del palazzo e chiesa di Haydn.",
    "kicker": "Residenza barocca e città di Joseph Haydn",
    "lead": "Eisenstadt unisce la residenza barocca degli Esterházy, l’eredità musicale di Joseph Haydn e un centro storico raccolto.",
    "support": "Esplora sulla mappa di Europe Explorer il palazzo Esterházy, le vie storiche, il parco e la chiesa di Haydn.",
    "cta": "Esplora Eisenstadt sulla mappa",
    "storyTitle": "Sulle tracce degli Esterházy e di Joseph Haydn",
    "factLabel": "Lo sapevi?",
    "fact": "Il celebre organo della chiesa di Haydn fu costruito nel 1797 secondo le indicazioni del compositore.",
    "imageAlt": "Il palazzo barocco Esterházy in Esterházyplatz a Eisenstadt.",
    "back": "Torna al Burgenland",
    "story": "Eisenstadt compare per la prima volta in un documento del 1264. Una svolta arrivò nel 1648, quando la città ottenne lo status di città libera regia e il castello passò alla famiglia Esterházy. La loro corte definì il volto barocco visibile nelle case borghesi, nelle chiese e nel parco del palazzo. La storia più nota è musicale: Joseph Haydn entrò al servizio degli Esterházy nel 1761 e visse circa trent’anni a Eisenstadt. La famosa Sala Haydn del palazzo custodisce questa eredità. Sull’Oberberg si trova la chiesa di pellegrinaggio conosciuta come chiesa di Haydn. Sotto la torre nord è situato il mausoleo del compositore e, accanto, il Calvario barocco si snoda tra cappelle e grotte. Una passeggiata unisce storia principesca, memoria musicale e vita quotidiana della capitale del Burgenland.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza limiti di confine regionali o nazionali.",
    "landmarksHeading": "Luoghi da scoprire a Eisenstadt",
    "landmarksIntro": "Il palazzo, le chiese e i luoghi legati alla musica definiscono il volto storico della città.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti locali non sono ancora pubblicate.",
    "distance": "ca.",
    "tag": "MAPPA DELLA SCOPERTA"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Eisenstadt – Schloss Esterházy en het muzikale erfgoed van Joseph Haydn | Europe Explorer",
    "description": "Ontdek Eisenstadt, de hoofdstad van Burgenland, met Schloss Esterházy, de Haydnzaal, het historische centrum, het paleispark en de Haydnkirche.",
    "kicker": "Barokke residentie en de stad van Joseph Haydn",
    "lead": "Eisenstadt verenigt de barokke residentie van de Esterházy’s, het muzikale erfgoed van Joseph Haydn en een compact historisch centrum.",
    "support": "Verken Schloss Esterházy, historische straten, het paleispark en de Haydnkirche op de kaart van Europe Explorer.",
    "cta": "Ontdek Eisenstadt op de kaart",
    "storyTitle": "In het spoor van de Esterházy’s en Joseph Haydn",
    "factLabel": "Wist je dat?",
    "fact": "Het beroemde orgel in de Haydnkirche werd in 1797 gebouwd volgens Haydns aanwijzingen.",
    "imageAlt": "Het barokke Schloss Esterházy aan het Esterházyplatz in Eisenstadt.",
    "back": "Terug naar Burgenland",
    "story": "Eisenstadt wordt voor het eerst genoemd in een oorkonde uit 1264. Een beslissende verandering volgde in 1648, toen de stad de status van koninklijke vrije stad kreeg en het kasteel naar de familie Esterházy ging. Hun hof bepaalde het barokke karakter zichtbaar in huizen, kerken en het paleispark. De muziekgeschiedenis spreekt aan: Joseph Haydn trad in 1761 in dienst van de Esterházy’s en woonde er circa dertig jaar. De beroemde Haydnzaal in het paleis houdt die erfenis levend. Op de Oberberg staat de bedevaartskerk die bekendstaat als de Haydnkirche. Onder de noordelijke toren ligt het mausoleum van de componist; daarnaast voert de barokke Calvarieberg langs kapellen en grotten. Een wandeling verbindt vorstelijke geschiedenis, muziekerfgoed en het leven in de hoofdstad van Burgenland.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Te ontdekken in Eisenstadt",
    "landmarksIntro": "Het paleis, de kerken en muzikale plekken bepalen het historische karakter van de stad.",
    "emptyLandmarks": "Er zijn nog geen afzonderlijke pagina’s voor plaatselijke bezienswaardigheden gepubliceerd.",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART"
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  const labels = { city: 'city', landmark: 'landmark', region: 'region', natural_place: 'natural place', historic_area: 'historic area', museum: 'museum', other: 'place to discover' }
  const localized = {
    cs: {city:'Město',landmark:'Památka',region:'Region',natural_place:'Přírodní místo',historic_area:'Historická oblast',museum:'Muzeum',other:'Místo k objevování'},
    de: {city:'Stadt',landmark:'Sehenswürdigkeit',region:'Region',natural_place:'Naturort',historic_area:'Historisches Gebiet',museum:'Museum',other:'Ort zum Entdecken'},
    en: {city:'City',landmark:'Landmark',region:'Region',natural_place:'Natural place',historic_area:'Historic area',museum:'Museum',other:'Place to discover'},
    es: {city:'Ciudad',landmark:'Monumento',region:'Región',natural_place:'Lugar natural',historic_area:'Zona histórica',museum:'Museo',other:'Lugar por descubrir'},
    fr: {city:'Ville',landmark:'Monument',region:'Région',natural_place:'Site naturel',historic_area:'Site historique',museum:'Musée',other:'Lieu à découvrir'},
    it: {city:'Città',landmark:'Monumento',region:'Regione',natural_place:'Luogo naturale',historic_area:'Area storica',museum:'Museo',other:'Luogo da scoprire'},
    nl: {city:'Stad',landmark:'Bezienswaardigheid',region:'Regio',natural_place:'Natuurgebied',historic_area:'Historisch gebied',museum:'Museum',other:'Plek om te ontdekken'}
  }
  return (localized[t.locale.slice(0,2)] || localized.en)[type] || (localized[t.locale.slice(0,2)] || localized.en).other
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Eisenstadt</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Eisenstadt', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Eisenstadt', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Eisenstadt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2308" height="1632" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
