import destinationRegistry from '../../../data/geography/registry.json' with { type: 'json' }
import destinationPhotoIndex from '../../../data/geography/destination-photos.json' with { type: 'json' }
import { getDestinationRelations } from '../../../functions/_lib/relations-loader.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/semmering'
const DESTINATION_ID = 'at-semmering'
const CENTER = { lat: '47.633130', lon: '15.830150', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Semmering%2C_Austria.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Semmering,_Austria.jpg',
  author: 'Veronika.szappanos',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5373,
  height: 3004
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Semmering – horská železnice UNESCO a historické vily | Europe Explorer",
    "description": "Objevte Semmering, alpské letovisko na trase horské železnice UNESCO. Poznejte viadukty, historické hotely a vilovou architekturu.",
    "kicker": "Alpské letovisko, které proslavila železnice",
    "lead": "Semmering spojuje mimořádné železniční dědictví s horskou krajinou a architekturou někdejšího mondénního letoviska.",
    "support": "Na mapě Europe Exploreru prozkoumejte centrum Semmeringu, železniční dědictví i místa v okolní horské krajině.",
    "cta": "Prozkoumat Semmering na mapě",
    "storyTitle": "Železnice, která otevřela Alpy",
    "factLabel": "Věděli jste?",
    "fact": "Semmeringská železnice byla v roce 1998 první železniční tratí zapsanou na seznam světového dědictví UNESCO.",
    "imageAlt": "Horská železnice Semmering překonává alpské údolí na viaduktu Krauselklause",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Dolního Rakouska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Semmering býval po staletí náročným alpským průsmykem. Jeho význam změnila železnice navržená Carlem Ritterem von Ghega a postavená v letech 1848 až 1854. Trať překonává horský terén tunely, viadukty a kamennými oblouky; její 41 kilometrů dlouhý úsek se stal mezníkem rané železniční techniky a dodnes zůstává v provozu. Snazší spojení s Vídní přivedlo do hor výletníky i letní hosty. Od roku 1879 zde vyrůstala kolonie hotelů a vil. Südbahnhotel otevřel roku 1882, Panhans následoval v roce 1888 a svahy získaly osobitou architekturu přelomu století. Semmering se proměnil v módní horské letovisko a výškové klimatické lázně. Roku 1998 byla železnice zapsána na seznam UNESCO. Viadukty, alpská krajina a historické hotely dodnes připomínají, jak technický pokrok otevřel hory nové kultuře cestování."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Semmering – UNESCO-Semmeringbahn und historische Villen | Europe Explorer",
    "description": "Entdecken Sie Semmering: den alpinen Höhenkurort an der UNESCO-Semmeringbahn mit Viadukten, Grandhotels und Villenarchitektur.",
    "kicker": "Ein Alpenkurort, dessen Geschichte die Eisenbahn prägte",
    "lead": "Semmering verbindet ein außergewöhnliches Eisenbahnerbe mit Berglandschaft und der Architektur eines einst mondänen Höhenkurorts.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Ortskern, das Eisenbahnerbe und die umliegende Berglandschaft.",
    "cta": "Semmering auf der Karte entdecken",
    "storyTitle": "Die Bahn, die die Alpen öffnete",
    "factLabel": "Schon gewusst?",
    "fact": "1998 wurde die Semmeringbahn als erste Eisenbahnstrecke in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Die Semmeringbahn überquert auf dem Krauselklause-Viadukt ein alpines Tal",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück nach Niederösterreich",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Jahrhundertelang war der Semmering ein anspruchsvoller Alpenübergang. Die von Carl Ritter von Ghega geplante und zwischen 1848 und 1854 gebaute Eisenbahn veränderte seine Bedeutung. Tunnel, Viadukte und steinerne Bogenbrücken machten die Gebirgsquerung möglich. Der 41 Kilometer lange Abschnitt wurde zu einem Meilenstein des frühen Eisenbahnbaus. Die bessere Verbindung mit Wien brachte Ausflügler und Sommergäste in die Berge. Ab 1879 entstand eine Kolonie aus Hotels und Villen. Das Südbahnhotel öffnete 1882, das Panhans folgte 1888; an den Hängen entwickelte sich eine charakteristische Architektur der Jahrhundertwende. Der Semmering wurde zu einem mondänen Höhenkurort. 1998 erhielt die Bahn den UNESCO-Welterbestatus."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Semmering – UNESCO railway heritage and historic villas | Europe Explorer",
    "description": "Explore Semmering, an Alpine resort shaped by its UNESCO-listed mountain railway, grand hotels, viaducts and historic villas.",
    "kicker": "An Alpine resort shaped by the railway",
    "lead": "Semmering brings together remarkable railway heritage, mountain scenery and the architecture of a once-fashionable Alpine retreat.",
    "support": "Explore Semmering’s village centre, railway heritage and surrounding mountain landscape on the Europe Explorer map.",
    "cta": "Explore Semmering on the map",
    "storyTitle": "The railway that opened the Alps",
    "factLabel": "Did you know?",
    "fact": "In 1998, the Semmering Railway became the first railway line to be inscribed on the UNESCO World Heritage List.",
    "imageAlt": "The Semmering Railway crossing an Alpine valley on the Krauselklause viaduct",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Lower Austria",
    "tag": "DISCOVERY MAP",
    "story": "For centuries, the Semmering was a difficult Alpine pass. The railway planned by Carl Ritter von Ghega and built between 1848 and 1854 transformed its role. Tunnels, viaducts and stone-arched bridges carried the line across the mountains. Its 41-kilometre section became a landmark of early railway engineering. Easier access from Vienna brought day-trippers and summer visitors into the hills. From 1879, a colony of hotels and villas began to take shape. The Südbahnhotel opened in 1882, followed by the Panhans in 1888, and the slopes acquired a distinctive turn-of-the-century character. Semmering became a fashionable Alpine resort and high-altitude health retreat. In 1998, the railway joined the UNESCO World Heritage List."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Semmering – ferrocarril UNESCO y villas históricas | Europe Explorer",
    "description": "Descubre Semmering, un destino alpino marcado por su ferrocarril de montaña UNESCO, sus viaductos y sus villas históricas.",
    "kicker": "Un destino alpino nacido con el ferrocarril",
    "lead": "Semmering reúne un patrimonio ferroviario excepcional, paisajes de montaña y la arquitectura de un antiguo balneario elegante.",
    "support": "Explora el centro de Semmering, su patrimonio ferroviario y el paisaje alpino en el mapa de Europe Explorer.",
    "cta": "Explorar Semmering en el mapa",
    "storyTitle": "El ferrocarril que abrió los Alpes",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1998, el ferrocarril de Semmering fue la primera línea ferroviaria inscrita en la Lista del Patrimonio Mundial de la UNESCO.",
    "imageAlt": "El ferrocarril de Semmering cruza un valle alpino por el viaducto de Krauselklause",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Baja Austria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Durante siglos, el Semmering fue un paso alpino difícil. El ferrocarril proyectado por Carl Ritter von Ghega y construido entre 1848 y 1854 transformó su importancia. Túneles, viaductos y puentes de arcos de piedra permitieron atravesar las montañas. Su tramo de 41 kilómetros se convirtió en un hito de la ingeniería ferroviaria. La conexión más fácil con Viena atrajo excursionistas y visitantes de verano. Desde 1879 comenzó a formarse una colonia de hoteles y villas. El Südbahnhotel abrió en 1882 y el Panhans en 1888; las laderas adquirieron una arquitectura característica de fin de siglo. Semmering se convirtió en un elegante destino alpino y balneario de altura. En 1998, el ferrocarril fue inscrito en la Lista del Patrimonio Mundial de la UNESCO."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Semmering – chemin de fer UNESCO et villas historiques | Europe Explorer",
    "description": "Découvrez Semmering, station alpine façonnée par sa ligne ferroviaire classée à l’UNESCO, ses viaducs et ses villas historiques.",
    "kicker": "Une station alpine façonnée par le chemin de fer",
    "lead": "Semmering associe un patrimoine ferroviaire exceptionnel, des paysages de montagne et l’architecture d’une ancienne villégiature élégante.",
    "support": "Explorez le centre de Semmering, son patrimoine ferroviaire et les montagnes environnantes sur la carte Europe Explorer.",
    "cta": "Explorer Semmering sur la carte",
    "storyTitle": "Le chemin de fer qui ouvrit les Alpes",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1998, la ligne du Semmering fut la première ligne ferroviaire inscrite au patrimoine mondial de l’UNESCO.",
    "imageAlt": "Le chemin de fer du Semmering franchit une vallée alpine sur le viaduc de Krauselklause",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Basse-Autriche",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Pendant des siècles, le Semmering fut un passage alpin difficile. Le chemin de fer conçu par Carl Ritter von Ghega et construit entre 1848 et 1854 transforma son destin. Tunnels, viaducs et ponts en arc de pierre permirent de franchir les montagnes. Son tronçon de 41 kilomètres devint un jalon de l’ingénierie ferroviaire. La liaison plus facile avec Vienne attira excursionnistes et villégiateurs. À partir de 1879, une colonie d’hôtels et de villas prit forme. Le Südbahnhotel ouvrit en 1882, puis le Panhans en 1888 ; les pentes se couvrirent d’une architecture du tournant du siècle. Semmering devint une station alpine à la mode et une villégiature climatique d’altitude. En 1998, la ligne fut inscrite au patrimoine mondial de l’UNESCO."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Semmering – ferrovia UNESCO e ville storiche | Europe Explorer",
    "description": "Scopri Semmering, località alpina segnata dalla ferrovia di montagna UNESCO, dai viadotti e dalle ville storiche.",
    "kicker": "Una località alpina plasmata dalla ferrovia",
    "lead": "Semmering unisce un eccezionale patrimonio ferroviario, paesaggi montani e l’architettura di un’elegante stazione di villeggiatura.",
    "support": "Esplora il centro di Semmering, il patrimonio ferroviario e il paesaggio alpino circostante sulla mappa Europe Explorer.",
    "cta": "Esplora Semmering sulla mappa",
    "storyTitle": "La ferrovia che aprì le Alpi",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1998 la ferrovia del Semmering fu la prima linea ferroviaria iscritta nella Lista del Patrimonio Mondiale UNESCO.",
    "imageAlt": "La ferrovia del Semmering attraversa una valle alpina sul viadotto Krauselklause",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le altre otto destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Bassa Austria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Per secoli il Semmering fu un difficile valico alpino. La ferrovia progettata da Carl Ritter von Ghega e costruita tra il 1848 e il 1854 ne trasformò il ruolo. Gallerie, viadotti e ponti ad arcate in pietra permisero di attraversare le montagne. Il tratto di 41 chilometri divenne una pietra miliare della prima ingegneria ferroviaria. Il collegamento più agevole con Vienna attirò escursionisti e ospiti estivi. Dal 1879 si sviluppò una colonia di alberghi e ville. Il Südbahnhotel aprì nel 1882 e il Panhans nel 1888; i pendii acquisirono un’architettura tipica della fine del secolo. Semmering divenne una rinomata località alpina e stazione climatica d’altitudine. Nel 1998 la ferrovia entrò nella Lista del Patrimonio Mondiale UNESCO."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Semmering – UNESCO-spoorlijn en historische villa’s | Europe Explorer",
    "description": "Ontdek Semmering, een Alpenplaats gevormd door de UNESCO-spoorlijn, indrukwekkende viaducten, grand hotels en historische villa’s.",
    "kicker": "Een Alpenplaats gevormd door de spoorlijn",
    "lead": "Semmering verbindt bijzonder spoorwegerfgoed met berglandschap en de architectuur van een voormalig mondain vakantieoord.",
    "support": "Verken het dorpscentrum, het spoorwegerfgoed en het omliggende berglandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Semmering op de kaart",
    "storyTitle": "De spoorlijn die de Alpen ontsloot",
    "factLabel": "Wist je dat?",
    "fact": "In 1998 werd de Semmeringspoorlijn als eerste spoorlijn opgenomen op de Werelderfgoedlijst van UNESCO.",
    "imageAlt": "De Semmeringspoorlijn steekt een Alpendal over via het Krauselklause-viaduct",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Neder-Oostenrijk",
    "tag": "ONTDEKKINGSKAART",
    "story": "Eeuwenlang was de Semmering een lastige Alpenpas. De spoorlijn, ontworpen door Carl Ritter von Ghega en aangelegd tussen 1848 en 1854, veranderde zijn betekenis. Tunnels, viaducten en stenen boogbruggen maakten de oversteek door de bergen mogelijk. Het traject van 41 kilometer werd een mijlpaal in de vroege spoorwegbouw. De betere verbinding met Wenen bracht dagjesmensen en zomergasten naar de bergen. Vanaf 1879 ontstond een kolonie van hotels en villa’s. Het Südbahnhotel opende in 1882 en in 1888 volgde de Panhans; de hellingen kregen een kenmerkende architectuur uit de eeuwwisseling. Semmering groeide uit tot een mondaine bergplaats en hooggelegen kuuroord. In 1998 werd de spoorlijn opgenomen op de Werelderfgoedlijst van UNESCO."
  }
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function typeLabel(type, lang) {
  const labels = {
    cs:{city:'Město',landmark:'Památka',museum:'Muzeum',natural_place:'Přírodní místo',other:'Místo k objevování'},
    de:{city:'Stadt',landmark:'Sehenswürdigkeit',museum:'Museum',natural_place:'Naturort',other:'Ort zum Entdecken'},
    en:{city:'City',landmark:'Landmark',museum:'Museum',natural_place:'Natural place',other:'Place to discover'},
    es:{city:'Ciudad',landmark:'Monumento',museum:'Museo',natural_place:'Lugar natural',other:'Lugar por descubrir'},
    fr:{city:'Ville',landmark:'Monument',museum:'Musée',natural_place:'Site naturel',other:'Lieu à découvrir'},
    it:{city:'Città',landmark:'Monumento',museum:'Museo',natural_place:'Luogo naturale',other:'Luogo da scoprire'},
    nl:{city:'Stad',landmark:'Bezienswaardigheid',museum:'Museum',natural_place:'Natuurgebied',other:'Plek om te ontdekken'}
  }
  return (labels[lang] || labels.en)[type] || (labels[lang] || labels.en).other
}
function renderRelatedCards(items, lang) {
  return items.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const image = photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="6000" height="4000"><span class="related-photo-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="related-item"><a class="related-card" href="/' + lang + escapeHtml(item.route) + '"><span class="related-copy"><strong>' + escapeHtml(item.name) + '</strong><span class="related-type">' + escapeHtml(typeLabel(item.type, lang)) + '</span><span class="related-distance">' + escapeHtml(LANGS[lang].distance) + ' ' + escapeHtml(item.distance_km) + ' km</span></span>' + (photo ? '<span class="related-media">' + image.split('<span class="related-photo-credit">')[0] + '</span>' : '') + '</a>' + (photo ? '<span class="related-credit">' + image.split('<span class="related-photo-credit">')[1].replace('</span>', '') + '</span>' : '') + '</article>'
  }).join('')
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Semmering</span></nav>'
  const jsonLd = [
    { '@context':'https://schema.org', '@type':'City', name:'Semmering', containedInPlace:{ '@type':'AdministrativeArea', name:t.region }, description:t.description, url:canonical },
    { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[
      { '@type':'ListItem', position:1, name:t.country, item:SITE+'/'+lang+COUNTRY_PATH },
      { '@type':'ListItem', position:2, name:t.region, item:SITE+'/'+lang+REGION_PATH },
      { '@type':'ListItem', position:3, name:'Semmering', item:canonical }
    ]}
  ]
  const relations = await getDestinationRelations(DESTINATION_ID)
  const related = relations?.[lang] || []
  const relatedCards = renderRelatedCards(related, lang)
  const landmarks = destinationRegistry.destinations.filter(item => item.parent_id === DESTINATION_ID && item.record_status === 'active' && ['source_implemented','published'].includes(item.publication_status) && item.route && item.supported_languages?.includes(lang))
  const landmarkCards = landmarks.map(item => {
    const photo = destinationPhotoIndex.photos?.[item.id]
    const name = escapeHtml(item.localized_names?.[lang] || item.name)
    const card = '<a class="landmark-card" href="/' + lang + escapeHtml(item.route) + '"><span class="landmark-name">' + name + ' <span aria-hidden="true">↗</span></span>' + (photo ? '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async" width="160" height="112">' : '') + '</a>'
    const credit = photo ? '<span class="landmark-credit">Photo: ' + escapeHtml(photo.author) + ' · <a href="' + escapeHtml(photo.filePage) + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + escapeHtml(photo.licenseUrl) + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(photo.license) + '</a></span>' : ''
    return '<article class="landmark-item">' + card + credit + '</article>'
  }).join('')
  const landmarkSection = landmarks.length ? '<section class="landmarks" aria-labelledby="landmarks-title"><h2 id="landmarks-title">' + (lang === 'cs' ? 'Památky a místa v Semmeringu' : lang === 'de' ? 'Sehenswürdigkeiten und Orte in Semmering' : lang === 'en' ? 'Landmarks and places in Semmering' : lang === 'es' ? 'Monumentos y lugares de Semmering' : lang === 'fr' ? 'Monuments et lieux de Semmering' : lang === 'it' ? 'Monumenti e luoghi di Semmering' : 'Bezienswaardigheden en plekken in Semmering') + '</h2><div class="landmark-grid">' + landmarkCards + '</div></section>' : ''
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.landmarks,.related{padding:38px clamp(22px,5.5vw,90px);border-top:1px solid #263647}.landmarks h2,.related h2{font:700 clamp(22px,3vw,32px) Manrope,sans-serif;color:#f4f1e9;margin:8px 0}.landmarks p,.related p{color:#aab8c2;line-height:1.7;max-width:760px}.landmark-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}.landmark-item{min-width:0}.landmark-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.landmark-card img{width:34%;max-width:160px;min-width:100px;height:92px;object-fit:cover;border-radius:5px}.landmark-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.landmark-credit a,.related-credit a{color:#d5ae80;text-decoration:none}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.related-item{min-width:0}.related-card{display:flex;align-items:stretch;justify-content:space-between;gap:12px;min-height:116px;padding:13px;border:1px solid #34495b;border-radius:8px;background:#142437;color:#eef2f4;text-decoration:none}.related-card:focus-visible{outline:2px solid #f2a65a;outline-offset:3px}.related-copy{display:flex;min-width:0;flex:1;flex-direction:column;justify-content:center;gap:7px}.related-copy strong{font:650 15px Manrope,sans-serif;overflow-wrap:anywhere}.related-type,.related-distance{font-size:12px;color:#aab8c2}.related-distance{color:#e5a45f;font-family:'DM Mono',monospace}.related-media{flex:0 0 34%;max-width:180px;min-width:100px;display:flex;align-items:center}.related-media img{display:block;width:100%;height:100px;object-fit:cover;border-radius:5px}.related-credit{display:block;padding:5px 3px 0;color:#8798a5;font-size:10px;line-height:1.5}.related-credit a{color:#d5ae80;text-decoration:none}.region-back{display:inline-block;margin-top:12px;color:#f2b36e;text-decoration:none;font-weight:700}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Semmering</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async" width="${PHOTO.width}" height="${PHOTO.height}"><figcaption class="photo-credit">Photo: ${escapeHtml(PHOTO.author)} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${landmarkSection}
<section class="related" aria-labelledby="related-title"><p class="footer">${escapeHtml(t.tag)}</p><h2 id="related-title">${escapeHtml(t.relatedHeading)}</h2><p>${escapeHtml(t.relatedIntro)}</p><div class="related-grid">${relatedCards}</div><a class="region-back" href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></section>
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang==='cs'?'Zpět na Europe Explorer':lang==='de'?'Zurück zu Europe Explorer':lang==='en'?'Back to Europe Explorer':lang==='es'?'Volver a Europe Explorer':lang==='fr'?'Retour à Europe Explorer':lang==='it'?'Torna a Europe Explorer':'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type':'text/html; charset=utf-8', 'cache-control':'public, max-age=300, s-maxage=1800', 'x-content-type-options':'nosniff' } })
}
