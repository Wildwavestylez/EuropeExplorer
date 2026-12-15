import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ligist'
const DESTINATION_ID = 'at-ligist'
const CENTER = { lat: '46.99309', lon: '15.20795', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Ligist_Marktort_03.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ligist_Marktort_03.jpg',
  author: 'Liuthalas',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5184,
  height: 3888
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Ligist – středověký trh, hrad Lubgast a víno Schilcher | Europe Explorer",
    "description": "Objevte Ligist v západním Štýrsku: historický trh z roku 1464, zříceninu hradu Lubgast, keltské Dietenberg a tradici vína Schilcher.",
    "kicker": "Trhová obec mezi hradem, keltskými stopami a vinicemi",
    "lead": "Ligist spojuje středověký příběh trhové obce s krajinou západního Štýrska. Nad historickým náměstím se připomíná hrad Lubgast, zatímco okolní svahy dávají vzniknout vínu Schilcher.",
    "support": "Prozkoumejte historické centrum Ligistu, hradní zříceninu i vinařskou krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Ligist na mapě",
    "storyTitle": "Od Lubgastu k trhové obci Schilcherlandu",
    "factLabel": "Věděli jste?",
    "fact": "Císař Fridrich III. povýšil Ligist na trhovou obec 9. prosince 1464; původní listina se dochovala.",
    "imageAlt": "Pohled z hradní zříceniny Lubgast na historické centrum Ligistu a okolní zelené kopce.",
    "back": "Zpět do Štýrska",
    "story": "Ligist leží v západním Štýrsku na začátku Schilcherovy vinné stezky, mezi lesy, sady a vinicemi. První písemná zmínka z roku 1173 uvádí slovanské jméno Luibegast. Roku 1273 vysvětil salcburský arcibiskup Bernhard II. zdejší kostel a hrad Lubgast byl spojen s místním rytířským životem. Císař Fridrich III. povýšil Ligist 9. prosince 1464 na trhovou obec. Po staletí tu pracovaly hamry podél potoka Ligistbach. Na Dietenbergu připomínají archeologické pozůstatky a rekonstruovaný keltský dům výšinné sídliště z doby kolem roku 300 př. n. l. V 17. století se zde rozšířila réva Blauer Wildbacher, z níž vzniká růžový Schilcher. Náměstí, zřícenina Lubgast, kostel sv. Kateřiny a muzeum v bývalém hamerním domě propojují dějiny řemesel s vinařskou krajinou a pěšími stezkami."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Ligist – Marktgeschichte, Burgruine Lubgast und Schilcher | Europe Explorer",
    "description": "Entdecken Sie Ligist in der Weststeiermark: den Markt von 1464, die Burgruine Lubgast, keltische Spuren am Dietenberg und den Schilcherwein.",
    "kicker": "Historischer Markt zwischen Burg, Kelten und Weinbergen",
    "lead": "Ligist verbindet seine mittelalterliche Marktgeschichte mit der Weinlandschaft der Weststeiermark. Über dem Ortskern erinnert die Ruine Lubgast an die Ritterzeit; an den Hängen wächst die Traube für den Schilcher.",
    "support": "Entdecken Sie Ligists historischen Ortskern, die Burgruine und die Weinlandschaft auf der Europe-Explorer-Karte.",
    "cta": "Ligist auf der Karte entdecken",
    "storyTitle": "Von Lubgast zum Markt an der Schilcherweinstraße",
    "factLabel": "Wussten Sie schon?",
    "fact": "Kaiser Friedrich III. erhob Ligist am 9. Dezember 1464 zum Markt; die Originalurkunde ist erhalten.",
    "imageAlt": "Blick von der Burgruine Lubgast auf den historischen Ortskern von Ligist und die grünen Hügel.",
    "back": "Zurück zur Steiermark",
    "story": "Ligist liegt in der Weststeiermark am Beginn der Schilcherweinstraße, zwischen Wäldern, Obstgärten und Weinhängen. Erstmals erwähnt wurde der Ort 1173 unter dem slawischen Namen Luibegast. 1273 weihte Erzbischof Bernhard II. von Salzburg die Kirche; die Veste Lubgast war mit dem Ritterleben der Region verbunden. Am 9. Dezember 1464 erhob Kaiser Friedrich III. Ligist zum Markt. Hammerwerke am Ligistbach prägten den Ort. Auf dem Dietenberg erinnern Funde und ein rekonstruiertes Keltenhaus an eine Höhensiedlung um 300 v. Chr. Im 17. Jahrhundert wurde die Blaue-Wildbacher-Rebe heimisch, aus der der roséfarbene Schilcher entsteht. Marktplatz, Burgruine Lubgast, Pfarrkirche St. Katharina und das Heimatmuseum im ehemaligen Hammerhaus verbinden Geschichte mit Weinlandschaft und Wanderwegen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Ligist – medieval market, Lubgast castle ruins and Schilcher wine | Europe Explorer",
    "description": "Discover Ligist in western Styria: its 1464 market charter, Lubgast castle ruins, Celtic traces on Dietenberg and Schilcher wine heritage.",
    "kicker": "A historic market town among castle ruins and vineyards",
    "lead": "Ligist brings together a medieval market-town story and the vineyard landscape of western Styria. Above the centre, Lubgast recalls the age of knights, while nearby slopes produce the region’s distinctive Schilcher wine.",
    "support": "Explore Ligist’s historic centre, castle ruins and surrounding wine country on the Europe Explorer map.",
    "cta": "Explore Ligist on the map",
    "storyTitle": "From Lubgast fortress to the Schilcher Wine Road",
    "factLabel": "Did you know?",
    "fact": "Emperor Frederick III granted Ligist market status on 9 December 1464; the original charter still survives.",
    "imageAlt": "View from the Lubgast castle ruins over Ligist’s historic centre and surrounding green hills.",
    "back": "Back to Styria",
    "story": "Ligist lies in western Styria at the beginning of the Schilcher Wine Road, among wooded hills, orchards and vineyards. Its first recorded mention dates to 1173, under the Slavic name Luibegast. In 1273, Archbishop Bernhard II of Salzburg consecrated the local church; the fortress of Lubgast belonged to the region’s medieval story. On 9 December 1464, Emperor Frederick III raised Ligist to market-town status. On Dietenberg, a reconstructed Celtic house recalls a hilltop settlement from around 300 BC. In the seventeenth century, the Blauer Wildbacher grape became established here and produced Schilcher, the region’s distinctive rosé. The market square, Lubgast castle ruins, St Catherine’s church and a museum in a former hammer mill connect this history with vineyards and walking trails."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Ligist – mercado medieval, ruinas de Lubgast y vino Schilcher | Europe Explorer",
    "description": "Descubre Ligist, en Estiria occidental: su carta de mercado de 1464, las ruinas de Lubgast, los vestigios celtas de Dietenberg y el vino Schilcher.",
    "kicker": "Un mercado histórico entre ruinas, colinas y viñedos",
    "lead": "Ligist reúne la historia de un mercado medieval y el paisaje vitícola de Estiria occidental. Sobre el centro se alzan las ruinas de Lubgast, mientras las laderas cercanas producen el característico vino Schilcher.",
    "support": "Explora el centro histórico de Ligist, las ruinas del castillo y los viñedos en el mapa de Europe Explorer.",
    "cta": "Explorar Ligist en el mapa",
    "storyTitle": "De la fortaleza de Lubgast a la Ruta del Vino Schilcher",
    "factLabel": "¿Sabía que…?",
    "fact": "El emperador Federico III concedió a Ligist el rango de mercado el 9 de diciembre de 1464; se conserva el documento original.",
    "imageAlt": "Vista desde las ruinas de Lubgast hacia el centro histórico de Ligist y las colinas verdes.",
    "back": "Volver a Estiria",
    "story": "Ligist se encuentra en la Estiria occidental, al comienzo de la Ruta del Vino Schilcher, entre colinas boscosas, huertos y viñedos. Su primera mención documental data de 1173, con el nombre eslavo Luibegast. En 1273, el arzobispo de Salzburgo Bernhard II consagró la iglesia local; la fortaleza de Lubgast estaba ligada a la nobleza caballeresca. El 9 de diciembre de 1464, el emperador Federico III concedió a Ligist el rango de mercado. En Dietenberg, una casa celta reconstruida recuerda un asentamiento de alrededor del año 300 a. C. En el siglo XVII se introdujo la variedad Blauer Wildbacher, con la que se elabora el rosado Schilcher. La plaza, las ruinas de Lubgast, la iglesia de Santa Catalina y el museo local reúnen estas huellas entre viñedos y senderos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Ligist – marché médiéval, ruines de Lubgast et vin Schilcher | Europe Explorer",
    "description": "Découvrez Ligist en Styrie occidentale : son statut de marché de 1464, les ruines de Lubgast, les traces celtes du Dietenberg et le Schilcher.",
    "kicker": "Un ancien marché entre château, traces celtes et vignobles",
    "lead": "Ligist associe une histoire de marché médiéval aux paysages viticoles de la Styrie occidentale. Au-dessus du centre, les ruines de Lubgast évoquent les chevaliers ; les coteaux voisins donnent le Schilcher.",
    "support": "Explorez le centre historique de Ligist, les ruines du château et les vignobles sur la carte Europe Explorer.",
    "cta": "Explorer Ligist sur la carte",
    "storyTitle": "De la forteresse de Lubgast à la route des vins du Schilcher",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’empereur Frédéric III accorda à Ligist le statut de marché le 9 décembre 1464 ; l’acte original est conservé.",
    "imageAlt": "Vue depuis les ruines de Lubgast sur le centre historique de Ligist et les collines verdoyantes.",
    "back": "Retour en Styrie",
    "story": "Ligist se situe en Styrie occidentale, au départ de la route des vins du Schilcher, entre collines boisées, vergers et vignobles. La première mention écrite remonte à 1173, sous le nom slave de Luibegast. En 1273, l’archevêque de Salzbourg Bernhard II consacra l’église ; la forteresse de Lubgast était liée à la vie chevaleresque locale. Le 9 décembre 1464, l’empereur Frédéric III éleva Ligist au rang de marché. Sur le Dietenberg, une maison celte reconstituée rappelle un habitat datant d’environ 300 av. J.-C. Au XVIIe siècle, le cépage Blauer Wildbacher s’y implanta et donna le Schilcher, un rosé régional. La place, les ruines de Lubgast, l’église Sainte-Catherine et le musée local relient cette histoire aux coteaux viticoles et aux sentiers."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Ligist – mercato medievale, rovine di Lubgast e vino Schilcher | Europe Explorer",
    "description": "Scoprite Ligist nella Stiria occidentale: il privilegio di mercato del 1464, le rovine di Lubgast, le tracce celtiche sul Dietenberg e lo Schilcher.",
    "kicker": "Un borgo storico tra castello, tracce celtiche e vigneti",
    "lead": "Ligist unisce la storia di un mercato medievale al paesaggio viticolo della Stiria occidentale. Sopra il centro, le rovine di Lubgast ricordano i cavalieri; sui pendii vicini nasce il caratteristico vino Schilcher.",
    "support": "Esplorate il centro storico di Ligist, le rovine del castello e i vigneti sulla mappa Europe Explorer.",
    "cta": "Esplora Ligist sulla mappa",
    "storyTitle": "Dalla fortezza di Lubgast alla Strada del vino Schilcher",
    "factLabel": "Lo sapevate?",
    "fact": "L’imperatore Federico III elevò Ligist al rango di mercato il 9 dicembre 1464; l’atto originale è conservato.",
    "imageAlt": "Veduta dalle rovine di Lubgast sul centro storico di Ligist e sulle colline verdi circostanti.",
    "back": "Torna in Stiria",
    "story": "Ligist si trova nella Stiria occidentale, all’inizio della Strada del vino Schilcher, tra colline boscose, frutteti e vigneti. La prima menzione documentaria risale al 1173, con il nome slavo Luibegast. Nel 1273 l’arcivescovo di Salisburgo Bernhard II consacrò la chiesa; la fortezza di Lubgast era legata alla vita cavalleresca locale. Il 9 dicembre 1464 l’imperatore Federico III elevò Ligist al rango di mercato. Sul Dietenberg, una casa celtica ricostruita ricorda un insediamento d’altura di circa il 300 a.C. Nel XVII secolo si diffuse il vitigno Blauer Wildbacher, da cui nasce lo Schilcher, il rosato tipico della regione. La piazza, le rovine di Lubgast, la chiesa di Santa Caterina e il museo nell’antica casa dei magli raccontano queste stratificazioni tra vigneti e sentieri."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Ligist – middeleeuwse markt, kasteelruïne Lubgast en Schilcher | Europe Explorer",
    "description": "Ontdek Ligist in West-Stiermarken: de marktoorkonde uit 1464, de ruïne Lubgast, Keltische sporen op de Dietenberg en Schilcherwijn.",
    "kicker": "Historische markt tussen kasteelruïne en wijngaarden",
    "lead": "Ligist verbindt een middeleeuwse marktgeschiedenis met het wijnlandschap van West-Stiermarken. Boven het centrum herinneren de ruïnes van Lubgast aan de riddertijd; op de hellingen groeit de druif voor Schilcher.",
    "support": "Ontdek het historische centrum van Ligist, de kasteelruïne en de wijngaarden op de Europe Explorer-kaart.",
    "cta": "Ontdek Ligist op de kaart",
    "storyTitle": "Van burcht Lubgast naar de Schilcher-wijnroute",
    "factLabel": "Wist u dat?",
    "fact": "Keizer Frederik III verhief Ligist op 9 december 1464 tot marktstad; de oorspronkelijke oorkonde is bewaard gebleven.",
    "imageAlt": "Uitzicht vanaf de ruïne Lubgast over het historische centrum van Ligist en de groene heuvels.",
    "back": "Terug naar Stiermarken",
    "story": "Ligist ligt in West-Stiermarken aan het begin van de Schilcher-wijnroute, tussen beboste heuvels, boomgaarden en wijngaarden. De plaats wordt voor het eerst vermeld in 1173, onder de Slavische naam Luibegast. In 1273 wijdde aartsbisschop Bernhard II van Salzburg de kerk; de burcht Lubgast was verbonden met het ridderlijke leven in de streek. Op 9 december 1464 verhief keizer Frederik III Ligist tot marktstad. Op de Dietenberg herinnert een gereconstrueerd Keltisch huis aan een nederzetting uit ongeveer 300 v.Chr. In de zeventiende eeuw werd de druif Blauer Wildbacher hier geïntroduceerd; daarvan wordt de rosé Schilcher gemaakt. Het marktplein, de ruïne Lubgast, de Sint-Catharinakerk en het streekmuseum in het voormalige hamerhuis verbinden deze geschiedenis met wijngaarden en wandelpaden."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ligist</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Ligist', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.99309, longitude: 15.20795 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Ligist', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ligist</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
