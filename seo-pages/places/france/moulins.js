import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/moulins"
const DESTINATION_ID="fr-moulins"
const CENTER={"lat":"46.566667","lon":"3.331667","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Jacquym, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Moulins_-_Cath%C3%A9drale_Notre-Dame_de_l%27Annonciation.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Moulins_-_Cath%C3%A9drale_Notre-Dame_de_l%27Annonciation.jpg","author":"Jacquym","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":2950,"height":3950}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Moulins","Moulins, France","Moulins, Allier","Moulins, Bourbonnais","Moulins, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Moulins – někdejší sídlo vévodů z Bourbonu | Europe Explorer",
    "description": "Objevte Moulins, historické město na Allieru, někdejší sídlo vévodů z Bourbonu s pozdně gotickou katedrálou a pozoruhodným dědictvím.",
    "kicker": "Město, v němž zanechali stopu Bourbonové",
    "lead": "Moulins bývalo politickým a kulturním srdcem vévodství Bourbonnais. Jeho hrad, gotická katedrála a osobité měšťanské domy dodnes vyprávějí příběh někdejšího knížecího dvora.",
    "support": "Mapa vás provede historickým centrem, kolem hradu Bourbonů, katedrály Notre-Dame, Maison Mantin a dalších míst spojených s dějinami města.",
    "cta": "Prozkoumat Moulins na mapě",
    "storyTitle": "Od vévodského dvora k městu umění a paměti",
    "factLabel": "Věděli jste?",
    "fact": "Moulins bylo hlavním sídlem vévodů z Bourbonu od 14. do 16. století; jejich hrad začal na konci 14. století budovat Ludvík II. z Bourbonu.",
    "imageAlt": "Katedrála Notre-Dame-de-l’Annonciation v Moulins",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Moulins leží na Allieru a jeho dějiny jsou úzce spojené s rodem Bourbonů. Ve 14. století se stalo sídlem vévodů a na několik generací politickým i kulturním centrem jejich držav. Hrad, založený na konci 14. století za Ludvíka II. a rozšiřovaný jeho nástupci, připomíná někdejší význam zdejšího dvora. Nedaleká katedrála Notre-Dame-de-l’Annonciation uchovává pozdně gotický chór a vitráže z 15. a 16. století s podobami posledních bourbon­ských vévodů. S městem je spojeno i slavné Triptychon Mistra z Moulins, mistrovské dílo konce 15. století. Maison Mantin nabízí jiný pohled: Louis Mantin odkázal městu svůj dům i sbírku s přáním, aby se po sto letech otevřely veřejnosti. Moulins tak propojuje dynastickou minulost, sakrální umění a život zámožného měšťana."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Moulins – einstiger Sitz der Herzöge von Bourbon | Europe Explorer",
    "description": "Entdecken Sie Moulins am Allier, die einstige Residenz der Herzöge von Bourbon mit spätgotischer Kathedrale und außergewöhnlichem Kulturerbe.",
    "kicker": "Eine Stadt im Zeichen des Hauses Bourbon",
    "lead": "Moulins war das politische und kulturelle Herz des Herzogtums Bourbonnais. Schloss, gotische Kathedrale und besondere Bürgerhäuser erzählen noch heute von seinem fürstlichen Hof.",
    "support": "Die Karte führt durch die Altstadt, vorbei am Schloss der Bourbonen, an der Kathedrale Notre-Dame, dem Maison Mantin und weiteren Orten der Stadtgeschichte.",
    "cta": "Moulins auf der Karte entdecken",
    "storyTitle": "Vom herzoglichen Hof zur Stadt der Kunst und Erinnerung",
    "factLabel": "Schon gewusst?",
    "fact": "Vom 14. bis zum 16. Jahrhundert war Moulins die Residenz der Herzöge von Bourbon; Ludwig II. begann Ende des 14. Jahrhunderts mit dem Bau ihres Schlosses.",
    "imageAlt": "Kathedrale Notre-Dame-de-l’Annonciation in Moulins",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Moulins liegt am Allier und ist eng mit dem Haus Bourbon verbunden. Im 14. Jahrhundert wurde die Stadt Residenz der Herzöge und politisches Zentrum ihrer Herrschaft. Das unter Ludwig II. Ende des 14. Jahrhunderts begonnene und später erweiterte Schloss erinnert an die Bedeutung des Hofes. Die nahe Kathedrale Notre-Dame-de-l’Annonciation bewahrt einen spätgotischen Chor und Glasfenster aus dem 15. und 16. Jahrhundert. Mit Moulins verbunden ist auch das berühmte Triptychon des Meisters von Moulins, ein Werk des späten 15. Jahrhunderts. Das Maison Mantin zeigt eine andere Seite der Stadt: Louis Mantin vermachte sein Haus und seine Sammlung der Stadt, damit sie nach hundert Jahren öffentlich zugänglich würden. Moulins vereint dynastische Geschichte, Kunst und bürgerliches Leben."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Moulins – the former seat of the Dukes of Bourbon | Europe Explorer",
    "description": "Discover Moulins on the Allier, the former residence of the Dukes of Bourbon, with its late-Gothic cathedral and distinctive heritage.",
    "kicker": "A town shaped by the House of Bourbon",
    "lead": "Moulins was the political and cultural heart of the Duchy of Bourbonnais. Its castle, Gothic cathedral and distinctive town houses still evoke the life of a princely court.",
    "support": "The map guides you through the historic centre, past the Bourbon castle, Notre-Dame Cathedral, Maison Mantin and other places tied to the town’s story.",
    "cta": "Explore Moulins on the map",
    "storyTitle": "From ducal residence to a town of art and memory",
    "factLabel": "Did you know?",
    "fact": "Moulins served as the principal seat of the Dukes of Bourbon from the fourteenth to the sixteenth century; Louis II began their castle in the late 1300s.",
    "imageAlt": "Notre-Dame-de-l’Annonciation Cathedral in Moulins",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Moulins stands on the Allier and is closely tied to the House of Bourbon. In the fourteenth century it became the dukes’ residence and the political centre of their lands. The castle, begun under Louis II in the late 1300s and later enlarged, recalls the importance of the ducal court. Nearby, Notre-Dame-de-l’Annonciation Cathedral preserves a late-Gothic choir and stained glass from the fifteenth and sixteenth centuries. The town is also linked to the celebrated Triptych of the Master of Moulins, a work of the late fifteenth century. Maison Mantin offers another view of the past: Louis Mantin bequeathed his house and collection to the town, asking that they be opened to the public after a hundred years. Moulins brings together dynastic history, sacred art and bourgeois life."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Moulins – antigua residencia de los duques de Borbón | Europe Explorer",
    "description": "Descubre Moulins, junto al Allier, antigua residencia de los duques de Borbón, con su catedral gótica y un patrimonio singular.",
    "kicker": "Una ciudad marcada por la casa de Borbón",
    "lead": "Moulins fue el corazón político y cultural del ducado de Borbón. Su castillo, la catedral gótica y las casas históricas aún evocan la vida de aquella corte principesca.",
    "support": "El mapa te guía por el centro histórico, el castillo de los Borbones, la catedral de Notre-Dame, la Maison Mantin y otros lugares ligados a la ciudad.",
    "cta": "Explorar Moulins en el mapa",
    "storyTitle": "De residencia ducal a ciudad de arte y memoria",
    "factLabel": "¿Sabías que…?",
    "fact": "Moulins fue la principal residencia de los duques de Borbón entre los siglos XIV y XVI; Luis II inició la construcción de su castillo a finales del siglo XIV.",
    "imageAlt": "Catedral de Notre-Dame-de-l’Annonciation en Moulins",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Moulins se encuentra junto al Allier y está estrechamente ligada a la casa de Borbón. En el siglo XIV se convirtió en residencia de los duques y centro político de sus dominios. El castillo, iniciado bajo Luis II a finales del siglo XIV y ampliado después, recuerda la importancia de aquella corte. La cercana catedral de Notre-Dame-de-l’Annonciation conserva un coro gótico tardío y vidrieras de los siglos XV y XVI. La ciudad también está vinculada al célebre Tríptico del Maestro de Moulins, obra de finales del siglo XV. La Maison Mantin ofrece otra mirada al pasado: Louis Mantin legó su casa y colección a la ciudad para que se abrieran al público cien años después. Moulins reúne historia dinástica, arte sacro y vida burguesa."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Moulins – ancienne résidence des ducs de Bourbon | Europe Explorer",
    "description": "Découvrez Moulins, sur les rives de l’Allier, ancienne résidence des ducs de Bourbon au patrimoine gothique et historique remarquable.",
    "kicker": "Une ville marquée par la maison de Bourbon",
    "lead": "Moulins fut le cœur politique et culturel du duché de Bourbonnais. Son château, sa cathédrale gothique et ses demeures anciennes évoquent encore cette cour princière.",
    "support": "La carte vous conduit dans le centre historique, du château des Bourbons à la cathédrale Notre-Dame, à la Maison Mantin et aux lieux qui racontent la ville.",
    "cta": "Explorer Moulins sur la carte",
    "storyTitle": "De résidence ducale à ville d’art et de mémoire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Moulins fut la principale résidence des ducs de Bourbon du XIVe au XVIe siècle ; Louis II entreprit la construction de leur château à la fin du XIVe siècle.",
    "imageAlt": "Cathédrale Notre-Dame-de-l’Annonciation à Moulins",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Moulins se trouve sur les rives de l’Allier et reste liée à la maison de Bourbon. Au XIVe siècle, elle devient la résidence des ducs et le centre politique de leurs États. Le château, commencé sous Louis II à la fin du XIVe siècle puis agrandi, rappelle l’importance de cette cour. Toute proche, la cathédrale Notre-Dame-de-l’Annonciation conserve un chœur gothique flamboyant et des vitraux des XVe et XVIe siècles. La ville est aussi associée au célèbre Triptyque du Maître de Moulins, œuvre majeure de la fin du XVe siècle. La Maison Mantin offre un autre regard : Louis Mantin légua sa demeure et sa collection à la ville, souhaitant les ouvrir au public cent ans plus tard. Moulins réunit histoire dynastique, art sacré et vie bourgeoise."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Moulins – l’antica residenza dei duchi di Borbone | Europe Explorer",
    "description": "Scopri Moulins, sulle rive dell’Allier, antica residenza dei duchi di Borbone, con la sua cattedrale gotica e un patrimonio unico.",
    "kicker": "Una città segnata dalla casa di Borbone",
    "lead": "Moulins fu il cuore politico e culturale del ducato di Borbone. Il castello, la cattedrale gotica e le dimore storiche raccontano ancora la vita di quella corte principesca.",
    "support": "La mappa ti guida nel centro storico, dal castello dei Borbone alla cattedrale di Notre-Dame, alla Maison Mantin e ad altri luoghi della città.",
    "cta": "Esplora Moulins sulla mappa",
    "storyTitle": "Da residenza ducale a città d’arte e memoria",
    "factLabel": "Lo sapevi?",
    "fact": "Dal XIV al XVI secolo Moulins fu la principale residenza dei duchi di Borbone; Luigi II avviò la costruzione del loro castello alla fine del Trecento.",
    "imageAlt": "Cattedrale di Notre-Dame-de-l’Annonciation a Moulins",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Moulins sorge sulle rive dell’Allier ed è legata alla casa di Borbone. Nel XIV secolo divenne residenza dei duchi e centro politico e culturale dei loro domini. Il castello, iniziato sotto Luigi II alla fine del Trecento e poi ampliato, ricorda l’importanza di quella corte. La vicina cattedrale di Notre-Dame-de-l’Annonciation conserva un coro tardogotico e vetrate dei secoli XV e XVI. La città è legata anche al celebre Trittico del Maestro di Moulins, opera della fine del Quattrocento. La Maison Mantin offre uno sguardo diverso: Louis Mantin lasciò in eredità alla città la propria dimora e la collezione, chiedendo che fossero aperte al pubblico dopo cento anni. Moulins unisce storia dinastica, arte sacra e vita borghese."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Moulins – de voormalige residentie van de hertogen van Bourbon | Europe Explorer",
    "description": "Ontdek Moulins aan de Allier, de voormalige residentie van de hertogen van Bourbon, met een gotische kathedraal en bijzonder erfgoed.",
    "kicker": "Een stad gevormd door het huis Bourbon",
    "lead": "Moulins was het politieke en culturele hart van het hertogdom Bourbonnais. Het kasteel, de gotische kathedraal en historische herenhuizen herinneren nog aan het vorstelijke hof.",
    "support": "De kaart leidt door het historische centrum, langs het kasteel van Bourbon, de kathedraal Notre-Dame, Maison Mantin en andere plekken uit de stadsgeschiedenis.",
    "cta": "Ontdek Moulins op de kaart",
    "storyTitle": "Van hertogelijke residentie tot stad van kunst en herinnering",
    "factLabel": "Wist je dat?",
    "fact": "Van de veertiende tot de zestiende eeuw was Moulins de belangrijkste residentie van de hertogen van Bourbon; Lodewijk II begon eind veertiende eeuw met hun kasteel.",
    "imageAlt": "Kathedraal Notre-Dame-de-l’Annonciation in Moulins",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Moulins ligt aan de Allier en is nauw verbonden met het huis Bourbon. In de veertiende eeuw werd de stad de residentie van de hertogen en het politieke centrum van hun gebied. Het kasteel, aan het einde van de veertiende eeuw begonnen onder Lodewijk II en later uitgebreid, herinnert aan het belang van het hertogelijke hof. De nabijgelegen kathedraal Notre-Dame-de-l’Annonciation bewaart een laatgotisch koor en glasramen uit de vijftiende en zestiende eeuw. Ook het beroemde Drieluik van de Meester van Moulins, een werk uit de late vijftiende eeuw, is met de stad verbonden. Maison Mantin biedt een andere blik: Louis Mantin liet zijn huis en verzameling na aan de stad, met het verzoek ze honderd jaar later open te stellen. Moulins verbindt dynastieke geschiedenis, religieuze kunst en burgerlijk leven."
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
