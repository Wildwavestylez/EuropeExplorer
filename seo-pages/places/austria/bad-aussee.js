import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-aussee'
const DESTINATION_ID = 'at-bad-aussee'
const CENTER = { lat: '47.61124', lon: '13.78598', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// Bad Aussee, historic centre of the Ausseerland: seven localized SSR variants and map deep link.
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bad_Aussee_-_Ortszentrum.JPG/960px-Bad_Aussee_-_Ortszentrum.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bad_Aussee_-_Ortszentrum.JPG",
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
    "title": "Bad Aussee – historické centrum Ausseerlandu | Europe Explorer",
    "description": "Objevte Bad Aussee, historické srdce Ausseerlandu: staré tržiště, lázeňský park, Traun a kulturní tradice štýrského Salzkammergutu.",
    "kicker": "Historické městečko v srdci Ausseerlandu",
    "lead": "Bad Aussee spojuje zachované historické centrum, dávnou solnou tradici a horskou krajinu severního Štýrska. Je přirozeným kulturním srdcem Ausseerlandu.",
    "support": "Prozkoumejte historické Bad Aussee, jeho tržiště, řeku Traun a okolní místa přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Aussee na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Bad Aussee je od roku 1949 označováno za geografický střed Rakouska na základě tehdejšího posudku Vídeňské univerzity.",
    "imageAlt": "Jihovýchodní pohled na historické centrum Bad Aussee ve Štýrsku.",
    "back": "Zpět na průvodce Štýrskem",
    "distance": "přibližně",
    "tag": "MAPA OBJEVŮ",
    "storyTitle": "Sůl, tržiště a živá kultura Ausseerlandu",
    "landmarksHeading": "Památky a místa Bad Aussee",
    "landmarksIntro": "Samostatné průvodce hlavními památkami města budou přidávány postupně",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Objevujte další místa v okolí i napříč Evropou.",
    "story": "Bad Aussee leží v Ausseer Becken, kotlině sevřené skalami Totes Gebirge a masivem Dachsteinu, a po staletí představovalo hospodářské i kulturní centrum Ausseerlandu. Zdejší dějiny jsou úzce spojené se solí, „bílým zlatem“, které se v okolí těžilo a zpracovávalo už v dávných dobách a jehož obchod utvářel život celého regionu. Historické jádro s Horním a Dolním tržištěm si uchovalo osobitý charakter a v roce 1986 získalo ochranu jako památková zóna. Bad Aussee se rozvíjelo také jako lázeňské město; status lázní má od roku 1868 a jeho park i tradiční městská architektura připomínají éru letních pobytů. V roce 1994 získalo městská práva a dnes je známé jako srdce štýrského Salzkammergutu. Místní kroje, hudba, tanec a výrazné masopustní zvyky nejsou jen folklorní dekorací, ale živou součástí identity Ausseerlandu. Město tak propojuje historii soli, lázeňskou minulost a alpskou kulturní krajinu."
  },
  "de": {
    "locale": "de_AT",
    "region": "Steiermark",
    "country": "Österreich",
    "title": "Bad Aussee – historisches Zentrum des Ausseerlandes | Europe Explorer",
    "description": "Entdecken Sie Bad Aussee, das historische Herz des Ausseerlandes: alte Märkte, Kurpark, Traun und lebendige Kultur im steirischen Salzkammergut.",
    "kicker": "Historischer Ort im Herzen des Ausseerlandes",
    "lead": "Bad Aussee verbindet einen gewachsenen historischen Ortskern, die jahrhundertealte Salztradition und die Berglandschaft der nördlichen Steiermark. Es ist das kulturelle Herz des Ausseerlandes.",
    "support": "Entdecken Sie Bad Aussee, seine historischen Märkte, die Traun und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Bad Aussee auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Bad Aussee gilt seit 1949 aufgrund eines Gutachtens der Universität Wien als geografischer Mittelpunkt Österreichs.",
    "imageAlt": "Südostansicht des historischen Ortszentrums von Bad Aussee in der Steiermark.",
    "back": "Zurück zum Steiermark-Guide",
    "distance": "etwa",
    "tag": "KARTENENTDECKUNG",
    "storyTitle": "Salz, Marktplätze und lebendige Kultur im Ausseerland",
    "landmarksHeading": "Sehenswürdigkeiten in Bad Aussee",
    "landmarksIntro": "Eigene Führer zu den wichtigsten Sehenswürdigkeiten werden nach und nach ergänzt",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Entdecken Sie weitere Orte in der Umgebung und in Europa.",
    "story": "Bad Aussee liegt im Ausseer Becken zwischen den Felslandschaften des Toten Gebirges und dem Dachsteinmassiv. Über Jahrhunderte war der Ort wirtschaftlicher und kultureller Mittelpunkt des Ausseerlandes. Seine Geschichte ist eng mit Salz verbunden, dem „weißen Gold“, dessen Abbau und Handel das Leben der gesamten Region prägten. Der historische Ortskern mit Oberem und Unterem Markt bewahrt seinen eigenständigen Charakter; 1986 wurde das Ensemble als Ortsbildschutzgebiet ausgewiesen. Bad Aussee entwickelte sich zudem zum Kurort und trägt diesen Status seit 1868. Kurpark und traditionelle Architektur erinnern an die Zeit der Sommerfrische. 1994 erhielt der Ort Stadtrechte und gilt heute als Herz des steirischen Salzkammergutes. Tracht, Musik, Tanz und die markanten Faschingsbräuche sind hier keine bloße Folklore, sondern gelebte Identität des Ausseerlandes. So verbindet Bad Aussee die Geschichte des Salzes, die Kurtradition und eine eigenständige alpine Kulturlandschaft."
  },
  "en": {
    "locale": "en_AT",
    "region": "Styria",
    "country": "Austria",
    "title": "Bad Aussee – historic heart of the Ausseerland | Europe Explorer",
    "description": "Discover Bad Aussee, the historic heart of the Ausseerland: old market squares, spa gardens, the Traun and living traditions in Styria’s Salzkammergut.",
    "kicker": "A historic town at the heart of the Ausseerland",
    "lead": "Bad Aussee brings together a distinctive historic centre, centuries of salt heritage and the mountain scenery of northern Styria. It is the cultural heart of the Ausseerland.",
    "support": "Explore historic Bad Aussee, its market squares, the Traun and nearby places on the Europe Explorer map.",
    "cta": "Explore Bad Aussee on the map",
    "factLabel": "Did you know?",
    "fact": "Since 1949, Bad Aussee has been described as Austria’s geographical centre, based on a University of Vienna assessment.",
    "imageAlt": "South-eastern view of the historic town centre of Bad Aussee in Styria.",
    "back": "Back to the Styria guide",
    "distance": "about",
    "tag": "DISCOVERY MAP",
    "storyTitle": "Salt, market squares and Ausseerland’s living culture",
    "landmarksHeading": "Landmarks and places in Bad Aussee",
    "landmarksIntro": "Dedicated guides to the town’s major landmarks will be added over time",
    "relatedHeading": "Keep exploring Europe",
    "relatedIntro": "Discover more places nearby and across Europe.",
    "story": "Bad Aussee lies in the Aussee basin, framed by the rugged Totes Gebirge and the Dachstein massif. For centuries it has served as the economic and cultural centre of the Ausseerland. Its history is closely tied to salt, the region’s “white gold”, whose extraction and trade shaped local life and prosperity. The historic core, with its Upper and Lower Market squares, retains a distinctive character and was designated a protected townscape area in 1986. Bad Aussee also grew into a spa destination, officially recognised as a health resort since 1868; its Kurpark and traditional architecture recall the era of summer retreats. The town received formal town status in 1994 and is now regarded as the heart of Styria’s Salzkammergut. Traditional dress, music, dance and the exuberant local carnival customs are not merely folklore for visitors, but a living part of Ausseerland identity. Bad Aussee thus brings together salt-making history, spa heritage and a distinctive alpine cultural landscape."
  },
  "es": {
    "locale": "es_AT",
    "region": "Estiria",
    "country": "Austria",
    "title": "Bad Aussee – centro histórico del Ausseerland | Europe Explorer",
    "description": "Descubra Bad Aussee, el corazón histórico del Ausseerland: antiguas plazas, parque termal, río Traun y tradiciones vivas del Salzkammergut estirio.",
    "kicker": "Pueblo histórico en el corazón del Ausseerland",
    "lead": "Bad Aussee reúne un centro histórico singular, una tradición salinera centenaria y el paisaje montañoso del norte de Estiria. Es el corazón cultural del Ausseerland.",
    "support": "Explore Bad Aussee, sus plazas históricas, el río Traun y los lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Aussee en el mapa",
    "factLabel": "¿Sabía que…?",
    "fact": "Desde 1949, Bad Aussee se considera el centro geográfico de Austria según un informe de la Universidad de Viena.",
    "imageAlt": "Vista sudoriental del centro histórico de Bad Aussee, en Estiria.",
    "back": "Volver a la guía de Estiria",
    "distance": "aproximadamente",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "storyTitle": "Sal, plazas históricas y cultura viva del Ausseerland",
    "landmarksHeading": "Monumentos y lugares de Bad Aussee",
    "landmarksIntro": "Se añadirán gradualmente guías propias de los principales lugares",
    "relatedHeading": "Siga descubriendo Europa",
    "relatedIntro": "Descubra otros lugares cercanos y de toda Europa.",
    "story": "Bad Aussee se encuentra en la cuenca de Aussee, entre las escarpadas montañas del Totes Gebirge y el macizo del Dachstein. Durante siglos fue el centro económico y cultural del Ausseerland. Su historia está estrechamente ligada a la sal, el «oro blanco», cuya extracción y comercio marcaron la vida y la prosperidad de toda la región. El casco histórico, con los mercados Alto y Bajo, conserva una identidad propia y fue declarado zona protegida del paisaje urbano en 1986. Bad Aussee también se convirtió en localidad termal, reconocida como balneario desde 1868; el parque termal y la arquitectura tradicional recuerdan la época de las estancias estivales. En 1994 obtuvo derechos urbanos y hoy se considera el corazón del Salzkammergut estirio. Los trajes tradicionales, la música, el baile y las animadas costumbres de carnaval no son solo folclore para visitantes, sino parte viva de la identidad local. Así, Bad Aussee combina la historia de la sal, el legado termal y un paisaje cultural alpino muy singular."
  },
  "fr": {
    "locale": "fr_AT",
    "region": "Styrie",
    "country": "Autriche",
    "title": "Bad Aussee – cœur historique de l’Ausseerland | Europe Explorer",
    "description": "Découvrez Bad Aussee, cœur historique de l’Ausseerland : anciennes places, parc thermal, Traun et traditions vivantes du Salzkammergut styrien.",
    "kicker": "Bourg historique au cœur de l’Ausseerland",
    "lead": "Bad Aussee associe un centre ancien au caractère affirmé, une longue tradition du sel et les paysages montagneux du nord de la Styrie. C’est le cœur culturel de l’Ausseerland.",
    "support": "Explorez Bad Aussee, ses places historiques, la Traun et les sites voisins sur la carte Europe Explorer.",
    "cta": "Explorer Bad Aussee sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Depuis 1949, Bad Aussee est présenté comme le centre géographique de l’Autriche, selon une expertise de l’Université de Vienne.",
    "imageAlt": "Vue sud-est du centre historique de Bad Aussee, en Styrie.",
    "back": "Retour au guide de Styrie",
    "distance": "environ",
    "tag": "CARTE DE DÉCOUVERTE",
    "storyTitle": "Sel, places anciennes et culture vivante de l’Ausseerland",
    "landmarksHeading": "Monuments et lieux de Bad Aussee",
    "landmarksIntro": "Des guides dédiés aux principaux sites seront ajoutés progressivement",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Découvrez d’autres lieux à proximité et dans toute l’Europe.",
    "story": "Bad Aussee se situe dans le bassin d’Aussee, entre les reliefs escarpés du Totes Gebirge et le massif du Dachstein. Pendant des siècles, la ville a été le centre économique et culturel de l’Ausseerland. Son histoire est intimement liée au sel, cet « or blanc » dont l’extraction et le commerce ont façonné la vie et la prospérité de toute la région. Le centre ancien, organisé autour des marchés supérieur et inférieur, conserve une identité singulière et a été protégé comme ensemble urbain en 1986. Bad Aussee est également devenue une station thermale, reconnue depuis 1868 ; son parc thermal et son architecture traditionnelle évoquent l’époque des séjours d’été. La ville a obtenu ses droits urbains en 1994 et demeure le cœur du Salzkammergut styrien. Costumes traditionnels, musique, danse et carnaval haut en couleur ne sont pas un folklore figé, mais une culture vivante de l’Ausseerland. Bad Aussee réunit ainsi patrimoine salin, histoire thermale et paysage culturel alpin."
  },
  "it": {
    "locale": "it_AT",
    "region": "Stiria",
    "country": "Austria",
    "title": "Bad Aussee – cuore storico dell’Ausseerland | Europe Explorer",
    "description": "Scopri Bad Aussee, il cuore storico dell’Ausseerland: antiche piazze, parco termale, Traun e tradizioni vive del Salzkammergut stiriano.",
    "kicker": "Borgo storico nel cuore dell’Ausseerland",
    "lead": "Bad Aussee unisce un centro storico caratteristico, secoli di tradizione del sale e il paesaggio montano della Stiria settentrionale. È il cuore culturale dell’Ausseerland.",
    "support": "Esplora Bad Aussee, le sue piazze storiche, il fiume Traun e i luoghi vicini sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Aussee sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1949 Bad Aussee è considerata il centro geografico dell’Austria, secondo una valutazione dell’Università di Vienna.",
    "imageAlt": "Veduta sud-orientale del centro storico di Bad Aussee, in Stiria.",
    "back": "Torna alla guida della Stiria",
    "distance": "circa",
    "tag": "MAPPA DI SCOPERTA",
    "storyTitle": "Sale, piazze storiche e cultura viva dell’Ausseerland",
    "landmarksHeading": "Monumenti e luoghi di Bad Aussee",
    "landmarksIntro": "Le guide dedicate ai principali luoghi saranno aggiunte gradualmente",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Scopri altri luoghi vicini e in tutta Europa.",
    "story": "Bad Aussee si trova nel bacino di Aussee, tra le aspre montagne del Totes Gebirge e il massiccio del Dachstein. Per secoli è stata il centro economico e culturale dell’Ausseerland. La sua storia è legata al sale, l’«oro bianco», la cui estrazione e commercio hanno plasmato la vita e la prosperità dell’intera regione. Il centro storico, con il mercato superiore e quello inferiore, conserva un carattere particolare ed è stato tutelato come area urbana nel 1986. Bad Aussee si è sviluppata anche come località termale, riconosciuta dal 1868; il Kurpark e l’architettura tradizionale ricordano l’epoca dei soggiorni estivi. Nel 1994 ha ottenuto i diritti di città ed è oggi considerata il cuore del Salzkammergut stiriano. Costumi tradizionali, musica, danza e vivaci usanze carnevalesche non sono semplice folklore per turisti, ma parte viva dell’identità locale. Bad Aussee unisce così la storia del sale, il patrimonio termale e un paesaggio culturale alpino distintivo."
  },
  "nl": {
    "locale": "nl_AT",
    "region": "Stiermarken",
    "country": "Oostenrijk",
    "title": "Bad Aussee – historisch hart van het Ausseerland | Europe Explorer",
    "description": "Ontdek Bad Aussee, het historische hart van het Ausseerland: oude marktpleinen, kuurpark, de Traun en levende tradities in het Stiermarkse Salzkammergut.",
    "kicker": "Historisch stadje in het hart van het Ausseerland",
    "lead": "Bad Aussee verenigt een karakteristieke historische kern, eeuwenoude zouttraditie en het berglandschap van Noord-Stiermarken. Het is het culturele hart van het Ausseerland.",
    "support": "Verken Bad Aussee, de historische pleinen, de Traun en nabijgelegen plekken op de Europe Explorer-kaart.",
    "cta": "Bad Aussee op de kaart ontdekken",
    "factLabel": "Wist je dat?",
    "fact": "Sinds 1949 geldt Bad Aussee volgens een deskundigenrapport van de Universiteit Wenen als het geografische middelpunt van Oostenrijk.",
    "imageAlt": "Zuidoostelijk uitzicht op het historische centrum van Bad Aussee in Stiermarken.",
    "back": "Terug naar de Stiermarken-gids",
    "distance": "ongeveer",
    "tag": "ONTDEKKINGSKAART",
    "storyTitle": "Zout, historische pleinen en levende Ausseerland-cultuur",
    "landmarksHeading": "Bezienswaardigheden in Bad Aussee",
    "landmarksIntro": "Eigen gidsen voor belangrijke plekken worden geleidelijk toegevoegd",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "Ontdek meer plaatsen in de buurt en in heel Europa.",
    "story": "Bad Aussee ligt in het Aussee-bekken, tussen het ruige Totes Gebirge en het Dachsteinmassief. Eeuwenlang was het de economische en culturele kern van het Ausseerland. De geschiedenis is nauw verbonden met zout, het „witte goud”, waarvan winning en handel het leven en de welvaart van de hele streek vormden. De historische kern met de Oberer en Unterer Markt heeft een eigen karakter behouden en werd in 1986 beschermd als waardevol stadsbeeld. Bad Aussee ontwikkelde zich ook tot kuuroord en draagt die status sinds 1868; het kuurpark en de traditionele architectuur herinneren aan de zomerse verblijven van vroeger. In 1994 kreeg de plaats stadsrechten en geldt ze tegenwoordig als het hart van het Stiermarkse Salzkammergut. Klederdracht, muziek, dans en uitbundige carnavalsgebruiken zijn geen folklore voor bezoekers, maar een levend onderdeel van de lokale identiteit. Zo verbindt Bad Aussee zoutgeschiedenis, kuurerfgoed en een eigen alpiene cultuurlandschap."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function typeLabel(type, t) {
  return t.typeLabels?.[type] || t.typeLabels?.other || type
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Aussee</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Vordernberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4869, longitude: 14.9946 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Aussee', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Aussee</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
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
