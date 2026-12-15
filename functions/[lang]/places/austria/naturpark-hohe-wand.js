import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/naturpark-hohe-wand'
const DESTINATION_ID = 'at-naturpark-hohe-wand'
// Hohe Wand is an independent natural destination, not a city or a local landmark child.
// The map focuses on the iconic Skywalk viewpoint.
const CENTER = { lat: '47.830278', lon: '16.048333', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const CITY = {
  "cs": "Přírodní park Hohe Wand",
  "de": "Naturpark Hohe Wand",
  "en": "Hohe Wand Nature Park",
  "es": "Parque natural Hohe Wand",
  "fr": "Parc naturel Hohe Wand",
  "it": "Parco naturale Hohe Wand",
  "nl": "Natuurpark Hohe Wand"
}
const REGION = {
  "cs": "Dolní Rakousko",
  "de": "Niederösterreich",
  "en": "Lower Austria",
  "es": "Baja Austria",
  "fr": "Basse-Autriche",
  "it": "Bassa Austria",
  "nl": "Neder-Oostenrijk"
}
const REGION_SLUG = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Skywalk_Hohe_Wand.JPG/1280px-Skywalk_Hohe_Wand.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Skywalk_Hohe_Wand.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "title": "Naturpark Hohe Wand – skalní stěny, kozorožci a Skywalk | Europe Explorer",
    "description": "Objevte přírodní park Hohe Wand v Dolním Rakousku: vápencovou plošinu ve Vídeňských Alpách, kozorožce a vyhlídkový Skywalk.",
    "kicker": "Vápencová plošina nad Vídeňskou nížinou",
    "lead": "Na okraji Vídeňských Alp se zalesněná plošina Hohe Wand láme do mohutných skalních stěn. Přírodní park spojuje horské výhledy, pestré biotopy a slavnou vyhlídkovou plošinu Skywalk.",
    "support": "Na mapě Europe Exploreru prozkoumáte Skywalk, přírodní park i krajinu jižního Dolního Rakouska.",
    "cta": "Prozkoumat Hohe Wand na mapě",
    "storyTitle": "Krajina na hranici dvou přírodních světů",
    "factLabel": "Věděli jste?",
    "fact": "Přírodní park byl založen roku 1969 a Skywalk otevřel návštěvníkům v roce 2002.",
    "imageAlt": "Vyhlídková plošina Skywalk vystupující nad skalní stěnou přírodního parku Hohe Wand.",
    "visitTitle": "Naplánujte návštěvu",
    "visitText": "Plošina leží přibližně v tisíci metrech nad mořem. Před cestou ověřte aktuální počasí, přístup na horskou silnici, otevírací dobu a podmínky vstupu; v horách se počasí může rychle měnit.",
    "officialLabel": "Oficiální informace přírodního parku",
    "story": "Hohe Wand je vápencová horská plošina ve Vídeňských Alpách, jejíž jižní a východní okraj se láme do výrazných skalních stěn. Přírodní park tu vznikl roku 1969 a chrání přibližně dva tisíce hektarů lesů, luk, skal i cenných stanovišť na rozhraní panonského a horského prostředí. Na vápencových srázech lze zahlédnout kozorožce alpské, v lesích a na loukách se daří pestré flóře včetně lilie zlatohlavé. Nejznámějším vyhlídkovým místem je Skywalk, plošina vysunutá nad skalní stěnu, která se otevřela v roce 2002. Za jasného počasí se panorama otevírá přes Vídeňskou nížinu až k Neziderskému jezeru a maďarské rovině. Park však není jen vyhlídkou: síť stezek, lesní naučné prvky i místa pro pozorování zvířat ukazují, jak se zde příroda a návštěvnický ruch mohou potkávat s respektem."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "title": "Naturpark Hohe Wand – Felswände, Steinböcke und Skywalk | Europe Explorer",
    "description": "Entdecken Sie den Naturpark Hohe Wand in Niederösterreich: ein Kalksteinplateau der Wiener Alpen mit Steinböcken und dem berühmten Skywalk.",
    "kicker": "Ein Kalkplateau über dem Wiener Becken",
    "lead": "Am Rand der Wiener Alpen bricht das bewaldete Hochplateau der Hohen Wand in mächtige Felswände ab. Der Naturpark verbindet weite Bergblicke, vielfältige Lebensräume und den berühmten Skywalk.",
    "support": "Entdecken Sie den Skywalk, den Naturpark und die Landschaft im südlichen Niederösterreich auf der Europe-Explorer-Karte.",
    "cta": "Hohe Wand auf der Karte entdecken",
    "storyTitle": "Eine Landschaft zwischen zwei Naturwelten",
    "factLabel": "Schon gewusst?",
    "fact": "Der Naturpark wurde 1969 gegründet, der Skywalk 2002 eröffnet.",
    "imageAlt": "Die über der Felswand schwebende Aussichtsterrasse Skywalk im Naturpark Hohe Wand.",
    "visitTitle": "Besuch planen",
    "visitText": "Das Plateau liegt auf rund 1.000 Metern Seehöhe. Prüfen Sie vor der Anreise Wetter, Zufahrt über die Bergstraße, Öffnungszeiten und Eintrittsinformationen; das Bergwetter kann rasch wechseln.",
    "officialLabel": "Offizielle Informationen des Naturparks",
    "story": "Die Hohe Wand ist ein Kalksteinplateau in den Wiener Alpen, dessen Süd- und Ostseite in markanten Felswänden abbricht. Der Naturpark besteht seit 1969 und schützt rund 2.000 Hektar Wälder, Wiesen, Felsen und Lebensräume an der Grenze zwischen pannonischem und montanem Klima. An den Felsflanken lassen sich Alpensteinböcke beobachten; auf Wiesen und an Waldrändern wachsen vielfältige Pflanzen, darunter die Türkenbundlilie. Der bekannteste Aussichtspunkt ist der Skywalk, eine über der Felswand errichtete Plattform, die 2002 eröffnet wurde. Bei klarer Sicht reicht das Panorama über das Wiener Becken bis zum Neusiedler See und zur ungarischen Ebene. Wanderwege, Wald-Lehrangebote und Möglichkeiten zur Tierbeobachtung zeigen, wie Naturerlebnis und Landschaftsschutz zusammengehören."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "title": "Hohe Wand Nature Park – cliffs, ibex and the Skywalk | Europe Explorer",
    "description": "Explore Hohe Wand Nature Park in Lower Austria: a limestone plateau in the Vienna Alps, home to alpine ibex and the dramatic Skywalk viewpoint.",
    "kicker": "A limestone plateau above the Vienna Basin",
    "lead": "At the edge of the Vienna Alps, Hohe Wand's wooded plateau breaks into towering rock faces. The nature park brings together sweeping mountain views, rich habitats and the famous Skywalk platform.",
    "support": "Explore the Skywalk, the nature park and the landscapes of southern Lower Austria on the Europe Explorer map.",
    "cta": "Explore Hohe Wand on the map",
    "storyTitle": "A landscape between two natural worlds",
    "factLabel": "Did you know?",
    "fact": "The nature park was established in 1969, and the Skywalk opened in 2002.",
    "imageAlt": "The Skywalk viewing platform projecting out over the cliff at Hohe Wand Nature Park.",
    "visitTitle": "Planning a visit",
    "visitText": "The plateau sits at around 1,000 metres above sea level. Before setting out, check the weather, mountain-road access, opening times and admission details; conditions in the mountains can change quickly.",
    "officialLabel": "Official nature park information",
    "story": "Hohe Wand is a limestone plateau in the Vienna Alps, where its southern and eastern edges break into striking rock faces. Established in 1969, the nature park protects around 2,000 hectares of forests, meadows, cliffs and habitats where Pannonian influences meet mountain conditions. Alpine ibex roam the rocky slopes, while woods and grasslands support varied plants, including the Turk's cap lily. Its best-known viewpoint is the Skywalk, a platform built out from the cliff and opened in 2002. On clear days, the panorama stretches across the Vienna Basin towards Lake Neusiedl and the Hungarian Plain. Walking paths, woodland learning areas and wildlife enclosures introduce visitors to a landscape where geology and nature conservation belong together."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "title": "Parque natural Hohe Wand – acantilados, íbices y Skywalk | Europe Explorer",
    "description": "Descubre el parque natural Hohe Wand, en la Baja Austria: una meseta caliza de los Alpes de Viena con íbices y el mirador Skywalk.",
    "kicker": "Una meseta caliza sobre la cuenca de Viena",
    "lead": "En el límite de los Alpes de Viena, la meseta boscosa de Hohe Wand cae en grandes paredes rocosas. El parque natural reúne panorámicas alpinas, hábitats diversos y la célebre plataforma Skywalk.",
    "support": "Explora el Skywalk, el parque natural y los paisajes del sur de la Baja Austria en el mapa de Europe Explorer.",
    "cta": "Explorar Hohe Wand en el mapa",
    "storyTitle": "Un paisaje entre dos mundos naturales",
    "factLabel": "¿Sabías que…?",
    "fact": "El parque natural se creó en 1969 y el Skywalk abrió en 2002.",
    "imageAlt": "La plataforma panorámica Skywalk, suspendida sobre la pared rocosa del parque natural Hohe Wand.",
    "visitTitle": "Planifica la visita",
    "visitText": "La meseta se encuentra a unos 1.000 metros de altitud. Antes de salir, consulta el tiempo, el acceso por la carretera de montaña, los horarios y las condiciones de entrada; el clima alpino puede cambiar rápidamente.",
    "officialLabel": "Información oficial del parque natural",
    "story": "Hohe Wand es una meseta caliza de los Alpes de Viena, cuyos bordes meridionales y orientales caen en impresionantes paredes rocosas. El parque natural se creó en 1969 y protege unas 2.000 hectáreas de bosques, prados, roquedos y hábitats situados entre la influencia panónica y el ambiente montano. En las paredes pueden verse íbices alpinos; bosques y praderas albergan una flora diversa, entre ella el lirio martagón. Su mirador más conocido es el Skywalk, una plataforma construida sobre el precipicio e inaugurada en 2002. En días despejados, la vista alcanza la cuenca de Viena, el lago Neusiedl y la llanura húngara. Senderos, espacios de aprendizaje en el bosque y zonas para observar animales acercan al visitante a este paisaje natural."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "title": "Parc naturel Hohe Wand – falaises, bouquetins et Skywalk | Europe Explorer",
    "description": "Découvrez le parc naturel Hohe Wand en Basse-Autriche : un plateau calcaire des Alpes viennoises, ses bouquetins et son belvédère Skywalk.",
    "kicker": "Un plateau calcaire au-dessus du bassin de Vienne",
    "lead": "À la limite des Alpes viennoises, le plateau boisé de Hohe Wand se termine par de puissantes falaises. Le parc naturel réunit panoramas alpins, habitats variés et célèbre plateforme Skywalk.",
    "support": "Explorez le Skywalk, le parc naturel et les paysages du sud de la Basse-Autriche sur la carte Europe Explorer.",
    "cta": "Explorer Hohe Wand sur la carte",
    "storyTitle": "Un paysage entre deux mondes naturels",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le parc naturel a été créé en 1969 et le Skywalk a ouvert en 2002.",
    "imageAlt": "La plateforme panoramique Skywalk qui s’avance au-dessus de la falaise du parc naturel Hohe Wand.",
    "visitTitle": "Préparer la visite",
    "visitText": "Le plateau se situe à environ 1 000 mètres d’altitude. Avant le départ, vérifiez la météo, l’accès par la route de montagne, les horaires et les conditions d’entrée ; le temps en montagne peut changer rapidement.",
    "officialLabel": "Informations officielles du parc naturel",
    "story": "Hohe Wand est un plateau calcaire des Alpes viennoises, dont les versants sud et est se terminent par de hautes parois rocheuses. Créé en 1969, le parc naturel protège environ 2 000 hectares de forêts, de prairies, de falaises et d’habitats à la rencontre des influences pannoniennes et montagnardes. Des bouquetins alpins fréquentent les rochers ; les bois et les pelouses abritent une flore variée, dont le lis martagon. Son belvédère le plus célèbre est le Skywalk, une plateforme construite au-dessus de la paroi et inaugurée en 2002. Par temps clair, le panorama s’étend sur le bassin de Vienne jusqu’au lac de Neusiedl et à la plaine hongroise. Sentiers et espaces pédagogiques invitent à découvrir ce milieu naturel vivant."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "title": "Parco naturale Hohe Wand – pareti rocciose, stambecchi e Skywalk | Europe Explorer",
    "description": "Scopri il parco naturale Hohe Wand nella Bassa Austria: un altopiano calcareo delle Alpi Viennesi con stambecchi e il panoramico Skywalk.",
    "kicker": "Un altopiano calcareo sopra il bacino di Vienna",
    "lead": "Ai margini delle Alpi Viennesi, l’altopiano boscoso di Hohe Wand precipita in imponenti pareti rocciose. Il parco naturale unisce panorami montani, habitat ricchi e la celebre piattaforma Skywalk.",
    "support": "Esplora lo Skywalk, il parco naturale e i paesaggi della Bassa Austria meridionale sulla mappa Europe Explorer.",
    "cta": "Esplora Hohe Wand sulla mappa",
    "storyTitle": "Un paesaggio tra due mondi naturali",
    "factLabel": "Lo sapevi?",
    "fact": "Il parco naturale è stato istituito nel 1969 e lo Skywalk è stato inaugurato nel 2002.",
    "imageAlt": "La piattaforma panoramica Skywalk che si protende sopra la parete rocciosa del parco naturale Hohe Wand.",
    "visitTitle": "Organizzare la visita",
    "visitText": "L’altopiano si trova a circa 1.000 metri di quota. Prima della partenza controlla meteo, accesso alla strada di montagna, orari e condizioni d’ingresso: in montagna il tempo può cambiare rapidamente.",
    "officialLabel": "Informazioni ufficiali del parco naturale",
    "story": "Hohe Wand è un altopiano calcareo delle Alpi Viennesi, con ripide pareti rocciose sui versanti meridionale e orientale. Istituito nel 1969, il parco naturale tutela circa 2.000 ettari di boschi, prati, rupi e habitat dove si incontrano influenze pannoniche e montane. Sulle pareti si possono osservare gli stambecchi alpini; boschi e prati ospitano una flora ricca, tra cui il giglio martagone. Il punto panoramico più celebre è lo Skywalk, una piattaforma costruita sopra la parete rocciosa e inaugurata nel 2002. Nelle giornate limpide lo sguardo attraversa il bacino di Vienna fino al lago di Neusiedl e alla pianura ungherese. Il parco offre però più di un panorama: sentieri, percorsi didattici nel bosco e aree per osservare gli animali raccontano un paesaggio da esplorare con rispetto."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "title": "Natuurpark Hohe Wand – rotswanden, steenbokken en de Skywalk | Europe Explorer",
    "description": "Ontdek natuurpark Hohe Wand in Neder-Oostenrijk: een kalkstenen hoogvlakte in de Weense Alpen met alpensteenbokken en de spectaculaire Skywalk.",
    "kicker": "Een kalkstenen hoogvlakte boven het Weense Bekken",
    "lead": "Aan de rand van de Weense Alpen loopt het beboste plateau van Hohe Wand uit in hoge rotswanden. Het natuurpark combineert weidse bergpanorama’s, rijke leefgebieden en het beroemde Skywalk-platform.",
    "support": "Verken de Skywalk, het natuurpark en het landschap van zuidelijk Neder-Oostenrijk op de Europe Explorer-kaart.",
    "cta": "Ontdek Hohe Wand op de kaart",
    "storyTitle": "Een landschap tussen twee natuurwerelden",
    "factLabel": "Wist je dat?",
    "fact": "Het natuurpark werd in 1969 opgericht en de Skywalk opende in 2002.",
    "imageAlt": "Het uitkragende Skywalk-uitkijkplatform boven de rotswand van natuurpark Hohe Wand.",
    "visitTitle": "Een bezoek plannen",
    "visitText": "Het plateau ligt op ongeveer 1.000 meter hoogte. Controleer voor vertrek het weer, de toegang via de bergweg, openingstijden en entreevoorwaarden; het bergweer kan snel omslaan.",
    "officialLabel": "Officiële informatie van het natuurpark",
    "story": "Hohe Wand is een kalkstenen hoogvlakte in de Weense Alpen, met markante rotswanden aan de zuid- en oostzijde. Het natuurpark werd in 1969 opgericht en beschermt ongeveer 2.000 hectare bos, weiden, rotsen en leefgebieden op de overgang van het Pannonische naar het bergklimaat. Op de rotshellingen leven alpensteenbokken; in bossen en graslanden groeit een gevarieerde flora, waaronder de Turkse lelie. Het bekendste uitzichtpunt is de Skywalk, een platform dat boven de rotswand uitsteekt en in 2002 werd geopend. Bij helder weer reikt het panorama over het Weense Bekken tot aan de Neusiedler See en de Hongaarse laagvlakte. Het park is meer dan een uitzichtpunt: wandelpaden, leerplekken in het bos en gebieden om dieren te observeren laten bezoekers kennismaken met dit bijzondere landschap."
  }
}
const STORIES = {
  "cs": "Hohe Wand je vápencová horská plošina ve Vídeňských Alpách, jejíž jižní a východní okraj se láme do výrazných skalních stěn. Přírodní park tu vznikl roku 1969 a chrání přibližně dva tisíce hektarů lesů, luk, skal i cenných stanovišť na rozhraní panonského a horského prostředí. Na vápencových srázech lze zahlédnout kozorožce alpské, v lesích a na loukách se daří pestré flóře včetně lilie zlatohlavé. Nejznámějším vyhlídkovým místem je Skywalk, plošina vysunutá nad skalní stěnu, která se otevřela v roce 2002. Za jasného počasí se panorama otevírá přes Vídeňskou nížinu až k Neziderskému jezeru a maďarské rovině. Park však není jen vyhlídkou: síť stezek, lesní naučné prvky i místa pro pozorování zvířat ukazují, jak se zde příroda a návštěvnický ruch mohou potkávat s respektem.",
  "de": "Die Hohe Wand ist ein Kalksteinplateau in den Wiener Alpen, dessen Süd- und Ostseite in markanten Felswänden abbricht. Der Naturpark besteht seit 1969 und schützt rund 2.000 Hektar Wälder, Wiesen, Felsen und Lebensräume an der Grenze zwischen pannonischem und montanem Klima. An den Felsflanken lassen sich Alpensteinböcke beobachten; auf Wiesen und an Waldrändern wachsen vielfältige Pflanzen, darunter die Türkenbundlilie. Der bekannteste Aussichtspunkt ist der Skywalk, eine über der Felswand errichtete Plattform, die 2002 eröffnet wurde. Bei klarer Sicht reicht das Panorama über das Wiener Becken bis zum Neusiedler See und zur ungarischen Ebene. Wanderwege, Wald-Lehrangebote und Möglichkeiten zur Tierbeobachtung zeigen, wie Naturerlebnis und Landschaftsschutz zusammengehören.",
  "en": "Hohe Wand is a limestone plateau in the Vienna Alps, where its southern and eastern edges break into striking rock faces. Established in 1969, the nature park protects around 2,000 hectares of forests, meadows, cliffs and habitats where Pannonian influences meet mountain conditions. Alpine ibex roam the rocky slopes, while woods and grasslands support varied plants, including the Turk's cap lily. Its best-known viewpoint is the Skywalk, a platform built out from the cliff and opened in 2002. On clear days, the panorama stretches across the Vienna Basin towards Lake Neusiedl and the Hungarian Plain. Walking paths, woodland learning areas and wildlife enclosures introduce visitors to a landscape where geology and nature conservation belong together.",
  "es": "Hohe Wand es una meseta caliza de los Alpes de Viena, cuyos bordes meridionales y orientales caen en impresionantes paredes rocosas. El parque natural se creó en 1969 y protege unas 2.000 hectáreas de bosques, prados, roquedos y hábitats situados entre la influencia panónica y el ambiente montano. En las paredes pueden verse íbices alpinos; bosques y praderas albergan una flora diversa, entre ella el lirio martagón. Su mirador más conocido es el Skywalk, una plataforma construida sobre el precipicio e inaugurada en 2002. En días despejados, la vista alcanza la cuenca de Viena, el lago Neusiedl y la llanura húngara. Senderos, espacios de aprendizaje en el bosque y zonas para observar animales acercan al visitante a este paisaje natural.",
  "fr": "Hohe Wand est un plateau calcaire des Alpes viennoises, dont les versants sud et est se terminent par de hautes parois rocheuses. Créé en 1969, le parc naturel protège environ 2 000 hectares de forêts, de prairies, de falaises et d’habitats à la rencontre des influences pannoniennes et montagnardes. Des bouquetins alpins fréquentent les rochers ; les bois et les pelouses abritent une flore variée, dont le lis martagon. Son belvédère le plus célèbre est le Skywalk, une plateforme construite au-dessus de la paroi et inaugurée en 2002. Par temps clair, le panorama s’étend sur le bassin de Vienne jusqu’au lac de Neusiedl et à la plaine hongroise. Sentiers et espaces pédagogiques invitent à découvrir ce milieu naturel vivant.",
  "it": "Hohe Wand è un altopiano calcareo delle Alpi Viennesi, con ripide pareti rocciose sui versanti meridionale e orientale. Istituito nel 1969, il parco naturale tutela circa 2.000 ettari di boschi, prati, rupi e habitat dove si incontrano influenze pannoniche e montane. Sulle pareti si possono osservare gli stambecchi alpini; boschi e prati ospitano una flora ricca, tra cui il giglio martagone. Il punto panoramico più celebre è lo Skywalk, una piattaforma costruita sopra la parete rocciosa e inaugurata nel 2002. Nelle giornate limpide lo sguardo attraversa il bacino di Vienna fino al lago di Neusiedl e alla pianura ungherese. Il parco offre però più di un panorama: sentieri, percorsi didattici nel bosco e aree per osservare gli animali raccontano un paesaggio da esplorare con rispetto.",
  "nl": "Hohe Wand is een kalkstenen hoogvlakte in de Weense Alpen, met markante rotswanden aan de zuid- en oostzijde. Het natuurpark werd in 1969 opgericht en beschermt ongeveer 2.000 hectare bos, weiden, rotsen en leefgebieden op de overgang van het Pannonische naar het bergklimaat. Op de rotshellingen leven alpensteenbokken; in bossen en graslanden groeit een gevarieerde flora, waaronder de Turkse lelie. Het bekendste uitzichtpunt is de Skywalk, een platform dat boven de rotswand uitsteekt en in 2002 werd geopend. Bij helder weer reikt het panorama over het Weense Bekken tot aan de Neusiedler See en de Hongaarse laagvlakte. Het park is meer dan een uitzichtpunt: wandelpaden, leerplekken in het bos en gebieden om dieren te observeren laten bezoekers kennismaken met dit bijzondere landschap."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="crumb"><a href="/' + lang + '/places/austria">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_SLUG + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(CITY[lang]) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: CITY[lang], alternateName: ['Hohe Wand', 'Naturpark Hohe Wand', 'Hohe Wand Nature Park'], description: t.description, url: canonical, image: PHOTO.src, containedInPlace: { '@type': 'AdministrativeArea', name: 'Lower Austria, Austria' }, geo: { '@type': 'GeoCoordinates', latitude: 47.830278, longitude: 16.048333 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + '/places/austria' },
      { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_SLUG },
      { '@type': 'ListItem', position: 3, name: CITY[lang], item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:42px clamp(24px,8vw,130px);background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.visit{padding:34px clamp(24px,12vw,190px) 48px;background:#142437;border-top:1px solid #293b4c}.visit-inner{max-width:900px;margin:auto}.visit h2{font:700 26px Manrope,sans-serif;color:#f4f1e9}.visit p{color:#b8c5cd;line-height:1.8}.visit a{color:#f1c08d}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(CITY[lang])}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang).replace(/&/g, '&amp;')}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2362" height="1575" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit"><a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">${PHOTO.author} / Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
<section class="visit"><div class="visit-inner"><h2>${escapeHtml(t.visitTitle)}</h2><p>${escapeHtml(t.visitText)}</p><p><a href="https://www.naturpark-hohewand.at/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.officialLabel)} ↗</a></p></div></section>
${discovery}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">Europe Explorer ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
