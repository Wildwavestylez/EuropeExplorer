import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mondsee-lake'
const DESTINATION_ID = 'at-mondsee-lake'
const CENTER = { lat: '47.856400', lon: '13.349300', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Lake Mondsee natural-destination landing page: seven localized SSR variants and independent map deep link.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Drachenwand_from_Mondsee.jpg/1280px-Drachenwand_from_Mondsee.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Drachenwand_from_Mondsee.jpg',
  author: 'Bernhard Frena',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 589
}
const REGION_PATH = '/places/austria/upper-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "region": "Horní Rakousko",
    "country": "Rakousko",
    "title": "Mondsee – jezero, Drachenwand a přírodní krajina Salzkammergutu | Europe Explorer",
    "description": "Objevte jezero Mondsee v Solné komoře: průzračnou vodu, Drachenwand, chráněné břehy, pěší trasy a pravěké dědictví.",
    "kicker": "Alpské jezero mezi skalními stěnami, lesy a loukami",
    "lead": "Mondsee je víc než letní koupaliště. Jezero v Salzkammergutu spojuje tyrkysovou vodu, strmé svahy Drachenwand, lesnaté hory a klidná přírodní zákoutí s příběhem pravěkých sídlišť.",
    "support": "Prozkoumejte jezero, chráněné břehy, vyhlídky i okolní krajinu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Mondsee na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Nálezy kůlových sídlišť daly jméno mondsee kultuře mladší doby kamenné; lokalita je součástí UNESCO od roku 2011.",
    "imageAlt": "Jezero Mondsee a dramatická skalní stěna Drachenwand v alpské krajině Horního Rakouska",
    "back": "Zpět na průvodce Horním Rakouskem",
    "distance": "přibližně",
    "tag": "PŘÍRODNÍ DESTINACE",
    "storyTitle": "Jezero, které ukrývá krajinu i příběhy pod hladinou",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Příroda a místa kolem jezera",
    "landmarksIntro": "Další samostatné průvodce přírodními a kulturními místy v okolí budeme přidávat postupně.",
    "typeLabels": {
      "city": "Město",
      "landmark": "Památka",
      "region": "Region",
      "natural_place": "Přírodní místo",
      "historic_area": "Historická oblast",
      "museum": "Muzeum"
    },
    "story": "Mondsee leží v severní části Salzkammergutu, nedaleko Salcburku, a jeho krajinu utváří kontrast vody, skal a zelených svahů. Jezero je dlouhé přibližně jedenáct kilometrů a na jižním břehu se nad ním zvedá výrazná Drachenwand, jejíž strmé stěny a náročný via ferrata výstup patří k nejpůsobivějším scenériím regionu. V létě láká koupání, plachtění, paddleboarding i plavby, zatímco okolní lesy a hory nabízejí pěší trasy a vyhlídky. Přírodní hodnotu mají také klidnější mokřady a břehové porosty, zejména v oblasti ústí Fuschler Ache, kde se zachovaly vzácné druhy rostlin a citlivá stanoviště ptáků i obojživelníků. Pod hladinou se skrývá další vrstva historie: roku 1872 byly objeveny pravěké kůlové stavby, které daly jméno mondsee kultuře neolitu. Jejich archeologický význam dnes připomíná světové dědictví UNESCO. Mondsee tak propojuje rekreaci s výjimečnou přírodní a kulturní krajinou."
  },
  "de": {
    "locale": "de_AT",
    "region": "Oberösterreich",
    "country": "Österreich",
    "title": "Mondsee – See, Drachenwand und Naturlandschaft im Salzkammergut | Europe Explorer",
    "description": "Entdecken Sie den Mondsee: klares Wasser, die Drachenwand, geschützte Ufer, Wanderwege und prähistorisches Erbe im Salzkammergut.",
    "kicker": "Alpiner See zwischen Felswänden, Wäldern und Wiesen",
    "lead": "Der Mondsee ist mehr als ein sommerlicher Badeplatz. Im Salzkammergut treffen türkisfarbenes Wasser, die steile Drachenwand, bewaldete Berge und stille Naturwinkel auf die Geschichte prähistorischer Siedlungen.",
    "support": "Entdecken Sie See, geschützte Ufer, Aussichtspunkte und die umliegende Landschaft direkt auf der Europe-Explorer-Karte.",
    "cta": "Mondsee auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Pfahlbaufunde gaben der jungsteinzeitlichen Mondseekultur ihren Namen; die Fundstätten gehören seit 2011 zum UNESCO-Welterbe.",
    "imageAlt": "Mondsee mit der markanten Felswand Drachenwand in der alpinen Landschaft Oberösterreichs",
    "back": "Zurück zum Oberösterreich-Guide",
    "distance": "etwa",
    "tag": "NATURDESTINATION",
    "storyTitle": "Ein See mit Landschaft und Geschichten unter der Oberfläche",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Destinationen nach Luftlinie, unabhängig von Regions- und Landesgrenzen.",
    "landmarksHeading": "Natur und Orte rund um den See",
    "landmarksIntro": "Weitere eigenständige Guides zu Natur- und Kulturorten in der Umgebung ergänzen wir nach und nach.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum"
    },
    "story": "Der Mondsee liegt im nördlichen Salzkammergut, unweit von Salzburg, und seine Landschaft lebt vom Kontrast zwischen Wasser, Felsen und grünen Hängen. Der See ist etwa elf Kilometer lang; am Südufer erhebt sich die markante Drachenwand, deren steile Felsflanken und anspruchsvoller Klettersteig zu den eindrucksvollsten Kulissen der Region zählen. Im Sommer locken Baden, Segeln, Stand-up-Paddling und Bootsfahrten, während Wälder und Berge Wanderwege und Aussichtspunkte bieten. Auch ruhigere Feuchtgebiete und Uferwälder besitzen großen Naturwert. Besonders an der Mündung der Fuschler Ache finden sich seltene Pflanzen und empfindliche Lebensräume für Vögel und Amphibien. Unter der Wasseroberfläche liegt eine weitere historische Ebene: 1872 wurden prähistorische Pfahlbausiedlungen entdeckt, deren Funde einer neolithischen Kultur den Namen Mondseekultur gaben. Ihre archäologische Bedeutung ist heute Teil des UNESCO-Welterbes. So verbindet der Mondsee Erholung mit einer außergewöhnlichen Natur- und Kulturlandschaft."
  },
  "en": {
    "locale": "en_AT",
    "region": "Upper Austria",
    "country": "Austria",
    "title": "Lake Mondsee – Drachenwand and Salzkammergut nature | Europe Explorer",
    "description": "Explore Lake Mondsee: clear waters, Drachenwand cliffs, protected shores, hiking trails and prehistoric heritage in the Salzkammergut.",
    "kicker": "An Alpine lake framed by cliffs, forests and meadows",
    "lead": "Mondsee is more than a summer bathing lake. In the Salzkammergut, turquoise water meets the steep Drachenwand, wooded mountains and quiet natural corners, alongside a remarkable story of prehistoric lakeside settlements.",
    "support": "Explore the lake, protected shores, viewpoints and surrounding landscapes on the Europe Explorer map.",
    "cta": "Explore Mondsee on the map",
    "factLabel": "Did you know?",
    "fact": "Pile-dwelling discoveries gave their name to the Neolithic Mondsee culture; the archaeological sites have been part of UNESCO World Heritage since 2011.",
    "imageAlt": "Lake Mondsee and the dramatic Drachenwand cliffs in Upper Austria’s Alpine landscape",
    "back": "Back to the Upper Austria guide",
    "distance": "about",
    "tag": "NATURE DESTINATION",
    "storyTitle": "A lake with landscapes and stories beneath its surface",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Nature and places around the lake",
    "landmarksIntro": "More dedicated guides to natural and cultural sites nearby will be added gradually.",
    "typeLabels": {
      "city": "City",
      "landmark": "Landmark",
      "region": "Region",
      "natural_place": "Natural place",
      "historic_area": "Historic area",
      "museum": "Museum"
    },
    "story": "Lake Mondsee lies in the northern Salzkammergut, close to Salzburg, where water, rock and green slopes shape a striking landscape. The lake stretches for about eleven kilometres, and the southern shore is dominated by Drachenwand, a dramatic cliff face whose steep routes and demanding via ferrata are among the region’s memorable sights. Summer brings swimming, sailing, stand-up paddling and boat trips, while nearby forests and mountains offer walks and panoramic viewpoints. Quieter wetlands and shoreline woodland are equally important to the area’s natural character. Around the mouth of the Fuschler Ache, protected habitats shelter rare plants and sensitive environments for birds and amphibians. Beneath the lake’s surface lies another layer of history: prehistoric pile dwellings were discovered here in 1872, and their finds gave the Neolithic Mondsee culture its name. Their archaeological significance is now recognised as part of UNESCO World Heritage. Mondsee therefore brings together recreation, distinctive Alpine scenery and a deep natural and cultural story."
  },
  "es": {
    "locale": "es_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Lago Mondsee – Drachenwand y naturaleza del Salzkammergut | Europe Explorer",
    "description": "Descubre el lago Mondsee: aguas claras, acantilados de Drachenwand, orillas protegidas, senderos y patrimonio prehistórico.",
    "kicker": "Lago alpino entre paredes rocosas, bosques y praderas",
    "lead": "Mondsee es mucho más que un lugar para bañarse en verano. En Salzkammergut, el agua turquesa se une a la escarpada Drachenwand, montañas boscosas y rincones naturales tranquilos, junto a la historia de antiguos asentamientos lacustres.",
    "support": "Explora el lago, las orillas protegidas, los miradores y el paisaje circundante en el mapa de Europe Explorer.",
    "cta": "Explorar Mondsee en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Los hallazgos de viviendas sobre pilotes dieron nombre a la cultura neolítica de Mondsee; sus yacimientos forman parte del Patrimonio Mundial de la UNESCO desde 2011.",
    "imageAlt": "Lago Mondsee y los espectaculares acantilados de Drachenwand en el paisaje alpino de Alta Austria",
    "back": "Volver a la guía de Alta Austria",
    "distance": "aproximadamente",
    "tag": "DESTINO NATURAL",
    "storyTitle": "Un lago con paisajes e historias bajo la superficie",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos adicionales más cercanos en línea recta, sin importar fronteras regionales o nacionales.",
    "landmarksHeading": "Naturaleza y lugares junto al lago",
    "landmarksIntro": "Añadiremos gradualmente guías independientes de otros lugares naturales y culturales cercanos.",
    "typeLabels": {
      "city": "Ciudad",
      "landmark": "Monumento",
      "region": "Región",
      "natural_place": "Lugar natural",
      "historic_area": "Área histórica",
      "museum": "Museo"
    },
    "story": "El lago Mondsee se encuentra en el norte de Salzkammergut, cerca de Salzburgo, en un paisaje definido por el contraste entre agua, roca y laderas verdes. Tiene unos once kilómetros de longitud y, en la orilla sur, destaca la imponente Drachenwand, cuyos escarpes y exigente vía ferrata forman una de las panorámicas más reconocibles de la región. En verano atrae el baño, la vela, el paddle surf y los paseos en barco; los bosques y montañas cercanos ofrecen rutas a pie y miradores. También son valiosos los humedales y bosques ribereños más tranquilos. En la desembocadura del Fuschler Ache sobreviven plantas poco comunes y hábitats sensibles para aves y anfibios. Bajo el agua se esconde otra historia: en 1872 se descubrieron asentamientos prehistóricos sobre pilotes, cuyos hallazgos dieron nombre a la cultura neolítica de Mondsee. Su importancia arqueológica está reconocida por la UNESCO. Así, Mondsee combina descanso, naturaleza alpina y un patrimonio cultural profundo."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Haute-Autriche",
    "country": "Autriche",
    "title": "Lac de Mondsee – Drachenwand et nature du Salzkammergut | Europe Explorer",
    "description": "Découvrez le lac de Mondsee : eaux limpides, falaises de Drachenwand, rives protégées, sentiers et héritage préhistorique.",
    "kicker": "Lac alpin entre falaises, forêts et prairies",
    "lead": "Mondsee est bien plus qu’un lieu de baignade estivale. Dans le Salzkammergut, l’eau turquoise côtoie la Drachenwand escarpée, les montagnes boisées et des espaces naturels paisibles, avec l’histoire fascinante d’anciens villages lacustres.",
    "support": "Explorez le lac, ses rives protégées, les belvédères et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Mondsee sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les découvertes de villages sur pilotis ont donné leur nom à la culture néolithique de Mondsee ; les sites sont inscrits au patrimoine mondial de l’UNESCO depuis 2011.",
    "imageAlt": "Lac de Mondsee et falaises spectaculaires de la Drachenwand dans le paysage alpin de Haute-Autriche",
    "back": "Retour au guide de Haute-Autriche",
    "distance": "environ",
    "tag": "DESTINATION NATURE",
    "storyTitle": "Un lac aux paysages et aux histoires sous la surface",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Nature et lieux autour du lac",
    "landmarksIntro": "D’autres guides consacrés aux sites naturels et culturels voisins seront ajoutés progressivement.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Zone historique",
      "museum": "Musée"
    },
    "story": "Le lac de Mondsee se situe au nord du Salzkammergut, près de Salzbourg, dans un paysage où l’eau, les rochers et les pentes verdoyantes se répondent. Long d’environ onze kilomètres, il est dominé sur sa rive sud par la Drachenwand, dont les falaises abruptes et la via ferrata exigeante comptent parmi les panoramas les plus marquants du secteur. En été, baignade, voile, paddle et promenades en bateau attirent les visiteurs ; les forêts et montagnes voisines offrent des chemins et des points de vue. Les zones humides et boisements riverains plus discrets possèdent aussi une grande valeur écologique. À l’embouchure de la Fuschler Ache, des plantes rares et des habitats fragiles accueillent oiseaux et amphibiens. Sous l’eau se cache une autre histoire : des villages préhistoriques sur pilotis furent découverts en 1872 et leurs vestiges donnèrent son nom à la culture néolithique de Mondsee. Leur importance archéologique est reconnue par l’UNESCO. Mondsee associe ainsi loisirs, nature alpine et patrimoine culturel."
  },
  "it": {
    "locale": "it_AT",
    "region": "Alta Austria",
    "country": "Austria",
    "title": "Lago Mondsee – Drachenwand e natura del Salzkammergut | Europe Explorer",
    "description": "Scopri il lago Mondsee: acque limpide, pareti della Drachenwand, rive protette, sentieri e patrimonio preistorico.",
    "kicker": "Lago alpino tra pareti rocciose, boschi e prati",
    "lead": "Mondsee è molto più di una meta balneare estiva. Nel Salzkammergut, l’acqua turchese incontra la ripida Drachenwand, montagne boscose e angoli tranquilli di natura, insieme alla storia degli antichi insediamenti lacustri.",
    "support": "Esplora il lago, le rive protette, i punti panoramici e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Mondsee sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "I ritrovamenti di abitati su palafitte diedero il nome alla cultura neolitica di Mondsee; i siti sono patrimonio UNESCO dal 2011.",
    "imageAlt": "Lago Mondsee e le spettacolari pareti della Drachenwand nel paesaggio alpino dell’Alta Austria",
    "back": "Torna alla guida dell’Alta Austria",
    "distance": "circa",
    "tag": "DESTINAZIONE NATURALE",
    "storyTitle": "Un lago con paesaggi e storie sotto la superficie",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Natura e luoghi intorno al lago",
    "landmarksIntro": "Aggiungeremo gradualmente guide dedicate ad altri luoghi naturali e culturali vicini.",
    "typeLabels": {
      "city": "Città",
      "landmark": "Monumento",
      "region": "Regione",
      "natural_place": "Luogo naturale",
      "historic_area": "Area storica",
      "museum": "Museo"
    },
    "story": "Il lago Mondsee si trova nella parte settentrionale del Salzkammergut, vicino a Salisburgo, in un paesaggio segnato dal contrasto tra acqua, roccia e pendii verdi. È lungo circa undici chilometri e la riva meridionale è dominata dalla Drachenwand, una parete imponente con percorsi ripidi e una via ferrata impegnativa, tra gli scenari più suggestivi della regione. In estate invita a nuotare, navigare a vela, fare SUP e gite in battello; i boschi e le montagne circostanti offrono passeggiate e punti panoramici. Anche le zone umide e i boschi lungo le rive, meno frequentati, hanno grande valore naturale. Alla foce della Fuschler Ache si conservano piante rare e habitat delicati per uccelli e anfibi. Sotto la superficie si cela un’altra storia: nel 1872 furono scoperte palafitte preistoriche, i cui reperti diedero il nome alla cultura neolitica di Mondsee. La loro importanza archeologica è riconosciuta dall’UNESCO. Mondsee unisce così svago, paesaggio alpino e memoria culturale."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Opper-Oostenrijk",
    "country": "Oostenrijk",
    "title": "Mondsee – meer, Drachenwand en natuur van het Salzkammergut | Europe Explorer",
    "description": "Ontdek de Mondsee: helder water, de rotswand Drachenwand, beschermde oevers, wandelroutes en prehistorisch erfgoed.",
    "kicker": "Alpenmeer tussen rotswanden, bossen en weiden",
    "lead": "Mondsee is meer dan een zomerstrand. In het Salzkammergut ontmoeten turquoise water, de steile Drachenwand, beboste bergen en rustige natuurplekjes elkaar, met een bijzonder verhaal over prehistorische nederzettingen aan het meer.",
    "support": "Verken het meer, beschermde oevers, uitzichtpunten en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Mondsee op de kaart ontdekken",
    "factLabel": "Wist je dat?",
    "fact": "Vondsten van paalwoningen gaven hun naam aan de neolithische Mondsee-cultuur; de vindplaatsen behoren sinds 2011 tot UNESCO-Werelderfgoed.",
    "imageAlt": "Mondsee en de indrukwekkende rotswand Drachenwand in het Alpenlandschap van Opper-Oostenrijk",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "distance": "ongeveer",
    "tag": "NATUURBESTEMMING",
    "storyTitle": "Een meer met landschappen en verhalen onder het wateroppervlak",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Natuur en plekken rond het meer",
    "landmarksIntro": "Meer aparte gidsen voor natuur- en cultuurplekken in de omgeving volgen geleidelijk.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
      "museum": "Museum"
    },
    "story": "De Mondsee ligt in het noordelijke Salzkammergut, dicht bij Salzburg, in een landschap waar water, rotsen en groene hellingen elkaar afwisselen. Het meer is ongeveer elf kilometer lang en aan de zuidkant rijst de markante Drachenwand op. De steile rotsen en uitdagende via ferrata behoren tot de meest indrukwekkende panorama’s van de streek. In de zomer lokken zwemmen, zeilen, suppen en boottochten; de omliggende bossen en bergen bieden wandelroutes en uitzichtpunten. Ook rustige moerasgebieden en oeverbossen zijn ecologisch waardevol. Bij de monding van de Fuschler Ache groeien zeldzame planten en bestaan kwetsbare leefgebieden voor vogels en amfibieën. Onder het water ligt een andere geschiedenis: in 1872 werden prehistorische paalwoningen ontdekt. De vondsten gaven hun naam aan de neolithische Mondsee-cultuur en hun archeologische betekenis wordt door UNESCO erkend. Mondsee verbindt zo ontspanning, Alpenlandschap en een bijzonder natuur- en cultuurverhaal."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mondsee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mondsee', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.855833, longitude: 13.350000 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mondsee', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mondsee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
