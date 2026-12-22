import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/lockenhaus'
const DESTINATION_ID = 'at-lockenhaus'
const CENTER = { lat: '47.403850', lon: '16.424420', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Lockenhaus_-_Burg_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lockenhaus_-_Burg_(1).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4251,
  height: 2407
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
    "title": "Lockenhaus – středověký hrad a přírodní park Geschriebenstein | Europe Explorer",
    "description": "Objevte Lockenhaus v Burgenlandsku: hrad Leuca z doby kolem roku 1200, přírodní park Geschriebenstein–Irottkö a tradici komorní hudby.",
    "kicker": "Středověký hrad nad údolím Güns",
    "lead": "Lockenhaus spojuje středověký hrad, lesnaté svahy Geschriebensteinu a živou kulturní tradici komorní hudby.",
    "support": "Na mapě Europe Exploreru prozkoumáte hrad, historické centrum, Burgsee i okolní krajinu přírodního parku.",
    "cta": "Prozkoumat Lockenhaus na mapě",
    "storyTitle": "Hrad, který dal obci jméno i význam",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Leuca vznikl kolem roku 1200; v písemných pramenech se objevuje roku 1242.",
    "imageAlt": "Jihozápadní pohled na středověký hrad Lockenhaus obklopený lesnatými kopci.",
    "back": "Zpět na Burgenlandsko",
    "story": "Lockenhaus leží v údolí řeky Güns na úpatí Geschriebensteinu, v lesnatém středním Burgenlandsku. Kraj byl osídlen už v pravěku, jeho podobu však určil hrad Leuca, vystavěný kolem roku 1200 na skalním výběžku nad údolím. Pevnost chránila cesty údolím Güns a dolním údolím Zöbernu. Tržní právo získal Lockenhaus roku 1492; později se jeho dějiny propojily s rody Nádasdyů a Esterházyů. Dnes nad obcí dominuje středověký hrad s románskými a gotickými prvky. Okolní krajina patří k přeshraničnímu přírodnímu parku Geschriebenstein–Irottkö, vyhlášenému roku 1996. Pět místních částí nabízí turistické, cyklistické i poutní trasy. Lockenhaus proslavila také komorní hudba: každé léto sem mezinárodní festival přivádí významné interprety.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.",
    "landmarksHeading": "Památky a místa Lockenhausu",
    "landmarksIntro": "Objevujte samostatné historické a kulturní cíle v okolí městečka.",
    "emptyLandmarks": "Samostatné stránky místních památek zatím nejsou publikovány.",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Lockenhaus – mittelalterliche Burg und Naturpark Geschriebenstein | Europe Explorer",
    "description": "Entdecken Sie Lockenhaus im Burgenland: die um 1200 errichtete Burg Leuca, den Naturpark Geschriebenstein–Irottkö und die Kammermusiktradition.",
    "kicker": "Eine mittelalterliche Burg über dem Günstal",
    "lead": "Lockenhaus verbindet eine mittelalterliche Burg, die bewaldeten Hänge des Geschriebensteins und eine lebendige Kammermusiktradition.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Burg, den historischen Ortskern, den Burgsee und die Landschaft des Naturparks.",
    "cta": "Lockenhaus auf der Karte entdecken",
    "storyTitle": "Die Burg, die dem Ort Bedeutung gab",
    "factLabel": "Schon gewusst?",
    "fact": "Die Burg Leuca entstand um 1200 und wurde 1242 erstmals urkundlich erwähnt.",
    "imageAlt": "Südwestansicht der mittelalterlichen Burg Lockenhaus vor bewaldeten Hügeln.",
    "back": "Zurück ins Burgenland",
    "story": "Lockenhaus liegt im Tal der Güns am Fuß des Geschriebensteins, in den Wäldern des Mittelburgenlands. Prägend wurde die Burg Leuca, die um 1200 auf einem Felsvorsprung über dem Tal errichtet wurde. Sie schützte die Wege durch das Güns- und das untere Zöberntal. Das Marktrecht erhielt Lockenhaus 1492; später war der Ort mit den Familien Nádasdy und Esterházy verbunden. Heute überragt die mittelalterliche Burg mit romanischen und gotischen Elementen den Ort. Die Umgebung gehört zum grenzüberschreitenden Naturpark Geschriebenstein–Irottkö, der 1996 eingerichtet wurde. Die fünf Ortsteile bieten Wander-, Rad- und Pilgerwege. Bekannt ist Lockenhaus auch für Kammermusik: Jeden Sommer bringt ein internationales Festival herausragende Musiker in die historische Marktgemeinde.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, auch über Regions- und Staatsgrenzen hinweg.",
    "landmarksHeading": "Sehenswürdigkeiten und Orte in Lockenhaus",
    "landmarksIntro": "Entdecken Sie eigenständige historische und kulturelle Ziele in der Umgebung.",
    "emptyLandmarks": "Eigene Landingpages zu lokalen Sehenswürdigkeiten sind noch nicht veröffentlicht.",
    "distance": "ca.",
    "tag": "ENTDECKUNGSKARTE"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lockenhaus – medieval castle and Geschriebenstein Nature Park | Europe Explorer",
    "description": "Discover Lockenhaus in Burgenland: Leuca Castle, built around 1200, the Geschriebenstein–Irottkö Nature Park and a celebrated chamber music tradition.",
    "kicker": "A medieval castle above the Güns valley",
    "lead": "Lockenhaus brings together a medieval castle, the wooded slopes of the Geschriebenstein and a lively chamber music tradition.",
    "support": "Explore the castle, historic town centre, Burgsee and the surrounding nature park landscape on the Europe Explorer map.",
    "cta": "Explore Lockenhaus on the map",
    "storyTitle": "The castle that shaped the town",
    "factLabel": "Did you know?",
    "fact": "Leuca Castle was built around 1200 and first appears in written records in 1242.",
    "imageAlt": "Southwest view of medieval Lockenhaus Castle among wooded hills.",
    "back": "Back to Burgenland",
    "story": "Lockenhaus lies in the Güns valley at the foot of the Geschriebenstein, among the wooded hills of central Burgenland. Its character was shaped by Leuca Castle, built around 1200 on a rocky spur above the valley. The fortress guarded routes through the Güns and lower Zöbern valleys. Lockenhaus received market rights in 1492 and later became linked with the Nádasdy and Esterházy families. Today, the medieval castle, with Romanesque and Gothic features, rises above the town. The landscape forms part of the cross-border Geschriebenstein–Irottkö Nature Park, established in 1996. The municipality’s five localities offer hiking, cycling and pilgrimage routes. Lockenhaus is also known for chamber music: each summer, an international festival brings performers to this historic market town.",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "The eight closest other destinations by straight-line distance, including places across regional and national borders.",
    "landmarksHeading": "Landmarks and places in Lockenhaus",
    "landmarksIntro": "Discover individual historic and cultural places in and around the town.",
    "emptyLandmarks": "Separate local landmark pages have not yet been published.",
    "distance": "approx.",
    "tag": "DISCOVERY MAP"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lockenhaus – castillo medieval y parque natural Geschriebenstein | Europe Explorer",
    "description": "Descubre Lockenhaus, en Burgenland: el castillo de Leuca, construido hacia 1200, el parque natural Geschriebenstein–Irottkö y su tradición musical.",
    "kicker": "Un castillo medieval sobre el valle del Güns",
    "lead": "Lockenhaus reúne un castillo medieval, las laderas boscosas del Geschriebenstein y una activa tradición de música de cámara.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el centro histórico, el lago Burgsee y el parque natural.",
    "cta": "Explorar Lockenhaus en el mapa",
    "storyTitle": "El castillo que dio forma a la localidad",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Leuca se construyó hacia 1200 y aparece en documentos escritos en 1242.",
    "imageAlt": "Vista suroeste del castillo medieval de Lockenhaus entre colinas boscosas.",
    "back": "Volver a Burgenland",
    "story": "Lockenhaus se encuentra en el valle del Güns, al pie del Geschriebenstein, entre los bosques del centro de Burgenland. Su carácter quedó marcado por el castillo de Leuca, construido hacia 1200 sobre un espolón rocoso que domina el valle. La fortaleza protegía las rutas del Güns y del bajo valle del Zöbern. Lockenhaus obtuvo el derecho de mercado en 1492 y más tarde quedó ligado a las familias Nádasdy y Esterházy. Hoy el castillo medieval, con elementos románicos y góticos, domina la localidad. El paisaje forma parte del parque natural transfronterizo Geschriebenstein–Irottkö, creado en 1996. Sus cinco núcleos ofrecen rutas de senderismo, ciclismo y peregrinación. Lockenhaus destaca por la música de cámara: cada verano, un festival internacional reúne a músicos en esta histórica villa.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, también más allá de las fronteras regionales y nacionales.",
    "landmarksHeading": "Monumentos y lugares de Lockenhaus",
    "landmarksIntro": "Descubre lugares históricos y culturales independientes en los alrededores.",
    "emptyLandmarks": "Todavía no se han publicado páginas independientes de monumentos locales.",
    "distance": "aprox.",
    "tag": "MAPA DE DESCUBRIMIENTO"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Lockenhaus – château médiéval et parc naturel Geschriebenstein | Europe Explorer",
    "description": "Découvrez Lockenhaus dans le Burgenland : le château de Leuca, construit vers 1200, le parc naturel Geschriebenstein–Irottkö et la musique de chambre.",
    "kicker": "Un château médiéval au-dessus de la vallée de la Güns",
    "lead": "Lockenhaus associe un château médiéval, les pentes boisées du Geschriebenstein et une tradition vivante de musique de chambre.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique, le Burgsee et le paysage du parc naturel.",
    "cta": "Explorer Lockenhaus sur la carte",
    "storyTitle": "Le château qui a façonné le bourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Leuca fut construit vers 1200 et apparaît dans les archives en 1242.",
    "imageAlt": "Vue sud-ouest du château médiéval de Lockenhaus au milieu des collines boisées.",
    "back": "Retour au Burgenland",
    "story": "Lockenhaus se trouve dans la vallée de la Güns, au pied du Geschriebenstein, dans le Burgenland central. Le château de Leuca, construit vers 1200 sur un éperon rocheux dominant la vallée, a marqué le lieu. Il protégeait les voies de la Güns et de la basse vallée de la Zöbern. Lockenhaus obtint le droit de marché en 1492, puis son histoire fut liée aux familles Nádasdy et Esterházy. Aujourd’hui, le château médiéval, avec ses éléments romans et gothiques, domine le bourg. Les paysages alentour font partie du parc naturel transfrontalier Geschriebenstein–Irottkö, créé en 1996. Les cinq localités proposent des itinéraires de randonnée, de vélo et de pèlerinage. Lockenhaus est aussi réputé pour la musique de chambre : chaque été, un festival international accueille des musiciens.",
    "relatedHeading": "Continuez à explorer l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, y compris au-delà des frontières régionales et nationales.",
    "landmarksHeading": "Monuments et lieux de Lockenhaus",
    "landmarksIntro": "Découvrez des sites historiques et culturels indépendants dans les environs.",
    "emptyLandmarks": "Aucune page indépendante consacrée aux monuments locaux n’a encore été publiée.",
    "distance": "env.",
    "tag": "CARTE DE DÉCOUVERTE"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Lockenhaus – castello medievale e parco naturale Geschriebenstein | Europe Explorer",
    "description": "Scopri Lockenhaus nel Burgenland: il castello di Leuca, costruito intorno al 1200, il parco naturale Geschriebenstein–Irottkö e la musica da camera.",
    "kicker": "Un castello medievale sopra la valle della Güns",
    "lead": "Lockenhaus unisce un castello medievale, i pendii boscosi del Geschriebenstein e una vivace tradizione di musica da camera.",
    "support": "Esplora sulla mappa Europe Explorer il castello, il centro storico, il lago Burgsee e il paesaggio del parco naturale.",
    "cta": "Esplora Lockenhaus sulla mappa",
    "storyTitle": "Il castello che ha dato forma al paese",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Leuca fu costruito intorno al 1200 ed è citato nei documenti dal 1242.",
    "imageAlt": "Veduta sud-occidentale del castello medievale di Lockenhaus tra colline boscose.",
    "back": "Torna al Burgenland",
    "story": "Lockenhaus sorge nella valle della Güns, ai piedi del Geschriebenstein, tra le colline boscose del Burgenland centrale. Il carattere del luogo fu segnato dal castello di Leuca, costruito intorno al 1200 su uno sperone roccioso sopra la valle. La fortezza proteggeva le vie della Güns e della bassa valle dello Zöbern. Lockenhaus ottenne il diritto di mercato nel 1492 e la sua storia si intrecciò con le famiglie Nádasdy ed Esterházy. Oggi il castello medievale, con elementi gotici, domina il paese. Il paesaggio fa parte del parco naturale transfrontaliero Geschriebenstein–Irottkö, istituito nel 1996. Le cinque località offrono itinerari escursionistici, ciclabili e di pellegrinaggio. Lockenhaus è nota per la musica da camera: ogni estate un festival internazionale riunisce musicisti.",
    "relatedHeading": "Continua a esplorare l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, anche oltre i confini regionali e nazionali.",
    "landmarksHeading": "Monumenti e luoghi di Lockenhaus",
    "landmarksIntro": "Scopri luoghi storici e culturali indipendenti nei dintorni.",
    "emptyLandmarks": "Non sono ancora state pubblicate pagine indipendenti dedicate ai monumenti locali.",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Lockenhaus – middeleeuws kasteel en natuurpark Geschriebenstein | Europe Explorer",
    "description": "Ontdek Lockenhaus in Burgenland: kasteel Leuca uit circa 1200, natuurpark Geschriebenstein–Irottkö en een rijke kamermuziektraditie.",
    "kicker": "Een middeleeuws kasteel boven het Güns-dal",
    "lead": "Lockenhaus verbindt een middeleeuws kasteel, de beboste hellingen van de Geschriebenstein en een levendige kamermuziektraditie.",
    "support": "Verken op de kaart van Europe Explorer het kasteel, het historische centrum, de Burgsee en het landschap van het natuurpark.",
    "cta": "Ontdek Lockenhaus op de kaart",
    "storyTitle": "Het kasteel dat het dorp vormde",
    "factLabel": "Wist je dat?",
    "fact": "Kasteel Leuca werd rond 1200 gebouwd en wordt in 1242 voor het eerst schriftelijk vermeld.",
    "imageAlt": "Zuidwestelijk aanzicht van het middeleeuwse kasteel Lockenhaus tussen beboste heuvels.",
    "back": "Terug naar Burgenland",
    "story": "Lockenhaus ligt in het dal van de Güns, aan de voet van de Geschriebenstein, tussen de beboste heuvels van Midden-Burgenland. Het karakter van de plaats werd bepaald door kasteel Leuca, dat rond 1200 op een rotsrichel boven het dal werd gebouwd. De vesting bewaakte de routes door het Güns- en het lagere Zöberndal. Lockenhaus kreeg in 1492 marktrechten; later raakte de geschiedenis verbonden met de families Nádasdy en Esterházy. Het middeleeuwse kasteel met romaanse en gotische elementen torent boven het dorp uit. Het landschap maakt deel uit van het grensoverschrijdende natuurpark Geschriebenstein–Irottkö, opgericht in 1996. De vijf dorpskernen bieden wandel-, fiets- en pelgrimsroutes. Lockenhaus staat bekend om kamermuziek: elke zomer brengt een internationaal festival musici samen.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht dichtstbijzijnde andere bestemmingen in vogelvlucht, ook over regionale en landsgrenzen heen.",
    "landmarksHeading": "Bezienswaardigheden en plekken in Lockenhaus",
    "landmarksIntro": "Ontdek afzonderlijke historische en culturele plekken in de omgeving.",
    "emptyLandmarks": "Er zijn nog geen afzonderlijke pagina’s voor lokale bezienswaardigheden gepubliceerd.",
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Lockenhaus</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Lockenhaus', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Lockenhaus', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Lockenhaus</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
