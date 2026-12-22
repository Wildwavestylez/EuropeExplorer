import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/weitra'
const DESTINATION_ID = 'at-weitra'
const CENTER = { lat: '48.7008', lon: '14.8940', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Weitra_-_Schloss.JPG/3840px-Weitra_-_Schloss.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Weitra_-_Schloss.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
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
    "title": "Weitra – renesanční zámek a rakouské město pivovarské tradice | Europe Explorer",
    "description": "Objevte Weitru ve Waldviertelu: renesanční zámek, trojúhelníkové náměstí, středověké hradby a pivovarské privilegium z roku 1321.",
    "kicker": "Pohraniční město, kde se renesanční zámek potkává se staletou pivovarskou tradicí",
    "lead": "Na žulovém návrší Waldviertelu se nad středověkým trojúhelníkovým náměstím zvedá renesanční zámek. Weitra vypráví příběh opevněného města i výjimečného pivovarského privilegia.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, zámek Weitra, městské hradby i místa v okolní krajině Waldviertelu.",
    "cta": "Prozkoumat Weitru na mapě",
    "storyTitle": "Město s hradem a pivovarským privilegiem",
    "factLabel": "Věděli jste?",
    "fact": "Privilegium krále Fridricha Sličného z 26. května 1321 zakázalo vaření piva v okruhu jedné míle od Weitry a chránilo právo místních měšťanů.",
    "imageAlt": "Renesanční zámek Weitra nad historickým městem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Weitry",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Weitry zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
    "story": "Weitra vznikla na žulové vyvýšenině nad údolím řeky Lužnice jako plánovaná hradní městská osada Kuenringů. Hadmar II. ji založil v letech 1201–1208 a trojúhelníkové náměstí dodnes prozrazuje středověký půdorys. Původní pevnost stála na jižním návrší; Wolf Rumpf ji nechal v letech 1590–1606 přestavět podle návrhu Pietra Ferrabosca na renesanční zámek s arkádovým nádvořím. Weitra však proslula také pivem. Privilegium z 26. května 1321 chránilo právo měšťanů vařit pivo a zakazovalo tuto činnost v okruhu jedné míle od města. Kolem roku 1645 tu fungovalo 33 měšťanských pivovarů, vedle městského a panského. Téměř zachované hradby, historická brána, sgrafitový dům i stará cisterna připomínají, jak pevně se tu spojily obchod, obrana a řemesla pohraničního města."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Weitra – Renaissance-Schloss und jahrhundertealte Brautradition | Europe Explorer",
    "description": "Entdecken Sie Weitra im Waldviertel: Renaissance-Schloss, mittelalterlicher Hauptplatz, Stadtmauer und Braurecht seit 1321.",
    "kicker": "Eine Grenzstadt zwischen Renaissance-Schloss und jahrhundertealter Braukultur",
    "lead": "Auf einem Granitplateau im Waldviertel erhebt sich das Renaissance-Schloss über dem mittelalterlichen Dreiecksplatz. Weitra verbindet Grenzgeschichte mit einem besonderen Braurecht.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, Schloss Weitra, die Stadtmauer und weitere Orte im Waldviertel.",
    "cta": "Weitra auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit Schloss und Braurecht",
    "factLabel": "Schon gewusst?",
    "fact": "Das Privileg vom 26. Mai 1321 untersagte das Bierbrauen im Umkreis einer Meile und schützte damit das Braurecht der Weitraer Bürger.",
    "imageAlt": "Das Renaissance-Schloss Weitra über der historischen Stadt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Weitra",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Weitras Sehenswürdigkeiten sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKERKARTE",
    "story": "Weitra entstand auf einem Granitplateau über dem Tal der Lainsitz als Burgstadt der Kuenringer. Hadmar II. gründete sie zwischen 1201 und 1208; der dreieckige Hauptplatz bewahrt den mittelalterlichen Stadtgrundriss. Die Burg im Süden ließ Wolf Rumpf von 1590 bis 1606 nach Plänen Pietro Ferraboscos zu einem Renaissance-Schloss mit Arkadenhof umbauen. Weitra ist auch für seine Brautradition bekannt. Ein Privileg König Friedrichs des Schönen vom 26. Mai 1321 sicherte den Bürgern das Braurecht und untersagte das Bierbrauen im Umkreis einer Meile. Um 1645 bestanden hier 33 bürgerliche Brauhäuser. Große Teile der Stadtmauer sind erhalten, ebenso Stadttor, Sgraffitohaus und Zisterne. Sie erzählen von einer Grenzstadt, deren Alltag über Jahrhunderte von Handel, Handwerk und Bier geprägt wurde."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Weitra – a Renaissance castle and a centuries-old brewing tradition | Europe Explorer",
    "description": "Explore Weitra in the Waldviertel: a Renaissance castle, medieval square, town walls and a brewing charter dating to 1321.",
    "kicker": "A border town where Renaissance grandeur meets centuries of brewing",
    "lead": "On a granite rise in the Waldviertel, a Renaissance castle overlooks a medieval triangular square. Weitra tells the story of a fortified town and its remarkable brewing charter.",
    "support": "Explore Weitra’s historic centre, castle, town walls and places across the surrounding Waldviertel on the Europe Explorer map.",
    "cta": "Explore Weitra on the map",
    "storyTitle": "A castle town with a brewing charter",
    "factLabel": "Did you know?",
    "fact": "A royal charter granted on 26 May 1321 banned brewing within a mile of Weitra, protecting the townspeople’s brewing rights.",
    "imageAlt": "Renaissance Castle Weitra rising above the historic town",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Weitra",
    "landmarksIntro": "Dedicated guides to the town’s important places will be added gradually.",
    "emptyLandmarks": "Dedicated pages for Weitra landmarks are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "Weitra began as a planned castle town on a granite plateau above the Lainsitz valley. Hadmar II of the Kuenring family founded it between 1201 and 1208; the triangular main square still reveals its medieval layout. Wolf Rumpf transformed the southern fortress into a Renaissance castle between 1590 and 1606, following plans by Pietro Ferrabosco. Weitra is equally known for brewing. A charter granted by King Frederick the Fair in 1321 protected the townspeople’s right to brew beer and prohibited brewing within a mile of the town. Around 1645, 33 civic breweries operated here. Much of the town wall survives, together with the historic gate, the Sgraffito House and an old cistern. These traces evoke a frontier town shaped by trade, craft and a brewing tradition carried through the centuries."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Weitra – castillo renacentista y tradición cervecera centenaria | Europe Explorer",
    "description": "Descubre Weitra, en Waldviertel: castillo renacentista, plaza medieval, murallas y privilegio cervecero desde 1321.",
    "kicker": "Una ciudad fronteriza entre un castillo renacentista y siglos de cerveza",
    "lead": "En una elevación de granito de Waldviertel, un castillo renacentista domina la plaza triangular medieval. Weitra conserva la memoria de una ciudad fortificada y su singular privilegio cervecero.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el castillo, las murallas y otros lugares del Waldviertel.",
    "cta": "Explorar Weitra en el mapa",
    "storyTitle": "Una ciudad de castillo y privilegio cervecero",
    "factLabel": "¿Sabías que…?",
    "fact": "Un privilegio real del 26 de mayo de 1321 protegió el derecho de los ciudadanos de Weitra a elaborar cerveza y prohibió hacerlo en una milla a la redonda.",
    "imageAlt": "El castillo renacentista de Weitra sobre la ciudad histórica",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Weitra",
    "landmarksIntro": "Iremos incorporando guías propias de los lugares más importantes de la ciudad.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los lugares de interés de Weitra.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Weitra nació como ciudad fortificada sobre una meseta de granito junto al valle del Lainsitz. Hadmar II, de la familia Kuenring, la fundó entre 1201 y 1208; la plaza triangular conserva el trazado medieval. La fortaleza fue transformada por Wolf Rumpf entre 1590 y 1606 en un castillo renacentista con patio porticado, según Pietro Ferrabosco. Weitra destaca también por su tradición cervecera. Un privilegio del rey Federico el Hermoso, fechado en 1321, protegió el derecho ciudadano a elaborar cerveza y prohibió hacerlo en una milla a la redonda. Hacia 1645 funcionaban aquí 33 cervecerías burguesas. Gran parte de la muralla sigue en pie, junto con la puerta, la casa de esgrafiados y una cisterna. Sus huellas evocan una ciudad fronteriza marcada por el comercio y siglos de cultura cervecera."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Weitra – château Renaissance et tradition brassicole séculaire | Europe Explorer",
    "description": "Découvrez Weitra dans le Waldviertel : château Renaissance, place médiévale, remparts et privilège brassicole de 1321.",
    "kicker": "Une ville frontalière entre château Renaissance et culture brassicole",
    "lead": "Sur un plateau de granite du Waldviertel, un château Renaissance domine la place triangulaire médiévale. Weitra raconte l’histoire d’une ville fortifiée et de son privilège brassicole.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le château, les remparts et les lieux du Waldviertel environnant.",
    "cta": "Explorer Weitra sur la carte",
    "storyTitle": "Une ville de château et de privilège brassicole",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un privilège royal du 26 mai 1321 protégea le droit des bourgeois de Weitra à brasser la bière et interdit cette activité dans un rayon d’une lieue.",
    "imageAlt": "Le château Renaissance de Weitra dominant la ville historique",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Weitra",
    "landmarksIntro": "Des guides dédiés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages consacrées aux lieux de Weitra sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Weitra est née comme ville fortifiée sur un plateau de granite dominant la vallée de la Lainsitz. Hadmar II, des Kuenringer, la fonda entre 1201 et 1208 ; sa place triangulaire conserve le plan médiéval. La forteresse fut transformée par Wolf Rumpf, entre 1590 et 1606, en château Renaissance avec cour à arcades, d’après Pietro Ferrabosco. Weitra est aussi connue pour sa tradition brassicole. Un privilège du roi Frédéric le Bel, daté de 1321, protégea le droit des bourgeois à brasser et interdit cette activité dans un rayon d’une lieue. Vers 1645, la ville comptait 33 brasseries bourgeoises. Une grande partie des remparts subsiste, avec la porte, la maison aux sgraffites et une citerne. Ces traces racontent une ville frontalière façonnée par le commerce et des siècles de culture brassicole."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Weitra – castello rinascimentale e tradizione birraria secolare | Europe Explorer",
    "description": "Scopri Weitra nel Waldviertel: castello rinascimentale, piazza medievale, mura e privilegio birrario del 1321.",
    "kicker": "Una città di confine tra castello rinascimentale e cultura della birra",
    "lead": "Su un’altura di granito nel Waldviertel, un castello rinascimentale domina la piazza triangolare medievale. Weitra racconta la storia di una città fortificata e del suo privilegio birrario.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il castello, le mura e i luoghi del Waldviertel circostante.",
    "cta": "Esplora Weitra sulla mappa",
    "storyTitle": "Una città con castello e privilegio birrario",
    "factLabel": "Lo sapevi?",
    "fact": "Un privilegio reale del 26 maggio 1321 tutelò il diritto dei cittadini di Weitra di produrre birra e vietò la produzione entro un miglio.",
    "imageAlt": "Il castello rinascimentale di Weitra sopra il centro storico",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini regionali o nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Weitra",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine dedicate ai luoghi di Weitra sono in preparazione.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
    "story": "Weitra nacque come città fortificata su un altopiano di granito sopra la valle della Lainsitz. Hadmar II dei Kuenring la fondò tra il 1201 e il 1208; la piazza triangolare conserva l’impianto medievale. La fortezza a sud fu trasformata da Wolf Rumpf, tra il 1590 e il 1606, in un castello rinascimentale con cortile porticato, su progetto di Pietro Ferrabosco. Weitra è nota anche per la tradizione birraria. Un privilegio del re Federico il Bello, del 1321, tutelò il diritto dei cittadini di produrre birra e vietò la produzione entro un miglio. Intorno al 1645 erano attivi 33 birrifici cittadini. Gran parte delle mura è conservata, insieme alla porta storica, alla casa a sgraffito e a cisterna. Queste tracce raccontano una città di confine segnata da commercio, artigianato e cultura birraria."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Weitra – renaissancekasteel en eeuwenoude brouwtraditie | Europe Explorer",
    "description": "Ontdek Weitra in het Waldviertel: renaissancekasteel, middeleeuws plein, stadsmuren en brouwprivilege uit 1321.",
    "kicker": "Een grensstad waar renaissance en eeuwen brouwtraditie samenkomen",
    "lead": "Op een granieten hoogte in het Waldviertel kijkt een renaissancekasteel uit over het middeleeuwse driehoekige plein. Weitra vertelt het verhaal van een versterkte grensstad en haar brouwprivilege.",
    "support": "Ontdek op de kaart van Europe Explorer de historische binnenstad, het kasteel, de stadsmuur en andere plekken in het Waldviertel.",
    "cta": "Ontdek Weitra op de kaart",
    "storyTitle": "Een kasteelstad met een brouwprivilege",
    "factLabel": "Wist je dat?",
    "fact": "Een koninklijk privilege van 26 mei 1321 beschermde het brouwrecht van de burgers en verbood brouwen binnen een mijl van Weitra.",
    "imageAlt": "Het renaissancekasteel van Weitra boven de historische stad",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Weitra",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Weitra worden voorbereid.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Weitra ontstond als burchtstad op een granieten plateau boven het dal van de Lainsitz. Hadmar II uit de familie Kuenring stichtte de stad tussen 1201 en 1208; het driehoekige marktplein verraadt de middeleeuwse aanleg. De burcht in het zuiden liet Wolf Rumpf tussen 1590 en 1606 volgens plannen van Pietro Ferrabosco verbouwen tot een renaissancekasteel met arcadehof. Weitra is ook bekend om zijn brouwtraditie. Een privilege van koning Frederik de Schone uit 1321 beschermde het brouwrecht van de burgers en verbood brouwen binnen een mijl van de stad. Rond 1645 waren hier 33 burgerbrouwerijen actief. Grote delen van de stadsmuur zijn bewaard, evenals de historische poort, het Sgraffitohaus en een cisterne. Samen vertellen ze over een grensstad gevormd door handel, ambacht en brouwcultuur."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Weitra</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Weitra', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Weitra', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Weitra</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3840" height="2160" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
