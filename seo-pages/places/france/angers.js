import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/angers'
const DESTINATION_ID='fr-angers'
const CENTER={"lat":"47.469956","lon":"-0.558131","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_d%27Angers.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Château_d'Angers.jpg","author":"Mechtraveller","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4032,"height":2268}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Angers","Angers, France","Angers, Maine-et-Loire","Angers, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "region": "Pays de la Loire",
    "title": "Angers – hrad Anjou a Apokalyptická tapisérie | Europe Explorer",
    "description": "Poznejte hrad se sedmnácti věžemi, Apokalyptickou tapisérii a historické srdce Anjou.",
    "kicker": "Historické srdce Anjou",
    "lead": "Angers spojuje mohutnou středověkou pevnost, mimořádné textilní umění a živé historické centrum nad řekou Maine.",
    "support": "Mapa se otevře u Château d’Angers na skalnatém ostrohu nad řekou Maine; další body vycházejí z geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Angers na mapě",
    "storyTitle": "Pevnost a tkaný příběh",
    "story": "Angers vyrostlo na skalnatém ostrohu nad řekou Maine, kde se už v pravěku a době římské soustředilo osídlení oblasti. Ve starověku neslo město jméno Juliomagus a jeho opevněné jádro dodnes připomíná části římských hradeb. Nejvýraznější dominantou je hrad, který nechala ve 13. století vybudovat Blanka Kastilská. Jeho dlouhé tmavé hradby a sedmnáct mohutných věží měly chránit strategické centrum Anjou. Uvnitř se však skrývá mimořádně jemný poklad: Apokalyptická tapisérie, kterou si kolem roku 1375 objednal Ludvík I. z Anjou. Soubor měří přibližně 103 metrů a vypráví ve scénách příběh ze Zjevení svatého Jana. Poškozené části byly v 19. století znovu sestaveny a dílo se vrátilo na hrad v roce 1954.",
    "factLabel": "Věděli jste?",
    "fact": "Apokalyptická tapisérie měří přibližně 103 metrů a obsahuje 74 scén.",
    "imageAlt": "Severovýchodní hradby a suchý příkop Château d’Angers",
    "back": "Zpět do Pays de la Loire"
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "region": "Pays de la Loire",
    "title": "Angers – Burg von Anjou und der Wandteppich der Apokalypse | Europe Explorer",
    "description": "Entdecken Sie die Burg mit siebzehn Türmen, den Wandteppich der Apokalypse und das historische Zentrum von Anjou.",
    "kicker": "Historisches Herz von Anjou",
    "lead": "Angers verbindet eine mächtige mittelalterliche Festung, außergewöhnliche Textilkunst und eine lebendige Altstadt über der Maine.",
    "support": "Die Karte öffnet sich am Château d’Angers auf dem Felsvorsprung über der Maine; weitere Punkte folgen dem geografischen Netzwerk von Europe Explorer.",
    "cta": "Angers auf der Karte entdecken",
    "storyTitle": "Festung und gewebte Geschichte",
    "story": "Angers entstand auf einem Felsvorsprung über der Maine, wo bereits in vorgeschichtlicher und römischer Zeit Menschen siedelten. In der Antike trug die Stadt den Namen Juliomagus; Reste der römischen Befestigung erinnern noch heute an ihren frühen Stadtkern. Das markanteste Bauwerk ist das Schloss, das Blanche von Kastilien im 13. Jahrhundert errichten ließ. Seine dunklen Mauern und siebzehn mächtigen Türme sollten das strategisch wichtige Zentrum von Anjou schützen. Im Inneren befindet sich jedoch ein außergewöhnlicher Kunstschatz: der Wandteppich der Apokalypse, den Ludwig I. von Anjou um 1375 in Auftrag gab. Das Werk ist rund 103 Meter lang und erzählt in Bildfolgen die Visionen der Offenbarung des Johannes. Nachdem Teile im 18. und frühen 19.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Wandteppich der Apokalypse ist etwa 103 Meter lang und umfasst 74 Szenen.",
    "imageAlt": "Nordöstliche Mauern und trockener Graben des Château d’Angers",
    "back": "Zurück nach Pays de la Loire"
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "region": "Pays de la Loire",
    "title": "Angers – the Anjou fortress and the Apocalypse Tapestry | Europe Explorer",
    "description": "Discover the seventeen-towered castle, the Apocalypse Tapestry and the historic heart of Anjou.",
    "kicker": "The historic heart of Anjou",
    "lead": "Angers brings together a formidable medieval fortress, remarkable woven art and a lively historic centre above the Maine.",
    "support": "The map opens at the Château d’Angers on its rocky spur above the Maine; nearby points follow Europe Explorer’s geographic network.",
    "cta": "Explore Angers on the map",
    "storyTitle": "A fortress and a woven story",
    "story": "Angers grew on a rocky spur above the Maine, a site occupied since prehistoric times and later developed as a Roman settlement. Known in antiquity as Juliomagus, the city still preserves traces of its early defences. Its defining landmark is the castle built in the thirteenth century under Blanche of Castile. Seventeen massive towers and a long, dark curtain wall made the fortress a powerful statement of royal authority in Anjou. Yet inside the stronghold is a very different treasure: the Apocalypse Tapestry, commissioned around 1375 by Louis I, Duke of Anjou. The surviving work measures about 103 metres and unfolds the visions of the Book of Revelation across a sequence of detailed woven scenes.",
    "factLabel": "Did you know?",
    "fact": "The Apocalypse Tapestry is about 103 metres long and contains 74 scenes.",
    "imageAlt": "The north-eastern walls and dry moat of the Château d’Angers",
    "back": "Back to Pays de la Loire"
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "region": "Países del Loira",
    "title": "Angers – la fortaleza de Anjou y el Tapiz del Apocalipsis | Europe Explorer",
    "description": "Descubre el castillo de diecisiete torres, el Tapiz del Apocalipsis y el corazón histórico de Anjou.",
    "kicker": "El corazón histórico de Anjou",
    "lead": "Angers reúne una poderosa fortaleza medieval, un extraordinario tesoro textil y un animado centro histórico sobre el Maine.",
    "support": "El mapa se abre junto al Château d’Angers, en el promontorio sobre el Maine; los demás puntos siguen la red geográfica de Europe Explorer.",
    "cta": "Explorar Angers en el mapa",
    "storyTitle": "Una fortaleza y una historia tejida",
    "story": "Angers nació sobre un promontorio rocoso que domina el río Maine, un lugar ocupado desde la prehistoria y desarrollado después como asentamiento romano. En la Antigüedad se llamó Juliomagus y aún conserva vestigios de sus primeras defensas. Su gran emblema es el castillo levantado en el siglo XIII bajo el impulso de Blanca de Castilla. Sus diecisiete torres y largas murallas oscuras expresaban el poder real y protegían el estratégico territorio de Anjou. Sin embargo, dentro de la fortaleza se guarda una obra de extraordinaria delicadeza: el Tapiz del Apocalipsis, encargado hacia 1375 por Luis I de Anjou. La pieza conservada mide unos 103 metros y despliega en escenas tejidas las visiones del libro del Apocalipsis.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Tapiz del Apocalipsis mide unos 103 metros y reúne 74 escenas.",
    "imageAlt": "Murallas nororientales y foso seco del Château d’Angers",
    "back": "Volver a los Países del Loira"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "region": "Pays de la Loire",
    "title": "Angers – la forteresse angevine et la tapisserie de l’Apocalypse | Europe Explorer",
    "description": "Découvrez le château aux dix-sept tours, la tapisserie de l’Apocalypse et le cœur historique de l’Anjou.",
    "kicker": "Le cœur historique de l’Anjou",
    "lead": "Angers associe une puissante forteresse médiévale, un chef-d’œuvre textile et un centre ancien animé au-dessus de la Maine.",
    "support": "La carte s’ouvre au château d’Angers, sur son promontoire dominant la Maine ; les autres points suivent le réseau géographique d’Europe Explorer.",
    "cta": "Explorer Angers sur la carte",
    "storyTitle": "Une forteresse et une histoire tissée",
    "story": "Angers s’est développée sur un promontoire rocheux dominant la Maine, occupé dès la préhistoire puis aménagé à l’époque romaine. La ville antique, appelée Juliomagus, conserve encore des traces de ses premières fortifications. Son monument emblématique est le château construit au XIIIe siècle sous l’impulsion de Blanche de Castille. Ses dix-sept tours et ses longues murailles sombres affirmaient le pouvoir royal et protégeaient le territoire stratégique de l’Anjou. À l’intérieur se trouve pourtant un trésor d’une grande finesse : la tapisserie de l’Apocalypse, commandée vers 1375 par Louis Ier d’Anjou. L’œuvre conservée mesure environ 103 mètres et déroule en scènes tissées les visions du livre de l’Apocalypse.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tapisserie de l’Apocalypse mesure environ 103 mètres et compte 74 scènes.",
    "imageAlt": "Les remparts nord-est et le fossé sec du château d’Angers",
    "back": "Retour aux Pays de la Loire"
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "region": "Paesi della Loira",
    "title": "Angers – la fortezza d’Angiò e l’Arazzo dell’Apocalisse | Europe Explorer",
    "description": "Scopri il castello dalle diciassette torri, l’Arazzo dell’Apocalisse e il cuore storico dell’Angiò.",
    "kicker": "Il cuore storico dell’Angiò",
    "lead": "Angers unisce una possente fortezza medievale, un capolavoro tessile e un vivace centro storico sopra la Maine.",
    "support": "La mappa si apre presso il castello di Angers, sul promontorio sopra la Maine; gli altri punti seguono la rete geografica di Europe Explorer.",
    "cta": "Esplora Angers sulla mappa",
    "storyTitle": "Una fortezza e una storia tessuta",
    "story": "Angers sorse su uno sperone roccioso che domina la Maine, abitato fin dalla preistoria e poi sviluppato in epoca romana. Nell’antichità la città si chiamava Juliomagus e conserva ancora tracce delle prime fortificazioni. Il suo simbolo più riconoscibile è il castello costruito nel XIII secolo per volontà di Bianca di Castiglia. Le diciassette torri e le lunghe mura scure esprimevano l’autorità regia e proteggevano il territorio strategico dell’Angiò. All’interno della fortezza si custodisce però un tesoro di tutt’altro carattere: l’Arazzo dell’Apocalisse, commissionato intorno al 1375 da Luigi I d’Angiò. L’opera superstite misura circa 103 metri e racconta attraverso scene tessute le visioni del libro dell’Apocalisse.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Arazzo dell’Apocalisse è lungo circa 103 metri e comprende 74 scene.",
    "imageAlt": "Le mura nord-orientali e il fossato asciutto del castello di Angers",
    "back": "Torna ai Paesi della Loira"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "region": "Pays de la Loire",
    "title": "Angers – het fort van Anjou en het Tapijt van de Apocalyps | Europe Explorer",
    "description": "Ontdek het kasteel met zeventien torens, het Tapijt van de Apocalyps en het historische hart van Anjou.",
    "kicker": "Het historische hart van Anjou",
    "lead": "Angers verenigt een indrukwekkende middeleeuwse vesting, bijzonder wandtapijtkunst en een levendig oud centrum boven de Maine.",
    "support": "De kaart opent bij het Château d’Angers op de rots boven de Maine; andere punten volgen het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Angers op de kaart",
    "storyTitle": "Een vesting en een geweven verhaal",
    "story": "Angers ontstond op een rotsachtige uitloper boven de Maine, een plek die al in de prehistorie werd bewoond en later uitgroeide tot een Romeinse nederzetting. In de oudheid heette de stad Juliomagus; resten van de vroege verdedigingswerken zijn nog altijd herkenbaar. Het bekendste monument is het kasteel dat in de dertiende eeuw onder Blanca van Castilië werd gebouwd. De zeventien zware torens en lange donkere muren moesten het strategische machtscentrum van Anjou beschermen. Binnen de vesting bevindt zich echter een uitzonderlijk kunstwerk: het Tapijt van de Apocalyps, rond 1375 besteld door Lodewijk I van Anjou. Het bewaarde werk is ongeveer 103 meter lang en verbeeldt in geweven scènes de visioenen uit het Bijbelboek Openbaring.",
    "factLabel": "Wist je dat?",
    "fact": "Het Tapijt van de Apocalyps is ongeveer 103 meter lang en telt 74 scènes.",
    "imageAlt": "De noordoostelijke muren en droge gracht van het Château d’Angers",
    "back": "Terug naar Pays de la Loire"
  }
}

const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){
  const lang=SUPPORTED.includes(params.lang)?params.lang:'en'
  const t=T[lang]
  const cityName=t.title.split(' – ')[0]
  const canonical=SITE+'/'+lang+SLUG
  const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('')
  const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('')
  const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]}
  const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">'+esc(cityName)+'</span></div></div>'
  const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID)
  const html=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
