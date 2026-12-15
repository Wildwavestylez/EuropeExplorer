import destinationRegistry from '../../../../data/geography/registry.json' assert { type: 'json' }
import destinationPhotoIndex from '../../../../data/geography/destination-photos.json' assert { type: 'json' }
import { getDestinationRelations } from '../../../_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gaming'
const DESTINATION_ID = 'at-gaming'
const CENTER = { lat: '47.922810', lon: '15.081010', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/lower-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gaming_-_Kartause_(2).JPG?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Gaming_-_Kartause_(2).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Dolní Rakousko',
    title: 'Gaming – kartouza Marienthron a brána k Ötscheru | Europe Explorer',
    description: 'Objevte Gaming v Dolním Rakousku: středověkou kartouzu Marienthron, historické centrum a krajinu Ötscheru.',
    kicker: 'Středověká kartouza v podhůří Ötscheru',
    lead: 'Gaming vyrůstá z příběhu jedné z nejvýznamnějších kartuziánských kartouz střední Evropy. Monumentální Marienthron dodnes určuje podobu městečka v údolí horní Erlaufy, na prahu horské krajiny Mostviertelu.',
    support: 'Na mapě Europe Exploreru prozkoumáte kartouzu, historické jádro i okolní krajinu pod Ötscherem.',
    cta: 'Prozkoumat Gaming na mapě',
    storyTitle: 'Klášterní město na staré obchodní cestě',
    story: 'Gaming leží v údolí horní Erlaufy na staré obchodní cestě mezi štýrským Erzbergem a podhůřím Alp. Jeho dějiny nejvíce ovlivnila kartouza Marienthron, kterou roku 1330 založil vévoda Albrecht II. s manželkou Johankou z Pfirtu. Navázal tak na slib učiněný před bitvou u Mühldorfu. Klášter se stal významným centrem kartuziánského řádu ve střední Evropě. Jeho kostel byl vysvěcen roku 1342 a areál po staletí představoval duchovní i hospodářské srdce kraje. Za císaře Josefa II. byla kartouza roku 1782 zrušena. Dnes její gotická nádvoří, kostel, knihovní prostory a někdejší mnišské domky znovu slouží kulturnímu životu. Gaming zároveň otevírá cestu k Ötscheru a přírodnímu parku Ötscher-Tormäuer; staré stezky připomínají železářství a obchod, které utvářely alpský Mostviertel.',
    factLabel: 'Věděli jste?', fact: 'Kartouza byla založena roku 1330, její klášterní kostel byl vysvěcen o dvanáct let později.',
    imageAlt: 'Severní pohled na bývalou kartouzu Marienthron v Gamingu',
    relatedHeading: 'Pokračujte v objevování Evropy',
    relatedIntro: 'Osm nejbližších dalších destinací podle přímé vzdálenosti, bez ohledu na hranice regionů a států.',
    landmarksHeading: 'Památky a místa Gamingu', landmarksIntro: 'Samostatné průvodce významnými místy obce budeme přidávat postupně.',
    distance: 'přibližně', tag: 'MAPA OBJEVŮ', back: 'Zpět na Dolní Rakousko',
    typeLabels: { city: 'Město', landmark: 'Památka', region: 'Region', natural_place: 'Přírodní místo', historic_area: 'Historická oblast', museum: 'Muzeum', other: 'Místo k objevování' }
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Niederösterreich',
    title: 'Gaming – die Kartause Marienthron am Fuß des Ötschers | Europe Explorer',
    description: 'Entdecken Sie Gaming in Niederösterreich: die mittelalterliche Kartause Marienthron, den historischen Ortskern und die Ötscherlandschaft.',
    kicker: 'Eine mittelalterliche Kartause am Tor zur Ötscherregion',
    lead: 'Gaming wird von einer der bedeutendsten Kartausen Mitteleuropas geprägt. Das monumentale Marienthron bestimmt bis heute das Ortsbild im Tal der oberen Erlauf, am Übergang zur Bergwelt des Mostviertels.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Kartause, den historischen Ortskern und die Landschaft am Ötscher.',
    cta: 'Gaming auf der Karte entdecken',
    storyTitle: 'Ein Klosterort an einer alten Handelsroute',
    story: 'Gaming liegt im Tal der oberen Erlauf an einer alten Handelsroute zwischen dem steirischen Erzberg und dem Alpenvorland. Die Geschichte des Ortes prägte vor allem die Kartause Marienthron. Herzog Albrecht II. gründete sie 1330 gemeinsam mit Johanna von Pfirt und erfüllte damit ein Gelübde aus der Zeit vor der Schlacht bei Mühldorf. Seine Kirche weihte man 1342; über Jahrhunderte war die Anlage geistliches und wirtschaftliches Zentrum der Region. Unter Kaiser Joseph II. wurde die Kartause 1782 aufgehoben. Heute dienen ihre gotischen Höfe, die Kirche, historische Bibliotheksräume und ehemalige Mönchszellen wieder kulturellen Zwecken. Zugleich führen die Wege von Gaming zum Ötscher und in den Naturpark Ötscher-Tormäuer. Alte Handelsrouten erinnern an Eisen, Handwerk und das Leben im alpinen Mostviertel.',
    factLabel: 'Schon gewusst?', fact: 'Die Kartause wurde 1330 gestiftet; die Klosterkirche erhielt 1342 ihre Weihe.',
    imageAlt: 'Nordansicht der ehemaligen Kartause Marienthron in Gaming',
    relatedHeading: 'Europa weiter entdecken',
    relatedIntro: 'Die acht nächstgelegenen weiteren Ziele nach Luftlinienentfernung, unabhängig von Regions- und Staatsgrenzen.',
    landmarksHeading: 'Sehenswürdigkeiten und Orte in Gaming', landmarksIntro: 'Eigene Führer zu den wichtigsten Orten der Gemeinde werden schrittweise ergänzt.',
    distance: 'ca.', tag: 'ENTDECKERKARTE', back: 'Zurück nach Niederösterreich',
    typeLabels: { city: 'Stadt', landmark: 'Sehenswürdigkeit', region: 'Region', natural_place: 'Naturort', historic_area: 'Historisches Gebiet', museum: 'Museum', other: 'Ort zum Entdecken' }
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Lower Austria',
    title: 'Gaming – the Marienthron Charterhouse beneath the Ötscher | Europe Explorer',
    description: 'Explore Gaming in Lower Austria, home to the medieval Marienthron Charterhouse and a gateway to the Ötscher mountains.',
    kicker: 'A medieval charterhouse at the edge of the Ötscher Alps',
    lead: 'Gaming is shaped by one of Central Europe’s most remarkable Carthusian monasteries. The monumental Marienthron still defines this small town in the upper Erlauf valley, where the Mostviertel opens towards the mountains.',
    support: 'Explore the charterhouse, historic village centre and the Ötscher foothills on the Europe Explorer map.',
    cta: 'Explore Gaming on the map',
    storyTitle: 'A monastic town on an old trade route',
    story: 'Gaming lies in the upper Erlauf valley on an old trade route between the Styrian Erzberg iron region and the foothills of the Alps. Its story is shaped above all by the Carthusian monastery of Marienthron, founded in 1330 by Duke Albert II and his wife Joanna of Pfirt. The foundation fulfilled a vow associated with the events before the Battle of Mühldorf. Its church was consecrated in 1342. For centuries, the extensive complex served as a spiritual and economic centre for the region, until Emperor Joseph II dissolved it in 1782. Today, its Gothic courtyards, church, former library spaces and monks’ cells host cultural life once more. Gaming also opens a route towards the Ötscher and the Ötscher-Tormäuer Nature Park. Old valley roads recall the iron trade, local crafts and the close ties between mountain resources and everyday life in the Mostviertel.',
    factLabel: 'Did you know?', fact: 'The charterhouse was founded in 1330, while its monastery church was consecrated in 1342.',
    imageAlt: 'Northern view of the former Marienthron Carthusian monastery in Gaming',
    relatedHeading: 'Continue exploring Europe',
    relatedIntro: 'The eight nearest other destinations by straight-line distance, regardless of regional or national borders.',
    landmarksHeading: 'Landmarks and places in Gaming', landmarksIntro: 'Dedicated guides to the town’s most significant places will be added gradually.',
    distance: 'approx.', tag: 'DISCOVERY MAP', back: 'Back to Lower Austria',
    typeLabels: { city: 'Town', landmark: 'Landmark', region: 'Region', natural_place: 'Natural place', historic_area: 'Historic area', museum: 'Museum', other: 'Place to discover' }
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Baja Austria',
    title: 'Gaming – la cartuja de Marienthron al pie del Ötscher | Europe Explorer',
    description: 'Descubre Gaming, en Baja Austria: la cartuja medieval de Marienthron y la puerta de entrada al paisaje del Ötscher.',
    kicker: 'Una cartuja medieval junto a las montañas del Ötscher',
    lead: 'Gaming está marcado por uno de los monasterios cartujos más notables de Europa central. El monumental Marienthron sigue definiendo esta localidad del valle del alto Erlauf, donde el Mostviertel se abre hacia las montañas.',
    support: 'Explora en el mapa de Europe Explorer la cartuja, el centro histórico y las estribaciones del Ötscher.',
    cta: 'Explorar Gaming en el mapa',
    storyTitle: 'Un pueblo monástico en una antigua ruta comercial',
    story: 'Gaming se encuentra en el valle del alto Erlauf, junto a una antigua ruta comercial entre el Erzberg estirio y las estribaciones de los Alpes. Su historia quedó marcada por la cartuja de Marienthron, fundada en 1330 por el duque Alberto II y su esposa Juana de Pfirt. La fundación cumplía un voto relacionado con los acontecimientos previos a la batalla de Mühldorf. La iglesia fue consagrada en 1342. Durante siglos, el conjunto fue un centro espiritual y económico de la comarca, hasta que el emperador José II suprimió la cartuja en 1782. Hoy, sus patios góticos, la iglesia, los antiguos espacios de la biblioteca y las celdas monásticas vuelven a acoger actividades culturales. Gaming también abre el camino hacia el Ötscher y el parque natural Ötscher-Tormäuer; las antiguas rutas recuerdan el comercio del hierro y los oficios del Mostviertel.',
    factLabel: '¿Sabías que…?', fact: 'La cartuja fue fundada en 1330 y la iglesia del monasterio se consagró en 1342.',
    imageAlt: 'Vista norte de la antigua cartuja de Marienthron en Gaming',
    relatedHeading: 'Sigue descubriendo Europa',
    relatedIntro: 'Los ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras regionales o nacionales.',
    landmarksHeading: 'Monumentos y lugares de Gaming', landmarksIntro: 'Las guías independientes de los lugares más destacados se incorporarán gradualmente.',
    distance: 'aprox.', tag: 'MAPA DE DESCUBRIMIENTO', back: 'Volver a Baja Austria',
    typeLabels: { city: 'Ciudad', landmark: 'Monumento', region: 'Región', natural_place: 'Lugar natural', historic_area: 'Zona histórica', museum: 'Museo', other: 'Lugar por descubrir' }
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Basse-Autriche',
    title: 'Gaming – la chartreuse de Marienthron au pied de l’Ötscher | Europe Explorer',
    description: 'Découvrez Gaming en Basse-Autriche : la chartreuse médiévale de Marienthron et les paysages de l’Ötscher.',
    kicker: 'Une chartreuse médiévale aux portes de l’Ötscher',
    lead: 'Gaming est marqué par l’une des chartreuses les plus remarquables d’Europe centrale. Le monumental Marienthron dessine encore le paysage de ce bourg de la haute vallée de l’Erlauf, à l’entrée des montagnes du Mostviertel.',
    support: 'Explorez sur la carte Europe Explorer la chartreuse, le centre historique et les contreforts de l’Ötscher.',
    cta: 'Explorer Gaming sur la carte',
    storyTitle: 'Un bourg monastique sur une ancienne route commerciale',
    story: 'Gaming se trouve dans la vallée de la haute Erlauf, sur une ancienne route commerciale entre le Erzberg styrien et les premiers reliefs des Alpes. Son histoire est surtout liée à la chartreuse de Marienthron, fondée en 1330 par le duc Albert II et son épouse Jeanne de Pfirt. Cette fondation accomplissait un vœu associé aux événements précédant la bataille de Mühldorf. Son église fut consacrée en 1342. Pendant des siècles, l’ensemble forma un centre spirituel et économique régional, jusqu’à sa suppression par Joseph II en 1782. Aujourd’hui, ses cours gothiques, son église, les anciens espaces de la bibliothèque et les cellules des moines accueillent de nouvelles activités culturelles. Gaming ouvre aussi la voie vers l’Ötscher et le parc naturel Ötscher-Tormäuer ; la vallée conserve la mémoire du commerce du fer et des métiers du Mostviertel.',
    factLabel: 'Le saviez-vous ?', fact: 'La chartreuse fut fondée en 1330 et son église abbatiale consacrée en 1342.',
    imageAlt: 'Vue du nord de l’ancienne chartreuse de Marienthron à Gaming',
    relatedHeading: 'Continuez à explorer l’Europe',
    relatedIntro: 'Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières régionales ou nationales.',
    landmarksHeading: 'Monuments et lieux de Gaming', landmarksIntro: 'Des guides dédiés aux lieux les plus importants de la commune seront ajoutés progressivement.',
    distance: 'env.', tag: 'CARTE DE DÉCOUVERTE', back: 'Retour en Basse-Autriche',
    typeLabels: { city: 'Ville', landmark: 'Monument', region: 'Région', natural_place: 'Site naturel', historic_area: 'Site historique', museum: 'Musée', other: 'Lieu à découvrir' }
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Bassa Austria',
    title: 'Gaming – la certosa di Marienthron ai piedi dell’Ötscher | Europe Explorer',
    description: 'Scopri Gaming, in Bassa Austria: la certosa medievale di Marienthron e i paesaggi montani dell’Ötscher.',
    kicker: 'Una certosa medievale alle porte dell’Ötscher',
    lead: 'Gaming è caratterizzata da uno dei monasteri certosini più importanti dell’Europa centrale. Il monumentale Marienthron definisce ancora il profilo del borgo nella valle dell’alto Erlauf, dove il Mostviertel incontra le montagne.',
    support: 'Esplora sulla mappa di Europe Explorer la certosa, il centro storico e le pendici dell’Ötscher.',
    cta: 'Esplora Gaming sulla mappa',
    storyTitle: 'Un borgo monastico lungo un’antica via commerciale',
    story: 'Gaming sorge nella valle dell’alto Erlauf, lungo un’antica via commerciale tra lo Erzberg stiriano e le pendici delle Alpi. La storia del luogo è legata soprattutto alla certosa di Marienthron, fondata nel 1330 dal duca Alberto II insieme alla moglie Giovanna di Pfirt. La fondazione adempiva a un voto legato agli eventi precedenti alla battaglia di Mühldorf. La chiesa fu consacrata nel 1342. Per secoli il complesso fu un centro spirituale ed economico della regione, fino alla soppressione ordinata dall’imperatore Giuseppe II nel 1782. Oggi i cortili gotici, la chiesa, gli antichi ambienti della biblioteca e le celle dei monaci ospitano nuovamente attività culturali. Gaming conduce anche verso l’Ötscher e il parco naturale Ötscher-Tormäuer; la valle conserva la memoria del commercio del ferro e dei mestieri del Mostviertel.',
    factLabel: 'Lo sapevi?', fact: 'La certosa fu fondata nel 1330 e la chiesa del monastero venne consacrata nel 1342.',
    imageAlt: 'Veduta settentrionale dell’antica certosa di Marienthron a Gaming',
    relatedHeading: 'Continua a scoprire l’Europa',
    relatedIntro: 'Le otto altre destinazioni più vicine in linea d’aria, indipendentemente dai confini regionali e nazionali.',
    landmarksHeading: 'Monumenti e luoghi di Gaming', landmarksIntro: 'Le guide dedicate ai luoghi più importanti del comune saranno aggiunte gradualmente.',
    distance: 'circa', tag: 'MAPPA DI SCOPERTA', back: 'Torna alla Bassa Austria',
    typeLabels: { city: 'Città', landmark: 'Monumento', region: 'Regione', natural_place: 'Luogo naturale', historic_area: 'Area storica', museum: 'Museo', other: 'Luogo da scoprire' }
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Neder-Oostenrijk',
    title: 'Gaming – kartuizerklooster Marienthron aan de voet van de Ötscher | Europe Explorer',
    description: 'Ontdek Gaming in Neder-Oostenrijk: het middeleeuwse kartuizerklooster Marienthron en het berglandschap rond de Ötscher.',
    kicker: 'Een middeleeuws kartuizerklooster bij de Ötscher',
    lead: 'Gaming wordt gekenmerkt door een van de bijzonderste kartuizerkloosters van Midden-Europa. Het monumentale Marienthron bepaalt nog altijd het dorpsbeeld in het dal van de bovenloop van de Erlauf, waar het Mostviertel naar de bergen overgaat.',
    support: 'Ontdek op de kaart van Europe Explorer het kartuizerklooster, het historische centrum en de heuvels bij de Ötscher.',
    cta: 'Ontdek Gaming op de kaart',
    storyTitle: 'Een kloosterplaats aan een oude handelsroute',
    story: 'Gaming ligt in het dal van de bovenloop van de Erlauf, aan een oude handelsroute tussen de Styrese Erzberg en de uitlopers van de Alpen. De geschiedenis wordt vooral bepaald door het kartuizerklooster Marienthron, dat in 1330 werd gesticht door hertog Albrecht II en zijn vrouw Johanna van Pfirt. De stichting vervulde een gelofte die verband hield met de gebeurtenissen vóór de Slag bij Mühldorf. De kerk werd in 1342 ingewijd. Eeuwenlang was het complex een geestelijk en economisch centrum van de streek, totdat keizer Jozef II het in 1782 ophief. Tegenwoordig hebben de gotische binnenplaatsen, de kerk, voormalige bibliotheekruimten en monnikencellen opnieuw een culturele functie. Gaming vormt ook een toegang tot de Ötscher en het natuurpark Ötscher-Tormäuer; oude routes herinneren aan de ijzerhandel en ambachten van het Mostviertel.',
    factLabel: 'Wist je dat?', fact: 'Het kartuizerklooster werd in 1330 gesticht; de kloosterkerk werd in 1342 ingewijd.',
    imageAlt: 'Noordelijk aanzicht van het voormalige kartuizerklooster Marienthron in Gaming',
    relatedHeading: 'Ontdek verder in Europa',
    relatedIntro: 'De acht dichtstbijzijnde andere bestemmingen hemelsbreed, ongeacht regionale of landsgrenzen.',
    landmarksHeading: 'Bezienswaardigheden en plekken in Gaming', landmarksIntro: 'Uitgebreide gidsen over de belangrijkste plekken van de gemeente worden geleidelijk toegevoegd.',
    distance: 'ca.', tag: 'ONTDEKKINGSKAART', back: 'Terug naar Neder-Oostenrijk',
    typeLabels: { city: 'Stad', landmark: 'Bezienswaardigheid', region: 'Regio', natural_place: 'Natuurgebied', historic_area: 'Historisch gebied', museum: 'Museum', other: 'Plek om te ontdekken' }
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Gaming</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gaming', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.922810, longitude: 15.081010 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Gaming', item: canonical }
    ] }
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const relatedCards = renderRelatedCards(relations?.[lang] || [], lang, t)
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover{text-decoration:underline}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gaming</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4369" height="2490" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
