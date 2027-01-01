import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/nantes'
const DESTINATION_ID='fr-nantes'
const CENTER={"lat":"47.2156","lon":"-1.5497","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_des_ducs_de_Bretagne.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Château_des_ducs_de_Bretagne.jpg","author":"Schcambo","license":"CC BY 2.5","licenseUrl":"https://creativecommons.org/licenses/by/2.5/","width":5697,"height":2305}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Nantes","Nantes, France","Nantes, Loire-Atlantique","Nantes, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Nantes – vévodský hrad, Loira a paměť města | Europe Explorer",
    "description": "Poznejte sídlo bretaňských vévodů, nábřeží Loiry a památník zrušení otroctví.",
    "kicker": "Město vévodů a Loiry",
    "lead": "Nantes spojuje dědictví bretaňského vévodství s přístavní historií a současnou kulturní scénou na Loiře.",
    "support": "Mapa se otevře u Château des ducs de Bretagne v historickém centru; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Nantes na mapě",
    "storyTitle": "Hrad, řeka a dějiny přístavu",
    "story": "Nantes bylo po staletí významným městem bretaňského vévodství. Jeho dějiny připomíná Château des ducs de Bretagne, které na konci 15. století vybudoval vévoda František II. a jeho dcera Anna Bretaňská. Po připojení Bretaně k Francii roku 1532 se hrad proměnil v královské sídlo a později v kasárna, arzenál i vězení. Roku 1598 zde Jindřich IV. vyhlásil Edikt nantský. Přístavní bohatství města však souviselo také s koloniálním obchodem a transatlantickým obchodem s otroky; tuto bolestnou kapitolu dnes připomíná památník na nábřeží. Proměny města sledují ulice kolem hradu, katedrály a Loiry. Nantes spojuje architekturu, říční krajinu a otevřenou reflexi vlastní historie. Dnešní nábřeží dává někdejšímu přístavu novou veřejnou tvář.",
    "factLabel": "Věděli jste?",
    "fact": "Edikt nantský byl vyhlášen v Nantes roku 1598 za vlády Jindřicha IV.",
    "imageAlt": "Nádvoří Château des ducs de Bretagne v Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Nantes – Herzogsschloss, Loire und Stadtgedächtnis | Europe Explorer",
    "description": "Entdecken Sie den Sitz der bretonischen Herzöge, das Loireufer und das Mahnmal gegen die Sklaverei.",
    "kicker": "Stadt der Herzöge und der Loire",
    "lead": "Nantes verbindet das Erbe des Herzogtums Bretagne mit seiner Hafengeschichte und einer lebendigen Kulturszene an der Loire.",
    "support": "Die Karte öffnet sich am Château des ducs de Bretagne in der Altstadt; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Nantes auf der Karte entdecken",
    "storyTitle": "Schloss, Fluss und Hafengeschichte",
    "story": "Nantes war über Jahrhunderte eine bedeutende Stadt des Herzogtums Bretagne. An diese Zeit erinnert das Château des ducs de Bretagne, das Herzog Franz II. und seine Tochter Anne de Bretagne Ende des 15. Jahrhunderts errichten ließen. Nach dem Anschluss der Bretagne an Frankreich 1532 wurde die Anlage königliche Residenz und später Kaserne, Arsenal und Gefängnis. 1598 ließ Heinrich IV. hier das Edikt von Nantes verkünden. Der Wohlstand des Hafens beruhte jedoch auch auf Kolonialhandel und dem transatlantischen Sklavenhandel; das Mahnmal am Ufer erinnert heute an dieses dunkle Kapitel. Straßen zwischen Schloss, Kathedrale und Loire erzählen von den Veränderungen der Stadt. Nantes verbindet historische Architektur, Flusslandschaft und eine offene Auseinandersetzung mit ihrer Vergangenheit.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Edikt von Nantes wurde 1598 unter König Heinrich IV. in Nantes verkündet.",
    "imageAlt": "Innenhof des Château des ducs de Bretagne in Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Nantes – ducal castle, Loire river and civic memory | Europe Explorer",
    "description": "Discover the seat of the Breton dukes, the Loire riverfront and the memorial to the abolition of slavery.",
    "kicker": "A city of dukes and the Loire",
    "lead": "Nantes brings together the legacy of the Duchy of Brittany, its port history and a lively cultural scene along the Loire.",
    "support": "The map opens at the Château des ducs de Bretagne in the historic centre; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Nantes on the map",
    "storyTitle": "Castle, river and port history",
    "story": "For centuries, Nantes was an important city of the Duchy of Brittany. Its ducal past is visible in the Château des ducs de Bretagne, begun in the late fifteenth century by Duke Francis II and continued by his daughter Anne of Brittany. After Brittany became part of France in 1532, the castle served as a royal residence before later becoming a barracks, arsenal and prison. In 1598, Henry IV issued the Edict of Nantes here. The city’s maritime wealth was also tied to colonial commerce and the transatlantic slave trade; a memorial beside the river now confronts that history. Streets around the castle and cathedral lead towards the Loire, whose changing channels once shaped the port. Nantes brings together ducal architecture, a living riverfront and direct engagement with its past.",
    "factLabel": "Did you know?",
    "fact": "The Edict of Nantes was issued in the city by Henry IV in 1598.",
    "imageAlt": "Courtyard of the Château des ducs de Bretagne in Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Nantes – castillo ducal, Loira y memoria de la ciudad | Europe Explorer",
    "description": "Descubre la sede de los duques de Bretaña, las orillas del Loira y el memorial contra la esclavitud.",
    "kicker": "La ciudad de los duques y del Loira",
    "lead": "Nantes reúne la herencia del ducado de Bretaña, su historia portuaria y una activa vida cultural junto al Loira.",
    "support": "El mapa se abre junto al Château des ducs de Bretagne, en el centro histórico; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Nantes en el mapa",
    "storyTitle": "Castillo, río e historia portuaria",
    "story": "Durante siglos, Nantes fue una ciudad importante del ducado de Bretaña. Su pasado ducal se conserva en el Château des ducs de Bretagne, iniciado a finales del siglo XV por el duque Francisco II y continuado por su hija Ana de Bretaña. Tras la incorporación de Bretaña a Francia en 1532, el castillo fue residencia real y más tarde cuartel, arsenal y prisión. En 1598, Enrique IV promulgó aquí el Edicto de Nantes. La riqueza marítima de la ciudad también estuvo ligada al comercio colonial y a la trata transatlántica de personas esclavizadas; hoy un memorial junto al río recuerda ese pasado. Las calles entre el castillo, la catedral y el Loira muestran cómo cambió la ciudad portuaria. Nantes reúne arquitectura ducal, paisaje fluvial y una reflexión pública sobre su historia.",
    "factLabel": "¿Sabías que…?",
    "fact": "El Edicto de Nantes fue promulgado en la ciudad por Enrique IV en 1598.",
    "imageAlt": "Patio del Château des ducs de Bretagne en Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Nantes – château ducal, Loire et mémoire de la ville | Europe Explorer",
    "description": "Découvrez la résidence des ducs de Bretagne, les quais de Loire et le mémorial de l’abolition de l’esclavage.",
    "kicker": "La ville des ducs et de la Loire",
    "lead": "Nantes associe l’héritage du duché de Bretagne, son histoire portuaire et une scène culturelle vivante au bord de la Loire.",
    "support": "La carte s’ouvre au Château des ducs de Bretagne, dans le centre historique ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Nantes sur la carte",
    "storyTitle": "Château, fleuve et histoire portuaire",
    "story": "Pendant des siècles, Nantes fut une ville majeure du duché de Bretagne. Son passé ducal se lit au Château des ducs de Bretagne, entrepris à la fin du XVe siècle par François II puis poursuivi par sa fille Anne de Bretagne. Après le rattachement de la Bretagne à la France en 1532, le château devint résidence royale, avant de servir de caserne, d’arsenal et de prison. En 1598, Henri IV y fit promulguer l’édit de Nantes. La richesse maritime de la ville fut aussi liée au commerce colonial et à la traite atlantique ; un mémorial installé au bord du fleuve rappelle aujourd’hui cette histoire douloureuse. Les rues entre le château, la cathédrale et la Loire racontent les transformations du port. Nantes associe architecture ducale, paysage fluvial et mémoire assumée.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’édit de Nantes fut promulgué dans la ville par Henri IV en 1598.",
    "imageAlt": "La cour du Château des ducs de Bretagne à Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Nantes – castello ducale, Loira e memoria della città | Europe Explorer",
    "description": "Scopri la residenza dei duchi di Bretagna, le rive della Loira e il memoriale contro la schiavitù.",
    "kicker": "La città dei duchi e della Loira",
    "lead": "Nantes riunisce l’eredità del ducato di Bretagna, la storia del porto e una vivace scena culturale lungo la Loira.",
    "support": "La mappa si apre presso il Château des ducs de Bretagne, nel centro storico; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Nantes sulla mappa",
    "storyTitle": "Castello, fiume e storia del porto",
    "story": "Per secoli Nantes fu una città importante del ducato di Bretagna. Il suo passato ducale è visibile nel Château des ducs de Bretagne, avviato alla fine del XV secolo dal duca Francesco II e proseguito da sua figlia Anna di Bretagna. Dopo l’unione della Bretagna alla Francia nel 1532, il castello divenne residenza reale e in seguito caserma, arsenale e prigione. Nel 1598 Enrico IV vi promulgò l’Editto di Nantes. La ricchezza marittima della città fu però legata anche al commercio coloniale e alla tratta atlantica degli schiavi; oggi un memoriale lungo il fiume ricorda questa storia dolorosa. Le strade tra castello, cattedrale e Loira raccontano le trasformazioni del porto. Nantes unisce architettura ducale, paesaggio fluviale e memoria pubblica.",
    "factLabel": "Lo sapevi?",
    "fact": "L’Editto di Nantes fu promulgato in città da Enrico IV nel 1598.",
    "imageAlt": "Il cortile del Château des ducs de Bretagne a Nantes",
    "back": "Retour à Pays de la Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Nantes – hertogelijk kasteel, Loire en stedelijke herinnering | Europe Explorer",
    "description": "Ontdek de residentie van de Bretonse hertogen, de Loireoevers en het monument tegen slavernij.",
    "kicker": "Stad van hertogen en de Loire",
    "lead": "Nantes verbindt het erfgoed van het hertogdom Bretagne met zijn havenverleden en een levendige cultuur aan de Loire.",
    "support": "De kaart opent bij het Château des ducs de Bretagne in het historische centrum; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Nantes op de kaart",
    "storyTitle": "Kasteel, rivier en havenverleden",
    "story": "Nantes was eeuwenlang een belangrijke stad van het hertogdom Bretagne. Het hertogelijke verleden is zichtbaar in het Château des ducs de Bretagne, dat aan het einde van de vijftiende eeuw werd begonnen door hertog Frans II en voortgezet door zijn dochter Anna van Bretagne. Nadat Bretagne in 1532 bij Frankrijk kwam, werd het kasteel een koninklijke residentie en later een kazerne, arsenaal en gevangenis. In 1598 liet Hendrik IV hier het Edict van Nantes afkondigen. De maritieme rijkdom van de stad hing ook samen met koloniale handel en de trans-Atlantische slavenhandel; een gedenkteken aan de rivier herinnert aan dat pijnlijke verleden. De straten tussen kasteel, kathedraal en Loire tonen hoe de havenstad veranderde.",
    "factLabel": "Wist je dat?",
    "fact": "Het Edict van Nantes werd in 1598 door Hendrik IV in de stad afgekondigd.",
    "imageAlt": "De binnenplaats van het Château des ducs de Bretagne in Nantes",
    "back": "Retour à Pays de la Loire"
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
