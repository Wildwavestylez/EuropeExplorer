import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/condom'
const DESTINATION_ID='fr-condom'
const CENTER={lat:'43.957778',lon:'0.372778',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Condom_%2832%29_Cath%C3%A9drale_Saint-Pierre_Ext%C3%A9rieur_01.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Condom_(32)_Cath%C3%A9drale_Saint-Pierre_Ext%C3%A9rieur_01.JPG","author":"GO69","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":1786,"height":2381}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Condom","Condom, Gers","Condom, Occitanie","Condom, France","Condom-en-Armagnac"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Condom – biskupské město Armagnacu u řeky Baïse | Europe Explorer",
    "description": "Poznejte Condom: katedrálu Saint-Pierre, klášterní ambit, přístav na Baïse a dědictví Armagnacu.",
    "kicker": "Poutní a obchodní město Gaskoňska",
    "lead": "Condom spojuje středověké poutní dědictví s biskupskou architekturou a obchodní historií Armagnacu.",
    "support": "Mapa vás zavede ke katedrále Saint-Pierre, ambitu a bývalému přístavu na Baïse.",
    "cta": "Prozkoumat Condom na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Benediktinské opatství svatého Petra zde bylo založeno roku 1011; biskupstvím se stalo roku 1317.",
    "storyTitle": "Od opatství k městu Armagnacu",
    "imageAlt": "Průčelí katedrály Saint-Pierre v Condom",
    "story": "Condom leží v údolí Baïse u soutoku s potokem Gèle. Název může pocházet z keltského „Condatomagos“, tržiště na soutoku. Roku 1011 zde vzniklo benediktinské opatství svatého Petra; poutníci mířící do Santiaga z něj brzy učinili důležitou zastávku. Roku 1317 bylo povýšeno na biskupství a kolem něj vyrostly katedrála, ambit a biskupský palác. Katedrála Saint-Pierre spojuje jižní gotiku s pozdně gotickými prvky a její hlavní stavba pochází ze 16. století. V 18. století otevřel obchodní přístav na Baïse město přepravě zboží včetně Armagnacu. Bohatí obchodníci stavěli měšťanské domy s kamennými fasádami a kovanými detaily. Dnes přístav slouží rekreační plavbě a bývalá železnice se změnila v zelenou stezku. Condom tak vypráví příběh poutníků, biskupů a obchodu v Gaskoňsku.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Condom – Bischofsstadt des Armagnac an der Baïse | Europe Explorer",
    "description": "Entdecken Sie Condom: Kathedrale Saint-Pierre, Kreuzgang, Hafen an der Baïse und Armagnac-Erbe.",
    "kicker": "Pilger- und Handelsstadt der Gascogne",
    "lead": "Condom verbindet mittelalterliche Pilgergeschichte mit Bischofsarchitektur und dem Handel des Armagnac.",
    "support": "Die Karte führt zur Kathedrale Saint-Pierre, zum Kreuzgang und zum ehemaligen Hafen an der Baïse.",
    "cta": "Condom auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Die Benediktinerabtei Saint-Pierre wurde 1011 gegründet und 1317 zum Bistum erhoben.",
    "storyTitle": "Vom Kloster zur Stadt des Armagnac",
    "imageAlt": "Die Fassade der Kathedrale Saint-Pierre in Condom",
    "story": "Condom liegt an der Baïse am Zusammenfluss mit dem Bach Gèle. Der Name könnte vom keltischen „Condatomagos“ stammen: Markt am Zusammenfluss. 1011 wurde hier eine Benediktinerabtei zu Ehren des heiligen Petrus gegründet. Pilger nach Santiago machten sie bald zu einer wichtigen Station. 1317 wurde sie zum Bistum; Kathedrale, Kreuzgang und Bischofspalast prägen die Altstadt. Saint-Pierre verbindet südgotische und spätgotische Formen; der Hauptbau stammt aus dem 16. Jahrhundert. Im 18. Jahrhundert öffnete ein Hafen an der Baïse die Stadt für Waren, darunter Armagnac. Wohlhabende Kaufleute bauten Stadthäuser mit Stein und Schmiedeeisen. Heute dient der Hafen der Freizeitschifffahrt, die Bahntrasse wurde zum grünen Weg. Condom erzählt von Pilgern, Bischöfen und Handel in der Gascogne.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Condom – the episcopal town of Armagnac on the Baïse | Europe Explorer",
    "description": "Discover Condom: Saint-Pierre Cathedral, its cloister, the Baïse port and the heritage of Armagnac.",
    "kicker": "A pilgrimage and trading town in Gascony",
    "lead": "Condom brings medieval pilgrimage heritage together with episcopal architecture and the story of Armagnac trade.",
    "support": "The map guides you to Saint-Pierre Cathedral, the cloister and the former port on the Baïse.",
    "cta": "Explore Condom on the map",
    "factLabel": "Did you know?",
    "fact": "The Benedictine abbey of Saint Peter was founded here in 1011 and became a bishopric in 1317.",
    "storyTitle": "From abbey to the town of Armagnac",
    "imageAlt": "The façade of Saint-Pierre Cathedral in Condom",
    "story": "Condom stands in the Baïse valley where the river meets the Gèle stream. Its name may come from Celtic “Condatomagos”, a market at the confluence. A Benedictine abbey dedicated to Saint Peter was founded here in 1011; pilgrims travelling to Santiago soon made it an important stop. In 1317 it became a bishopric, and the cathedral, cloister and bishop’s palace shaped the historic centre. Saint-Pierre combines southern and Flamboyant Gothic forms; its main fabric dates from the 16th century. In the 18th century a port on the Baïse opened the town to trade, especially Armagnac brandy. Prosperous merchants built townhouses with stone façades and wrought iron. Today the port welcomes leisure boats and the former railway is a greenway. Condom brings together pilgrims, bishops and Gascon trade.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Condom – ciudad episcopal del Armagnac junto al Baïse | Europe Explorer",
    "description": "Descubre Condom: catedral de Saint-Pierre, claustro, puerto del Baïse y legado del Armagnac.",
    "kicker": "Ciudad de peregrinación y comercio en Gascuña",
    "lead": "Condom une el legado medieval del Camino de Santiago con la arquitectura episcopal y el comercio del Armagnac.",
    "support": "El mapa te guía a la catedral de Saint-Pierre, el claustro y el antiguo puerto del Baïse.",
    "cta": "Explorar Condom en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La abadía benedictina de San Pedro se fundó en 1011 y se convirtió en obispado en 1317.",
    "storyTitle": "De abadía a ciudad del Armagnac",
    "imageAlt": "La fachada de la catedral de Saint-Pierre en Condom",
    "story": "Condom está en el valle del Baïse, donde el río se une al arroyo Gèle. Su nombre podría venir del celta «Condatomagos», mercado de la confluencia. En 1011 se fundó una abadía benedictina dedicada a san Pedro; los peregrinos hacia Santiago pronto la hicieron una parada importante. En 1317 fue elevada a sede episcopal y la catedral, el claustro y el palacio del obispo dieron forma al centro histórico. Saint-Pierre combina el gótico meridional con el flamígero y su edificio principal data del siglo XVI. En el XVIII, un puerto sobre el Baïse abrió la ciudad al comercio, especialmente al Armagnac. Comerciantes ricos levantaron casas de piedra y hierro forjado. Hoy el puerto recibe barcos de recreo y la antigua vía es una ruta verde. Condom une peregrinos, obispos y comercio gascón.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Condom – cité épiscopale de l’Armagnac sur la Baïse | Europe Explorer",
    "description": "Découvrez Condom : cathédrale Saint-Pierre, cloître, port sur la Baïse et héritage de l’Armagnac.",
    "kicker": "Ville de pèlerinage et de commerce en Gascogne",
    "lead": "Condom associe patrimoine des chemins de Compostelle, architecture épiscopale et histoire du commerce de l’Armagnac.",
    "support": "La carte mène à la cathédrale Saint-Pierre, au cloître et à l’ancien port sur la Baïse.",
    "cta": "Explorer Condom sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’abbaye bénédictine Saint-Pierre est fondée en 1011 et devient évêché en 1317.",
    "storyTitle": "De l’abbaye à la cité de l’Armagnac",
    "imageAlt": "La façade de la cathédrale Saint-Pierre à Condom",
    "story": "Condom se trouve dans la vallée de la Baïse, au confluent de la Gèle. Son nom pourrait venir du celte « Condatomagos », le marché du confluent. En 1011, une abbaye bénédictine dédiée à saint Pierre est fondée ; les pèlerins vers Compostelle en font vite une halte importante. En 1317, l’abbaye devient évêché et la cathédrale, le cloître et le palais épiscopal façonnent la cité. Saint-Pierre associe gothique méridional et gothique flamboyant ; son édifice principal date du XVIe siècle. Au XVIIIe siècle, un port sur la Baïse ouvre la ville au commerce, notamment de l’Armagnac. Des négociants bâtissent des hôtels de pierre et de ferronnerie. Aujourd’hui, le port accueille la plaisance et l’ancienne voie ferrée est devenue une voie verte. Condom raconte pèlerins, évêques et commerce gascon.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Condom – città vescovile dell’Armagnac sulla Baïse | Europe Explorer",
    "description": "Scopri Condom: cattedrale di Saint-Pierre, chiostro, porto sulla Baïse e tradizione dell’Armagnac.",
    "kicker": "Città di pellegrinaggio e commercio in Guascogna",
    "lead": "Condom unisce il patrimonio dei pellegrinaggi medievali all’architettura vescovile e al commercio dell’Armagnac.",
    "support": "La mappa conduce alla cattedrale di Saint-Pierre, al chiostro e all’antico porto sulla Baïse.",
    "cta": "Esplora Condom sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "L’abbazia benedettina di San Pietro fu fondata nel 1011 e divenne sede vescovile nel 1317.",
    "storyTitle": "Dall’abbazia alla città dell’Armagnac",
    "imageAlt": "La facciata della cattedrale di Saint-Pierre a Condom",
    "story": "Condom sorge nella valle della Baïse, dove il fiume incontra il torrente Gèle. Il nome potrebbe derivare dal celtico «Condatomagos», mercato alla confluenza. Nel 1011 fu fondata un’abbazia benedettina dedicata a san Pietro; i pellegrini diretti a Santiago la resero presto una tappa importante. Nel 1317 divenne sede vescovile e cattedrale, chiostro e palazzo episcopale definirono il centro storico. Saint-Pierre unisce gotico meridionale e gotico fiammeggiante; il corpo principale risale al XVI secolo. Nel Settecento un porto sulla Baïse aprì la città al commercio, soprattutto dell’Armagnac. Ricchi mercanti costruirono dimore di pietra e ferro battuto. Oggi il porto accoglie barche da diporto e la vecchia ferrovia è una greenway. Condom racconta pellegrini, vescovi e commercio guascone.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Condom – bisschopsstad van Armagnac aan de Baïse | Europe Explorer",
    "description": "Ontdek Condom: de kathedraal Saint-Pierre, het klooster, de haven aan de Baïse en Armagnac-erfgoed.",
    "kicker": "Pelgrims- en handelsstad in Gascogne",
    "lead": "Condom verbindt middeleeuws pelgrimserfgoed met bisschoppelijke architectuur en de handel in Armagnac.",
    "support": "De kaart leidt naar de kathedraal Saint-Pierre, de kloostergang en de voormalige haven aan de Baïse.",
    "cta": "Ontdek Condom op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "De benedictijner abdij van Sint-Petrus werd in 1011 gesticht en in 1317 een bisdom.",
    "storyTitle": "Van abdij tot Armagnacstad",
    "imageAlt": "De gevel van de kathedraal Saint-Pierre in Condom",
    "story": "Condom ligt aan de Baïse, bij de samenvloeiing met het beekje Gèle. De naam kan komen van het Keltische „Condatomagos”, markt aan de samenvloeiing. In 1011 werd hier een benedictijner abdij gesticht, gewijd aan Sint-Petrus. Pelgrims naar Santiago maakten dit al snel tot een belangrijke halte. In 1317 werd de abdij een bisdom; kathedraal, kloostergang en bisschoppelijk paleis vormen het historische centrum. Saint-Pierre combineert zuidelijke en flamboyante gotiek; het hoofdgebouw dateert uit de zestiende eeuw. In de achttiende eeuw opende een haven aan de Baïse de stad voor handel, vooral in Armagnac. Rijke kooplieden bouwden herenhuizen van steen en smeedijzer. De haven is nu voor pleziervaart en de spoorlijn werd een groene route. Condom vertelt over pelgrims, bisschoppen en Gascogne.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Condom';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
