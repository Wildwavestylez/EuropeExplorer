const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/kraslice'
const CENTER={lat:'50.32946',lon:'12.508842',zoom:'16'}
const COORDINATES={lat:50.323722,lon:12.517469}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Kraslice_%281%29.jpg/960px-Kraslice_%281%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Kraslice_(1).jpg",
  "author": "Vlach Pavel",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const COUNTRY={
  "cs": "Česko",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const REGION={
  "cs": "Západní Čechy",
  "de": "Westböhmen",
  "en": "West Bohemia",
  "es": "Bohemia Occidental",
  "fr": "Bohême occidentale",
  "it": "Boemia occidentale",
  "nl": "West-Bohemen"
}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Kraslice – město hudebních nástrojů, hornické minulosti a Krušných hor | Europe Explorer",
    "description": "Poznejte Kraslice: město s hradem Neuhaus v dějinách, hornickou minulostí, světoznámou výrobou hudebních nástrojů a kostelem Božího Těla.",
    "kicker": "MĚSTO HUDEBNÍCH NÁSTROJŮ · KRUŠNÉ HORY",
    "lead": "Kraslice leží v údolí Svatavy na úpatí západních Krušných hor. Jejich příběh vede od hradu Neuhaus a svobodného horního města k výrobě hudebních nástrojů, která proslavila Graslitz po celém světě.",
    "support": "Otevřete Kraslice v mapě Europe Exploreru a prozkoumejte dostupné body zájmu v údolí Svatavy a západních Krušných hor.",
    "cta": "Prozkoumat Kraslice na mapě",
    "storyTitle": "Od stříbrných a cínových dolů k městu hudby",
    "factLabel": "Věděli jste?",
    "fact": "Z továrny Bohland & Fuchs pocházela 2,5 metru vysoká subkontrabasová tuba, kterou městská historie uvádí jako největší dechový nástroj na světě.",
    "imageAlt": "Novorománský kostel Božího Těla v Kraslicích, pohled z Nerudovy ulice",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kraslice (Graslitz) – Bergbaustadt und Zentrum des Musikinstrumentenbaus | Europe Explorer",
    "description": "Entdecken Sie Kraslice (Graslitz): Burg Neuhaus, Bergbaugeschichte, berühmter Musikinstrumentenbau und die neuromanische Fronleichnamskirche.",
    "kicker": "STADT DER MUSIKINSTRUMENTE · ERZGEBIRGE",
    "lead": "Kraslice liegt im Tal der Zwodau am Fuß des westlichen Erzgebirges. Die Stadt verbindet ihre Geschichte als freie Bergstadt mit der traditionsreichen Herstellung von Musikinstrumenten, die den Namen Graslitz international bekannt machte.",
    "support": "Entdecken Sie Kraslice auf der Europe-Explorer-Karte und erkunden Sie verfügbare Sehenswürdigkeiten im Tal der Zwodau und im westlichen Erzgebirge.",
    "cta": "Kraslice auf der Karte entdecken",
    "storyTitle": "Von den Erzgruben zur Stadt der Musik",
    "factLabel": "Wussten Sie schon?",
    "fact": "Aus der Fabrik Bohland & Fuchs stammt eine 2,5 Meter hohe Subkontrabass-Tuba, die in der Stadtgeschichte als größtes Blechblasinstrument der Welt bezeichnet wird.",
    "imageAlt": "Die neuromanische Fronleichnamskirche in Kraslice, Blick aus der Nerudova-Straße",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Kraslice (Graslitz) – a town of musical instruments in the Ore Mountains | Europe Explorer",
    "description": "Discover Kraslice: Neuhaus Castle, its mining past, world-renowned musical instrument making and the Church of Corpus Christi.",
    "kicker": "THE TOWN OF MUSICAL INSTRUMENTS · ORE MOUNTAINS",
    "lead": "Kraslice lies in the Svatava valley at the foot of the western Ore Mountains. Its story runs from Neuhaus Castle and a free mining town to musical instrument making that made Graslitz known around the world.",
    "support": "Open Kraslice on the Europe Explorer map and explore available points of interest in the Svatava valley and the western Ore Mountains.",
    "cta": "Explore Kraslice on the map",
    "storyTitle": "From ore mines to a town of music",
    "factLabel": "Did you know?",
    "fact": "The Bohland & Fuchs factory made a 2.5-metre subcontrabass tuba, described in the town’s history as the world’s largest brass instrument.",
    "imageAlt": "The Neo-Romanesque Church of Corpus Christi in Kraslice, viewed from Nerudova Street",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kraslice (Graslitz) – ciudad de instrumentos musicales en los Montes Metálicos | Europe Explorer",
    "description": "Descubre Kraslice: el castillo de Neuhaus, su pasado minero, la fabricación de instrumentos musicales y la iglesia del Corpus Christi.",
    "kicker": "CIUDAD DE LOS INSTRUMENTOS MUSICALES · MONTES METÁLICOS",
    "lead": "Kraslice se encuentra en el valle del Svatava, al pie de los Montes Metálicos occidentales. Su historia une el castillo de Neuhaus y la minería con la fabricación de instrumentos musicales que dio fama internacional a Graslitz.",
    "support": "Abre Kraslice en el mapa de Europe Explorer y explora los puntos de interés disponibles en el valle del Svatava y los Montes Metálicos occidentales.",
    "cta": "Explorar Kraslice en el mapa",
    "storyTitle": "De las minas a la ciudad de la música",
    "factLabel": "¿Sabías que…?",
    "fact": "La fábrica Bohland & Fuchs construyó una tuba subcontrabajo de 2,5 metros, descrita en la historia municipal como el instrumento de metal más grande del mundo.",
    "imageAlt": "Iglesia neorrománica del Corpus Christi en Kraslice, vista desde la calle Nerudova",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kraslice (Graslitz) – ville des instruments de musique dans les monts Métallifères | Europe Explorer",
    "description": "Découvrez Kraslice : le château de Neuhaus, son passé minier, la fabrication d’instruments de musique et l’église du Corpus Christi.",
    "kicker": "VILLE DES INSTRUMENTS DE MUSIQUE · MONTS MÉTALLIFÈRES",
    "lead": "Kraslice se trouve dans la vallée de la Svatava, au pied des monts Métallifères occidentaux. Son histoire relie le château de Neuhaus et l’exploitation minière à la fabrication d’instruments qui a fait connaître Graslitz dans le monde entier.",
    "support": "Ouvrez Kraslice sur la carte Europe Explorer et découvrez les points d’intérêt disponibles dans la vallée de la Svatava et les monts Métallifères occidentaux.",
    "cta": "Explorer Kraslice sur la carte",
    "storyTitle": "Des mines à la ville de la musique",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’usine Bohland & Fuchs a fabriqué un tuba sous-contrebasse de 2,5 mètres, présenté dans l’histoire municipale comme le plus grand instrument de cuivre au monde.",
    "imageAlt": "Église néoromane du Corpus Christi à Kraslice, vue depuis la rue Nerudova",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kraslice (Graslitz) – la città degli strumenti musicali nei Monti Metalliferi | Europe Explorer",
    "description": "Scopri Kraslice: il castello di Neuhaus, il passato minerario, la produzione di strumenti musicali e la chiesa del Corpus Domini.",
    "kicker": "CITTÀ DEGLI STRUMENTI MUSICALI · MONTI METALLIFERI",
    "lead": "Kraslice sorge nella valle della Svatava, ai piedi dei Monti Metalliferi occidentali. La sua storia unisce il castello di Neuhaus e le miniere alla produzione di strumenti musicali che rese Graslitz famosa nel mondo.",
    "support": "Apri Kraslice sulla mappa di Europe Explorer ed esplora i punti di interesse disponibili nella valle della Svatava e nei Monti Metalliferi occidentali.",
    "cta": "Esplora Kraslice sulla mappa",
    "storyTitle": "Dalle miniere alla città della musica",
    "factLabel": "Lo sapevi?",
    "fact": "La fabbrica Bohland & Fuchs realizzò una tuba subcontrabbassa alta 2,5 metri, indicata dalla storia municipale come il più grande strumento a fiato in ottone al mondo.",
    "imageAlt": "Chiesa neoromanica del Corpus Domini a Kraslice, vista da via Nerudova",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kraslice (Graslitz) – stad van muziekinstrumenten in het Ertsgebergte | Europe Explorer",
    "description": "Ontdek Kraslice: de burcht Neuhaus, het mijnbouwverleden, de muziekinstrumentenbouw en de Corpus-Christikerk.",
    "kicker": "STAD VAN MUZIEKINSTRUMENTEN · ERTSGEBERGTE",
    "lead": "Kraslice ligt in het dal van de Svatava aan de voet van het westelijke Ertsgebergte. De geschiedenis loopt van de burcht Neuhaus en een vrije mijnstad tot de muziekinstrumentenbouw die Graslitz wereldwijd bekend maakte.",
    "support": "Open Kraslice op de kaart van Europe Explorer en ontdek beschikbare bezienswaardigheden in het dal van de Svatava en het westelijke Ertsgebergte.",
    "cta": "Ontdek Kraslice op de kaart",
    "storyTitle": "Van ertsmijnen naar een stad van muziek",
    "factLabel": "Wist je dat?",
    "fact": "De fabriek Bohland & Fuchs maakte een 2,5 meter hoge subcontrabastuba, die in de stadsgeschiedenis wordt beschreven als het grootste koperen blaasinstrument ter wereld.",
    "imageAlt": "De neoromaanse Corpus-Christikerk in Kraslice, gezien vanaf de Nerudova-straat",
    "back": "Terug naar Europe Explorer"
  }
}
const STORIES={
  "cs": "Kraslice vyrostly pod strážním hradem Neuhaus na obchodní cestě z Lokte do Saska. Hrad se připomíná roku 1272 a Karel IV. povýšil podhradní sídlo na město v roce 1370. Bohatství mu přinášela těžba mědi, olova a cínu; roku 1541 získalo status svobodného horního města. Když dolování sláblo, prosadily se krajky, textil a hudební nástroje. První doložený houslařský mistr zde působil roku 1610 a v 19. století se Kraslice staly významným evropským centrem výroby dechových nástrojů, jejichž většina mířila na export. Průmyslový rozmach proměnil údolí Svatavy: přibyla železnice, továrny i novorománský kostel Božího Těla, vysvěcený roku 1896. Dvacáté století přineslo odsun obyvatel, zánik části historické zástavby i přísně střežené pohraničí. Tradice nástrojářství však ve městě pokračuje dodnes.",
  "de": "Kraslice, deutsch Graslitz, entstand unter der Burg Neuhaus an einem Handelsweg von Loket nach Sachsen. Die Burg ist 1272 belegt; 1370 erhob Karl IV. den Ort zur Stadt. Kupfer, Blei und Zinn machten Kraslice wohlhabend; 1541 wurde es freie Bergstadt. Als der Bergbau zurückging, gewannen Spitzen, Textilien und Musikinstrumente an Bedeutung. Ein Geigenbauer ist bereits 1610 nachgewiesen. Im 19. Jahrhundert wurde Graslitz zu einem wichtigen Zentrum für Holzblasinstrumente, die weit exportiert wurden. Eisenbahn und Fabriken veränderten das Tal der Zwodau; 1896 wurde die neuromanische Fronleichnamskirche geweiht. Das 20. Jahrhundert brachte Vertreibung, den Verlust historischer Gebäude und ein streng bewachtes Grenzgebiet. Die Tradition des Instrumentenbaus prägt Kraslice bis heute.",
  "en": "Kraslice, known in German as Graslitz, grew beneath Neuhaus Castle on a trade route from Loket towards Saxony. The castle was recorded in 1272, and Charles IV granted town status in 1370. Copper, lead and tin mining brought prosperity; in 1541 Kraslice became a free mining town. As mining declined, lace, textiles and musical instruments took its place. A violin maker is documented here in 1610. In the 19th century, Kraslice became a centre for woodwind instruments, many exported worldwide. The railway and factories reshaped the Svatava valley, and the Neo-Romanesque Church of Corpus Christi was consecrated in 1896. The 20th century brought the expulsion of much of the German-speaking population and the loss of historic buildings. Instrument-making remains part of the town’s identity.",
  "es": "Kraslice, llamada Graslitz en alemán, nació bajo el castillo de Neuhaus, junto a la ruta comercial entre Loket y Sajonia. El castillo aparece en 1272 y Carlos IV concedió derechos de ciudad en 1370. La extracción de cobre, plomo y estaño impulsó su prosperidad; en 1541 obtuvo el estatus de ciudad minera libre. Tras la minería crecieron encajes, textiles e instrumentos musicales. En 1610 ya está documentado un maestro violinero. En el siglo XIX, Kraslice se convirtió en un centro de instrumentos de viento de madera. El ferrocarril y las fábricas transformaron el valle del Svatava; en 1896 se consagró la iglesia neorrománica del Corpus Christi. El siglo XX trajo la expulsión de la población germanohablante y la pérdida de edificios históricos. La tradición instrumental sigue viva.",
  "fr": "Kraslice, appelée Graslitz en allemand, s’est développée au pied du château de Neuhaus, sur la route reliant Loket à la Saxe. Le château est mentionné en 1272 et Charles IV accorda le statut de ville en 1370. Le cuivre, le plomb et l’étain assurèrent sa prospérité ; en 1541, Kraslice devint une ville minière libre. Avec le déclin des mines, dentelle, textile et instruments de musique prirent le relais. Un luthier y est attesté dès 1610. Au XIXe siècle, Kraslice devint un centre d’instruments à vent en bois. Le chemin de fer et les usines transformèrent la vallée de la Svatava ; l’église néoromane du Corpus Christi fut consacrée en 1896. Le XXe siècle apporta l’expulsion de la population germanophone et la disparition de bâtiments historiques. La facture instrumentale marque la ville.",
  "it": "Kraslice, chiamata Graslitz in tedesco, nacque ai piedi del castello di Neuhaus, lungo la via tra Loket e la Sassonia. Il castello è documentato nel 1272 e nel 1370 Carlo IV conferì i diritti di città. Rame, piombo e stagno ne alimentarono la prosperità; nel 1541 divenne una libera città mineraria. Con il declino delle miniere si affermarono merletti, tessuti e strumenti musicali. Un liutaio è documentato già nel 1610. Nel XIX secolo Kraslice divenne un centro per gli strumenti a fiato in legno. La ferrovia e le fabbriche trasformarono la valle della Svatava; nel 1896 fu consacrata la chiesa neoromanica del Corpus Domini. Il Novecento portò l’espulsione di gran parte della popolazione germanofona e la perdita di edifici storici. La tradizione musicale caratterizza la città.",
  "nl": "Kraslice, in het Duits Graslitz, ontstond onder de burcht Neuhaus aan de handelsroute van Loket naar Saksen. De burcht wordt in 1272 vermeld; in 1370 verleende Karel IV stadsrechten. De winning van koper, lood en tin bracht welvaart. In 1541 werd Kraslice een vrije mijnstad. Toen de mijnbouw terugliep, kwamen kant, textiel en muziekinstrumentenproductie op. Een vioolbouwer is hier al in 1610 gedocumenteerd. In de 19e eeuw groeide Kraslice uit tot een centrum voor houten blaasinstrumenten, die wereldwijd werden uitgevoerd. De spoorweg en fabrieken veranderden het dal van de Svatava; in 1896 werd de neoromaanse Corpus-Christikerk ingewijd. De 20e eeuw bracht de verdrijving van veel Duitstalige inwoners en het verlies van historische gebouwen. De instrumententraditie leeft voort."
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const params=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+params.toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumbItems=[
  {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
  {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/west-bohemia'},
  {'@type':'ListItem',position:3,name:'Kraslice',item:canonical}
 ]
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Kraslice',alternateName:['Graslitz'],description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:COORDINATES.lat,longitude:COORDINATES.lon},containedInPlace:{'@type':'AdministrativeArea',name:'Karlovarský kraj, Czechia'}},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbItems}
 ]
 const html=`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}/places/czechia/west-bohemia">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Kraslice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kraslice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(STORIES[lang])}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
