import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schladming'
const DESTINATION_ID = 'at-schladming'
const CENTER = { lat: '47.39164', lon: '13.68673', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Schladming historic alpine town: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Schladming_(1).JPG?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Schladming_(1).JPG",
  "author": "C.Stadler/Bwag",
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
    "title": "Schladming – historické horské město v Ennstalu | Europe Explorer",
    "description": "Poznejte historický Schladming: středověké hornické město, zbytky hradeb, Salzburger Tor a staré centrum pod štýrskými Alpami.",
    "kicker": "Horské město s příběhem stříbra a starých bran",
    "lead": "Schladming leží v horním údolí Ennsu a jeho historické centrum připomíná dobu, kdy město rostlo díky těžbě stříbra, obchodu a opevnění.",
    "support": "Prozkoumejte historické ulice, městské brány a památky Schladmingu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Schladming na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Listina z roku 1322 označuje Schladming už jako město; nejde však o jednoznačně doloženou listinu samotného povýšení.",
    "imageAlt": "Jižní pohled na Schladming, historické horské město ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Stříbrné doly, městské hradby a alpské dějiny",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevujte další místa v okolí i napříč Evropou.",
    "landmarksHeading": "Památky a místa Schladmingu",
    "landmarksIntro": "Samostatné průvodce významnými místy města budeme přidávat postupně",
    "story": "Schladming se rozvíjel v horním údolí Ennsu, kde okolní štýrské Tauerny poskytovaly rudu a horské cesty spojovaly důlní osady s obchodními centry. Místní název se v písemných pramenech objevuje kolem roku 1180. Ve středověku těžba stříbra přinesla městu význam i bohatství a panovníci podporovali jeho postavení na hranici mezi Štýrskem a salcburským územím. Listina z 27. července 1322 označuje Schladming jako „město“, přesto se historici zdráhají považovat ji za doklad konkrétního aktu udělení městských práv. Roku 1525 zasáhlo oblast povstání horníků a rolníků; město přišlo o privilegia a bylo vypáleno. Už roku 1530 získalo tržní svobodu a postupně se obnovilo. Staré centrum dodnes připomíná někdejší opevnění, Salzburger Tor – poslední ze tří městských bran – i historické domy spojené s hornictvím. Železnice přijela roku 1875 a proměnila město v dostupné východisko pro horské výpravy. Dnes Schladming spojuje středověkou paměť, alpskou krajinu a živou turistickou tradici.",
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
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Schladming – historische Bergstadt im Ennstal | Europe Explorer",
    "description": "Entdecken Sie Schladming: mittelalterliche Bergbaustadt, Stadtmauerreste, Salzburger Tor und historische Altstadt in den steirischen Alpen.",
    "kicker": "Alpenstadt mit Silberbergbau und alten Stadttoren",
    "lead": "Schladming liegt im oberen Ennstal. Die historische Altstadt erzählt von einer Zeit, als Silberbergbau, Handel und Befestigungen den Ort prägten.",
    "support": "Entdecken Sie historische Gassen, Stadttore und Sehenswürdigkeiten Schladmings auf der Europe-Explorer-Karte.",
    "cta": "Schladming auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Urkunde von 1322 bezeichnet Schladming bereits als Stadt, gilt aber nicht eindeutig als Nachweis einer Stadtrechtsverleihung.",
    "imageAlt": "Südwestansicht der historischen Bergstadt Schladming in der Steiermark.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "ENTDECKUNGSKARTE",
    "storyTitle": "Silberbergbau, Stadtmauern und alpine Geschichte",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in ganz Europa.",
    "landmarksHeading": "Sehenswürdigkeiten in Schladming",
    "landmarksIntro": "Eigene Guides zu wichtigen Sehenswürdigkeiten werden nach und nach ergänzt",
    "story": "Schladming entwickelte sich im oberen Ennstal, wo die steirischen Tauern Erz lieferten und Bergwege die Grubensiedlungen mit Handelsorten verbanden. Der Ortsname erscheint um 1180 erstmals in schriftlichen Quellen. Im Mittelalter brachte der Silberbergbau Wohlstand und Bedeutung; die Herrscher stärkten den Ort als Grenzpunkt zwischen der Steiermark und dem Salzburger Gebiet. Eine Urkunde vom 27. Juli 1322 bezeichnet Schladming als „Stadt“, gilt jedoch nicht eindeutig als Beleg für einen konkreten Akt der Stadtrechtsverleihung. 1525 erfasste ein Aufstand von Knappen und Bauern die Region; Schladming verlor Privilegien und wurde niedergebrannt. Bereits 1530 erhielt der Ort wieder Marktfreiheit und wurde schrittweise aufgebaut. Die Altstadt erinnert mit Resten der Befestigung, dem Salzburger Tor – dem letzten der einst drei Stadttore – und historischen Bergbauhäusern an diese Vergangenheit. 1875 kam die Eisenbahn und machte Schladming zu einem leichter erreichbaren Ausgangspunkt für Bergtouren. Heute verbindet der Ort mittelalterliches Erbe, alpine Landschaft und lebendige touristische Tradition.",
    "typeLabels": {
      "city": "Stadt",
      "landmark": "Sehenswürdigkeit",
      "region": "Region",
      "natural_place": "Naturort",
      "historic_area": "Historisches Gebiet",
      "museum": "Museum",
      "other": "Entdeckungsort"
    }
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Schladming – historic alpine town in the Enns Valley | Europe Explorer",
    "description": "Explore historic Schladming: a medieval mining town, remnants of its walls, the Salzburger Tor and an old town framed by the Styrian Alps.",
    "kicker": "An alpine town shaped by silver and medieval gates",
    "lead": "Schladming sits in the upper Enns Valley, where its historic centre recalls the era of silver mining, trade and fortified streets.",
    "support": "Explore historic lanes, town gates and Schladming landmarks on the Europe Explorer map.",
    "cta": "Explore Schladming on the map",
    "factLabel": "Did you know?",
    "fact": "A document from 1322 already calls Schladming a town, though it is not definitive proof of a formal town-charter ceremony.",
    "imageAlt": "Southwestern view of Schladming, a historic alpine town in Styria.",
    "back": "Back to the Styria guide",
    "distance": "approx.",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Silver mines, town walls and alpine history",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "landmarksHeading": "Schladming landmarks and places",
    "landmarksIntro": "Dedicated guides to the town’s notable places will be added over time",
    "story": "Schladming grew in the upper Enns Valley, where the surrounding Styrian Tauern supplied ore and mountain routes connected mining settlements with trading centres. The place-name appears in written sources around 1180. Medieval silver mining brought wealth and influence, while rulers strengthened the settlement as a border point between Styria and Salzburg territory. A document dated 27 July 1322 calls Schladming a “town”, although historians do not treat it as conclusive evidence of a formal grant of town rights. In 1525, a miners’ and peasants’ uprising reached the region; Schladming lost its privileges and was burned. By 1530 it had regained market freedoms and gradually rebuilt. The old centre still evokes its former defences, the Salzburger Tor—the last surviving of three town gates—and historic buildings linked to mining. The railway arrived in 1875, making Schladming an accessible starting point for mountain excursions. Today the town combines medieval memory, alpine scenery and a lively tourism tradition.",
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
    "region": "Estiria",
    "country": "Austria",
    "title": "Schladming – histórica ciudad alpina del valle del Enns | Europe Explorer",
    "description": "Descubre Schladming histórico: ciudad minera medieval, restos de murallas, la puerta Salzburger Tor y un casco antiguo entre los Alpes de Estiria.",
    "kicker": "Ciudad alpina marcada por la plata y sus antiguas puertas",
    "lead": "Schladming se encuentra en el alto valle del Enns. Su centro histórico recuerda la época de la minería de plata, el comercio y las fortificaciones.",
    "support": "Explora calles históricas, puertas y monumentos de Schladming en el mapa de Europe Explorer.",
    "cta": "Explorar Schladming en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "Un documento de 1322 ya llama ciudad a Schladming, aunque no demuestra de forma definitiva una concesión formal de derechos urbanos.",
    "imageAlt": "Vista suroeste de Schladming, histórica ciudad alpina de Estiria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Minas de plata, murallas y memoria alpina",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Descubre otros lugares cercanos y de toda Europa.",
    "landmarksHeading": "Monumentos y lugares de Schladming",
    "landmarksIntro": "Se añadirán progresivamente guías propias de los lugares destacados",
    "story": "Schladming creció en el alto valle del Enns, donde los Tauern de Estiria proporcionaban mineral y los caminos de montaña conectaban los asentamientos mineros con los centros comerciales. El nombre del lugar aparece en fuentes escritas hacia 1180. En la Edad Media, la minería de plata aportó riqueza e importancia, y los gobernantes reforzaron su posición fronteriza entre Estiria y el territorio de Salzburgo. Un documento del 27 de julio de 1322 ya llama a Schladming «ciudad», aunque no se considera prueba concluyente de una concesión formal de derechos urbanos. En 1525, una revuelta de mineros y campesinos llegó a la región; Schladming perdió sus privilegios y fue incendiada. En 1530 recuperó la libertad de mercado y comenzó a reconstruirse. El casco antiguo conserva vestigios de fortificaciones, la Salzburger Tor —la última de las tres antiguas puertas— y casas históricas vinculadas a la minería. El ferrocarril llegó en 1875 y convirtió el lugar en un punto de partida accesible para excursiones alpinas. Hoy combina memoria medieval, paisaje de montaña y una tradición turística activa.",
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
    "region": "Styrie",
    "country": "Autriche",
    "title": "Schladming – ville alpine historique dans la vallée de l’Enns | Europe Explorer",
    "description": "Découvrez Schladming historique : ville minière médiévale, vestiges des remparts, Salzburger Tor et vieille ville au cœur des Alpes styriennes.",
    "kicker": "Une ville alpine marquée par l’argent et ses anciennes portes",
    "lead": "Schladming se trouve dans la haute vallée de l’Enns. Son centre historique évoque l’époque de l’extraction de l’argent, du commerce et des fortifications.",
    "support": "Explorez les ruelles historiques, les portes et les sites de Schladming sur la carte Europe Explorer.",
    "cta": "Explorer Schladming sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un document de 1322 désigne déjà Schladming comme une ville, sans prouver formellement l’octroi de droits urbains.",
    "imageAlt": "Vue sud-ouest de Schladming, ville alpine historique de Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Mines d’argent, remparts et histoire alpine",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux proches et partout en Europe.",
    "landmarksHeading": "Monuments et lieux de Schladming",
    "landmarksIntro": "Des guides dédiés aux sites remarquables seront ajoutés progressivement",
    "story": "Schladming s’est développée dans la haute vallée de l’Enns, où les Tauern de Styrie fournissaient le minerai et les chemins de montagne reliaient les villages miniers aux centres commerciaux. Le nom apparaît dans les sources écrites vers 1180. Au Moyen Âge, l’extraction de l’argent apporta richesse et importance, tandis que les souverains renforçaient la position frontalière entre la Styrie et le territoire de Salzbourg. Un document du 27 juillet 1322 désigne Schladming comme une « ville », sans constituer une preuve définitive d’une concession formelle de droits urbains. En 1525, une révolte de mineurs et de paysans atteignit la région ; Schladming perdit ses privilèges et fut incendiée. Dès 1530, elle retrouva sa liberté de marché et se reconstruisit peu à peu. Le vieux centre évoque encore les anciennes défenses, la Salzburger Tor — dernière des trois portes de la ville — et les maisons historiques liées aux mines. Le chemin de fer arriva en 1875 et fit de Schladming un point de départ accessible pour les excursions en montagne. Aujourd’hui, la ville associe mémoire médiévale, paysage alpin et tradition touristique vivante.",
    "typeLabels": {
      "city": "Ville",
      "landmark": "Monument",
      "region": "Région",
      "natural_place": "Site naturel",
      "historic_area": "Zone historique",
      "museum": "Musée",
      "other": "Lieu à découvrir"
    }
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Schladming – storica città alpina nella valle dell’Enns | Europe Explorer",
    "description": "Scopri la Schladming storica: città mineraria medievale, resti delle mura, Salzburger Tor e centro antico tra le Alpi della Stiria.",
    "kicker": "Città alpina segnata dall’argento e dalle antiche porte",
    "lead": "Schladming sorge nell’alta valle dell’Enns. Il centro storico racconta l’epoca dell’estrazione dell’argento, dei commerci e delle fortificazioni.",
    "support": "Esplora vicoli storici, porte e luoghi d’interesse di Schladming sulla mappa Europe Explorer.",
    "cta": "Esplora Schladming sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Un documento del 1322 definisce già Schladming una città, ma non prova in modo definitivo una concessione formale dei diritti urbani.",
    "imageAlt": "Veduta sud-occidentale di Schladming, storica città alpina della Stiria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Miniere d’argento, mura e storia alpina",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi vicini e in tutta Europa.",
    "landmarksHeading": "Monumenti e luoghi di Schladming",
    "landmarksIntro": "Guide dedicate ai luoghi più importanti saranno aggiunte gradualmente",
    "story": "Schladming si sviluppò nell’alta valle dell’Enns, dove i Tauern stiriani offrivano minerali e i sentieri montani collegavano gli insediamenti minerari ai centri commerciali. Il nome compare nelle fonti scritte intorno al 1180. Nel Medioevo l’estrazione dell’argento portò ricchezza e prestigio, mentre i sovrani rafforzarono il luogo come punto di confine tra la Stiria e il territorio di Salisburgo. Un documento del 27 luglio 1322 chiama Schladming «città», ma non costituisce una prova definitiva di una formale concessione dei diritti urbani. Nel 1525 la rivolta di minatori e contadini raggiunse la regione; Schladming perse i privilegi e fu incendiata. Già nel 1530 riottenne la libertà di mercato e iniziò la ricostruzione. Il centro antico conserva tracce delle fortificazioni, la Salzburger Tor — ultima delle tre porte cittadine — e case storiche legate alle miniere. La ferrovia arrivò nel 1875 e rese Schladming un punto di partenza accessibile per le escursioni in montagna. Oggi la città unisce memoria medievale, paesaggio alpino e una vivace tradizione turistica.",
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
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Schladming – historische Alpenstad in het Ennsdal | Europe Explorer",
    "description": "Ontdek historisch Schladming: een middeleeuwse mijnstad, resten van stadsmuren, de Salzburger Tor en een oude kern in de Stiermarkse Alpen.",
    "kicker": "Alpenstad gevormd door zilver en oude stadspoorten",
    "lead": "Schladming ligt in het bovenste Ennsdal. De historische kern herinnert aan de tijd van zilvermijnbouw, handel en vestingwerken.",
    "support": "Verken historische straatjes, stadspoorten en bezienswaardigheden van Schladming op de Europe Explorer-kaart.",
    "cta": "Schladming op de kaart ontdekken",
    "factLabel": "Wist je dat?",
    "fact": "Een document uit 1322 noemt Schladming al een stad, maar bewijst niet definitief een formele verlening van stadsrechten.",
    "imageAlt": "Zuidwestelijk uitzicht op Schladming, een historische Alpenstad in Stiermarken.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ca.",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Zilvermijnen, stadsmuren en alpine geschiedenis",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de buurt en in heel Europa.",
    "landmarksHeading": "Bezienswaardigheden in Schladming",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken worden geleidelijk toegevoegd",
    "story": "Schladming groeide in het bovenste Ennsdal, waar de Stiermarkse Tauern ertsen leverden en bergwegen mijnnederzettingen met handelscentra verbonden. De plaatsnaam verschijnt rond 1180 in geschreven bronnen. In de middeleeuwen bracht zilvermijnbouw rijkdom en betekenis; vorsten versterkten de plaats als grenspunt tussen Stiermarken en het gebied van Salzburg. Een document van 27 juli 1322 noemt Schladming een „stad”, maar geldt niet als definitief bewijs van een formele stadsrechtverlening. In 1525 bereikte een opstand van mijnwerkers en boeren de regio; Schladming verloor zijn privileges en werd in brand gestoken. In 1530 kreeg het opnieuw marktvrijheid en werd het geleidelijk herbouwd. De oude kern herinnert met resten van de vesting, de Salzburger Tor — de laatst overgebleven van drie stadspoorten — en historische mijnbouwhuizen aan dit verleden. De spoorweg arriveerde in 1875 en maakte Schladming een toegankelijk vertrekpunt voor bergtochten. Tegenwoordig combineert de stad middeleeuwse herinneringen, alpine landschap en een levendige toeristische traditie.",
    "typeLabels": {
      "city": "Stad",
      "landmark": "Bezienswaardigheid",
      "region": "Regio",
      "natural_place": "Natuurplek",
      "historic_area": "Historisch gebied",
      "museum": "Museum",
      "other": "Te ontdekken plek"
    }
  }
}

function typeLabel(type, t) {
  return t.typeLabels?.[type] || t.typeLabels?.other || type
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Schladming</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Schladming', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.39164, longitude: 13.68673 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Schladming', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schladming</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
