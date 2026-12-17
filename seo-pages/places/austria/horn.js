import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/horn'
const DESTINATION_ID = 'at-horn'
const CENTER = { lat: '48.663573', lon: '15.656300', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/GuentherZ_2011-05-14_0062_Horn_Hauptplatz_Florianbrunnen.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:GuentherZ_2011-05-14_0062_Horn_Hauptplatz_Florianbrunnen.jpg',
  author: 'GuentherZ',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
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
    "title": "Horn – středověké město s hradbami a příběhem Horner Bundbrief | Europe Explorer",
    "description": "Poznejte Horn v Dolním Rakousku: zachované městské hradby, historické náměstí, zámek a Horner Bundbrief z roku 1608.",
    "kicker": "Město, které si uchovalo svůj středověký obrys",
    "lead": "Horn je historickým centrem východního Waldviertelu. Jeho trojúhelníkové staré město stále obepínají středověké hradby a připomínají příběh, který přesahuje hranice regionu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Hornu, jeho opevnění i místa v okolní krajině Waldviertelu.",
    "cta": "Prozkoumat Horn na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Horner Bundbrief, podepsaný roku 1608 na zámku Horn, patří k významným dokumentům náboženských a politických dějin Dolního Rakouska.",
    "imageAlt": "Florianibrunnen na hlavním náměstí v rakouském Hornu",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Město obehnané hradbami a poznamenané dějinami",
    "story": "Horn leží v Horňském kotli ve východním Waldviertelu, kde se po staletí křížily obchodní cesty a řemesla. Statek Hornarun je písemně doložen už v polovině 11. století; roku 1282 se Horn v pramenech objevuje jako civitas, tedy město. Jeho trojúhelníkové historické jádro dodnes obepíná z velké části zachované opevnění ze 13. a 14. století. Na hlavním náměstí stojí měšťanské domy, radnice a kostel sv. Jiří, původně protestantský chrám postavený v letech 1593–1598. Roku 1608 se na zámku Horn sešli zástupci dolnorakouských stavů a podepsali Horner Bundbrief, významný dokument náboženských a politických dějin habsburských zemí. Kulturní význam města později posílilo piaristické gymnázium založené roku 1657. Museum Horn dnes představuje pravěké sbírky, místní historii i vývoj zemědělství.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Hornu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Hornu zatím připravujeme.",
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
    "title": "Horn – mittelalterliche Stadt mit Stadtmauer und Horner Bundbrief | Europe Explorer",
    "description": "Entdecken Sie Horn in Niederösterreich: die erhaltene Stadtmauer, den historischen Hauptplatz, Schloss Horn und den Horner Bundbrief von 1608.",
    "kicker": "Eine Stadt mit erhaltenem mittelalterlichem Grundriss",
    "lead": "Horn ist ein historisches Zentrum des östlichen Waldviertels. Die dreieckige Altstadt wird noch immer von mittelalterlichen Mauern umfasst und erzählt eine Geschichte weit über die Region hinaus.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt, die Befestigung und Orte in der umliegenden Waldviertler Landschaft.",
    "cta": "Horn auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der 1608 auf Schloss Horn unterzeichnete Horner Bundbrief zählt zu den wichtigen Dokumenten der Religions- und Verfassungsgeschichte Niederösterreichs.",
    "imageAlt": "Florianibrunnen am Hauptplatz von Horn in Niederösterreich",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "storyTitle": "Eine ummauerte Stadt mit bewegter Geschichte",
    "story": "Horn liegt im Horner Becken des östlichen Waldviertels, wo sich seit Jahrhunderten Handelswege und Handwerk begegnen. Das Gut Hornarun ist seit der Mitte des 11. Jahrhunderts belegt; 1282 wurde Horn bereits als civitas, also als Stadt, bezeichnet. Der dreieckige historische Kern ist bis heute von weitgehend erhaltenen Befestigungsanlagen aus dem 13. und 14. Jahrhundert umgeben. Am Hauptplatz stehen Bürgerhäuser, das Rathaus und die Stadtpfarrkirche St. Georg, die 1593–1598 als protestantische Kirche errichtet wurde. 1608 versammelten sich auf Schloss Horn Vertreter der niederösterreichischen Stände und unterzeichneten den Horner Bundbrief, ein wichtiges Dokument der Religions- und Verfassungsgeschichte der Habsburgerländer.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Horn",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigenständige Seiten zu Horns Sehenswürdigkeiten sind in Vorbereitung.",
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
    "title": "Horn – a medieval walled town shaped by the Horner Bundbrief | Europe Explorer",
    "description": "Discover Horn in Lower Austria: its preserved town walls, historic square, castle and the story of the 1608 Horner Bundbrief.",
    "kicker": "A town whose medieval outline is still visible",
    "lead": "Horn is a historic centre of the eastern Waldviertel. Medieval walls still embrace its triangular old town, preserving a story that reaches beyond the region.",
    "support": "Explore Horn’s historic centre, town fortifications and the surrounding Waldviertel on the Europe Explorer map.",
    "cta": "Explore Horn on the map",
    "factLabel": "Did you know?",
    "fact": "Signed at Horn Castle in 1608, the Horner Bundbrief is an important document in the religious and political history of Lower Austria.",
    "imageAlt": "The Florianibrunnen fountain on the main square in Horn, Austria",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "A walled town shaped by history",
    "story": "Horn lies in the Horner Basin of the eastern Waldviertel, where trade routes and crafts have crossed for centuries. The estate of Hornarun is documented from the mid-eleventh century; in 1282, records already called Horn a civitas, or town. Its triangular historic centre is still framed by largely preserved fortifications from the thirteenth and fourteenth centuries. The main square brings together town houses, the town hall and St George’s parish church, first built as a Protestant church in 1593–98. In 1608, representatives of the Lower Austrian estates met at Horn Castle and signed the Horner Bundbrief, an important document in the religious and political history of the Habsburg lands. The Piarist school, founded in 1657, later strengthened the town’s educational role.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places and landmarks in Horn",
    "landmarksIntro": "Dedicated guides to the town’s major places will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Horn are being prepared.",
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
    "title": "Horn – ciudad medieval amurallada y memoria del Horner Bundbrief | Europe Explorer",
    "description": "Descubre Horn, en Baja Austria: sus murallas conservadas, la plaza histórica, el castillo y el Horner Bundbrief de 1608.",
    "kicker": "Una ciudad que conserva su trazado medieval",
    "lead": "Horn es un centro histórico del este del Waldviertel. Las murallas medievales aún rodean su casco antiguo triangular y conservan una historia que va más allá de la región.",
    "support": "Explora el centro histórico de Horn, sus fortificaciones y el paisaje del Waldviertel en el mapa de Europe Explorer.",
    "cta": "Explorar Horn en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Firmado en el castillo de Horn en 1608, el Horner Bundbrief es un documento importante de la historia religiosa y política de Baja Austria.",
    "imageAlt": "La fuente Florianibrunnen en la plaza principal de Horn, Austria",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "storyTitle": "Una ciudad amurallada marcada por la historia",
    "story": "Horn se encuentra en la cuenca homónima, en el este del Waldviertel, donde durante siglos se cruzaron rutas comerciales y oficios. La finca de Hornarun aparece documentada a mediados del siglo XI; en 1282, las fuentes ya llamaban civitas, es decir, ciudad, al asentamiento. Su núcleo histórico triangular conserva buena parte de las fortificaciones de los siglos XIII y XIV. En la plaza principal se encuentran casas burguesas, el ayuntamiento y la iglesia de San Jorge, construida originalmente como templo protestante entre 1593 y 1598. En 1608, representantes de los estamentos de Baja Austria se reunieron en el castillo de Horn y firmaron el Horner Bundbrief, documento clave para la historia religiosa y política de los Habsburgo.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Horn",
    "landmarksIntro": "Las guías de los principales lugares de la ciudad se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Horn están en preparación.",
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
    "title": "Horn – ville médiévale fortifiée et mémoire du Horner Bundbrief | Europe Explorer",
    "description": "Découvrez Horn en Basse-Autriche : ses remparts préservés, sa place historique, son château et le Horner Bundbrief de 1608.",
    "kicker": "Une ville dont le tracé médiéval est toujours lisible",
    "lead": "Horn est un centre historique de l’est du Waldviertel. Des remparts médiévaux entourent encore sa vieille ville triangulaire et racontent une histoire qui dépasse la région.",
    "support": "Explorez le centre historique de Horn, ses fortifications et les paysages du Waldviertel sur la carte Europe Explorer.",
    "cta": "Explorer Horn sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Signé au château de Horn en 1608, le Horner Bundbrief est un document important de l’histoire religieuse et politique de la Basse-Autriche.",
    "imageAlt": "La fontaine Florianibrunnen sur la place principale de Horn, en Autriche",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Une ville fortifiée au cœur de l’histoire",
    "story": "Horn se trouve dans le bassin de Horn, à l’est du Waldviertel, où routes commerciales et métiers artisanaux se croisent depuis des siècles. Le domaine de Hornarun est attesté dès le milieu du XIe siècle ; en 1282, les sources qualifient déjà Horn de civitas, c’est-à-dire de ville. Son centre historique triangulaire reste en grande partie entouré de fortifications des XIIIe et XIVe siècles. La place principale réunit maisons bourgeoises, hôtel de ville et église Saint-Georges, construite à l’origine comme église protestante entre 1593 et 1598. En 1608, des représentants des États de Basse-Autriche se réunirent au château de Horn et signèrent le Horner Bundbrief, document important de l’histoire religieuse et politique des territoires des Habsbourg.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Horn",
    "landmarksIntro": "Des guides consacrés aux principaux lieux de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages indépendantes des monuments de Horn sont en préparation.",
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
    "title": "Horn – città medievale murata e storia dell’Horner Bundbrief | Europe Explorer",
    "description": "Scopri Horn, in Bassa Austria: le mura conservate, la piazza storica, il castello e la vicenda dell’Horner Bundbrief del 1608.",
    "kicker": "Una città che conserva il suo profilo medievale",
    "lead": "Horn è un centro storico del Waldviertel orientale. Le mura medievali abbracciano ancora il centro triangolare e custodiscono una storia che supera i confini della regione.",
    "support": "Esplora il centro storico di Horn, le fortificazioni e il paesaggio del Waldviertel sulla mappa di Europe Explorer.",
    "cta": "Esplora Horn sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Firmato nel castello di Horn nel 1608, l’Horner Bundbrief è un documento importante della storia religiosa e politica della Bassa Austria.",
    "imageAlt": "La fontana Florianibrunnen nella piazza principale di Horn, in Austria",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE",
    "storyTitle": "Una città murata attraversata dalla storia",
    "story": "Horn sorge nel bacino omonimo, nel Waldviertel orientale, dove da secoli si incrociano vie commerciali e attività artigiane. La tenuta di Hornarun è documentata dalla metà dell’XI secolo; nel 1282 le fonti definivano già l’insediamento civitas, cioè città. Il nucleo storico triangolare è ancora circondato in gran parte da fortificazioni del XIII e XIV secolo. Sulla piazza principale si affacciano case borghesi, municipio e chiesa di San Giorgio, costruita inizialmente come chiesa protestante tra il 1593 e il 1598. Nel 1608 i rappresentanti degli Stati della Bassa Austria si riunirono nel castello di Horn e firmarono l’Horner Bundbrief, documento importante per la storia religiosa e politica dei territori asburgici. Il collegio dei Piaristi, fondato nel 1657, rafforzò poi la vita culturale.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Horn",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Le pagine autonome dei monumenti di Horn sono in preparazione.",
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
    "title": "Horn – middeleeuwse ommuurde stad en het verhaal van de Horner Bundbrief | Europe Explorer",
    "description": "Ontdek Horn in Neder-Oostenrijk: de bewaarde stadsmuren, het historische plein, het kasteel en de Horner Bundbrief uit 1608.",
    "kicker": "Een stad met een herkenbare middeleeuwse plattegrond",
    "lead": "Horn is een historisch centrum in het oostelijke Waldviertel. Middeleeuwse muren omsluiten nog altijd de driehoekige oude stad en bewaren een verhaal dat de regio overstijgt.",
    "support": "Ontdek het historische centrum van Horn, de verdedigingswerken en het landschap van het Waldviertel op de Europe Explorer-kaart.",
    "cta": "Ontdek Horn op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De Horner Bundbrief, in 1608 ondertekend in Schloss Horn, is een belangrijk document uit de religieuze en politieke geschiedenis van Neder-Oostenrijk.",
    "imageAlt": "De Florianibrunnen op het centrale plein van Horn in Oostenrijk",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Een ommuurde stad met een bewogen verleden",
    "story": "Horn ligt in het Horner Becken in het oostelijke Waldviertel, waar eeuwenlang handelsroutes en ambachten samenkwamen. Het landgoed Hornarun wordt al vanaf het midden van de elfde eeuw vermeld; in 1282 werd Horn in bronnen aangeduid als civitas, oftewel stad. De driehoekige historische kern wordt nog grotendeels omringd door verdedigingswerken uit de dertiende en veertiende eeuw. Aan het centrale plein staan burgerhuizen, het stadhuis en de Sint-Joriskerk, die oorspronkelijk tussen 1593 en 1598 als protestantse kerk werd gebouwd. In 1608 kwamen vertegenwoordigers van de Neder-Oostenrijkse standen bijeen in Schloss Horn en ondertekenden de Horner Bundbrief, een belangrijk document uit de religieuze en politieke geschiedenis van de Habsburgse landen.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Horn",
    "landmarksIntro": "Speciale gidsen over de belangrijkste plekken van de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Horn worden voorbereid.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Horn</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Horn', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Horn', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Horn</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1800" height="1158" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
