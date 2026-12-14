import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/scheibbs'
const DESTINATION_ID = 'at-scheibbs'
const CENTER = { lat: '48.005640', lon: '15.167570', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Scheibbs-altstadt.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:Scheibbs-altstadt.jpg',
  author: 'Calauer',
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
    "title": "Scheibbs – historické město na řece Erlauf v Mostviertelu | Europe Explorer",
    "description": "Objevte Scheibbs v Dolním Rakousku: gotický kostel sv. Máří Magdalény, zámek, středověké městské opevnění a příběh železářského obchodu v údolí Erlaufu.",
    "kicker": "Město, jehož příběh psala řeka, železo a kartuziáni",
    "lead": "V údolí řeky Erlauf se ukrývá Scheibbs, historické město s věžemi někdejšího opevnění, výrazným kostelem a zámkem, který připomíná dlouhé spojení s kartuziánským klášterem v Gamingu.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum Scheibbs, jeho památky i krajinu údolí Erlaufu.",
    "cta": "Prozkoumat Scheibbs na mapě",
    "storyTitle": "Město, které vyrostlo z obchodu se železem",
    "story": "Scheibbs leží v údolí řeky Erlauf na severním okraji Alp. Jeho počátky se spojují s rokem 1120, kdy zde hrabata z Peilsteinu budovala správní centrum a řemeslnou osadu; první písemná zmínka o názvu Scheibbs pochází z roku 1160. Po nástupu Babenberků se sídlo stalo zeměpanským trhem a od roku 1338 sloužilo jako správní centrum rozsáhlého panství kartuziánského kláštera v Gamingu. Město těžilo z polohy na obchodních cestách, po nichž se přepravovalo železo z oblasti Erzbergu i zásoby pro hornické a hutnické osady. Roku 1371 je Scheibbs v listinách označován jako město. Jeho historické jádro dodnes připomíná někdejší hradby, Pulverturm, renesančně přestavěný zámek a pozdně gotický kostel svaté Máří Magdalény, přezdívaný „dóm údolí Erlaufu“. V 19. století zde působil průmyslník Andreas Töpper a roku 1886 získalo město elektrické pouliční osvětlení, uváděné jako první v rakousko-uherské monarchii. Scheibbs tak propojuje středověký obchod, církevní dědictví a průmyslovou modernizaci.",
    "factLabel": "Věděli jste?",
    "fact": "Městská kronika uvádí, že Scheibbs zavedl roku 1886 elektrické pouliční osvětlení, považované za první v rakousko-uherské monarchii.",
    "imageAlt": "Panoramatický pohled na historické centrum Scheibbs s kostelem svaté Máří Magdalény a zámkem",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Scheibbs",
    "landmarksIntro": "Samostatné průvodce významnými místy Scheibbs budeme přidávat postupně.",
    "emptyLandmarks": "Samostatné stránky památek Scheibbs zatím připravujeme.",
    "distance": "přibližně",
    "back": "Zpět na Dolní Rakousko",
    "tag": "MAPA OBJEVŮ",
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
    "title": "Scheibbs – historische Stadt an der Erlauf im Mostviertel | Europe Explorer",
    "description": "Entdecken Sie Scheibbs in Niederösterreich: die spätgotische Stadtpfarrkirche, Schloss Scheibbs, Reste der Stadtbefestigung und die Geschichte des Eisenhandels im Erlauftal.",
    "kicker": "Eine Stadt, geprägt von Fluss, Eisenhandel und Kartäusern",
    "lead": "Im Erlauftal liegt Scheibbs, eine historische Stadt mit Resten der alten Befestigung, einer markanten Pfarrkirche und einem Schloss, das an die lange Verbindung mit der Kartause Gaming erinnert.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Altstadt von Scheibbs, ihre Sehenswürdigkeiten und das Erlauftal.",
    "cta": "Scheibbs auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die vom Eisenhandel geprägt wurde",
    "story": "Scheibbs liegt im Tal der Erlauf am nördlichen Rand der Alpen. Die Anfänge des Ortes werden mit dem Jahr 1120 verbunden, als die Grafen von Peilstein hier ein Verwaltungszentrum und eine Handwerkersiedlung anlegten. 1160 erscheint der Name Scheibbs erstmals in einer Urkunde. Unter den Babenbergern wurde der Ort landesfürstlicher Markt; ab 1338 diente er als Verwaltungszentrum der umfangreichen Besitzungen der Kartause Gaming. Seine Lage an den Handelswegen machte Scheibbs zu einem wichtigen Umschlagplatz für Eisen aus der Region um den Erzberg und für Lebensmittel, die Bergbau- und Hüttenorte versorgten. 1371 wird Scheibbs in einer Urkunde als Stadt bezeichnet. Im historischen Zentrum erinnern Reste der Stadtmauer, der Pulverturm, das zum Schloss ausgebaute Verwaltungsgebäude und die spätgotische Pfarrkirche St. Maria Magdalena an diese Zeit. Die Kirche wird wegen ihrer Größe auch „Dom des Erlauftals“ genannt. Im 19. Jahrhundert prägte der Industrielle Andreas Töpper die Region. 1886 erhielt Scheibbs eine elektrische Straßenbeleuchtung, die laut Stadtchronik als erste in der österreichisch-ungarischen Monarchie galt. So verbindet die Stadt mittelalterlichen Handel, klösterliches Erbe und frühen technischen Fortschritt.",
    "factLabel": "Schon gewusst?",
    "fact": "Laut Stadtchronik erhielt Scheibbs 1886 eine elektrische Straßenbeleuchtung, die als erste in der österreichisch-ungarischen Monarchie galt.",
    "imageAlt": "Panoramablick auf die Altstadt von Scheibbs mit Stadtpfarrkirche und Schloss",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung – unabhängig von Regional- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Scheibbs",
    "landmarksIntro": "Eigene Guides zu bedeutenden Sehenswürdigkeiten der Stadt werden schrittweise ergänzt.",
    "emptyLandmarks": "Eigene Seiten zu den Sehenswürdigkeiten von Scheibbs sind in Vorbereitung.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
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
    "title": "Scheibbs – a historic town on the Erlauf in the Mostviertel | Europe Explorer",
    "description": "Discover Scheibbs in Lower Austria: its late-Gothic parish church, historic castle, surviving town fortifications and the story of iron trade in the Erlauf Valley.",
    "kicker": "A town shaped by the river, iron and the Carthusian order",
    "lead": "In the Erlauf Valley, Scheibbs brings together traces of medieval fortifications, a striking parish church and a castle that recalls its long ties with the Carthusian monastery at Gaming.",
    "support": "Explore Scheibbs’ historic centre, landmarks and the Erlauf Valley on the Europe Explorer map.",
    "cta": "Explore Scheibbs on the map",
    "storyTitle": "A town built around the iron trade",
    "story": "Scheibbs lies in the Erlauf Valley on the northern edge of the Alps. Its origins are associated with 1120, when the Counts of Peilstein established an administrative centre and a settlement of craftsmen here; the name Scheibbs first appears in a document in 1160. Under the Babenbergs, the settlement became a market under princely control. From 1338 it served as the administrative centre for the extensive estates of the Carthusian monastery at Gaming. Its position on regional trade routes made Scheibbs an important place for moving iron from the Erzberg area and supplying mining and smelting communities with provisions. A document describes Scheibbs as a town in 1371. The historic centre still preserves reminders of its former defences, including the Pulverturm, while the castle reflects its former administrative role. The late-Gothic parish church of St Mary Magdalene, often called the “Cathedral of the Erlauf Valley”, dominates the old town. In the nineteenth century, industrialist Andreas Töpper helped shape the local economy. In 1886 Scheibbs introduced electric street lighting, described in the town chronicle as the first in the Austro-Hungarian Monarchy. The town’s story therefore links medieval commerce, monastic influence and early industrial modernisation.",
    "factLabel": "Did you know?",
    "fact": "Scheibbs’ municipal chronicle records electric street lighting in 1886 and describes it as the first in the Austro-Hungarian Monarchy.",
    "imageAlt": "Panoramic view of Scheibbs’ historic centre, parish church and castle",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Landmarks and places in Scheibbs",
    "landmarksIntro": "Dedicated guides to significant places in Scheibbs will be added gradually.",
    "emptyLandmarks": "Standalone landmark pages for Scheibbs are being prepared.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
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
    "title": "Scheibbs – ciudad histórica junto al Erlauf en Mostviertel | Europe Explorer",
    "description": "Descubre Scheibbs, en Baja Austria: su iglesia parroquial gótica, el castillo histórico, los restos de las antiguas murallas y la historia del comercio del hierro en el valle del Erlauf.",
    "kicker": "Una ciudad marcada por el río, el hierro y los cartujos",
    "lead": "En el valle del Erlauf, Scheibbs conserva huellas de sus antiguas defensas, una iglesia parroquial monumental y un castillo ligado durante siglos a la cartuja de Gaming.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Scheibbs, sus monumentos y el valle del Erlauf.",
    "cta": "Explorar Scheibbs en el mapa",
    "storyTitle": "Una ciudad forjada por el comercio del hierro",
    "story": "Scheibbs se encuentra en el valle del Erlauf, en el borde septentrional de los Alpes. Sus orígenes se relacionan con 1120, cuando los condes de Peilstein establecieron aquí un centro administrativo y un asentamiento de artesanos; el nombre Scheibbs aparece por primera vez en un documento de 1160. Bajo los Babenberg, el lugar se convirtió en mercado bajo autoridad principesca y, desde 1338, fue centro administrativo de las extensas propiedades de la cartuja de Gaming. Su posición en las rutas comerciales favoreció el transporte del hierro de la región del Erzberg y el abastecimiento de las comunidades mineras y metalúrgicas. Un documento ya la denomina ciudad en 1371. El casco antiguo conserva vestigios de sus antiguas defensas, entre ellos la torre Pulverturm, además del castillo que fue sede administrativa. La iglesia tardogótica de Santa María Magdalena, conocida como la «catedral del valle del Erlauf», domina el conjunto histórico. En el siglo XIX, el industrial Andreas Töpper impulsó la economía local. En 1886 Scheibbs instaló alumbrado público eléctrico, que la crónica municipal considera el primero de la monarquía austrohúngara. Su historia reúne comercio medieval, herencia monástica y modernización industrial.",
    "factLabel": "¿Sabías que…?",
    "fact": "La crónica municipal señala que Scheibbs instaló alumbrado eléctrico en 1886 y lo considera el primero de la monarquía austrohúngara.",
    "imageAlt": "Vista panorámica del centro histórico de Scheibbs, con la iglesia y el castillo",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin importar las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares de interés de Scheibbs",
    "landmarksIntro": "Las guías dedicadas a los principales lugares de Scheibbs se incorporarán gradualmente.",
    "emptyLandmarks": "Las páginas independientes de monumentos de Scheibbs están en preparación.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTOS",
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
    "title": "Scheibbs – ville historique de la vallée de l’Erlauf | Europe Explorer",
    "description": "Découvrez Scheibbs en Basse-Autriche : son église paroissiale gothique, son château, les vestiges des fortifications et l’histoire du commerce du fer dans la vallée de l’Erlauf.",
    "kicker": "Une ville façonnée par la rivière, le fer et les chartreux",
    "lead": "Dans la vallée de l’Erlauf, Scheibbs réunit des traces de ses anciennes fortifications, une église paroissiale remarquable et un château lié depuis longtemps à la chartreuse de Gaming.",
    "support": "Explorez le centre historique de Scheibbs, ses monuments et la vallée de l’Erlauf sur la carte Europe Explorer.",
    "cta": "Explorer Scheibbs sur la carte",
    "storyTitle": "Une ville façonnée par le commerce du fer",
    "story": "Scheibbs se situe dans la vallée de l’Erlauf, à la lisière nord des Alpes. Ses origines sont associées à l’année 1120, lorsque les comtes de Peilstein y établirent un centre administratif et un habitat d’artisans. Le nom de Scheibbs apparaît pour la première fois dans un document en 1160. Sous les Babenberg, le lieu devint un marché relevant du pouvoir princier ; à partir de 1338, il servit de centre administratif aux vastes domaines de la chartreuse de Gaming. Sa position sur les routes commerciales favorisa le transport du fer de la région de l’Erzberg et l’approvisionnement des communautés minières et métallurgiques. Un document qualifie Scheibbs de ville en 1371. Le centre ancien conserve des traces de ses défenses, notamment la tour Pulverturm, ainsi qu’un château qui rappelle son ancien rôle administratif. L’église gothique tardive Sainte-Marie-Madeleine, surnommée la « cathédrale de la vallée de l’Erlauf », domine le paysage urbain. Au XIXe siècle, l’industriel Andreas Töpper marqua l’économie locale. En 1886, Scheibbs installa un éclairage public électrique, présenté par la chronique municipale comme le premier de la monarchie austro-hongroise. Son histoire associe commerce médiéval, héritage monastique et modernisation industrielle.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La chronique municipale indique que Scheibbs inaugura un éclairage public électrique en 1886, présenté comme le premier de la monarchie austro-hongroise.",
    "imageAlt": "Vue panoramique du centre historique de Scheibbs, de son église et de son château",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux et monuments de Scheibbs",
    "landmarksIntro": "Des guides consacrés aux principaux lieux de Scheibbs seront ajoutés progressivement.",
    "emptyLandmarks": "Les pages indépendantes des monuments de Scheibbs sont en préparation.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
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
    "title": "Scheibbs – città storica nella valle dell’Erlauf | Europe Explorer",
    "description": "Scopri Scheibbs, in Bassa Austria: la chiesa parrocchiale tardogotica, il castello, le tracce delle antiche fortificazioni e la storia del commercio del ferro nella valle dell’Erlauf.",
    "kicker": "Una città plasmata dal fiume, dal ferro e dai certosini",
    "lead": "Nella valle dell’Erlauf, Scheibbs conserva tracce delle antiche fortificazioni, una notevole chiesa parrocchiale e un castello legato per secoli alla certosa di Gaming.",
    "support": "Sulla mappa Europe Explorer puoi esplorare il centro storico di Scheibbs, i suoi monumenti e la valle dell’Erlauf.",
    "cta": "Esplora Scheibbs sulla mappa",
    "storyTitle": "Una città cresciuta con il commercio del ferro",
    "story": "Scheibbs sorge nella valle dell’Erlauf, sul margine settentrionale delle Alpi. Le sue origini sono legate al 1120, quando i conti di Peilstein fondarono qui un centro amministrativo e un insediamento di artigiani; il nome Scheibbs compare per la prima volta in un documento del 1160. Sotto i Babenberg il luogo divenne un mercato di proprietà principesca e, dal 1338, fu il centro amministrativo dei vasti possedimenti della certosa di Gaming. La posizione lungo le vie commerciali favorì il trasporto del ferro dalla zona dell’Erzberg e il rifornimento delle comunità minerarie e metallurgiche. Un documento definisce Scheibbs città nel 1371. Il centro storico conserva tracce delle antiche difese, tra cui la torre Pulverturm, e il castello che ricorda il suo ruolo amministrativo. La chiesa tardogotica di Santa Maria Maddalena, chiamata anche «duomo della valle dell’Erlauf», domina il profilo urbano. Nell’Ottocento l’industriale Andreas Töpper contribuì allo sviluppo economico locale. Nel 1886 Scheibbs introdusse l’illuminazione elettrica stradale, descritta dalla cronaca comunale come la prima della monarchia austro-ungarica. La città unisce così commercio medievale, eredità monastica e modernizzazione industriale.",
    "factLabel": "Lo sapevi?",
    "fact": "La cronaca comunale ricorda che Scheibbs introdusse l’illuminazione elettrica stradale nel 1886, considerata la prima della monarchia austro-ungarica.",
    "imageAlt": "Veduta panoramica del centro storico di Scheibbs con la chiesa e il castello",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali o nazionali.",
    "landmarksHeading": "Luoghi e monumenti di Scheibbs",
    "landmarksIntro": "Le guide dedicati ai luoghi più importanti di Scheibbs saranno aggiunti gradualmente.",
    "emptyLandmarks": "Le pagine autonome sui monumenti di Scheibbs sono in preparazione.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DELLE SCOPERTE",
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
    "title": "Scheibbs – historische stad aan de Erlauf in het Mostviertel | Europe Explorer",
    "description": "Ontdek Scheibbs in Neder-Oostenrijk: de laatgotische parochiekerk, het historische kasteel, resten van de stadsmuren en de geschiedenis van de ijzerhandel in het Erlauftal.",
    "kicker": "Een stad gevormd door de rivier, ijzerhandel en kartuizers",
    "lead": "In het Erlauftal brengt Scheibbs sporen van middeleeuwse verdedigingswerken samen met een markante parochiekerk en een kasteel dat herinnert aan de band met het kartuizerklooster Gaming.",
    "support": "Ontdek op de kaart van Europe Explorer het historische centrum van Scheibbs, de bezienswaardigheden en het Erlauftal.",
    "cta": "Ontdek Scheibbs op de kaart",
    "storyTitle": "Een stad die groot werd door de ijzerhandel",
    "story": "Scheibbs ligt in het Erlauftal aan de noordrand van de Alpen. De oorsprong van de plaats wordt verbonden met 1120, toen de graven van Peilstein hier een bestuurscentrum en een nederzetting van ambachtslieden stichtten. De naam Scheibbs verschijnt voor het eerst in een oorkonde uit 1160. Onder de Babenbergers werd de plaats een landsheerlijke markt; vanaf 1338 fungeerde zij als bestuurscentrum voor de uitgestrekte bezittingen van het kartuizerklooster Gaming. Door de ligging aan handelsroutes werd Scheibbs belangrijk voor het vervoer van ijzer uit de streek rond de Erzberg en voor de bevoorrading van mijnbouw- en smeltdorpen. In een oorkonde uit 1371 wordt Scheibbs als stad aangeduid. In het historische centrum herinneren resten van de verdedigingswerken, de Pulverturm en het tot kasteel uitgebouwde bestuursgebouw aan dat verleden. De laatgotische parochiekerk van Maria Magdalena, ook wel de ‘dom van het Erlauftal’ genoemd, bepaalt het stadsbeeld. In de negentiende eeuw gaf industrieel Andreas Töpper de regio mede vorm. In 1886 kreeg Scheibbs elektrische straatverlichting, die volgens de stadskroniek de eerste in de Oostenrijks-Hongaarse monarchie was. Zo komen middeleeuwse handel, kloosterlijk erfgoed en technische vernieuwing samen.",
    "factLabel": "Wist je dat?",
    "fact": "Volgens de stadskroniek kreeg Scheibbs in 1886 elektrische straatverlichting, die als de eerste in de Oostenrijks-Hongaarse monarchie gold.",
    "imageAlt": "Panoramisch uitzicht op het historische centrum van Scheibbs met kerk en kasteel",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen op basis van hemelsbrede afstand, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Bezienswaardigheden in Scheibbs",
    "landmarksIntro": "Speciale gidsen voor belangrijke plekken in Scheibbs worden geleidelijk toegevoegd.",
    "emptyLandmarks": "Afzonderlijke pagina’s over bezienswaardigheden in Scheibbs zijn in voorbereiding.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Scheibbs</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Scheibbs', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Scheibbs', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Scheibbs</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3456" height="2304" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
