import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/neusiedl-am-see'
const DESTINATION_ID = 'at-neusiedl-am-see'
const CENTER = { lat: '47.950200', lon: '16.841300', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Neusiedl_am_See,_Ausztria_-_panoramio.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Neusiedl_am_See,_Ausztria_-_panoramio.jpg',
  author: 'SamuT',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  width: 4000,
  height: 3000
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
    "title": "Neusiedl am See – zřícenina Tabor a život u Neziderského jezera | Europe Explorer",
    "description": "Objevte Neusiedl am See na severním břehu Neziderského jezera: středověkou zříceninu Tabor, Kalvarienberg, historické centrum a vinařskou krajinu.",
    "kicker": "Město mezi jezerem, vinicemi a středověkou zříceninou",
    "lead": "Na severním břehu Neziderského jezera spojuje Neusiedl am See zříceninu Tabor, vyhlídkový Kalvarienberg, vinařskou tradici a živé centrum.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, Tabor, Kalvarienberg i cestu k jezeru.",
    "cta": "Prozkoumat Neusiedl am See na mapě",
    "storyTitle": "Město pod středověkým Tabor",
    "factLabel": "Věděli jste?",
    "fact": "Zřícenina Tabor byla dlouho považována za římskou stavbu; její zdivo však ukazuje na středověký původ.",
    "imageAlt": "Středověká zřícenina Tabor na vyvýšenině nad městem Neusiedl am See.",
    "back": "Zpět na Burgenlandsko",
    "story": "Neusiedl am See se rozvíjelo na severním břehu jezera jako tržní sídlo na cestách mezi Vídní, Uhrami a vinařskou krajinou. První známá písemná zmínka pochází z roku 1209 pod jménem Sumbotheil; později se objevuje název Niusidel. Královské privilegium z roku 1517 přineslo tržní právo a roku 1926 se sídlo stalo městem. Nad historickým jádrem stojí Tabor, středověká zřícenina ze 14. nebo 15. století. Její původní úloha není jistá: mohla být obytným hradem či obrannou věží. Roku 1708 ji při kuruckém povstání opevnili, ale nakonec zničili. Dnes k jejím zdem vede krátká městská stezka s výhledem na jezero. Kalvarienberg nabízí křížovou cestu, kapli a chráněné stepní rostliny. Neusiedl tak spojuje živé centrum, vinařskou tradici a otevřenou krajinu Neziderského jezera.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Neusiedl am See",
    "landmarksIntro": "Historické centrum, vyhlídky a přírodní místa vyprávějí příběh města na břehu jezera.",
    "emptyLandmarks": "Samostatné stránky místních památek zatím nejsou publikovány.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Neusiedl am See – Tabor-Ruine, Seeufer und Weinland | Europe Explorer",
    "description": "Entdecken Sie Neusiedl am See am Nordufer des Neusiedler Sees mit der mittelalterlichen Tabor-Ruine, dem Kalvarienberg, dem Ortszentrum und den Weingärten.",
    "kicker": "Stadt zwischen See, Weingärten und mittelalterlicher Ruine",
    "lead": "Am Nordufer des Neusiedler Sees verbindet Neusiedl am See die Tabor-Ruine, den aussichtsreichen Kalvarienberg, Weintradition und ein lebendiges Zentrum.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das historische Zentrum, den Tabor, den Kalvarienberg und den Weg zum See.",
    "cta": "Neusiedl am See auf der Karte entdecken",
    "storyTitle": "Die Stadt unterhalb der Tabor-Ruine",
    "factLabel": "Schon gewusst?",
    "fact": "Die Tabor-Ruine galt lange als römisches Bauwerk; ihre Mauerstruktur weist jedoch auf einen mittelalterlichen Ursprung hin.",
    "imageAlt": "Die mittelalterliche Tabor-Ruine auf einer Anhöhe über Neusiedl am See.",
    "back": "Zurück ins Burgenland",
    "story": "Neusiedl am See entstand am Nordufer des Sees als Marktort an den Wegen zwischen Wien, Ungarn und dem Weinland des Burgenlands. Erstmals erwähnt wurde der Ort 1209 als Sumbotheil; später erscheint der Name Niusidel. 1517 verlieh ein königliches Privileg das Marktrecht, 1926 folgte die Stadterhebung. Über dem Zentrum erhebt sich die Tabor-Ruine, ein mittelalterlicher Bau aus dem 14. oder 15. Jahrhundert. Ob sie als Wohnburg oder Wehrturm diente, ist nicht geklärt. 1708 wurde sie während des Kuruzzenaufstands befestigt und schließlich zerstört. Ein kurzer Stadtweg führt heute zu den Mauern und zum Blick über den See. Der Kalvarienberg bietet Kreuzweg, Kapelle und geschützte Trockenrasenflächen. Neusiedl verbindet Stadtleben, Weintradition und die offene Landschaft des Neusiedler Sees.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie, unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Neusiedl am See",
    "landmarksIntro": "Historisches Zentrum, Aussichtspunkte und Naturorte erzählen die Geschichte der Stadt am See.",
    "emptyLandmarks": "Eigene Seiten zu lokalen Sehenswürdigkeiten sind noch nicht veröffentlicht.",
    "distance": "etwa",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neusiedl am See – Tabor ruins and life by Lake Neusiedl | Europe Explorer",
    "description": "Explore Neusiedl am See on Lake Neusiedl’s northern shore, from the medieval Tabor ruin and Kalvarienberg to the historic centre and vineyards.",
    "kicker": "A town between the lake, vineyards and a medieval ruin",
    "lead": "On Lake Neusiedl’s northern shore, the town brings together the Tabor ruin, the Kalvarienberg viewpoint, wine-growing traditions and a lively centre.",
    "support": "Explore the historic centre, Tabor, Kalvarienberg and the route towards the lakeshore on the Europe Explorer map.",
    "cta": "Explore Neusiedl am See on the map",
    "storyTitle": "The town beneath the Tabor ruin",
    "factLabel": "Did you know?",
    "fact": "The Tabor ruin was long thought to be Roman, but its masonry points to a medieval origin.",
    "imageAlt": "The medieval Tabor ruin on a rise above the town of Neusiedl am See.",
    "back": "Back to Burgenland",
    "story": "Neusiedl am See grew on Lake Neusiedl’s northern shore as a market town on routes between Vienna, Hungary and Burgenland’s vineyards. It was first recorded in 1209 as Sumbotheil; later documents use Niusidel. A royal privilege granted market rights in 1517, and town status followed in 1926. Above the historic centre stands the Tabor ruin, a medieval structure from the 14th or 15th century. Whether it served as a residence or watchtower is uncertain. It was fortified during the Kuruc uprising in 1708, then destroyed. Today a short town walk leads to its walls and lake views. Nearby Kalvarienberg has a Stations of the Cross, a chapel and protected dry grassland. Neusiedl combines town life, wine-growing traditions and the wide horizons of Lake Neusiedl.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places to discover in Neusiedl am See",
    "landmarksIntro": "The historic centre, viewpoints and natural places tell the story of this lakeside town.",
    "emptyLandmarks": "Dedicated pages for local landmarks have not yet been published.",
    "distance": "about",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neusiedl am See – ruinas de Tabor y vida junto al lago Neusiedl | Europe Explorer",
    "description": "Descubre Neusiedl am See, en la orilla norte del lago Neusiedl, con la ruina medieval de Tabor, Kalvarienberg, el centro histórico y sus viñedos.",
    "kicker": "Una ciudad entre el lago, los viñedos y una ruina medieval",
    "lead": "En la orilla norte del lago Neusiedl, la ciudad reúne la ruina de Tabor, las vistas de Kalvarienberg, la tradición vinícola y un animado centro.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, Tabor, Kalvarienberg y el camino hacia la orilla del lago.",
    "cta": "Explorar Neusiedl am See en el mapa",
    "storyTitle": "La ciudad bajo la ruina de Tabor",
    "factLabel": "¿Sabías que…?",
    "fact": "Durante mucho tiempo se creyó que la ruina de Tabor era romana, pero su mampostería apunta a un origen medieval.",
    "imageAlt": "La ruina medieval de Tabor sobre una elevación junto a Neusiedl am See.",
    "back": "Volver a Burgenland",
    "story": "Neusiedl am See creció en la orilla norte del lago como mercado en las rutas entre Viena, Hungría y los viñedos de Burgenland. La primera mención escrita data de 1209 con el nombre de Sumbotheil; más tarde aparece como Niusidel. Un privilegio real concedió el derecho de mercado en 1517 y el título de ciudad llegó en 1926. Sobre el centro histórico se alza la ruina de Tabor, una construcción medieval de los siglos XIV o XV. No se conoce con certeza su función: pudo ser residencia fortificada o torre defensiva. En 1708 fue reforzada durante la revuelta de los kuruc y después destruida. Hoy un sendero conduce a sus muros y a las vistas del lago. Kalvarienberg ofrece un vía crucis, una capilla y praderas secas protegidas. Neusiedl une vida urbana, tradición vinícola y el horizonte del lago.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares por descubrir en Neusiedl am See",
    "landmarksIntro": "El centro histórico, los miradores y los espacios naturales cuentan la historia de esta ciudad junto al lago.",
    "emptyLandmarks": "Aún no se han publicado páginas independientes de los monumentos locales.",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Neusiedl am See – ruines de Tabor et rives du lac de Neusiedl | Europe Explorer",
    "description": "Découvrez Neusiedl am See, sur la rive nord du lac, entre les ruines médiévales de Tabor, le Kalvarienberg, le centre historique et les vignobles.",
    "kicker": "Une ville entre lac, vignobles et ruines médiévales",
    "lead": "Sur la rive nord du lac de Neusiedl, la ville associe les ruines de Tabor, le belvédère du Kalvarienberg, la tradition viticole et un centre animé.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, Tabor, le Kalvarienberg et le chemin vers les rives du lac.",
    "cta": "Explorer Neusiedl am See sur la carte",
    "storyTitle": "La ville au pied des ruines de Tabor",
    "factLabel": "Le saviez-vous ?",
    "fact": "Longtemps considérées comme romaines, les ruines de Tabor présentent une maçonnerie d’origine médiévale.",
    "imageAlt": "Les ruines médiévales de Tabor sur une hauteur au-dessus de Neusiedl am See.",
    "back": "Retour au Burgenland",
    "story": "Neusiedl am See s’est développé sur la rive nord du lac comme bourg marchand, sur les routes reliant Vienne, la Hongrie et les vignobles du Burgenland. Sa première mention connue date de 1209, sous le nom de Sumbotheil ; Niusidel apparaît plus tard. Un privilège royal accorda le droit de marché en 1517, puis le statut de ville en 1926. Au-dessus du centre historique se dressent les ruines de Tabor, un édifice médiéval des XIVe ou XVe siècles. Sa fonction d’origine reste incertaine : résidence fortifiée ou tour de guet. En 1708, il fut renforcé pendant le soulèvement des Kuruc, puis détruit. Aujourd’hui, un court sentier mène à ses murs et à la vue sur le lac. Neusiedl associe vie locale, culture viticole et grands paysages lacustres.",
    "relatedHeading": "Poursuivre la découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "Lieux à découvrir à Neusiedl am See",
    "landmarksIntro": "Le centre historique, les belvédères et les espaces naturels racontent l’histoire de cette ville au bord du lac.",
    "emptyLandmarks": "Aucune page indépendante consacrée aux monuments locaux n’a encore été publiée.",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Neusiedl am See – rovine del Tabor e vita sul lago di Neusiedl | Europe Explorer",
    "description": "Scopri Neusiedl am See sulla riva nord del lago, tra le rovine medievali del Tabor, il Kalvarienberg, il centro storico e i vigneti.",
    "kicker": "Una città tra lago, vigneti e rovine medievali",
    "lead": "Sulla riva nord del lago di Neusiedl, la città unisce le rovine del Tabor, il panorama del Kalvarienberg, la tradizione vinicola e un centro vivace.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il Tabor, il Kalvarienberg e il percorso verso il lago.",
    "cta": "Esplora Neusiedl am See sulla mappa",
    "storyTitle": "La città ai piedi delle rovine del Tabor",
    "factLabel": "Lo sapevi?",
    "fact": "Le rovine del Tabor furono a lungo considerate romane, ma la muratura indica un’origine medievale.",
    "imageAlt": "Le rovine medievali del Tabor su un'altura sopra Neusiedl am See.",
    "back": "Torna al Burgenland",
    "story": "Neusiedl am See nacque sulla riva nord del lago come centro di mercato lungo le vie tra Vienna, l’Ungheria e i vigneti del Burgenland. La prima menzione scritta risale al 1209 con il nome di Sumbotheil; in seguito compare Niusidel. Un privilegio reale concesse il diritto di mercato nel 1517 e nel 1926 arrivò il titolo di città. Sopra il centro storico si trovano le rovine del Tabor, una struttura medievale del XIV o XV secolo. Non è certa la sua funzione originaria: residenza fortificata o torre di avvistamento. Nel 1708 fu fortificata durante la rivolta dei Kuruc e poi distrutta. Oggi un breve percorso conduce alle mura e alla vista sul lago. Neusiedl unisce vita cittadina, tradizione vinicola e il paesaggio aperto del lago.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.",
    "landmarksHeading": "Luoghi da scoprire a Neusiedl am See",
    "landmarksIntro": "Il centro storico, i punti panoramici e gli spazi naturali raccontano la storia della città sul lago.",
    "emptyLandmarks": "Non sono ancora state pubblicate pagine autonome dedicate ai monumenti locali.",
    "distance": "circa",
    "tag": "MAPPA DELLE SCOPERTE"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Neusiedl am See – Tabor-ruïnes en leven aan de Neusiedler See | Europe Explorer",
    "description": "Ontdek Neusiedl am See aan de noordelijke oever van het meer, met de middeleeuwse Tabor-ruïne, Kalvarienberg, het historische centrum en wijngaarden.",
    "kicker": "Een stad tussen het meer, wijngaarden en middeleeuwse ruïnes",
    "lead": "Aan de noordelijke oever van de Neusiedler See brengt de stad de Tabor-ruïne, het uitzicht vanaf de Kalvarienberg, wijntraditie en een levendig centrum samen.",
    "support": "Verken het historische centrum, de Tabor, de Kalvarienberg en de route naar de oever op de kaart van Europe Explorer.",
    "cta": "Ontdek Neusiedl am See op de kaart",
    "storyTitle": "De stad onder de ruïnes van de Tabor",
    "factLabel": "Wist je dat?",
    "fact": "De Tabor-ruïne werd lange tijd als Romeins beschouwd, maar het metselwerk wijst op een middeleeuwse oorsprong.",
    "imageAlt": "De middeleeuwse Tabor-ruïnes op een verhoging boven Neusiedl am See.",
    "back": "Terug naar Burgenland",
    "story": "Neusiedl am See groeide aan de noordelijke oever van het meer als marktplaats op de routes tussen Wenen, Hongarije en de wijngaarden van Burgenland. De eerste schriftelijke vermelding dateert uit 1209 als Sumbotheil; later verschijnt de naam Niusidel. Een koninklijk privilege verleende in 1517 marktrechten en in 1926 kreeg de plaats stadsrechten. Boven het centrum liggen de ruïnes van de Tabor, een middeleeuws bouwwerk uit de veertiende of vijftiende eeuw. De oorspronkelijke functie is onzeker: woonburcht of verdedigingstoren. In 1708 werd de Tabor tijdens de Kuruc-opstand versterkt en daarna verwoest. De Kalvarienberg biedt een kruisweg, kapel en beschermd droog grasland. Neusiedl verbindt stadsleven, wijntraditie en het weidse landschap van de Neusiedler See.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Plekken om te ontdekken in Neusiedl am See",
    "landmarksIntro": "Het historische centrum, uitzichtpunten en natuurgebieden vertellen het verhaal van deze stad aan het meer.",
    "emptyLandmarks": "Er zijn nog geen afzonderlijke pagina’s over lokale bezienswaardigheden gepubliceerd.",
    "distance": "ongeveer",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Neusiedl am See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Neusiedl am See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Neusiedl am See', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Neusiedl am See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2780" height="1612" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
