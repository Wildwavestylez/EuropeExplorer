import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/appenzell'
const DESTINATION_ID = 'ch-appenzell'
const CENTER = { lat: '47.3310', lon: '9.4085', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const REGION_PATH = '/places/switzerland/kanton-appenzell-innerrhoden'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Appenzell-hauptgasse03.jpg?width=960',
  filePage: 'https://commons.wikimedia.org/wiki/File:Appenzell-hauptgasse03.jpg',
  author: 'Nikater',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/File:Appenzell-hauptgasse03.jpg',
  width: 960,
  height: 720
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_CH",
    "country": "Švýcarsko",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – barevné historické srdce švýcarských tradic | Europe Explorer",
    "description": "Objevte Appenzell: malebné centrum s malovanými domy, kostelem sv. Mořice, náměstím Landsgemeinde a živými alpskými tradicemi.",
    "kicker": "Barevné městečko pod masivem Alpstein",
    "lead": "Appenzell je malé, ale výrazné kulturní srdce nejmenšího švýcarského kantonu: jeho malované fasády, staré náměstí a živé tradice vytvářejí osobitou atmosféru pod Alpsteinem.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické uličky, kostel, náměstí i místa v okolní alpské krajině.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Městečko, kde tradice zůstává součástí každodenního života",
    "imageAlt": "Barevné historické domy na hlavní ulici Hauptgasse v Appenzellu",
    "factLabel": "Věděli jste?",
    "fact": "Appenzell je hlavním sídlem kantonu Appenzell Innerrhoden a místem tradičního veřejného shromáždění Landsgemeinde.",
    "back": "Zpět na průvodce Švýcarskem",
    "story": "Appenzell je hlavním sídlem kantonu Appenzell Innerrhoden a jedním z nejvýraznějších symbolů tradiční východní části Švýcarska. Centrum působí jako malovaná kronika: domy na Hauptgasse zdobí barevné fasády, kované vývěsní štíty a nástěnné malby, které připomínají řemesla i příběhy jejich majitelů. Na náměstí Landsgemeindeplatz se dodnes koná kantonální veřejné shromáždění, při němž se o politických otázkách hlasuje zdvižením ruky pod širým nebem. Nedaleko stojí katolický kostel svatého Mořice, jehož předchůdce je na tomto místě doložen už roku 1071. Muzeum Appenzell v radnici přibližuje místní dějiny, kroje a každodenní život. Za hranicemi malého centra se krajina rychle mění v zelené louky a horské cesty směrem k Alpsteinu.."
  },
  "de": {
    "locale": "de_CH",
    "country": "Schweiz",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – farbenfrohes Zentrum Schweizer Tradition | Europe Explorer",
    "description": "Entdecke Appenzell mit bemalten Häusern, der Kirche St. Mauritius, dem Landsgemeindeplatz und lebendigen alpinen Traditionen.",
    "kicker": "Ein farbenfroher Ort am Fuss des Alpstein",
    "lead": "Appenzell ist das kleine, aber prägnante kulturelle Herz des kleinsten Schweizer Kantons: Bemalte Fassaden, ein historischer Platz und lebendige Bräuche prägen den Ort am Alpstein.",
    "support": "Erkunde auf der Europe-Explorer-Karte die historischen Gassen, die Kirche, den Dorfplatz und die alpine Umgebung.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Wo Tradition zum Alltag gehört",
    "imageAlt": "Bunte historische Häuser an der Hauptgasse im Dorf Appenzell",
    "factLabel": "Schon gewusst?",
    "fact": "Appenzell ist Hauptort des Kantons Appenzell Innerrhoden und Schauplatz der traditionellen Landsgemeinde.",
    "back": "Zurück zum Schweiz-Reiseführer",
    "story": "Appenzell ist Hauptort des Kantons Appenzell Innerrhoden und eines der bekanntesten Sinnbilder der traditionellen Ostschweiz. Das Zentrum wirkt wie eine gemalte Chronik: Die Häuser an der Hauptgasse tragen farbige Fassaden, kunstvoll geschmiedete Wirtshausschilder und Wandbilder, die Handwerk und Geschichte ihrer Besitzer erzählen. Auf dem Landsgemeindeplatz findet bis heute die kantonale Volksversammlung statt, bei der politische Fragen im Freien durch Handaufheben entschieden werden. In der Nähe steht die katholische Kirche St. Mauritius, deren Vorgänger an diesem Ort bereits 1071 erwähnt wurde. Das Museum Appenzell im Rathaus vermittelt Ortsgeschichte, Trachten und Alltag. Hinter dem kompakten Ortskern geht die Landschaft rasch in grüne Wiesen und Wanderwege Richtung Alpstein über.."
  },
  "en": {
    "locale": "en_CH",
    "country": "Switzerland",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – Colourful Heart of Swiss Alpine Traditions | Europe Explorer",
    "description": "Discover Appenzell’s painted historic houses, St Mauritius Church, the Landsgemeinde square and living Alpine customs.",
    "kicker": "A colourful village beneath the Alpstein mountains",
    "lead": "Appenzell is the distinctive cultural heart of Switzerland’s smallest canton, where painted façades, a historic square and living traditions meet beneath the Alpstein range.",
    "support": "Explore the historic lanes, church, village square and surrounding Alpine landscape on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A village where tradition is part of everyday life",
    "imageAlt": "Colourful historic houses along Appenzell’s Hauptgasse main street",
    "factLabel": "Did you know?",
    "fact": "Appenzell is the capital of Appenzell Innerrhoden and the setting for the canton’s traditional open-air Landsgemeinde assembly.",
    "back": "Back to the Switzerland guide",
    "story": "Appenzell is the capital of Appenzell Innerrhoden and one of the most recognisable symbols of traditional eastern Switzerland. Its centre feels like a painted chronicle: houses along Hauptgasse display colourful façades, finely forged tavern signs and murals recalling local crafts or the stories of their owners. The Landsgemeindeplatz still hosts the cantonal public assembly, where political matters are decided outdoors by a show of hands. Nearby stands the Catholic Church of St Mauritius, whose predecessor on this site was mentioned as early as 1071. The Museum Appenzell, housed in the town hall, explores local history, costumes and everyday life. Beyond the compact centre, the landscape quickly opens into green meadows and walking routes leading towards the Alpstein mountains.."
  },
  "es": {
    "locale": "es_CH",
    "country": "Suiza",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – el colorido corazón de las tradiciones alpinas suizas | Europe Explorer",
    "description": "Descubre Appenzell, sus casas históricas pintadas, la iglesia de San Mauricio, la plaza Landsgemeinde y sus tradiciones alpinas.",
    "kicker": "Un pueblo colorido a los pies del Alpstein",
    "lead": "Appenzell es el singular corazón cultural del cantón más pequeño de Suiza: fachadas pintadas, una plaza histórica y tradiciones vivas se encuentran bajo el macizo del Alpstein.",
    "support": "Explora en el mapa de Europe Explorer las calles históricas, la iglesia, la plaza y el paisaje alpino de los alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Un pueblo donde la tradición forma parte de la vida diaria",
    "imageAlt": "Casas históricas de colores en la calle principal Hauptgasse de Appenzell",
    "factLabel": "¿Sabías que…?",
    "fact": "Appenzell es la capital de Appenzell Innerrhoden y sede de la tradicional asamblea popular al aire libre Landsgemeinde.",
    "back": "Volver a la guía de Suiza",
    "story": "Appenzell es la capital de Appenzell Innerrhoden y uno de los símbolos de la Suiza oriental tradicional. Su centro parece una crónica pintada: las casas de Hauptgasse lucen fachadas de colores, letreros de posadas forjados  y murales que evocan los oficios y la historia de sus propietarios. La plaza Landsgemeindeplatz sigue acogiendo la asamblea cantonal, donde las decisiones políticas se votan al aire libre levantando la mano. Cerca se encuentra la iglesia católica de San Mauricio, cuyo templo anterior en este lugar ya se mencionaba en 1071. El Museo Appenzell, instalado en el ayuntamiento, presenta la historia local, los trajes tradicionales y la vida cotidiana. Más allá del pequeño centro, el paisaje se abre rápidamente en prados verdes y senderos hacia las montañas del Alpstein.."
  },
  "fr": {
    "locale": "fr_CH",
    "country": "Suisse",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – le cœur coloré des traditions alpines suisses | Europe Explorer",
    "description": "Découvrez Appenzell, ses maisons peintes, l’église Saint-Maurice, la place de la Landsgemeinde et ses traditions alpines vivantes.",
    "kicker": "Un village coloré au pied de l’Alpstein",
    "lead": "Appenzell est le cœur culturel singulier du plus petit canton suisse : façades peintes, place historique et traditions vivantes se rencontrent au pied de l’Alpstein.",
    "support": "Explorez sur la carte Europe Explorer les ruelles historiques, l’église, la place et les paysages alpins alentour.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un village où la tradition reste au quotidien",
    "imageAlt": "Maisons historiques colorées dans la Hauptgasse, rue principale d’Appenzell",
    "factLabel": "Le saviez-vous ?",
    "fact": "Appenzell est le chef-lieu d’Appenzell Innerrhoden et accueille la Landsgemeinde, assemblée populaire traditionnelle en plein air.",
    "back": "Retour au guide de la Suisse",
    "story": "Appenzell est le chef-lieu d’Appenzell Innerrhoden et l’un des symboles de la Suisse orientale traditionnelle. Son centre ressemble à une chronique peinte : les maisons de la Hauptgasse affichent des façades colorées, des enseignes d’auberges forgées et des fresques évoquant les métiers ou l’histoire de leurs propriétaires. La place de la Landsgemeinde accueille encore l’assemblée cantonale, où les décisions politiques sont votées en plein air à main levée. Tout près se trouve l’église catholique Saint-Maurice, dont un édifice antérieur sur ce site est mentionné dès 1071. Le musée d’Appenzell, installé à l’hôtel de ville, raconte l’histoire locale, les costumes et la vie quotidienne. Au-delà du centre, le paysage s’ouvre sur des prairies verdoyantes et des sentiers vers l’Alpstein.."
  },
  "it": {
    "locale": "it_CH",
    "country": "Svizzera",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – il colorato cuore delle tradizioni alpine svizzere | Europe Explorer",
    "description": "Scopri Appenzell, le case dipinte del centro storico, la chiesa di San Maurizio, la piazza Landsgemeinde e le tradizioni alpine.",
    "kicker": "Un borgo colorato ai piedi dell’Alpstein",
    "lead": "Appenzell è il caratteristico cuore culturale del più piccolo cantone svizzero: facciate dipinte, una piazza storica e tradizioni vive si incontrano ai piedi dell’Alpstein.",
    "support": "Esplora sulla mappa Europe Explorer le vie storiche, la chiesa, la piazza e il paesaggio alpino circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un borgo dove la tradizione è vita quotidiana",
    "imageAlt": "Case storiche colorate lungo la Hauptgasse, la via principale di Appenzell",
    "factLabel": "Lo sapevi?",
    "fact": "Appenzell è il capoluogo di Appenzell Innerrhoden e ospita la tradizionale assemblea popolare all’aperto Landsgemeinde.",
    "back": "Torna alla guida della Svizzera",
    "story": "Appenzell è il capoluogo di Appenzell Innerrhoden e uno dei simboli più riconoscibili della Svizzera orientale tradizionale. Il centro sembra una cronaca dipinta: le case lungo la Hauptgasse mostrano facciate colorate, insegne di locande lavorate in ferro e murales che ricordano mestieri e storie dei proprietari. La piazza Landsgemeindeplatz ospita ancora l’assemblea cantonale, dove le questioni politiche vengono decise all’aperto alzando la mano. Poco distante si trova la chiesa cattolica di San Maurizio, il cui edificio precedente in questo luogo è citato già nel 1071. Il Museo Appenzell, nella sede del municipio, racconta la storia locale, i costumi e la vita quotidiana. Oltre il piccolo centro, il paesaggio si apre in prati verdi e sentieri verso il massiccio dell’Alpstein.."
  },
  "nl": {
    "locale": "nl_CH",
    "country": "Zwitserland",
    "region": "Appenzell Innerrhoden",
    "title": "Appenzell – kleurrijk hart van Zwitserse alpentradities | Europe Explorer",
    "description": "Ontdek Appenzell met beschilderde historische huizen, de Mauritiuskerk, het Landsgemeindeplein en levende Alpentradities.",
    "kicker": "Een kleurrijk dorp aan de voet van de Alpstein",
    "lead": "Appenzell is het karakteristieke culturele hart van het kleinste Zwitserse kanton: beschilderde gevels, een historisch plein en levende tradities liggen aan de voet van de Alpstein.",
    "support": "Verken op de Europe Explorer-kaart de historische straatjes, kerk, dorpsplein en het Alpenlandschap rondom.",
    "cta": "Verkennen op de kaart",
    "storyTitle": "Een dorp waar traditie deel is van het dagelijks leven",
    "imageAlt": "Kleurrijke historische huizen aan de Hauptgasse, de hoofdstraat van Appenzell",
    "factLabel": "Wist je dat?",
    "fact": "Appenzell is de hoofdstad van Appenzell Innerrhoden en de locatie van de traditionele openluchtvergadering Landsgemeinde.",
    "back": "Terug naar de Zwitserlandgids",
    "story": "Appenzell is de hoofdstad van Appenzell Innerrhoden en een symbool van traditioneel Oost-Zwitserland. Het centrum lijkt op een geschilderde kroniek: huizen aan de Hauptgasse tonen kleurrijke gevels, fraai gesmede uithangborden en muurschilderingen die verwijzen naar ambachten en de geschiedenis van bewoners. Op het Landsgemeindeplein vindt nog steeds de kantonnale volksvergadering plaats, waar politieke kwesties buiten met handopsteken worden beslist. Vlakbij staat de katholieke Mauritiuskerk, waarvan een voorganger op deze plek al in 1071 werd vermeld. Het Museum Appenzell in het gemeentehuis vertelt over lokale geschiedenis, klederdracht en het dagelijks leven. Buiten het compacte centrum opent het landschap zich snel in groene weiden en wandelpaden richting het Alpsteinmassief.."
  }
}
function mapUrl(lang){return '/?'+new URLSearchParams({view:'map',country:'CH',lat:CENTER.lat,lon:CENTER.lon,zoom:CENTER.zoom,lang}).toString()}
export async function onRequestGet({params}){
 const lang=String(params.lang||'').toLowerCase()
 if(!SUPPORTED.includes(lang))return new Response('Not found',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}})
 const t=LANGS[lang],canonical=SITE+'/'+lang+SLUG
 const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\n')
 const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('')
 const breadcrumb='<nav aria-label="Breadcrumb" class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+escapeHtml(t.country)+'</a><span aria-hidden="true">›</span><a href="/'+lang+REGION_PATH+'">'+escapeHtml(t.region)+'</a><span aria-hidden="true">›</span><span aria-current="page">Appenzell</span></nav>'
 const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Appenzell',containedInPlace:{'@type':'AdministrativeArea',name:'Appenzell Ausserrhoden, Switzerland'},description:t.description,url:canonical,geo:{'@type':'GeoCoordinates',latitude:47.3310,longitude:9.4085}},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.region,item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Appenzell',item:canonical}]}]
 const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
 const html=`<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Appenzell</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
