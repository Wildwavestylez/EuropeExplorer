import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/mattersburg'
const DESTINATION_ID = 'at-mattersburg'
const CENTER = { lat: '47.739753', lon: '16.404618', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mattersburg_-_Talviadukt_der_Mattersburger_Bahn_%2802%29.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Mattersburg_-_Talviadukt_der_Mattersburger_Bahn_%2802%29.jpg',
  author: 'Steindy',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 3000,
  height: 2000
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
    "title": "Mattersburg – železniční viadukt a příběhy historického města Burgenlandska | Europe Explorer",
    "description": "Poznejte Mattersburg, město s 250 metrů dlouhým železničním viaduktem z roku 1847, gotickým kostelem sv. Martina a vrstevnatou historií Burgenlandska.",
    "kicker": "Město, jehož podobu utvářela železnice",
    "lead": "Mattersburg vyrostl v údolí Wulky na starých cestách mezi Vídeňskou pánví a Burgenlandem. Jeho nejvýraznější dominantou je monumentální železniční viadukt, který už od 19. století spojuje technické dědictví s každodenním životem města.",
    "support": "Na mapě Europe Exploreru objevíte viadukt, historické centrum, kostel sv. Martina i místa spojená s židovskou historií města.",
    "cta": "Prozkoumat Mattersburg na mapě",
    "storyTitle": "Od Villa Martini k městu pod železničním viaduktem",
    "factLabel": "Věděli jste?",
    "fact": "Mattersburger Bahn překonává údolí Wulky po viaduktu dlouhém přibližně 250 metrů, který tvoří dvacet pilířů.",
    "imageAlt": "Železniční viadukt Mattersburger Bahn, charakteristická technická dominanta Mattersburgu.",
    "back": "Zpět na Burgenlandsko",
    "story": "Mattersburg se poprvé připomíná roku 1202 jako Villa Martini, pojmenovaná patrně podle svatého Martina. Ve středověku zde působili páni z Mattersdorfu a roku 1354 získalo sídlo právo pořádat jarmarky. Zásadní proměnu přinesla železnice: trať z Vídeňského Nového Města směrem k Šoproni byla otevřena roku 1847 a údolí Wulky překlenul viadukt, který se stal symbolem města. Dvacet pilířů nese přibližně 250 metrů dlouhou stavbu. Historické jádro připomíná také gotický kostel svatého Martina, poprvé doložený roku 1390. Mattersburg měl po staletí významnou židovskou obec; její příběh zahrnuje rozkvět, nucené odchody i vyhnání a vyvlastnění za nacistické vlády. Roku 1926 získal Mattersburg status města. Dnes se zde potkává průmyslové dědictví, místní kultura a krajina pod výběžky Rosalie.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Mattersburgu",
    "landmarksIntro": "Historické centrum, sakrální památky a železniční dědictví vyprávějí příběh města.",
    "emptyLandmarks": "Samostatné stránky místních památek zatím nejsou publikovány.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Mattersburg – Eisenbahnviadukt und Geschichte einer Burgenländer Stadt | Europe Explorer",
    "description": "Entdecken Sie Mattersburg mit dem 250 Meter langen Eisenbahnviadukt von 1847, der gotischen Stadtpfarrkirche St. Martin und seiner vielschichtigen Geschichte.",
    "kicker": "Eine Stadt, deren Gesicht die Eisenbahn prägte",
    "lead": "Mattersburg liegt im Wulkatal an alten Wegen zwischen dem Wiener Becken und dem Burgenland. Sein markantestes Wahrzeichen ist das große Eisenbahnviadukt, das technisches Erbe und Stadtleben seit dem 19. Jahrhundert verbindet.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie das Viadukt, die Altstadt, die Stadtpfarrkirche St. Martin und Orte der jüdischen Stadtgeschichte.",
    "cta": "Mattersburg auf der Karte entdecken",
    "storyTitle": "Von Villa Martini zur Stadt am Eisenbahnviadukt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mattersburger Bahn überquert das Wulkatal auf einem rund 250 Meter langen Viadukt mit zwanzig Pfeilern.",
    "imageAlt": "Das Eisenbahnviadukt der Mattersburger Bahn, das markante technische Wahrzeichen von Mattersburg.",
    "back": "Zurück ins Burgenland",
    "story": "Mattersburg wurde 1202 erstmals als Villa Martini erwähnt, vermutlich benannt nach dem heiligen Martin. Im Mittelalter herrschten hier die Herren von Mattersdorf; 1354 erhielt der Ort das Recht, Jahrmärkte abzuhalten. Einen tiefgreifenden Wandel brachte die Eisenbahn: 1847 wurde die Strecke von Wiener Neustadt in Richtung Ödenburg eröffnet. Das Wulkatal überspannt seither ein Viadukt, das zum Wahrzeichen der Stadt wurde. Zwanzig Pfeiler tragen das rund 250 Meter lange Bauwerk. Im historischen Zentrum erinnert auch die gotische Stadtpfarrkirche zum heiligen Martin an ältere Zeiten; sie ist 1390 erstmals belegt. Über Jahrhunderte bestand in Mattersburg eine bedeutende jüdische Gemeinde. Ihre Geschichte umfasst kulturelle Blüte, Vertreibung und Enteignung während der NS-Herrschaft. Am 2. Juli 1926 wurde Mattersburg zur Stadt erhoben. Heute treffen hier Industriegeschichte, lokales Kulturleben und die Landschaft am Fuß der Rosalia aufeinander.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Reiseziele nach Luftlinie – unabhängig von Regions- und Staatsgrenzen.",
    "landmarksHeading": "Sehenswürdigkeiten in Mattersburg",
    "landmarksIntro": "Altstadt, Sakralbauten und Eisenbahnerbe erzählen die Geschichte der Stadt.",
    "emptyLandmarks": "Eigene Seiten zu lokalen Sehenswürdigkeiten sind noch nicht veröffentlicht.",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mattersburg – railway viaduct and the layered history of Burgenland | Europe Explorer",
    "description": "Discover Mattersburg, its 250-metre railway viaduct completed in 1847, Gothic parish church of St Martin and layered Burgenland history.",
    "kicker": "A town shaped by the railway",
    "lead": "Mattersburg grew in the Wulka valley along historic routes between the Vienna Basin and Burgenland. Its defining landmark is a monumental railway viaduct, linking the town’s industrial heritage with everyday life since the nineteenth century.",
    "support": "Explore the viaduct, historic centre, St Martin’s Church and places connected with the town’s Jewish history on the Europe Explorer map.",
    "cta": "Explore Mattersburg on the map",
    "storyTitle": "From Villa Martini to the town beneath the railway viaduct",
    "factLabel": "Did you know?",
    "fact": "The Mattersburg railway crosses the Wulka valley on a viaduct about 250 metres long, supported by twenty pillars.",
    "imageAlt": "The Mattersburg railway viaduct, the town’s distinctive engineering landmark.",
    "back": "Back to Burgenland",
    "story": "Mattersburg appears in written records in 1202 as Villa Martini, probably named after Saint Martin. In the Middle Ages the Lords of Mattersdorf held sway here, and in 1354 the settlement received the right to hold annual markets. The railway brought a decisive change: the line from Wiener Neustadt towards Sopron opened in 1847, crossing the Wulka valley on a viaduct that became the town’s best-known landmark. Twenty pillars support the structure, which stretches for about 250 metres. The historic centre also preserves the Gothic parish church of St Martin, first recorded in 1390. For centuries Mattersburg was home to an important Jewish community. Its story includes cultural life and achievement, but also expulsion and expropriation under Nazi rule. On 2 July 1926 Mattersburg was granted town status. Today, industrial heritage, local culture and the foothills of the Rosalia range meet in this Burgenland town.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of regional or national borders.",
    "landmarksHeading": "Places to discover in Mattersburg",
    "landmarksIntro": "The historic centre, churches and railway heritage tell the story of the town.",
    "emptyLandmarks": "Dedicated pages for local landmarks have not yet been published.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mattersburg – viaducto ferroviario e historia de una ciudad de Burgenland | Europe Explorer",
    "description": "Descubre Mattersburg, su viaducto ferroviario de 250 metros construido en 1847, la iglesia gótica de San Martín y su historia.",
    "kicker": "Una ciudad marcada por el ferrocarril",
    "lead": "Mattersburg creció en el valle del Wulka, junto a antiguas rutas entre la cuenca de Viena y Burgenland. Su gran símbolo es un monumental viaducto ferroviario que, desde el siglo XIX, une el patrimonio técnico con la vida cotidiana de la ciudad.",
    "support": "Explora en el mapa de Europe Explorer el viaducto, el centro histórico, la iglesia de San Martín y los lugares vinculados a la historia judía local.",
    "cta": "Explorar Mattersburg en el mapa",
    "storyTitle": "De Villa Martini a la ciudad bajo el viaducto ferroviario",
    "factLabel": "¿Sabías que…?",
    "fact": "La línea ferroviaria de Mattersburg cruza el valle del Wulka por un viaducto de unos 250 metros sostenido por veinte pilares.",
    "imageAlt": "Viaducto ferroviario de Mattersburg, emblema de ingeniería y símbolo de la ciudad.",
    "back": "Volver a Burgenland",
    "story": "Mattersburg aparece por primera vez en documentos de 1202 con el nombre de Villa Martini, probablemente en referencia a san Martín. En la Edad Media fue dominio de los señores de Mattersdorf y en 1354 obtuvo el derecho a celebrar mercados anuales. El ferrocarril transformó la localidad: la línea desde Wiener Neustadt hacia Sopron se inauguró en 1847 y atravesó el valle del Wulka mediante un viaducto que se convirtió en el emblema de la ciudad. Veinte pilares sostienen esta obra de unos 250 metros. En el casco histórico destaca también la iglesia gótica de San Martín, documentada por primera vez en 1390. Durante siglos Mattersburg albergó una importante comunidad judía. Su historia incluye una intensa vida cultural, pero también expulsiones y expropiaciones bajo el régimen nazi. El 2 de julio de 1926 obtuvo oficialmente el rango de ciudad. Hoy conviven aquí el legado industrial, la cultura local y los paisajes de las estribaciones de Rosalia.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.",
    "landmarksHeading": "Lugares que descubrir en Mattersburg",
    "landmarksIntro": "El centro histórico, las iglesias y el patrimonio ferroviario cuentan la historia de la ciudad.",
    "emptyLandmarks": "Todavía no se han publicado páginas independientes de los monumentos locales.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Mattersburg – viaduc ferroviaire et histoire du Burgenland | Europe Explorer",
    "description": "Découvrez Mattersburg, son viaduc ferroviaire de 250 mètres achevé en 1847, son église gothique Saint-Martin et son histoire.",
    "kicker": "Une ville façonnée par le chemin de fer",
    "lead": "Mattersburg s’est développée dans la vallée de la Wulka, sur d’anciennes routes entre le bassin de Vienne et le Burgenland. Son emblème est un imposant viaduc ferroviaire qui relie depuis le XIXe siècle patrimoine technique et vie urbaine.",
    "support": "Explorez sur la carte Europe Explorer le viaduc, le centre historique, l’église Saint-Martin et les lieux liés à l’histoire juive de la ville.",
    "cta": "Explorer Mattersburg sur la carte",
    "storyTitle": "De Villa Martini à la ville du viaduc ferroviaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ligne ferroviaire de Mattersburg franchit la vallée de la Wulka sur un viaduc d’environ 250 mètres reposant sur vingt piliers.",
    "imageAlt": "Le viaduc ferroviaire de Mattersburg, ouvrage emblématique de la ville.",
    "back": "Retour au Burgenland",
    "story": "Mattersburg est mentionnée pour la première fois en 1202 sous le nom de Villa Martini, probablement en référence à saint Martin. Au Moyen Âge, les seigneurs de Mattersdorf y établirent leur domaine et, en 1354, le bourg obtint le droit d’organiser des foires annuelles. Le chemin de fer transforma profondément la localité : la ligne venant de Wiener Neustadt en direction de Sopron fut inaugurée en 1847. Un viaduc franchit alors la vallée de la Wulka et devint le symbole de la ville. Vingt piliers soutiennent cet ouvrage d’environ 250 mètres. Le centre historique conserve aussi l’église gothique Saint-Martin, attestée dès 1390. Mattersburg abrita pendant des siècles une importante communauté juive. Son histoire témoigne d’une vie culturelle riche, mais aussi des expulsions et spoliations sous le régime nazi. Le 2 juillet 1926, la localité accéda au rang de ville. Aujourd’hui, patrimoine industriel, culture locale et paysages des contreforts de la Rosalia se rencontrent ici.",
    "relatedHeading": "Poursuivez votre découverte de l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.",
    "landmarksHeading": "À découvrir à Mattersburg",
    "landmarksIntro": "Le centre historique, les églises et le patrimoine ferroviaire racontent l’histoire de la ville.",
    "emptyLandmarks": "Les pages consacrées aux monuments locaux ne sont pas encore publiées.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Mattersburg – viadotto ferroviario e storia del Burgenland | Europe Explorer",
    "description": "Scopri Mattersburg, il suo viadotto ferroviario di 250 metri completato nel 1847, la chiesa gotica di San Martino e la sua storia.",
    "kicker": "Una città plasmata dalla ferrovia",
    "lead": "Mattersburg è cresciuta nella valle della Wulka, lungo antiche vie tra il bacino di Vienna e il Burgenland. Il suo simbolo è un imponente viadotto ferroviario che dal XIX secolo unisce patrimonio tecnico e vita quotidiana.",
    "support": "Esplora sulla mappa di Europe Explorer il viadotto, il centro storico, la chiesa di San Martino e i luoghi legati alla storia ebraica della città.",
    "cta": "Esplora Mattersburg sulla mappa",
    "storyTitle": "Da Villa Martini alla città del viadotto ferroviario",
    "factLabel": "Lo sapevi?",
    "fact": "La ferrovia di Mattersburg attraversa la valle della Wulka su un viadotto lungo circa 250 metri e sostenuto da venti pilastri.",
    "imageAlt": "Il viadotto ferroviario di Mattersburg, simbolo ingegneristico della città.",
    "back": "Torna al Burgenland",
    "story": "Mattersburg è citata per la prima volta nel 1202 come Villa Martini, probabilmente in riferimento a san Martino. Nel Medioevo fu dominio dei signori di Mattersdorf e nel 1354 ottenne il diritto di tenere fiere annuali. La ferrovia cambiò profondamente il centro: la linea da Wiener Neustadt in direzione di Sopron fu inaugurata nel 1847 e attraversò la valle della Wulka con un viadotto divenuto il simbolo della città. Venti pilastri sostengono la struttura, lunga circa 250 metri. Nel centro storico si trova anche la chiesa gotica di San Martino, documentata per la prima volta nel 1390. Per secoli Mattersburg ospitò un’importante comunità ebraica. La sua storia comprende una vivace vita culturale, ma anche espulsioni e confische durante il regime nazista. Il 2 luglio 1926 ottenne ufficialmente il titolo di città. Oggi il patrimonio industriale, la cultura locale e i paesaggi ai piedi della Rosalia si incontrano in questo centro del Burgenland.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza limiti di confine regionali o nazionali.",
    "landmarksHeading": "Luoghi da scoprire a Mattersburg",
    "landmarksIntro": "Il centro storico, le chiese e il patrimonio ferroviario raccontano la storia della città.",
    "emptyLandmarks": "Le pagine dedicate ai monumenti locali non sono ancora pubblicate.",
    "distance": "ca.",
    "tag": "MAPPA DELLA SCOPERTA"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Mattersburg – spoorwegviaduct en de geschiedenis van Burgenland | Europe Explorer",
    "description": "Ontdek Mattersburg met het 250 meter lange spoorwegviaduct uit 1847, de gotische Sint-Martinuskerk en de gelaagde stadsgeschiedenis.",
    "kicker": "Een stad gevormd door de spoorweg",
    "lead": "Mattersburg groeide in het Wulkadal langs oude routes tussen het Weense Bekken en Burgenland. Het opvallendste herkenningspunt is het monumentale spoorwegviaduct, dat sinds de negentiende eeuw technisch erfgoed met het dagelijks stadsleven verbindt.",
    "support": "Ontdek het viaduct, het historische centrum, de Sint-Martinuskerk en plekken die herinneren aan de Joodse geschiedenis op de kaart van Europe Explorer.",
    "cta": "Ontdek Mattersburg op de kaart",
    "storyTitle": "Van Villa Martini tot de stad bij het spoorwegviaduct",
    "factLabel": "Wist je dat?",
    "fact": "De spoorlijn van Mattersburg steekt het Wulkadal over via een viaduct van ongeveer 250 meter op twintig pijlers.",
    "imageAlt": "Het spoorwegviaduct van Mattersburg, het markante technische herkenningspunt van de stad.",
    "back": "Terug naar Burgenland",
    "story": "Mattersburg wordt in 1202 voor het eerst vermeld als Villa Martini, waarschijnlijk genoemd naar Sint-Martinus. In de middeleeuwen heersten hier de heren van Mattersdorf; in 1354 kreeg de plaats het recht om jaarmarkten te houden. De spoorweg bracht een grote verandering: de lijn vanuit Wiener Neustadt richting Sopron werd in 1847 geopend. Sindsdien overspant een viaduct het Wulkadal; het werd het bekendste symbool van de stad. Twintig pijlers dragen het bouwwerk van ongeveer 250 meter lang. In het historische centrum staat ook de gotische parochiekerk van Sint-Martinus, voor het eerst vermeld in 1390. Eeuwenlang woonde in Mattersburg een belangrijke Joodse gemeenschap. Haar geschiedenis omvat culturele bloei, maar ook verdrijving en onteigening onder het naziregime. Op 2 juli 1926 kreeg Mattersburg officieel stadsrechten. Vandaag komen industrieel erfgoed, lokale cultuur en het landschap aan de voet van het Rosaliagebergte hier samen.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ongeacht regionale of landsgrenzen.",
    "landmarksHeading": "Te ontdekken in Mattersburg",
    "landmarksIntro": "Het historische centrum, de kerken en het spoorwegerfgoed vertellen het verhaal van de stad.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Mattersburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Mattersburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Mattersburg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Mattersburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
