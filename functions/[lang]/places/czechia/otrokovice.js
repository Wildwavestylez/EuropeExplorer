import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/czechia/otrokovice'
const CENTER={lat:'49.215397',lon:'17.513217',zoom:'16'}
const PHOTO={
 src:'https://commons.wikimedia.org/wiki/Special:FilePath/Otrokovice%2C_Spole%C4%8Densk%C3%BD_d%C5%AFm_%281%29.jpg?width=1280',
 filePage:'https://commons.wikimedia.org/wiki/File:Otrokovice,_Spole%C4%8Densk%C3%BD_d%C5%AFm_(1).jpg',
 author:'Palickap',
 license:'CC BY-SA 4.0',
 licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const COUNTRY={cs:'Česká republika',de:'Tschechien',en:'Czechia',es:'Chequia',fr:'Tchéquie',it:'Cechia',nl:'Tsjechië'}
const REGION={cs:'Střední Morava',de:'Mittelmähren',en:'Central Moravia',es:'Moravia Central',fr:'Moravie centrale',it:'Moravia centrale',nl:'Centraal-Moravië'}
const LABELS={cs:{breadcrumb:'Drobečková navigace',language:'Jazyk'},de:{breadcrumb:'Brotkrumennavigation',language:'Sprache'},en:{breadcrumb:'Breadcrumb',language:'Language'},es:{breadcrumb:'Ruta de navegación',language:'Idioma'},fr:{breadcrumb:'Fil d’Ariane',language:'Langue'},it:{breadcrumb:'Percorso di navigazione',language:'Lingua'},nl:{breadcrumb:'Kruimelpad',language:'Taal'}}
const LANGS={
  "cs": {
    "locale": "cs_CZ",
    "title": "Otrokovice – baťovské město, Společenský dům a Baťův kanál | Europe Explorer",
    "description": "Objevte Otrokovice: baťovskou čtvrť s cihlovými domky, Společenský dům od Vladimíra Karfíka a přístaviště Baťova kanálu.",
    "kicker": "Baťovo město, kde se průmysl proměnil v urbanistický experiment",
    "lead": "Na soutoku Moravy a Dřevnice se z původní zemědělské obce stalo jedno z nejvýraznějších baťovských měst. Cihlové domky, parkové náměstí a Společenský dům dodnes vyprávějí příběh odvážného plánu.",
    "support": "Na mapě Europe Exploreru prozkoumejte Baťov, historické centrum i místa podél Baťova kanálu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od zemědělské obce k Baťovu městu",
    "story": "První písemná zmínka o Otrokovicích pochází z roku 1141, kdy patřily olomouckému biskupství. Po staletí zůstávaly zemědělskou obcí při soutoku Moravy a Dřevnice. Zásadní obrat nastal roku 1929, kdy Tomáš Baťa koupil podmáčené pozemky pro nový průmyslový areál. Terén bylo nutné zvýšit hydraulickým splavováním zeminy; navzdory povodni v roce 1930 tu vyrostly továrny i zahradní město Baťov. Typické cihlové domky doplnily školy, obchodní dům a roku 1936 také Společenský dům podle návrhu Vladimíra Karfíka. Baťov měl vlastní letiště a od roku 1938 jej s jižní Moravou spojovala lodní doprava po Baťově kanálu. Průmyslová vize tak proměnila původní vesnici v moderní urbanistický celek, jehož architekturu lze dodnes číst v ulicích a parcích.",
    "imageAlt": "Společenský dům v baťovské čtvrti Otrokovic, obklopený parkem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Otrokovice – Baťa-Stadt, Gesellschaftshaus und Baťa-Kanal | Europe Explorer",
    "description": "Entdecken Sie Otrokovice mit der Baťa-Siedlung, dem Gesellschaftshaus von Vladimír Karfík und dem Hafen am Baťa-Kanal.",
    "kicker": "Eine Baťa-Stadt, in der Industrie zum städtebaulichen Experiment wurde",
    "lead": "Am Zusammenfluss von March und Dřevnice entwickelte sich aus einem Bauerndorf eine der markantesten Baťa-Städte Mährens. Backsteinhäuser, ein parkartiger Platz und das Gesellschaftshaus erzählen noch heute von diesem ambitionierten Entwurf.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Baťov, das historische Zentrum und Orte entlang des Baťa-Kanals.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Bauerndorf zur Baťa-Stadt",
    "story": "Die erste schriftliche Erwähnung von Otrokovice stammt aus dem Jahr 1141; damals gehörte der Ort zum Olmützer Bistum. Lange blieb er ein Bauerndorf am Zusammenfluss von March und Dřevnice. Der Wandel begann 1929, als Tomáš Baťa sumpfige Flächen für einen neuen Industriebetrieb erwarb. Das Gelände wurde durch hydraulischen Erdtransport angehoben. Trotz des Hochwassers von 1930 entstanden Fabriken und die Gartenstadt Baťov. Zu den typischen Backsteinhäusern kamen Schulen, ein Kaufhaus und 1936 das Gesellschaftshaus nach Plänen von Vladimír Karfík. Baťov hatte einen eigenen Flugplatz; ab 1938 verband der Schiffsverkehr auf dem Baťa-Kanal den Ort mit Südmähren. So verwandelte die Industrieplanung das Dorf in ein modernes Ensemble, dessen Architektur bis heute in Straßen und Parks sichtbar ist.",
    "imageAlt": "Das Gesellschaftshaus in der Baťa-Siedlung von Otrokovice mit seiner Parkanlage",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Otrokovice – Baťa town, Social House and Baťa Canal | Europe Explorer",
    "description": "Explore Otrokovice, from its Baťa-era workers’ quarter and Vladimír Karfík’s Social House to the harbour on the Baťa Canal.",
    "kicker": "A Baťa town where industry became an urban experiment",
    "lead": "At the meeting of the Morava and Dřevnice rivers, an agricultural village grew into one of Moravia’s distinctive Baťa towns. Brick workers’ houses, a landscaped square and the Social House still tell the story of an ambitious plan.",
    "support": "Explore Baťov, the historic centre and places along the Baťa Canal on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From farming village to Baťa town",
    "story": "Otrokovice was first recorded in 1141, when it belonged to the Olomouc bishopric. For centuries it remained an agricultural village where the Morava and Dřevnice rivers meet. A new era began in 1929, when Tomáš Baťa bought marshland for an industrial complex. The ground was raised through hydraulic earth-moving; despite the flood of 1930, factories and the garden town of Baťov took shape. Characteristic brick workers’ houses were joined by schools, a department store and, in 1936, the Společenský dům designed by Vladimír Karfík. Baťov had its own airfield, and from 1938 shipping on the Baťa Canal connected it with southern Moravia. This industrial vision transformed a rural settlement into a modern urban ensemble whose architecture remains visible in its streets and parks.",
    "imageAlt": "The Společenský dům Social House in Otrokovice’s Baťa quarter, beside its park",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Otrokovice – ciudad de Baťa, Casa Social y canal de Baťa | Europe Explorer",
    "description": "Descubre Otrokovice: el barrio de Baťov, la Casa Social diseñada por Vladimír Karfík y el puerto del canal de Baťa.",
    "kicker": "Una ciudad de Baťa donde la industria se convirtió en experimento urbanístico",
    "lead": "En la confluencia de los ríos Morava y Dřevnice, un pueblo agrícola se transformó en una de las ciudades de Baťa más singulares de Moravia. Las casas de ladrillo, la plaza ajardinada y la Casa Social aún cuentan aquella ambiciosa historia.",
    "support": "Explora en el mapa de Europe Explorer Baťov, el centro histórico y los lugares junto al canal de Baťa.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De pueblo agrícola a ciudad de Baťa",
    "story": "Otrokovice aparece documentada en 1141, cuando pertenecía al obispado de Olomouc. Durante siglos fue un pueblo agrícola junto a los ríos Morava y Dřevnice. Una nueva etapa comenzó en 1929, cuando Tomáš Baťa compró terrenos pantanosos para un complejo industrial. El suelo se elevó mediante transporte hidráulico de tierra; pese a la inundación de 1930, surgieron fábricas y la ciudad-jardín de Baťov. A las casas obreras de ladrillo se sumaron escuelas, un gran almacén y, en 1936, el Společenský dům, obra de Vladimír Karfík. Baťov tenía aeropuerto propio y, desde 1938, el canal de Baťa lo conectó por barco con el sur de Moravia. Esta visión transformó un pueblo agrícola en un conjunto urbano moderno, cuya arquitectura aún se reconoce en calles y parques.",
    "imageAlt": "La Casa Social de la zona de Baťov en Otrokovice, junto al parque",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Otrokovice – cité Baťa, Maison sociale et canal Baťa | Europe Explorer",
    "description": "Découvrez Otrokovice, son quartier Baťov, la Maison sociale de Vladimír Karfík et le port du canal Baťa.",
    "kicker": "Une cité Baťa où l’industrie devint une expérience urbanistique",
    "lead": "Au confluent de la Morava et de la Dřevnice, un village agricole devint l’une des cités Baťa les plus singulières de Moravie. Maisons de brique, place-jardin et Maison sociale racontent encore ce projet audacieux.",
    "support": "Explorez sur la carte Europe Explorer Baťov, le centre historique et les lieux le long du canal Baťa.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du village agricole à la cité Baťa",
    "story": "Otrokovice est mentionnée pour la première fois en 1141, lorsque le village appartenait à l’évêché d’Olomouc. Pendant des siècles, il resta agricole, au confluent de la Morava et de la Dřevnice. Une nouvelle époque commença en 1929, lorsque Tomáš Baťa acheta des terrains marécageux pour y bâtir un complexe industriel. Le sol fut rehaussé par transport hydraulique de terre ; malgré l’inondation de 1930, usines et cité-jardin de Baťov prirent forme. Aux maisons ouvrières en brique s’ajoutèrent des écoles, un grand magasin et, en 1936, la Maison sociale conçue par Vladimír Karfík. Baťov possédait un aérodrome et le canal Baťa le reliait dès 1938 au sud de la Moravie. Ce projet transforma un village agricole en un ensemble urbain moderne, dont les rues et les parcs gardent encore la mémoire.",
    "imageAlt": "La Maison sociale de Baťov à Otrokovice, au bord de son parc",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Otrokovice – città Baťa, Casa sociale e canale Baťa | Europe Explorer",
    "description": "Scopri Otrokovice: il quartiere Baťov, la Casa sociale progettata da Vladimír Karfík e il porto sul canale Baťa.",
    "kicker": "Una città Baťa in cui l’industria divenne un esperimento urbanistico",
    "lead": "Alla confluenza dei fiumi Morava e Dřevnice, un villaggio agricolo si trasformò in una delle città Baťa più caratteristiche della Moravia. Case in mattoni, piazza-giardino e Casa sociale raccontano ancora quel progetto ambizioso.",
    "support": "Sulla mappa di Europe Explorer esplora Baťov, il centro storico e i luoghi lungo il canale Baťa.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da villaggio agricolo a città Baťa",
    "story": "Otrokovice è citata per la prima volta nel 1141, quando apparteneva al vescovado di Olomouc. Per secoli rimase un villaggio agricolo alla confluenza dei fiumi Morava e Dřevnice. Una nuova fase iniziò nel 1929, quando Tomáš Baťa acquistò terreni paludosi per un complesso industriale. Il suolo fu rialzato con il trasporto idraulico della terra; nonostante l’alluvione del 1930, sorsero fabbriche e la città-giardino di Baťov. Alle case operaie in mattoni si aggiunsero scuole, un grande magazzino e, nel 1936, la Casa sociale progettata da Vladimír Karfík. Baťov aveva un aeroporto e dal 1938 il canale Baťa lo collegava via acqua alla Moravia meridionale. Questa visione industriale trasformò un villaggio agricolo in un moderno complesso urbano, ancora leggibile nelle strade e nei parchi.",
    "imageAlt": "La Casa sociale nel quartiere Baťov di Otrokovice, accanto al parco",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Otrokovice – Baťastad, Sociaal Huis en het Baťakanaal | Europe Explorer",
    "description": "Ontdek Otrokovice: de Baťov-wijk, het Sociaal Huis van Vladimír Karfík en de haven aan het Baťakanaal.",
    "kicker": "Een Baťastad waar industrie een stedenbouwkundig experiment werd",
    "lead": "Waar de Morava en Dřevnice samenvloeien, groeide een agrarisch dorp uit tot een van Moraviës kenmerkende Baťasteden. Bakstenen arbeidershuizen, een parkplein en het Sociaal Huis vertellen nog steeds het verhaal van dit ambitieuze plan.",
    "support": "Ontdek op de Europe Explorer-kaart Baťov, het historische centrum en plekken langs het Baťakanaal.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van boerendorp tot Baťastad",
    "story": "Otrokovice wordt voor het eerst genoemd in 1141, toen de plaats tot het bisdom Olomouc behoorde. Eeuwenlang bleef het een agrarisch dorp waar Morava en Dřevnice samenvloeien. Een nieuw tijdperk begon in 1929, toen Tomáš Baťa drassige grond kocht voor een industrieel complex. Het terrein werd met hydraulisch grondtransport opgehoogd; ondanks de overstroming van 1930 ontstonden fabrieken en tuinstad Baťov. De bakstenen arbeiderswoningen kregen gezelschap van scholen, een warenhuis en in 1936 het Společenský dům, ontworpen door architect Vladimír Karfík. Baťov had een eigen vliegveld en vanaf 1938 verbond het Baťakanaal de plaats over water met Zuid-Moravië. Deze industriële visie veranderde een agrarisch dorp in een modern stedelijk geheel, waarvan de architectuur nog zichtbaar is.",
    "imageAlt": "Het Společenský dům in de Baťov-wijk van Otrokovice, naast het park",
    "back": "Terug naar Europe Explorer"
  }
}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function mapUrl(lang){const p=new URLSearchParams({view:'map',country:'CZ',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang});return '/?'+p.toString()}
function breadcrumbHtml(lang){return '<nav class="eyebrow breadcrumb" aria-label="'+escapeHtml(LABELS[lang].breadcrumb)+'"><a href="/'+lang+'/places/czechia">'+escapeHtml(COUNTRY[lang])+'</a><span aria-hidden="true">›</span><a href="/'+lang+'/places/czechia/central-moravia">'+escapeHtml(REGION[lang])+'</a><span aria-hidden="true">›</span><span aria-current="page">Otrokovice</span></nav>'}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const jsonLd=[
  {'@context':'https://schema.org','@type':'City',name:'Otrokovice',alternateName:['Baťov'],geo:{'@type':'GeoCoordinates',latitude:Number(CENTER.lat),longitude:Number(CENTER.lon)},description:t.description,url:canonical,image:PHOTO.src},
  {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:COUNTRY[lang],item:SITE+'/'+lang+'/places/czechia'},
   {'@type':'ListItem',position:2,name:REGION[lang],item:SITE+'/'+lang+'/places/czechia/central-moravia'},
   {'@type':'ListItem',position:3,name:'Otrokovice',item:canonical}
  ]}
 ]
 const discovery=await destinationDiscoveryHtml(lang,'cz-otrokovice')
 const html=[
 '<!doctype html>','<html lang="'+lang+'">','<head>',
 '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
 '<title>'+escapeHtml(t.title)+'</title><meta name="description" content="'+escapeHtml(t.description)+'">',
 '<link rel="canonical" href="'+canonical+'"><link rel="alternate" hreflang="x-default" href="'+SITE+'/en'+SLUG+'">'+alternates,
 '<meta name="robots" content="index,follow,max-image-preview:large">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="'+t.locale+'"><meta property="og:title" content="'+escapeHtml(t.title)+'"><meta property="og:description" content="'+escapeHtml(t.description)+'"><meta property="og:url" content="'+canonical+'"><meta property="og:image" content="'+PHOTO.src+'"><meta property="og:image:alt" content="'+escapeHtml(t.imageAlt)+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+PHOTO.src+'">',
 '<script type="application/ld+json">'+JSON.stringify(jsonLd).replace(/</g,'\\u003c')+'</script>',
 '<style>',
 '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
 ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
 '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
 '.hero{padding:48px clamp(24px,8vw,130px) 46px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
 '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
 '.story{max-width:1180px;margin:0 auto;padding:54px 28px 62px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}',
 '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
 '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:34px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 34px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
 '</style>','</head>','<body><div class="shell">',
 '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="'+escapeHtml(LABELS[lang].language)+'">'+languageLinks+'</nav></header>',
 '<main>','<section class="hero"><div class="crumb">'+breadcrumbHtml(lang)+'</div><div class="hero-grid">',
 '<div class="copy"><p class="kicker">'+escapeHtml(t.kicker)+'</p><h1>Otrokovice</h1><p class="lead">'+escapeHtml(t.lead)+'</p><p class="map-support">'+escapeHtml(t.support)+'</p><div class="hero-action"><a class="cta" href="'+mapUrl(lang)+'">'+escapeHtml(t.cta)+' <span aria-hidden="true">↗</span></a></div></div>',
 '<figure class="photo-wrap"><img class="hero-photo" src="'+PHOTO.src+'" width="1280" height="960" alt="'+escapeHtml(t.imageAlt)+'" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: '+PHOTO.author+' · <a href="'+PHOTO.filePage+'" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="'+PHOTO.licenseUrl+'" target="_blank" rel="license noopener noreferrer">'+PHOTO.license+'</a></figcaption></figure>',
 '</div></section>','<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">'+escapeHtml(t.storyTitle)+'</h2><p>'+escapeHtml(t.story)+'</p></article></section>',
 discovery,'</main>','<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">'+escapeHtml(t.back)+' ↗</a></footer>','</div></body></html>'
 ].join('\n')
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
