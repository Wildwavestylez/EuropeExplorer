import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-voeslau'
const DESTINATION_ID = 'at-bad-voeslau'
const CENTER = { lat: '47.965385', lon: '16.215195', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Bad Vöslau city landing page: seven localized SSR variants and map deep link.
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Bad_V%C3%B6slau_-_Thermalbad.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_V%C3%B6slau_-_Thermalbad.JPG',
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
    "region": "Dolní Rakousko",
    "country": "Rakousko",
    "title": "Bad Vöslau – historické lázně mezi vinicemi a Wienerwaldem | Europe Explorer",
    "description": "Objevte Bad Vöslau: historické termální lázně, zámek, vinařskou tradici a zelené svahy Vídeňského lesa.",
    "kicker": "Lázeňské město mezi vinicemi a lesy Wienerwaldu",
    "lead": "Historické termální lázně, vinařské tradice a zelené svahy Wienerwaldu dávají Bad Vöslau osobitý rytmus jen kousek od Vídně.",
    "support": "Na mapě Europe Exploreru prozkoumejte lázeňský areál, zámecký park i historické části Bad Vöslau.",
    "cta": "Prozkoumat Bad Vöslau na mapě",
    "storyTitle": "Od vodního hradu k lázeňskému městu",
    "factLabel": "Věděli jste?",
    "fact": "Bad Vöslau získalo městská práva 16. května 1954.",
    "imageAlt": "Historická žlutá budova termálních lázní Bad Vöslau s kašnou před vstupem",
    "back": "Zpět na Dolní Rakousko",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Bad Vöslau",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Bad Vöslau zatím připravujeme.",
    "story": "Bad Vöslau není jen lázeňským jménem jižně od Vídně. První písemná zmínka o Vöslau pochází z roku 1136 a připomíná rod spojený s někdejším vodním hradem. Roku 1773 získala panství rodina Fries a zámek nechala přestavět do podoby raně klasicistního sídla. Lázeňská tradice začala roku 1822 první Friessche Badeanstalt se šesti měděnými vanami a koupacím jezírkem. V roce 1904 získalo Vöslau status lázeňského místa a od roku 1927 nese jméno Bad Vöslau. Dnešní architektonickou podobu získal historický areál koupaliště při přestavbě v roce 1926. Město však utváří také vinařství, lesy Wienerwaldu a tři historické části – Bad Vöslau, Gainfarn a Großau, sloučené roku 1972. V místním muzeu čeká nečekaný svědek dávné minulosti: fosilní kostra mořské krávy stará přibližně 15 milionů let.",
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
    "title": "Bad Vöslau – historisches Thermalbad zwischen Wein und Wienerwald | Europe Explorer",
    "description": "Entdecken Sie Bad Vöslau: das historische Thermalbad, Schlosspark, Weintradition und die Wälder des Wienerwaldes.",
    "kicker": "Kurstadt zwischen Weinbergen und Wienerwald",
    "lead": "Historisches Thermalbad, Weinbau und grüne Hänge des Wienerwaldes verleihen Bad Vöslau südlich von Wien seinen eigenen Rhythmus.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Thermalbad, den Schlosspark und die historischen Ortsteile von Bad Vöslau.",
    "cta": "Bad Vöslau auf der Karte entdecken",
    "storyTitle": "Von der Wasserburg zum Kurort",
    "factLabel": "Schon gewusst?",
    "fact": "Bad Vöslau erhielt am 16. Mai 1954 das Stadtrecht.",
    "imageAlt": "Historisches gelbes Eingangsgebäude des Thermalbades Bad Vöslau mit Brunnen im Vordergrund",
    "back": "Zurück nach Niederösterreich",
    "distance": "ca.",
    "tag": "ENTDECKERKARTE",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Bad Vöslau",
    "landmarksIntro": "Eigene Führer zu wichtigen Orten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Bad Vöslau sind in Vorbereitung.",
    "story": "Bad Vöslau ist mehr als ein Kurort südlich von Wien. Erstmals erwähnt wurde Vöslau 1136; der Ort war mit einer mittelalterlichen Wasserburg verbunden. 1773 erwarb die Familie Fries das Gut und ließ das Schloss frühklassizistisch umgestalten. Die Badegeschichte begann 1822 mit einem Badehaus mit sechs Kupferwannen und einem Badeteich. 1904 wurde Vöslau zum Kurort, seit 1927 heißt es Bad Vöslau. Das Thermalbad erhielt seine heutige Gestalt beim Neubau von 1926. Weinbau und die Föhrenwälder des Wienerwaldes prägen den Ort ebenso wie die drei Ortsteile Bad Vöslau, Gainfarn und Großau, die 1972 vereint wurden. Im Stadtmuseum erinnert das rund 15 Millionen Jahre alte Skelett der Seekuh „Linda“ an die Zeit, als die Gegend vom Meer bedeckt war.",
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
    "title": "Bad Vöslau – historic thermal baths, vineyards and Vienna Woods | Europe Explorer",
    "description": "Explore Bad Vöslau: its historic thermal bath, castle park, wine-growing heritage and Vienna Woods setting.",
    "kicker": "A spa town shaped by vineyards and the Vienna Woods",
    "lead": "Historic thermal baths, a long wine-growing tradition and the green slopes of the Vienna Woods give Bad Vöslau its distinctive character south of Vienna.",
    "support": "Explore the thermal bath, castle park and historic neighbourhoods of Bad Vöslau on the Europe Explorer map.",
    "cta": "Explore Bad Vöslau on the map",
    "storyTitle": "From moated castle to spa town",
    "factLabel": "Did you know?",
    "fact": "Bad Vöslau received town privileges on 16 May 1954.",
    "imageAlt": "Historic yellow entrance building of Bad Vöslau thermal bath with a fountain in front",
    "back": "Back to Lower Austria",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Bad Vöslau",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time.",
    "emptyLandmarks": "Dedicated landmark pages for Bad Vöslau are being prepared.",
    "story": "Bad Vöslau is more than a spa town south of Vienna. It was first mentioned in 1136 and grew around a medieval moated castle. In 1773 the Fries family acquired the estate and remodelled the castle in an early Neoclassical style. The bathing tradition began in 1822 with a bathhouse containing six copper tubs and a bathing pond. Vöslau became a spa resort in 1904 and took the name Bad Vöslau in 1927. The historic thermal bath gained its present appearance in 1926. Vineyards and the pine forests of the Vienna Woods shape the town, along with its three communities: Bad Vöslau, Gainfarn and Großau, united in 1972. The local museum preserves an unusual reminder of a much older landscape: the fossilised skeleton of a sea cow that lived around 15 million years ago.",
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
    "title": "Bad Vöslau – balneario histórico entre viñedos y el Bosque de Viena | Europe Explorer",
    "description": "Descubre Bad Vöslau: sus termas históricas, el parque del castillo, los viñedos y el Bosque de Viena.",
    "kicker": "Una ciudad balnearia entre viñedos y bosques",
    "lead": "Las termas históricas, la tradición vitivinícola y las laderas verdes del Bosque de Viena definen el carácter de Bad Vöslau, al sur de Viena.",
    "support": "Explora en el mapa de Europe Explorer las termas, el parque del castillo y los barrios históricos de Bad Vöslau.",
    "cta": "Explorar Bad Vöslau en el mapa",
    "storyTitle": "De castillo acuático a ciudad balnearia",
    "factLabel": "¿Sabías que…?",
    "fact": "Bad Vöslau obtuvo el título de ciudad el 16 de mayo de 1954.",
    "imageAlt": "Edificio histórico amarillo de entrada a las termas de Bad Vöslau con una fuente delante",
    "back": "Volver a Baja Austria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Monumentos y lugares de Bad Vöslau",
    "landmarksIntro": "Añadiremos progresivamente guías independientes de los lugares más destacados.",
    "emptyLandmarks": "Estamos preparando páginas independientes sobre los monumentos de Bad Vöslau.",
    "story": "Bad Vöslau es más que una ciudad balnearia al sur de Viena. Vöslau aparece por primera vez en documentos en 1136 y creció en torno a un castillo rodeado de agua. En 1773 la familia Fries adquirió el señorío y transformó el castillo en un conjunto neoclásico temprano. La tradición termal comenzó en 1822 con una casa de baños con seis bañeras de cobre y un estanque. Vöslau fue reconocido como lugar de cura en 1904 y adoptó el nombre Bad Vöslau en 1927. El balneario histórico recibió su aspecto actual en 1926. Los viñedos y los pinares del Bosque de Viena definen el carácter local junto con tres núcleos: Bad Vöslau, Gainfarn y Großau, unidos en 1972. El museo municipal conserva un recuerdo insólito: el esqueleto fósil de una vaca marina que vivió hace unos 15 millones de años.",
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
    "title": "Bad Vöslau – thermes historiques entre vignobles et Wienerwald | Europe Explorer",
    "description": "Découvrez Bad Vöslau : ses thermes historiques, son parc du château, ses vignobles et les forêts du Wienerwald.",
    "kicker": "Une ville thermale entre vignes et forêts",
    "lead": "Thermes historiques, tradition viticole et versants boisés du Wienerwald donnent à Bad Vöslau son caractère singulier, au sud de Vienne.",
    "support": "Explorez sur la carte Europe Explorer les thermes, le parc du château et les quartiers historiques de Bad Vöslau.",
    "cta": "Explorer Bad Vöslau sur la carte",
    "storyTitle": "Du château fortifié à la ville thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bad Vöslau a obtenu le statut de ville le 16 mai 1954.",
    "imageAlt": "Bâtiment jaune historique des thermes de Bad Vöslau avec une fontaine devant l’entrée",
    "back": "Retour en Basse-Autriche",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Monuments et lieux de Bad Vöslau",
    "landmarksIntro": "Des guides dédiés aux lieux remarquables de la ville seront ajoutés progressivement.",
    "emptyLandmarks": "Des pages dédiées aux monuments de Bad Vöslau sont en préparation.",
    "story": "Bad Vöslau ne se limite pas à son rôle de station thermale au sud de Vienne. Vöslau est mentionné pour la première fois en 1136 et s’est développé autour d’un ancien château entouré d’eau. En 1773, la famille Fries acquiert le domaine et transforme le château dans un style néoclassique. L’histoire des bains commence en 1822 avec un établissement doté de six baignoires en cuivre et d’un bassin. Vöslau devient une station thermale en 1904 et prend le nom de Bad Vöslau en 1927. Le complexe thermal reçoit son apparence actuelle lors de la reconstruction de 1926. Les vignobles et les forêts de pins du Wienerwald façonnent la ville, avec Bad Vöslau, Gainfarn et Großau, réunies en 1972. Le musée conserve un témoin : le squelette fossile d’une vache marine qui vivait il y a 15 millions d’années.",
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
    "title": "Bad Vöslau – terme storiche tra vigneti e Wienerwald | Europe Explorer",
    "description": "Scopri Bad Vöslau: le terme storiche, il parco del castello, la tradizione vinicola e i boschi del Wienerwald.",
    "kicker": "Una città termale tra vigneti e boschi",
    "lead": "Le terme storiche, la tradizione vinicola e i pendii verdi del Wienerwald danno a Bad Vöslau un carattere particolare, a sud di Vienna.",
    "support": "Esplora sulla mappa Europe Explorer le terme, il parco del castello e i quartieri storici di Bad Vöslau.",
    "cta": "Scopri Bad Vöslau sulla mappa",
    "storyTitle": "Dal castello sull’acqua alla città termale",
    "factLabel": "Lo sapevi?",
    "fact": "Bad Vöslau ottenne il titolo di città il 16 maggio 1954.",
    "imageAlt": "Storico edificio giallo d’ingresso alle terme di Bad Vöslau con una fontana davanti",
    "back": "Torna in Bassa Austria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Bad Vöslau",
    "landmarksIntro": "Le guide dedicate ai luoghi più importanti della città saranno aggiunte gradualmente.",
    "emptyLandmarks": "Sono in preparazione pagine dedicate ai monumenti di Bad Vöslau.",
    "story": "Bad Vöslau è più di una località termale a sud di Vienna. Vöslau compare nei documenti nel 1136 e si sviluppò attorno a un antico castello circondato dall’acqua. Nel 1773 la famiglia Fries acquistò la signoria e trasformò il castello in stile neoclassico. La tradizione termale iniziò nel 1822 con uno stabilimento dotato di sei vasche di rame e uno stagno. Vöslau fu riconosciuta come località di cura nel 1904 e dal 1927 porta il nome di Bad Vöslau. Il complesso termale assunse l’aspetto attuale con la ricostruzione del 1926. Vigneti e pinete del Wienerwald definiscono il luogo insieme a Bad Vöslau, Gainfarn e Großau, riuniti nel 1972. Il museo cittadino conserva una testimonianza sorprendente: lo scheletro fossile di una mucca marina vissuta circa 15 milioni di anni fa.",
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
    "title": "Bad Vöslau – historische thermen tussen wijngaarden en Wienerwald | Europe Explorer",
    "description": "Ontdek Bad Vöslau: de historische thermen, het kasteelpark, de wijntraditie en de bossen van het Wienerwald.",
    "kicker": "Een kuuroord tussen wijngaarden en bossen",
    "lead": "Historische thermen, een lange wijntraditie en de groene hellingen van het Wienerwald geven Bad Vöslau zijn eigen karakter, ten zuiden van Wenen.",
    "support": "Ontdek op de Europe Explorer-kaart de thermen, het kasteelpark en de historische wijken van Bad Vöslau.",
    "cta": "Ontdek Bad Vöslau op de kaart",
    "storyTitle": "Van waterburcht tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "Bad Vöslau kreeg op 16 mei 1954 stadsrechten.",
    "imageAlt": "Historisch geel entreegebouw van de thermen van Bad Vöslau met een fontein op de voorgrond",
    "back": "Terug naar Neder-Oostenrijk",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Bad Vöslau",
    "landmarksIntro": "Gidsen over bijzondere plekken in de stad worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Speciale pagina’s over bezienswaardigheden van Bad Vöslau worden voorbereid.",
    "story": "Bad Vöslau is meer dan een kuuroord ten zuiden van Wenen. Vöslau werd voor het eerst vermeld in 1136 en ontwikkelde zich rond een middeleeuwse waterburcht. In 1773 verwierf de familie Fries het landgoed en liet het kasteel vroegclassicistisch verbouwen. De badcultuur begon in 1822 met een badhuis met zes koperen kuipen en een zwemvijver. In 1904 werd Vöslau officieel een kuuroord; sinds 1927 heet de plaats Bad Vöslau. Het thermencomplex kreeg zijn huidige aanblik bij de verbouwing van 1926. Wijngaarden en de dennenbossen van het Wienerwald bepalen het karakter, net als Bad Vöslau, Gainfarn en Großau, die in 1972 werden samengevoegd. Het stadsmuseum bewaart een bijzondere herinnering aan een ouder landschap: het fossiele skelet van een zeekoe die ongeveer 15 miljoen jaar geleden leefde.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historische plek",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Vöslau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Vöslau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Vöslau', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Vöslau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5250" height="3660" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
