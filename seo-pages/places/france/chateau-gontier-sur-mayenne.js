import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/chateau-gontier-sur-mayenne'
const DESTINATION_ID='fr-chateau-gontier-sur-mayenne'
const CENTER={"lat":"47.8285","lon":"-0.6972","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/b/b7/Ch%C3%A2teau-Gontier_-_couvent_des_Ursulines%2C_clo%C3%AEtre_12.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau-Gontier_-_couvent_des_Ursulines,_clo%C3%AEtre_12.jpg","author":"Fab5669","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5472,"height":3648}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Château-Gontier-sur-Mayenne","Château-Gontier","Château-Gontier, France","Château-Gontier, Mayenne","Château-Gontier, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Château-Gontier-sur-Mayenne – město kultury a hrázděných domů | Europe Explorer",
    "description": "Poznejte tisícileté město na Mayenne, bývalý klášter voršilek, historické domy a muzeum v Hôtel Fouquet.",
    "kicker": "Tisícileté město na řece Mayenne",
    "lead": "Château-Gontier-sur-Mayenne vyrostlo kolem někdejší pevnosti, ale jeho dnešní tvář určují hrázděné domy, klášter voršilek a živá kulturní scéna.",
    "support": "Mapa se otevře u bývalého kláštera voršilek a historického centra; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Château-Gontier na mapě",
    "storyTitle": "Město, které našlo nový život v kultuře",
    "factLabel": "Věděli jste?",
    "fact": "Hrad nechal v 11. století vybudovat anjouovský hrabě Fulk III. Nerra k ochraně důležitého přechodu přes Mayenne.",
    "imageAlt": "Křížová chodba bývalého kláštera voršilek v Château-Gontier-sur-Mayenne",
    "back": "Zpět do Pays de la Loire",
    "story": "Château-Gontier-sur-Mayenne vzniklo na vyvýšeném pravém břehu Mayenne, kde v 11. století nechal anjouovský hrabě Fulk III. Nerra vybudovat hrad k ochraně důležitého přechodu mezi Anjou, Maine a Bretaní. Z někdejší pevnosti zůstalo jen několik stop, město však neztratilo svůj historický půvab. Úzké dlážděné uličky lemují hrázděné domy a měšťanské paláce, které připomínají bohatství obchodu se lněným plátnem. Výraznou dominantou je bývalý klášter voršilek, dnes kulturní centrum Le Carré s výstavami a uměleckým programem. V Hôtel Fouquet sídlí muzeum umění a historie s antickými mramory i obrazy evropských mistrů. Za řekou se rozkládají zahrady a promenády, zatímco nedaleký Refuge de l’Arche pečuje o zraněná a zabavená zvířata."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Château-Gontier-sur-Mayenne – Kulturstadt mit Fachwerkhäusern | Europe Explorer",
    "description": "Entdecken Sie die tausendjährige Stadt an der Mayenne, das ehemalige Ursulinenkloster, historische Häuser und das Museum im Hôtel Fouquet.",
    "kicker": "Eine tausendjährige Stadt am Fluss Mayenne",
    "lead": "Château-Gontier-sur-Mayenne entstand rund um eine ehemalige Festung. Heute prägen Fachwerkhäuser, das Ursulinenkloster und eine lebendige Kulturszene das Stadtbild.",
    "support": "Die Karte öffnet sich am ehemaligen Ursulinenkloster und im historischen Zentrum; weitere Punkte folgen dem geografischen Netzwerk von Europe Explorer.",
    "cta": "Château-Gontier auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die Kultur neu belebt",
    "factLabel": "Schon gewusst?",
    "fact": "Graf Fulk III. Nerra von Anjou ließ die Burg im 11. Jahrhundert zum Schutz eines wichtigen Übergangs über die Mayenne errichten.",
    "imageAlt": "Kreuzgang des ehemaligen Ursulinenklosters in Château-Gontier-sur-Mayenne",
    "back": "Zurück nach Pays de la Loire",
    "story": "Château-Gontier-sur-Mayenne entstand auf dem erhöhten rechten Ufer der Mayenne, wo Graf Fulk III. Nerra von Anjou im 11. Jahrhundert eine Burg zum Schutz eines wichtigen Flussübergangs zwischen Anjou, Maine und der Bretagne errichten ließ. Von der einstigen Festung sind nur wenige Spuren geblieben, doch die Stadt hat ihren historischen Charakter bewahrt. Enge gepflasterte Gassen werden von Fachwerkhäusern und Stadtpalais gesäumt, die an den Wohlstand des Leinenhandels erinnern. Ein markantes Bauwerk ist das ehemalige Ursulinenkloster, heute das Kulturzentrum Le Carré mit Ausstellungen und einem vielfältigen Programm. Im Hôtel Fouquet befindet sich das Kunst- und Geschichtsmuseum mit antiken Marmoren und Gemälden europäischer Meister."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Château-Gontier-sur-Mayenne – a historic town shaped by culture | Europe Explorer",
    "description": "Explore the thousand-year-old town on the Mayenne, its former Ursuline convent, half-timbered houses and the Hôtel Fouquet museum.",
    "kicker": "A thousand-year-old town on the Mayenne",
    "lead": "Château-Gontier-sur-Mayenne grew around a former fortress, but its character today comes from half-timbered streets, the Ursuline convent and a lively cultural scene.",
    "support": "The map opens at the former Ursuline convent and historic centre; nearby points follow Europe Explorer’s geographic network.",
    "cta": "Explore Château-Gontier on the map",
    "storyTitle": "A town that found new life through culture",
    "factLabel": "Did you know?",
    "fact": "Fulk III Nerra, Count of Anjou, built the castle in the eleventh century to guard an important crossing of the Mayenne.",
    "imageAlt": "Cloister of the former Ursuline convent in Château-Gontier-sur-Mayenne",
    "back": "Back to Pays de la Loire",
    "story": "Château-Gontier-sur-Mayenne grew on the raised right bank of the Mayenne, where Fulk III Nerra, Count of Anjou, built a castle in the eleventh century to guard an important crossing between Anjou, Maine and Brittany. Little remains of the fortress, yet the town has kept its historic character. Narrow cobbled streets are lined with half-timbered houses and town mansions that recall the wealth once created by the linen trade. A striking landmark is the former Ursuline convent, now Le Carré cultural centre, with exhibitions and a varied arts programme. The Hôtel Fouquet houses the Museum of Art and History, whose collections include ancient marble works and paintings by European masters. Across the river, gardens and towpaths invite a slower visit."
  },
  "es": {
    "locale": "es_ES",
    "region": "Países del Loira",
    "country": "Francia",
    "title": "Château-Gontier-sur-Mayenne – historia y cultura junto al río | Europe Explorer",
    "description": "Descubre la ciudad milenaria del Mayenne, el antiguo convento de las Ursulinas, las casas históricas y el museo del Hôtel Fouquet.",
    "kicker": "Una ciudad milenaria junto al Mayenne",
    "lead": "Château-Gontier-sur-Mayenne nació alrededor de una antigua fortaleza, pero hoy destacan sus casas con entramado, el convento de las Ursulinas y su vida cultural.",
    "support": "El mapa se abre junto al antiguo convento de las Ursulinas y el centro histórico; los demás puntos siguen la red geográfica de Europe Explorer.",
    "cta": "Explorar Château-Gontier en el mapa",
    "storyTitle": "Una ciudad que renueva su vida a través de la cultura",
    "factLabel": "¿Sabías que…?",
    "fact": "Foulques III Nerra, conde de Anjou, levantó el castillo en el siglo XI para proteger un paso importante sobre el Mayenne.",
    "imageAlt": "Claustro del antiguo convento de las Ursulinas en Château-Gontier-sur-Mayenne",
    "back": "Volver a los Países del Loira",
    "story": "Château-Gontier-sur-Mayenne nació en la elevada orilla derecha del Mayenne, donde Foulques III Nerra, conde de Anjou, mandó construir un castillo en el siglo XI para proteger un paso importante entre Anjou, Maine y Bretaña. De aquella fortaleza quedan pocos vestigios, pero la ciudad conserva su carácter histórico. Las estrechas calles empedradas están flanqueadas por casas con entramado de madera y palacetes que recuerdan la riqueza del antiguo comercio del lino. Uno de sus edificios más destacados es el antiguo convento de las Ursulinas, hoy centro cultural Le Carré, con exposiciones y una programación artística variada. El Hôtel Fouquet alberga el Museo de Arte e Historia, con mármoles antiguos y pinturas de maestros europeos."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Château-Gontier-sur-Mayenne – patrimoine et culture au bord de la rivière | Europe Explorer",
    "description": "Découvrez la cité millénaire de la Mayenne, l’ancien couvent des Ursulines, les maisons historiques et le musée de l’hôtel Fouquet.",
    "kicker": "Une cité millénaire au bord de la Mayenne",
    "lead": "Château-Gontier-sur-Mayenne s’est développée autour d’une ancienne forteresse. Aujourd’hui, ses maisons à pans de bois, le couvent des Ursulines et sa vie culturelle lui donnent son identité.",
    "support": "La carte s’ouvre près de l’ancien couvent des Ursulines et du centre historique ; les autres points suivent le réseau géographique d’Europe Explorer.",
    "cta": "Explorer Château-Gontier sur la carte",
    "storyTitle": "Une ville qui a retrouvé un élan culturel",
    "factLabel": "Le saviez-vous ?",
    "fact": "Foulques III Nerra, comte d’Anjou, fit bâtir le château au XIe siècle pour protéger un passage important sur la Mayenne.",
    "imageAlt": "Cloître de l’ancien couvent des Ursulines à Château-Gontier-sur-Mayenne",
    "back": "Retour aux Pays de la Loire",
    "story": "Château-Gontier-sur-Mayenne s’est développée sur la rive droite en hauteur de la Mayenne, où Foulques III Nerra, comte d’Anjou, fit bâtir au XIe siècle un château destiné à protéger un passage important entre l’Anjou, le Maine et la Bretagne. Il reste peu de traces de cette forteresse, mais la ville a conservé son caractère historique. Des ruelles pavées bordées de maisons à pans de bois et d’hôtels particuliers rappellent la richesse autrefois tirée du commerce du lin. L’ancien couvent des Ursulines est l’un des lieux emblématiques ; il accueille aujourd’hui Le Carré, centre culturel proposant expositions et spectacles. L’hôtel Fouquet abrite le musée d’Art et d’Histoire, avec ses marbres antiques et ses tableaux de maîtres européens."
  },
  "it": {
    "locale": "it_IT",
    "region": "Paesi della Loira",
    "country": "Francia",
    "title": "Château-Gontier-sur-Mayenne – storia e cultura sulle rive della Mayenne | Europe Explorer",
    "description": "Scopri la città millenaria sulla Mayenne, l’ex convento delle Orsoline, le case storiche e il museo dell’Hôtel Fouquet.",
    "kicker": "Una città millenaria sulla Mayenne",
    "lead": "Château-Gontier-sur-Mayenne nacque attorno a un’antica fortezza, ma oggi il suo carattere è definito dalle case a graticcio, dal convento delle Orsoline e dalla vita culturale.",
    "support": "La mappa si apre presso l’ex convento delle Orsoline e il centro storico; gli altri punti seguono la rete geografica di Europe Explorer.",
    "cta": "Esplora Château-Gontier sulla mappa",
    "storyTitle": "Una città che ha ritrovato slancio nella cultura",
    "factLabel": "Lo sapevi?",
    "fact": "Foulques III Nerra, conte d’Angiò, fece costruire il castello nell’XI secolo per proteggere un importante passaggio sulla Mayenne.",
    "imageAlt": "Chiostro dell’ex convento delle Orsoline a Château-Gontier-sur-Mayenne",
    "back": "Torna ai Paesi della Loira",
    "story": "Château-Gontier-sur-Mayenne nacque sulla riva destra sopraelevata della Mayenne, dove nel XI secolo Foulques III Nerra, conte d’Angiò, fece costruire un castello per proteggere un importante guado tra Angiò, Maine e Bretagna. Della fortezza restano poche tracce, ma la città conserva il suo carattere storico. Le strette strade acciottolate sono fiancheggiate da case a graticcio e palazzi cittadini, testimonianza della ricchezza un tempo generata dal commercio del lino. Uno degli edifici più riconoscibili è l’ex convento delle Orsoline, oggi centro culturale Le Carré, con mostre e un programma artistico vario. Nell’Hôtel Fouquet si trova il Museo d’Arte e di Storia, con marmi antichi e dipinti di maestri europei."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Château-Gontier-sur-Mayenne – erfgoed en cultuur aan de rivier | Europe Explorer",
    "description": "Ontdek de duizend jaar oude stad aan de Mayenne, het voormalige Ursulinenklooster, historische huizen en het museum in Hôtel Fouquet.",
    "kicker": "Een duizend jaar oude stad aan de Mayenne",
    "lead": "Château-Gontier-sur-Mayenne groeide rond een voormalige vesting. Tegenwoordig bepalen vakwerkhuizen, het Ursulinenklooster en een levendig cultureel leven het karakter.",
    "support": "De kaart opent bij het voormalige Ursulinenklooster en het historische centrum; andere punten volgen het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Château-Gontier op de kaart",
    "storyTitle": "Een stad die cultuur nieuw leven gaf",
    "factLabel": "Wist je dat?",
    "fact": "Graaf Fulco III Nerra van Anjou liet het kasteel in de elfde eeuw bouwen om een belangrijke oversteek over de Mayenne te bewaken.",
    "imageAlt": "Kloostergang van het voormalige Ursulinenklooster in Château-Gontier-sur-Mayenne",
    "back": "Terug naar Pays de la Loire",
    "story": "Château-Gontier-sur-Mayenne ontstond op de hoger gelegen rechteroever van de Mayenne, waar graaf Fulco III Nerra van Anjou in de elfde eeuw een kasteel liet bouwen om een belangrijke oversteek tussen Anjou, Maine en Bretagne te bewaken. Van de vesting zijn nog maar enkele sporen over, maar de stad heeft haar historische karakter behouden. Smalle geplaveide straten worden omzoomd door vakwerkhuizen en stadspaleizen die herinneren aan de vroegere rijkdom van de linnenhandel. Een opvallend monument is het voormalige Ursulinenklooster, tegenwoordig cultureel centrum Le Carré met tentoonstellingen en een gevarieerd kunstprogramma. In Hôtel Fouquet is het Museum voor Kunst en Geschiedenis gevestigd, met antieke marmeren beelden en schilderijen van Europese meesters."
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
