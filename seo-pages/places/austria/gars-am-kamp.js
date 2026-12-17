// Shared SSR contract: seven localized Gars am Kamp variants. The map opens on the historic centre and castle hill. The hero panorama shows the castle ruins and former Church of St Gertrude.
import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gars-am-kamp'
const DESTINATION_ID = 'at-gars-am-kamp'
const CENTER = { lat: '48.59462', lon: '15.65692', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Gars_am_Kamp_-_Panorama.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gars_am_Kamp_-_Panorama.JPG',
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
    "title": "Gars am Kamp – babenberský hrad, letní lázně a hudební dědictví | Europe Explorer",
    "description": "Poznejte Gars am Kamp: hrad Babenberků z 11. století, lázeňský park, letní tradici a hudební odkaz Franze von Suppè.",
    "kicker": "Babenberský hrad nad řekou a někdejší letní lázně Kamptalu",
    "lead": "Gars am Kamp spojuje středověký hrad nad Thunau, vily někdejší letní rekreace a kulturní život na řece Kamp.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické jádro Garsu, hradní návrší v Thunau i nábřeží Kampu.",
    "cta": "Prozkoumat Gars am Kamp na mapě",
    "storyTitle": "Od babenberského sídla k letnímu letovisku",
    "factLabel": "Věděli jste?",
    "fact": "Obnovená severní věž hradu Gars byla po rozsáhlé restauraci znovu zpřístupněna v roce 2017.",
    "imageAlt": "Letecký pohled na Gars am Kamp s ruinou hradu Gars a kostelem svaté Gertrudy v popředí",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "landmarksHeading": "Památky a místa v Gars am Kamp",
    "landmarksIntro": "Samostatné průvodce jednotlivými místy obce budeme doplňovat postupně.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Gars am Kamp leží na řece Kamp, jeho příběh sahá nad údolí. Nad čtvrtí Thunau se zvedá hrad založený v 11. století. Babenberkové si zde vybudovali jedno ze svých sídel; podle obecní historie tu v letech 1075–1095 pobýval Leopold II. Pozdější přestavby a staletí chátrání zanechaly v ruinách stopy různých epoch. Dnes hrad slouží kultuře a z obnovené severní věže je výhled na Kamptal. Dole v městečku připomínají někdejší letní ruch vily, promenády a lázeňský park. Kamptalská dráha, otevřená roku 1889, přivedla do Garsu více hostů z Vídně. Kolem roku 1900 patřil k nejznámějším letoviskům Dolního Rakouska a roku 1908 získal Kurpark. S městem je spojen také skladatel Franz von Suppè, který zde pracoval na operetě Boccaccio. Gars propojuje babenberskou minulost, hudební paměť a krajinu řeky."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Gars am Kamp – Babenbergerburg, Sommerfrische und Musikgeschichte | Europe Explorer",
    "description": "Entdecke Gars am Kamp: die Burg aus dem 11. Jahrhundert, den Kurpark, die Sommerfrische und Franz von Suppès musikalisches Erbe.",
    "kicker": "Eine Babenbergerburg über dem Fluss und ein traditionsreicher Sommerfrischeort",
    "lead": "Gars am Kamp verbindet die mittelalterliche Burg über Thunau mit Villen aus der Sommerfrischezeit und Kultur am Kamp.",
    "support": "Entdecke auf der Europe-Explorer-Karte den historischen Ortskern, den Burgberg in Thunau und das Kampufer.",
    "cta": "Gars am Kamp auf der Karte entdecken",
    "storyTitle": "Von der Babenbergerresidenz zum Sommerfrischeort",
    "factLabel": "Schon gewusst?",
    "fact": "Der restaurierte Nordturm der Burg Gars wurde 2017 wieder zugänglich gemacht.",
    "imageAlt": "Luftaufnahme von Gars am Kamp mit der Burgruine Gars und der ehemaligen Gertrudskirche im Vordergrund",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Gars am Kamp",
    "landmarksIntro": "Eigene Guides zu einzelnen Orten der Gemeinde werden nach und nach ergänzt.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Gars am Kamp liegt am Fluss Kamp. Über dem Ortsteil Thunau erhebt sich eine Burg aus dem 11. Jahrhundert. Die Babenberger nutzten sie als Sitz; laut Gemeinde hielt sich Leopold II. hier von 1075 bis 1095 auf. Jahrhunderte des Verfalls hinterließen Spuren verschiedener Epochen. Heute dient die Ruine als Kulturort, und vom restaurierten Nordturm blickt man über das Kamptal. Im Markt erinnern Villen, Promenaden und Kurpark an die Blüte der Sommerfrische. Mit der 1889 eröffneten Kamptalbahn wurde Gars für Gäste aus Wien leichter erreichbar. Um 1900 zählte es zu Niederösterreichs bekanntesten Sommerfrischeorten. Auch Komponist Franz von Suppè ist mit Gars verbunden: Hier arbeitete er an seiner Operette Boccaccio. So treffen Babenbergergeschichte, Musik und Flusslandschaft aufeinander."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Gars am Kamp – a Babenberg castle, summer resort and musical heritage | Europe Explorer",
    "description": "Discover Gars am Kamp: an 11th-century castle, a historic spa park, summer-resort heritage and the musical legacy of Franz von Suppè.",
    "kicker": "A Babenberg castle above the river and a historic summer retreat",
    "lead": "Gars am Kamp brings together a medieval castle above Thunau, villas from its summer-resort heyday and cultural life along the Kamp.",
    "support": "Explore the historic centre, the castle hill at Thunau and the banks of the Kamp on the Europe Explorer map.",
    "cta": "Explore Gars am Kamp on the map",
    "storyTitle": "From Babenberg residence to summer retreat",
    "factLabel": "Did you know?",
    "fact": "The restored north tower of Gars Castle reopened to visitors in 2017.",
    "imageAlt": "Aerial view of Gars am Kamp with Gars Castle ruins and the former Church of St Gertrude in the foreground",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "landmarksHeading": "Landmarks and places in Gars am Kamp",
    "landmarksIntro": "Dedicated guides to individual places in the municipality will be added over time.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Gars am Kamp stands beside the Kamp River. Above the district of Thunau rises a castle dating from the eleventh century. The Babenbergs made it one of their residences; according to the municipality, Leopold II stayed here between 1075 and 1095. Centuries of decline left traces of several eras in the ruins. Today the castle is a cultural venue, and the restored north tower looks across the Kamptal. Villas, promenades and the spa park recall the heyday of summer visitors. The Kamptal railway opened in 1889, making Gars easier to reach from Vienna. Around 1900 it was among Lower Austria’s best-known summer resorts. Composer Franz von Suppè also lived and worked here, writing his operetta Boccaccio. Gars brings together Babenberg history, musical heritage and the landscape of the Kamp."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Gars am Kamp – castillo de los Babenberg, balneario histórico y música | Europe Explorer",
    "description": "Descubre Gars am Kamp: un castillo del siglo XI, un parque termal histórico, la tradición estival y el legado de Franz von Suppè.",
    "kicker": "Un castillo de los Babenberg sobre el río y un antiguo destino estival",
    "lead": "Gars am Kamp reúne el castillo medieval sobre Thunau, villas de la época de veraneo y vida cultural junto al Kamp.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la colina del castillo en Thunau y la ribera del Kamp.",
    "cta": "Explorar Gars am Kamp en el mapa",
    "storyTitle": "De residencia de los Babenberg a destino de verano",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre norte restaurada del castillo de Gars volvió a abrirse al público en 2017.",
    "imageAlt": "Vista aérea de Gars am Kamp con las ruinas del castillo de Gars y la antigua iglesia de Santa Gertrudis en primer plano",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "landmarksHeading": "Monumentos y lugares de Gars am Kamp",
    "landmarksIntro": "Se añadirán progresivamente guías específicas de los distintos lugares del municipio.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Gars am Kamp se encuentra junto al río Kamp. Sobre el barrio de Thunau se alza un castillo del siglo XI. Los Babenberg establecieron aquí una de sus residencias; según el municipio, Leopoldo II vivió en Gars entre 1075 y 1095. Siglos de abandono dejaron huellas de distintas épocas en las ruinas. Hoy es un espacio cultural y su torre norte restaurada domina el valle. Villas, paseos y parque termal recuerdan el auge de las estancias estivales. El ferrocarril del Kamptal abrió en 1889 y facilitó la llegada desde Viena. Hacia 1900 Gars era uno de los destinos estivales más conocidos de Baja Austria. El compositor Franz von Suppè también está ligado a la localidad: aquí trabajó en su opereta Boccaccio. Gars reúne historia de los Babenberg, memoria musical y paisaje fluvial."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Gars am Kamp – château des Babenberg, villégiature et héritage musical | Europe Explorer",
    "description": "Découvrez Gars am Kamp : un château du XIe siècle, un parc thermal historique, la tradition des séjours d’été et Franz von Suppè.",
    "kicker": "Un château des Babenberg au-dessus de la rivière et une ancienne station estivale",
    "lead": "Gars am Kamp associe le château médiéval de Thunau, les villas de l’époque des villégiatures et la vie culturelle au bord de la Kamp.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, la colline du château à Thunau et les rives de la Kamp.",
    "cta": "Explorer Gars am Kamp sur la carte",
    "storyTitle": "D’une résidence des Babenberg à une station estivale",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour nord restaurée du château de Gars a rouvert aux visiteurs en 2017.",
    "imageAlt": "Vue aérienne de Gars am Kamp avec les ruines du château et l’ancienne église Sainte-Gertrude au premier plan",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "landmarksHeading": "Monuments et lieux de Gars am Kamp",
    "landmarksIntro": "Des guides consacrés aux différents lieux de la commune seront ajoutés progressivement.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Gars am Kamp s’est développé au bord de la rivière Kamp. Au-dessus du quartier de Thunau se dresse un château du XIe siècle. Les Babenberg en firent une résidence ; selon la municipalité, Léopold II séjourna ici de 1075 à 1095. L’abandon a laissé des traces de plusieurs époques. Aujourd’hui, le château accueille des événements culturels et la tour nord restaurée offre une vue sur le Kamptal. Villas et parc thermal rappellent l’âge d’or des séjours d’été. Le chemin de fer du Kamptal, ouvert en 1889, facilita l’arrivée des visiteurs viennois. Vers 1900, Gars comptait parmi les stations estivales réputées de Basse-Autriche. Le compositeur Franz von Suppè est lié à la ville : il y travailla à son opérette Boccaccio. Gars associe héritage des Babenberg, mémoire musicale et paysage de rivière."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Gars am Kamp – castello dei Babenberg, villeggiatura e memoria musicale | Europe Explorer",
    "description": "Scopri Gars am Kamp: il castello dell’XI secolo, il parco termale, la tradizione delle vacanze estive e Franz von Suppè.",
    "kicker": "Un castello dei Babenberg sopra il fiume e un’antica località di villeggiatura",
    "lead": "Gars am Kamp unisce il castello medievale sopra Thunau, le ville della villeggiatura e la vita culturale lungo il Kamp.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la collina del castello a Thunau e le rive del Kamp.",
    "cta": "Esplora Gars am Kamp sulla mappa",
    "storyTitle": "Da residenza dei Babenberg a località di villeggiatura",
    "factLabel": "Lo sapevi?",
    "fact": "La torre nord restaurata del castello di Gars è stata riaperta ai visitatori nel 2017.",
    "imageAlt": "Veduta aerea di Gars am Kamp con le rovine del castello e l’antica chiesa di Santa Gertrude in primo piano",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Gars am Kamp",
    "landmarksIntro": "Le guide dedicate ai singoli luoghi del comune saranno aggiunte gradualmente.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Gars am Kamp sorge lungo il fiume Kamp. Sopra il quartiere di Thunau si innalza un castello dell’XI secolo. I Babenberg ne fecero una delle proprie residenze; secondo il comune, Leopoldo II soggiornò qui dal 1075 al 1095. Secoli di abbandono hanno lasciato tracce di epoche diverse. Oggi il castello ospita eventi culturali e dalla torre nord restaurata si ammira la valle. Ville, passeggiate e parco termale ricordano il periodo d’oro delle villeggiature. La ferrovia del Kamptal, aperta nel 1889, rese Gars più accessibile da Vienna. Intorno al 1900 era tra le località estive più note della Bassa Austria. Anche il compositore Franz von Suppè è legato a Gars: qui lavorò all’operetta Boccaccio. Il paese unisce storia dei Babenberg, memoria musicale e paesaggio fluviale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Gars am Kamp – Babenbergburcht, zomerverblijf en muzikaal erfgoed | Europe Explorer",
    "description": "Ontdek Gars am Kamp: een burcht uit de elfde eeuw, een historisch kuurpark, zomerverblijftraditie en het muzikale erfgoed van Franz von Suppè.",
    "kicker": "Een Babenbergburcht boven de rivier en een historische zomerbestemming",
    "lead": "Gars am Kamp verbindt de middeleeuwse burcht boven Thunau met villa’s uit de zomerverblijfperiode en cultuur langs de Kamp.",
    "support": "Ontdek het historische centrum, de burchtheuvel bij Thunau en de oevers van de Kamp op de kaart van Europe Explorer.",
    "cta": "Ontdek Gars am Kamp op de kaart",
    "storyTitle": "Van Babenbergresidentie tot zomerverblijf",
    "factLabel": "Wist je dat?",
    "fact": "De gerestaureerde noordtoren van de burcht Gars werd in 2017 opnieuw toegankelijk voor bezoekers.",
    "imageAlt": "Luchtfoto van Gars am Kamp met de kasteelruïne van Gars en de voormalige Sint-Gertrudiskerk op de voorgrond",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Gars am Kamp",
    "landmarksIntro": "Speciale gidsen voor afzonderlijke plekken in de gemeente worden geleidelijk toegevoegd.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Gars am Kamp ligt aan de rivier de Kamp. Boven de wijk Thunau staat een burcht uit de elfde eeuw. De Babenbergers maakten haar tot een van hun residenties; volgens de gemeente verbleef Leopold II hier van 1075 tot 1095. Eeuwen van verval lieten sporen van verschillende tijdperken achter. De ruïne is nu een culturele locatie; vanaf de noordtoren kijk je uit over het Kamptal. Villa’s, wandelpromenades en het kuurpark herinneren aan de bloeitijd van het zomerverblijf. De Kamptalbahn opende in 1889 en maakte Gars beter bereikbaar vanuit Wenen. Rond 1900 was het een van de bekendste zomerplaatsen van Neder-Oostenrijk. Componist Franz von Suppè werkte hier aan zijn operette Boccaccio. Zo brengt Gars Babenbergse geschiedenis, muzikaal erfgoed en het landschap van de Kamp samen."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gars am Kamp</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gars am Kamp', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gars am Kamp', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gars am Kamp</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4300" height="2667" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
