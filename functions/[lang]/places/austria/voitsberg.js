import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/voitsberg'
const DESTINATION_ID = 'at-voitsberg'
const CENTER = { lat: '47.049231', lon: '15.150093', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Rathaus_Voitsberg_from_Schlossberg.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rathaus_Voitsberg_from_Schlossberg.jpg',
  author: 'Herzi Pinki',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4916,
  height: 3456
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Voitsberg – středověké město pod hradem Obervoitsberg | Europe Explorer",
    "description": "Objevte Voitsberg v západním Štýrsku: středověké město s hradem Obervoitsberg, historickým náměstím a radnicí Kunsthaus od Arika Brauera.",
    "kicker": "Středověké město v údolí Kainachu",
    "lead": "Voitsberg vyrostl pod hradem Obervoitsberg na obchodních cestách západního Štýrska. Jeho příběh spojuje středověké městské hradby, hornickou minulost i výraznou uměleckou podobu dnešní radnice.",
    "support": "Prozkoumejte historické centrum Voitsbergu, hradní návrší i další místa západního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Voitsberg na mapě",
    "storyTitle": "Od hradu na návrší k městu uhlí a umění",
    "factLabel": "Věděli jste?",
    "fact": "Voitsberg je jako trh a město výslovně doložen už roku 1245.",
    "imageAlt": "Radnice Kunsthaus Rathaus a kostel sv. Michaela ve Voitsbergu, pohled ze zámeckého návrší.",
    "relatedHeading": "Pokračujte v objevování Evropy",
    "relatedIntro": "Osm nejbližších dalších destinací podle přímé vzdálenosti bez ohledu na státní hranice.",
    "distance": "cca",
    "back": "Zpět do Štýrska",
    "tag": "MAPA OBJEVOVÁNÍ",
    "story": "Voitsberg vyrostl v údolí Kainachu na místě, které spojovalo cesty ze západního Štýrska směrem k hornatému vnitrozemí. Už roku 1103 se v pramenech objevuje někdejší osada Zederniza a před rokem 1170 začala na návrší vznikat hradní pevnost Obervoitsberg. Pod ní se rozvíjelo plánovitě založené tržiště; roku 1245 je Voitsberg doložen jako „forum et civitas“, tedy trh a město. Středověké brány a hradby chránily obchodní centrum, kterým proudilo železo, sůl i víno. Jeho podobu dodnes připomíná dlouhé náměstí s měšťanskými domy, kostely sv. Michaela a sv. Josefa i zřícenina nad střechami. V 19. století přinesla těžba hnědého uhlí, železnice a továrny nový hospodářský vzestup. Dnešní radnice na Hauptplatzu zaujme podobou Kunsthaus Rathaus, kterou navrhl umělec Arik Brauer."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Voitsberg – mittelalterliche Stadt unter der Burg Obervoitsberg | Europe Explorer",
    "description": "Entdecken Sie Voitsberg in der Weststeiermark: eine historische Stadt mit Burg Obervoitsberg, altem Hauptplatz und dem Kunsthaus Rathaus von Arik Brauer.",
    "kicker": "Eine mittelalterliche Stadt im Kainachtal",
    "lead": "Voitsberg entstand unterhalb der Burg Obervoitsberg an den Handelswegen der Weststeiermark. Seine Geschichte verbindet mittelalterliche Stadtmauern, Bergbau und das markante Kunsthaus Rathaus.",
    "support": "Entdecken Sie Voitsbergs historisches Zentrum, den Burgberg und weitere Orte der Weststeiermark auf der Europe-Explorer-Karte.",
    "cta": "Voitsberg auf der Karte entdecken",
    "storyTitle": "Von der Burgstadt zum Ort von Kohle und Kunst",
    "factLabel": "Schon gewusst?",
    "fact": "1245 wird Voitsberg ausdrücklich als Markt und Stadt genannt.",
    "imageAlt": "Das Kunsthaus Rathaus und der Turm der Michaelskirche in Voitsberg, vom Schlossberg aus gesehen.",
    "relatedHeading": "Europa weiter entdecken",
    "relatedIntro": "Die acht nächstgelegenen anderen Ziele nach Luftlinienentfernung, unabhängig von Staatsgrenzen.",
    "distance": "ca.",
    "back": "Zurück in die Steiermark",
    "tag": "ENTDECKUNGSKARTE",
    "story": "Voitsberg entstand im Kainachtal im weststeirischen Hügelland. Zederniza ist 1103 belegt; vor 1170 begann der Bau der Burg Obervoitsberg. Darunter entwickelte sich ein Markt. 1245 wird Voitsberg als „forum et civitas“, als Markt und Stadt, genannt. Mauern und Tore schützten den Handelsort, an dem Eisen, Salz und Wein umgesetzt wurden. Das Hauptplatz-Ensemble mit Bürgerhäusern sowie die Kirchen St. Michael und St. Josef bewahren Spuren dieser Zeit. Die Ruine Obervoitsberg erinnert an die Anfänge. Schloss Greißenegg mit Park und Grafenteich ergänzt das historische Stadtbild. Im 19. Jahrhundert veränderten Braunkohlebergbau, Eisenbahn und Fabriken die Stadt. Heute fällt das Rathaus am Hauptplatz als Kunsthaus Rathaus auf; seine besondere Fassade gestaltete der Künstler Arik Brauer."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Voitsberg – a medieval Styrian town beneath Obervoitsberg Castle | Europe Explorer",
    "description": "Discover Voitsberg in western Styria, with Obervoitsberg Castle, a historic main square and the Arik Brauer-designed Kunsthaus Rathaus.",
    "kicker": "A medieval town in the Kainach Valley",
    "lead": "Voitsberg grew beneath Obervoitsberg Castle along western Styria’s historic trade routes. Its story brings together medieval fortifications, a mining past and the striking artistic design of its town hall.",
    "support": "Explore Voitsberg’s historic centre, castle hill and other places in western Styria on the Europe Explorer map.",
    "cta": "Explore Voitsberg on the map",
    "storyTitle": "From castle town to a place of coal and art",
    "factLabel": "Did you know?",
    "fact": "Voitsberg was explicitly recorded as both a market and a town in 1245.",
    "imageAlt": "Voitsberg town hall, the Kunsthaus Rathaus, and St Michael’s church tower, seen from Schlossberg.",
    "relatedHeading": "Continue exploring Europe",
    "relatedIntro": "The eight nearest other destinations by straight-line distance, regardless of national borders.",
    "distance": "approx.",
    "back": "Back to Styria",
    "tag": "DISCOVERY MAP",
    "story": "Voitsberg grew in the Kainach Valley, in western Styria. Zederniza is recorded in 1103; before 1170, work had begun on Obervoitsberg Castle. A market town developed below it. In 1245, Voitsberg was named “forum et civitas” — market and town. Medieval walls and gates protected a trading centre for iron, salt and wine. The Main Square, its historic burghers’ houses and the churches of St Michael and St Joseph still recall that era. Obervoitsberg’s ruins recall the town’s beginnings. Schloss Greißenegg, with its park and pond, adds another historic setting. In the nineteenth century, lignite mining, the railway and factories transformed local life. Today, the town hall is known as Kunsthaus Rathaus, with a distinctive façade designed by artist Arik Brauer."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Voitsberg – ciudad medieval bajo el castillo de Obervoitsberg | Europe Explorer",
    "description": "Descubre Voitsberg, en la Estiria occidental: castillo medieval, plaza histórica y el ayuntamiento Kunsthaus Rathaus diseñado por Arik Brauer.",
    "kicker": "Una ciudad medieval en el valle del Kainach",
    "lead": "Voitsberg nació bajo el castillo de Obervoitsberg, junto a antiguas rutas comerciales de la Estiria occidental. Su historia une murallas medievales, minería y una sorprendente obra artística en el ayuntamiento.",
    "support": "Explora el centro histórico de Voitsberg, la colina del castillo y otros lugares de la Estiria occidental en el mapa de Europe Explorer.",
    "cta": "Explorar Voitsberg en el mapa",
    "storyTitle": "De ciudad fortificada a lugar de carbón y arte",
    "factLabel": "¿Sabías que…?",
    "fact": "En 1245 Voitsberg ya aparece expresamente como mercado y ciudad.",
    "imageAlt": "El ayuntamiento Kunsthaus Rathaus y la torre de la iglesia de San Miguel en Voitsberg, vistos desde Schlossberg.",
    "relatedHeading": "Sigue descubriendo Europa",
    "relatedIntro": "Los otros ocho destinos más cercanos en línea recta, sin tener en cuenta las fronteras nacionales.",
    "distance": "aprox.",
    "back": "Volver a Estiria",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "story": "Voitsberg creció en el valle del Kainach, en la Estiria occidental. Zederniza aparece en un documento de 1103; antes de 1170 comenzó la construcción de Obervoitsberg en la colina. A sus pies surgió un mercado. En 1245, Voitsberg fue citado como «forum et civitas», mercado y ciudad. Sus murallas protegían el comercio de hierro, sal y vino. La plaza principal y las iglesias de San Miguel y San José conservan huellas de aquella época. Las ruinas de Obervoitsberg recuerdan los orígenes de la ciudad. El castillo de Greißenegg, con su parque, completa el paisaje histórico. En el siglo XIX, la minería de lignito, el ferrocarril y las fábricas transformaron la vida local. Hoy destaca el ayuntamiento, Kunsthaus Rathaus, con una fachada diseñada por Arik Brauer."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Voitsberg – ville médiévale au pied du château d’Obervoitsberg | Europe Explorer",
    "description": "Découvrez Voitsberg en Styrie occidentale : château médiéval, place historique et hôtel de ville Kunsthaus Rathaus conçu par Arik Brauer.",
    "kicker": "Une ville médiévale dans la vallée de la Kainach",
    "lead": "Voitsberg s’est développée au pied du château d’Obervoitsberg, sur les anciennes routes commerciales de Styrie occidentale. Son histoire mêle fortifications médiévales, passé minier et création artistique contemporaine.",
    "support": "Explorez le centre historique de Voitsberg, la colline du château et d’autres lieux de Styrie occidentale sur la carte Europe Explorer.",
    "cta": "Explorer Voitsberg sur la carte",
    "storyTitle": "De la ville fortifiée à la ville du charbon et de l’art",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 1245, Voitsberg est explicitement mentionnée comme marché et ville.",
    "imageAlt": "L’hôtel de ville Kunsthaus Rathaus et le clocher de l’église Saint-Michel à Voitsberg, vus depuis le Schlossberg.",
    "relatedHeading": "Continuez à découvrir l’Europe",
    "relatedIntro": "Les huit autres destinations les plus proches à vol d’oiseau, sans tenir compte des frontières nationales.",
    "distance": "env.",
    "back": "Retour en Styrie",
    "tag": "CARTE DE DÉCOUVERTE",
    "story": "Voitsberg s’est développé dans la vallée de la Kainach, en Styrie occidentale. Zederniza est attesté en 1103 ; avant 1170, la construction d’Obervoitsberg avait commencé sur la colline. Un marché prit forme à ses pieds. En 1245, Voitsberg est mentionné comme « forum et civitas », marché et ville. Les remparts protégeaient le commerce du fer, du sel et du vin. La place principale et les églises Saint-Michel et Saint-Joseph gardent la mémoire de cette époque. Les ruines d’Obervoitsberg rappellent les débuts de la ville. Le château de Greißenegg et son parc complètent le décor. Au XIXe siècle, le lignite, le chemin de fer et les usines transformèrent la vie locale. Aujourd’hui, l’hôtel de ville se distingue comme Kunsthaus Rathaus, avec une façade conçue par l’artiste Arik Brauer."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Voitsberg – città medievale ai piedi del castello di Obervoitsberg | Europe Explorer",
    "description": "Scopri Voitsberg nella Stiria occidentale: castello medievale, piazza storica e il municipio Kunsthaus Rathaus progettato da Arik Brauer.",
    "kicker": "Una città medievale nella valle della Kainach",
    "lead": "Voitsberg nacque ai piedi del castello di Obervoitsberg, lungo le antiche vie commerciali della Stiria occidentale. La sua storia intreccia fortificazioni medievali, attività mineraria e arte contemporanea.",
    "support": "Esplora il centro storico di Voitsberg, il colle del castello e altri luoghi della Stiria occidentale sulla mappa Europe Explorer.",
    "cta": "Esplora Voitsberg sulla mappa",
    "storyTitle": "Dalla città fortificata al carbone e all’arte",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 1245 Voitsberg è citata esplicitamente come mercato e città.",
    "imageAlt": "Il municipio Kunsthaus Rathaus e il campanile della chiesa di San Michele a Voitsberg, visti dallo Schlossberg.",
    "relatedHeading": "Continua a scoprire l’Europa",
    "relatedIntro": "Le otto altre destinazioni più vicine in linea d’aria, senza considerare i confini nazionali.",
    "distance": "ca.",
    "back": "Torna in Stiria",
    "tag": "MAPPA DI SCOPERTA",
    "story": "Voitsberg si sviluppò nella valle della Kainach, lungo una via tra la Stiria occidentale e l’interno alpino. Zederniza è documentata nel 1103; prima del 1170 era iniziata la costruzione della fortezza di Obervoitsberg. Ai suoi piedi nacque un mercato. Nel 1245 Voitsberg è citata come «forum et civitas», mercato e città. Mura e porte proteggevano un centro di scambi di ferro, sale e vino. La piazza principale, le case borghesi e le chiese di San Michele e San Giuseppe conservano tracce di quell’epoca. Le rovine di Obervoitsberg ricordano le origini della città; il castello di Greißenegg e il suo parco completano il paesaggio. Nel XIX secolo lignite, ferrovia e fabbriche trasformarono la vita locale. Oggi il municipio spicca come Kunsthaus Rathaus, con una facciata progettata da Arik Brauer."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Voitsberg – middeleeuwse stad onder burcht Obervoitsberg | Europe Explorer",
    "description": "Ontdek Voitsberg in West-Stiermarken: een middeleeuwse burcht, historisch stadsplein en het door Arik Brauer ontworpen Kunsthaus Rathaus.",
    "kicker": "Een middeleeuwse stad in het Kainachdal",
    "lead": "Voitsberg ontstond onder burcht Obervoitsberg, langs de historische handelsroutes van West-Stiermarken. De stad verbindt middeleeuwse vestingwerken, een mijnbouwverleden en het opvallende kunstzinnige stadhuis.",
    "support": "Verken het historische centrum van Voitsberg, de kasteelheuvel en andere plekken in West-Stiermarken op de Europe Explorer-kaart.",
    "cta": "Ontdek Voitsberg op de kaart",
    "storyTitle": "Van vestingstad tot stad van steenkool en kunst",
    "factLabel": "Wist je dat?",
    "fact": "Voitsberg werd in 1245 uitdrukkelijk als markt én stad vermeld.",
    "imageAlt": "Het Kunsthaus Rathaus en de toren van de Sint-Michaëlkerk in Voitsberg, gezien vanaf de Schlossberg.",
    "relatedHeading": "Ontdek verder in Europa",
    "relatedIntro": "De acht andere dichtstbijzijnde bestemmingen in vogelvlucht, ongeacht landsgrenzen.",
    "distance": "ca.",
    "back": "Terug naar Stiermarken",
    "tag": "ONTDEKKINGSKAART",
    "story": "Voitsberg groeide in het Kainachdal, aan een route tussen West-Stiermarken en het Alpenbinnenland. Zederniza wordt in 1103 genoemd; vóór 1170 begon de bouw van burcht Obervoitsberg. Daaronder ontstond een marktplaats. In 1245 werd Voitsberg vermeld als ‘forum et civitas’: markt én stad. Middeleeuwse muren beschermden een handelsplaats voor ijzer, zout en wijn. Het Hauptplatz met burgerhuizen en de kerken van Sint-Michaël en Sint-Jozef bewaren sporen van die tijd. De ruïnes van Obervoitsberg herinneren aan het begin; Schloss Greißenegg met zijn park vormt een tweede historisch decor. In de negentiende eeuw veranderden bruinkoolwinning, spoorweg en fabrieken het stadsleven. Het stadhuis valt vandaag op als Kunsthaus Rathaus, met een bijzondere gevel ontworpen door Arik Brauer."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Voitsberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Voitsberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.9545, longitude: 15.88845 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Voitsberg', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Voitsberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
