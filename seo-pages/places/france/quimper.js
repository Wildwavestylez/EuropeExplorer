import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/quimper'
const DESTINATION_ID='fr-quimper'
const CENTER={"lat":"47.99615","lon":"-4.10292","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/c/c4/Quimper_22_Cath%C3%A9drale.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Quimper_22_Cath%C3%A9drale.jpg","author":"Moreau.henri","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2736,"height":3648}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Quimper","Quimper, France","Quimper, Finistère","Quimper, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Quimper – Gotická katedrála na soutoku řek | Europe Explorer",
    "description": "Poznejte Quimper na soutoku Odetu a Steïru: gotickou katedrálu, hrázděné uličky a keramickou tradici Locmarie.",
    "kicker": "Gotická katedrála na soutoku řek",
    "lead": "Quimper vyrůstá kolem katedrály svatého Corentina, mezi starými hradbami, hrázděnými domy a nábřežím Odetu.",
    "support": "Mapa se otevře u katedrály Saint-Corentin; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Quimper na mapě",
    "storyTitle": "Od biskupského města k fajánsi",
    "factLabel": "Věděli jste?",
    "fact": "Stavba dnešní katedrály Saint-Corentin začala roku 1239.",
    "imageAlt": "Západní průčelí gotické katedrály Saint-Corentin v Quimperu",
    "back": "Zpět do Bretaně",
    "story": "Quimper leží na soutoku řek Odet a Steïr a jeho historické jádro vyrůstá kolem katedrály svatého Corentina. Stavba dnešní gotické katedrály začala roku 1239 na základech starší románské svatyně; dvě věže a jejich štíhlé jehlance získaly dnešní podobu až v 19. století. Vedle katedrály stojí bývalý biskupský palác, dnes sídlo Bretanského departementálního muzea. Za hradbami se rozbíhají uličky s hrázděnými domy z 16. a 17. století, tržištěm a náměstími kolem Odetu. Čtvrť Locmaria na levém břehu je nejstarším křesťanským sídlem města a uchovává románský kostel i někdejší převorství. Právě zde začala roku 1690 výroba proslulé quimperské fajánse, jejíž ručně malované motivy se staly symbolem místního řemesla."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Quimper – Gotische Kathedrale am Zusammenfluss | Europe Explorer",
    "description": "Entdecken Sie Quimper an Odet und Steïr: gotische Kathedrale, Fachwerkgassen und die Fayence-Tradition von Locmaria.",
    "kicker": "Gotische Kathedrale am Zusammenfluss",
    "lead": "Quimper gruppiert sich um die Kathedrale Saint-Corentin, zwischen alten Mauern, Fachwerkhäusern und den Kais des Odet.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Corentin; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Quimper auf der Karte entdecken",
    "storyTitle": "Von der Bischofsstadt zur Fayence",
    "factLabel": "Schon gewusst?",
    "fact": "Der Bau der heutigen Kathedrale Saint-Corentin begann im Jahr 1239.",
    "imageAlt": "Westfassade der gotischen Kathedrale Saint-Corentin in Quimper",
    "back": "Zurück in die Bretagne",
    "story": "Quimper liegt am Zusammenfluss von Odet und Steïr; die Altstadt entwickelte sich rund um die Kathedrale Saint-Corentin. Der Bau der heutigen gotischen Kathedrale begann 1239 auf den Fundamenten eines älteren romanischen Gotteshauses. Die beiden Türme erhielten ihre schlanken Spitzen erst Mitte des 19. Jahrhunderts. Neben der Kathedrale steht der ehemalige Bischofspalast. Hinter den Resten der Stadtmauer führen Gassen zu Fachwerkhäusern aus dem 16. und 17. Jahrhundert, Markthallen und Plätzen am Odet. Das Viertel Locmaria am linken Ufer gilt als älteste christliche Siedlung der Stadt; seine romanische Kirche und das frühere Priorat erinnern daran. Hier begann 1690 auch die Herstellung der berühmten Fayence von Quimper, deren handgemalte Motive bis heute für das lokale Kunsthandwerk stehen."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Quimper – A Gothic cathedral where rivers meet | Europe Explorer",
    "description": "Discover Quimper at the meeting of the Odet and Steïr: a Gothic cathedral, timber-framed lanes and Locmaria’s pottery heritage.",
    "kicker": "A Gothic cathedral where rivers meet",
    "lead": "Quimper gathers around Saint-Corentin Cathedral, among old walls, timber-framed houses and the quays of the Odet.",
    "support": "The map opens at Saint-Corentin Cathedral; nearby destinations are selected by Europe Explorer’s geographic network.",
    "cta": "Explore Quimper on the map",
    "storyTitle": "From episcopal town to earthenware",
    "factLabel": "Did you know?",
    "fact": "Construction of the present Saint-Corentin Cathedral began in 1239.",
    "imageAlt": "West façade of Gothic Saint-Corentin Cathedral in Quimper",
    "back": "Back to Brittany",
    "story": "Quimper stands where the Odet and Steïr rivers meet, with its historic heart gathered around Saint-Corentin Cathedral. Work on the present Gothic building began in 1239 on the foundations of an earlier Romanesque church; its twin towers received their slender spires only in the mid-nineteenth century. Beside the cathedral, the former bishops’ palace now houses the Breton Departmental Museum. Beyond the old walls, lanes pass timber-framed houses from the sixteenth and seventeenth centuries, market halls and squares along the Odet. Locmaria, on the left bank, is the town’s oldest Christian settlement, with a Romanesque church and a former priory. It was also here, in 1690, that Quimper’s celebrated earthenware tradition began, later recognised for its vivid hand-painted designs."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Quimper – Una catedral gótica donde se unen los ríos | Europe Explorer",
    "description": "Descubre Quimper en la confluencia del Odet y el Steïr: catedral gótica, calles con entramado de madera y cerámica de Locmaria.",
    "kicker": "Una catedral gótica donde se unen los ríos",
    "lead": "Quimper se organiza alrededor de la catedral de Saint-Corentin, entre murallas, casas con entramado de madera y el Odet.",
    "support": "El mapa se abre junto a la catedral de Saint-Corentin; los demás destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Quimper en el mapa",
    "storyTitle": "De ciudad episcopal a la loza",
    "factLabel": "¿Sabías que…?",
    "fact": "La construcción de la actual catedral de Saint-Corentin comenzó en 1239.",
    "imageAlt": "Fachada occidental de la catedral gótica de Saint-Corentin en Quimper",
    "back": "Volver a Bretaña",
    "story": "Quimper se encuentra donde confluyen los ríos Odet y Steïr, y su centro histórico se organiza alrededor de la catedral de Saint-Corentin. La construcción del templo gótico comenzó en 1239 sobre los cimientos de una iglesia románica anterior; las dos torres recibieron sus agujas a mediados del siglo XIX. Junto a la catedral se encuentra el antiguo palacio episcopal, hoy sede del Museo Departamental Bretón. Más allá de las murallas, las calles pasan entre casas con entramado de madera de los siglos XVI y XVII, mercados y plazas junto al Odet. Locmaria, en la orilla izquierda, es el asentamiento cristiano más antiguo de la ciudad y conserva una iglesia románica y un antiguo priorato. Allí comenzó en 1690 la célebre loza de Quimper, conocida por sus motivos pintados a mano."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Quimper – Une cathédrale gothique au confluent des rivières | Europe Explorer",
    "description": "Découvrez Quimper au confluent de l’Odet et du Steïr : cathédrale gothique, maisons à pans de bois et faïence de Locmaria.",
    "kicker": "Une cathédrale gothique au confluent des rivières",
    "lead": "Quimper s’organise autour de la cathédrale Saint-Corentin, entre remparts, maisons à pans de bois et quais de l’Odet.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Corentin ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Quimper sur la carte",
    "storyTitle": "De la cité épiscopale à la faïence",
    "factLabel": "Le saviez-vous ?",
    "fact": "La construction de l’actuelle cathédrale Saint-Corentin débute en 1239.",
    "imageAlt": "Façade occidentale de la cathédrale gothique Saint-Corentin à Quimper",
    "back": "Retour en Bretagne",
    "story": "Quimper s’est développée au confluent de l’Odet et du Steïr, autour de la cathédrale Saint-Corentin. La construction de l’édifice actuel débute en 1239 sur les fondations d’une ancienne église romane ; les deux tours ne reçoivent leurs flèches qu’au milieu du XIXe siècle. À côté de la cathédrale, l’ancien palais épiscopal accueille le Musée départemental breton. Au-delà des fortifications, les ruelles dévoilent des maisons à pans de bois des XVIe et XVIIe siècles, des halles et des places ouvertes sur l’Odet. Sur la rive gauche, Locmaria constitue le plus ancien établissement chrétien de la ville : son église romane et son ancien prieuré en témoignent. C’est aussi ici que débute en 1690 la fabrication de la célèbre faïence de Quimper, reconnaissable à ses décors peints à la main."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Quimper – Una cattedrale gotica alla confluenza dei fiumi | Europe Explorer",
    "description": "Scopri Quimper alla confluenza di Odet e Steïr: cattedrale gotica, vicoli a graticcio e ceramiche di Locmaria.",
    "kicker": "Una cattedrale gotica alla confluenza dei fiumi",
    "lead": "Quimper si raccoglie intorno alla cattedrale di Saint-Corentin, tra antiche mura, case a graticcio e le rive dell’Odet.",
    "support": "La mappa si apre presso la cattedrale di Saint-Corentin; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Quimper sulla mappa",
    "storyTitle": "Dalla città vescovile alla maiolica",
    "factLabel": "Lo sapevi?",
    "fact": "La costruzione dell’attuale cattedrale di Saint-Corentin iniziò nel 1239.",
    "imageAlt": "Facciata occidentale della cattedrale gotica di Saint-Corentin a Quimper",
    "back": "Torna in Bretagna",
    "story": "Quimper sorge alla confluenza dei fiumi Odet e Steïr e il suo centro storico si raccoglie intorno alla cattedrale di Saint-Corentin. La costruzione dell’edificio gotico iniziò nel 1239 sulle fondamenta di una precedente chiesa romanica; le due torri ricevettero le guglie soltanto a metà Ottocento. Accanto alla cattedrale, l’antico palazzo vescovile ospita oggi il Museo dipartimentale bretone. Oltre le vecchie mura, le stradine attraversano case a graticcio del Cinquecento e Seicento, mercati coperti e piazze affacciate sull’Odet. Locmaria, sulla riva sinistra, è il più antico insediamento cristiano della città e conserva una chiesa romanica e un antico priorato. Qui, nel 1690, iniziò la celebre maiolica di Quimper, nota per i vivaci decori dipinti a mano."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Quimper – Een gotische kathedraal bij twee rivieren | Europe Explorer",
    "description": "Ontdek Quimper waar de Odet en Steïr samenkomen: een gotische kathedraal, vakwerkstraatjes en het aardewerk van Locmaria.",
    "kicker": "Een gotische kathedraal bij twee rivieren",
    "lead": "Quimper groepeert zich rond de kathedraal Saint-Corentin, tussen oude muren, vakwerkhuizen en de kades van de Odet.",
    "support": "De kaart opent bij de kathedraal Saint-Corentin; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Quimper op de kaart",
    "storyTitle": "Van bisschopsstad tot faience",
    "factLabel": "Wist je dat?",
    "fact": "De bouw van de huidige kathedraal Saint-Corentin begon in 1239.",
    "imageAlt": "Westgevel van de gotische kathedraal Saint-Corentin in Quimper",
    "back": "Terug naar Bretagne",
    "story": "Quimper ligt waar de rivieren Odet en Steïr samenkomen; de historische kern groeide rond de kathedraal Saint-Corentin. De bouw van de huidige gotische kerk begon in 1239 op de fundamenten van een oudere romaanse kerk. De twee torens kregen hun slanke spitsen pas halverwege de negentiende eeuw. Naast de kathedraal staat het voormalige bisschoppelijk paleis, tegenwoordig het Bretonse departementale museum. Achter de oude stadsmuren lopen straatjes langs vakwerkhuizen uit de zestiende en zeventiende eeuw, markthallen en pleinen aan de Odet. Locmaria op de linkeroever geldt als de oudste christelijke nederzetting van de stad en bewaart een romaanse kerk en een voormalig priorijgebouw. Hier begon in 1690 ook de beroemde Quimper-faience, bekend om haar kleurrijke handgeschilderde motieven."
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
