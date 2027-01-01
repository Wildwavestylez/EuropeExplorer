import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/la-rochelle"
const DESTINATION_ID="fr-la-rochelle"
const CENTER={"lat":"46.1593","lon":"-1.1521","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/4/4d/LaRochelleVieuxPort.JPG","filePage":"https://commons.wikimedia.org/wiki/File:LaRochelleVieuxPort.JPG","author":"Gilbert Bochenek","license":"Public domain","licenseUrl":"https://commons.wikimedia.org/wiki/File:LaRochelleVieuxPort.JPG","width":1899,"height":1512}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["La Rochelle","La Rochelle, France","La Rochelle, Charente-Maritime","La Rochelle, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "La Rochelle – Středověké věže střežící atlantický přístav | Europe Explorer",
    "description": "Objevte La Rochelle: Starý přístav, středověké obranné věže a obchodní minulost na pobřeží Atlantiku.",
    "kicker": "Město, jehož věže střeží vstup do Atlantiku",
    "lead": "La Rochelle vyrostla z přístavního města na atlantickou obchodní křižovatku; její kamenné věže dodnes rámují jeden z nejvýraznějších přístavů francouzského pobřeží.",
    "support": "Mapa se otevře u Starého přístavu a jeho středověkých věží; další místa v okolí vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat La Rochelle na mapě",
    "storyTitle": "Přístav, který si vybudoval vlastní svobodu",
    "factLabel": "Věděli jste?",
    "fact": "Věž Lanterny sloužila jako maják i vězení; její zdi dodnes nesou stovky rytých nápisů vězňů.",
    "imageAlt": "Starý přístav La Rochelle s historickým nábřežím",
    "back": "Zpět do Nové Akvitánie",
    "story": "La Rochelle se na pobřeží Atlantiku prosadila už ve středověku jako přístav, který bohatl na obchodu se solí a vínem. Městská práva a rozsáhlé obchodní vazby jí pomáhaly udržovat značnou míru samostatnosti a ve 12. století patřila k významným přístavům západní Francie. Vstup do Starého přístavu střeží věže Saint-Nicolas a de la Chaîne, mezi nimiž se kdysi napínal řetěz uzavírající přístup lodím. O něco dál stojí věž Lanterny, jejíž podoba vznikala od 12. do 15. století; sloužila jako maják i vězení. V 16. století se La Rochelle stala jednou z hlavních protestantských bašt Francie. Obléhání v letech 1627–1628 skončilo porážkou města, ale jeho přístavní identita nezanikla. Dnes historické věže, podloubí a nábřeží propojují někdejší obchodní centrum s živým atlantickým městem."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "La Rochelle – Mittelalterliche Türme am Atlantikhafen | Europe Explorer",
    "description": "Entdecken Sie La Rochelle mit seinem Alten Hafen, mittelalterlichen Wehrtürmen und seiner Geschichte als Handelszentrum am Atlantik.",
    "kicker": "Eine Hafenstadt unter dem Schutz mittelalterlicher Türme",
    "lead": "La Rochelle entwickelte sich zu einem bedeutenden Atlantikhafen; ihre steinernen Türme prägen bis heute den Eingang zum Alten Hafen.",
    "support": "Die Karte öffnet sich am Alten Hafen und seinen mittelalterlichen Türmen; weitere Ziele in der Umgebung zeigt das geografische Netzwerk von Europe Explorer.",
    "cta": "La Rochelle auf der Karte entdecken",
    "storyTitle": "Ein Hafen mit dem Anspruch auf Selbstständigkeit",
    "factLabel": "Schon gewusst?",
    "fact": "Der Tour de la Lanterne diente als Leuchtturm und Gefängnis; zahlreiche eingeritzte Inschriften sind noch erhalten.",
    "imageAlt": "Der Alte Hafen von La Rochelle mit seiner historischen Uferfront",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "La Rochelle gewann im Mittelalter als Atlantikhafen an Bedeutung und wurde durch den Handel mit Salz und Wein wohlhabend. Stadtrechte und weitreichende Handelsbeziehungen stärkten die Eigenständigkeit; im 12. Jahrhundert gehörte die Stadt zu den wichtigen Häfen Westfrankreichs. Den Eingang zum Alten Hafen bewachen die Türme Saint-Nicolas und de la Chaîne. Einst war zwischen ihnen eine schwere Kette gespannt, die Schiffen den Zugang versperren konnte. Weiter westlich erhebt sich der Tour de la Lanterne, dessen heutige Gestalt zwischen dem 12. und 15. Jahrhundert entstand. Er diente als Leuchtturm und später als Gefängnis. Im 16. Jahrhundert wurde La Rochelle zu einer wichtigen protestantischen Hochburg Frankreichs."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "La Rochelle – Medieval towers guarding an Atlantic harbour | Europe Explorer",
    "description": "Explore La Rochelle, from its Old Port and medieval defensive towers to its trading past and lively Atlantic waterfront.",
    "kicker": "An Atlantic port watched over by medieval towers",
    "lead": "La Rochelle grew into a trading crossroads on the Atlantic coast, and its stone towers still frame one of France’s most recognisable historic harbours.",
    "support": "The map opens at the Old Port and its medieval towers; nearby places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore La Rochelle on the map",
    "storyTitle": "A harbour shaped by trade and independence",
    "factLabel": "Did you know?",
    "fact": "The Tour de la Lanterne served as a lighthouse and later a prison; hundreds of prisoners’ inscriptions remain on its walls.",
    "imageAlt": "The Old Port of La Rochelle and its historic waterfront",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "La Rochelle became an important Atlantic port during the Middle Ages, building its prosperity on the trade in salt and wine. Its municipal privileges and commercial links helped it preserve a remarkable degree of independence; by the twelfth century it was one of western France’s leading harbours. The entrance to the Old Port is guarded by the towers of Saint-Nicolas and de la Chaîne. A heavy chain once stretched between them to block ships from entering. Further along the waterfront stands the Tour de la Lanterne, whose present form took shape between the twelfth and fifteenth centuries. It served as a lighthouse and later as a prison. In the sixteenth century La Rochelle became one of France’s strongest Protestant centres."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "La Rochelle – Torres medievales a la entrada de un puerto atlántico | Europe Explorer",
    "description": "Descubre La Rochelle: el Puerto Viejo, sus torres defensivas medievales y su historia comercial junto al Atlántico.",
    "kicker": "Un puerto atlántico protegido por torres medievales",
    "lead": "La Rochelle se convirtió en una encrucijada comercial del Atlántico; sus torres de piedra siguen definiendo la entrada a uno de los puertos históricos más reconocibles de Francia.",
    "support": "El mapa se abre junto al Puerto Viejo y sus torres medievales; la red geográfica de Europe Explorer selecciona otros destinos cercanos.",
    "cta": "Explorar La Rochelle en el mapa",
    "storyTitle": "Un puerto entre el comercio y la autonomía",
    "factLabel": "¿Sabías que…?",
    "fact": "La Tour de la Lanterne fue faro y prisión; sus muros conservan cientos de inscripciones grabadas por los presos.",
    "imageAlt": "El Puerto Viejo de La Rochelle y su frente marítimo histórico",
    "back": "Volver a Nueva Aquitania",
    "story": "La Rochelle adquirió importancia en la costa atlántica durante la Edad Media gracias al comercio de sal y vino. Sus privilegios municipales y sus relaciones mercantiles le permitieron conservar una notable autonomía; en el siglo XII ya era uno de los puertos destacados del oeste de Francia. La entrada al Puerto Viejo está protegida por las torres de Saint-Nicolas y de la Chaîne. Antiguamente una pesada cadena tendida entre ambas podía cerrar el paso a los barcos. Más adelante se alza la Tour de la Lanterne, cuya forma actual se desarrolló entre los siglos XII y XV. Fue faro y, más tarde, prisión. En el siglo XVI La Rochelle se convirtió en uno de los principales bastiones protestantes de Francia."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "La Rochelle – Des tours médiévales à l’entrée d’un port atlantique | Europe Explorer",
    "description": "Découvrez La Rochelle, son Vieux-Port, ses tours défensives médiévales et son histoire de grand port marchand de l’Atlantique.",
    "kicker": "Un port atlantique gardé par des tours médiévales",
    "lead": "La Rochelle est devenue un carrefour du commerce atlantique ; ses tours de pierre dessinent encore l’entrée de l’un des ports historiques les plus célèbres de France.",
    "support": "La carte s’ouvre sur le Vieux-Port et ses tours médiévales ; le réseau géographique d’Europe Explorer propose les autres lieux proches.",
    "cta": "Explorer La Rochelle sur la carte",
    "storyTitle": "Un port entre commerce et indépendance",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour de la Lanterne servit de phare puis de prison ; ses murs conservent des centaines de graffitis gravés par les détenus.",
    "imageAlt": "Le Vieux-Port de La Rochelle et son front de mer historique",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "La Rochelle s’impose dès le Moyen Âge comme un port important de la façade atlantique, dont la prospérité repose notamment sur le commerce du sel et du vin. Ses privilèges municipaux et ses réseaux marchands lui permettent de préserver une large autonomie ; au XIIe siècle, elle compte parmi les grands ports de l’ouest du royaume. L’entrée du Vieux-Port est gardée par les tours Saint-Nicolas et de la Chaîne, autrefois reliées par une lourde chaîne destinée à fermer le passage aux navires. Plus loin se dresse la tour de la Lanterne, dont la silhouette actuelle s’est constituée entre le XIIe et le XVe siècle. Elle sert de phare puis de prison. Au XVIe siècle, La Rochelle devient un bastion protestant majeur."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "La Rochelle – Torri medievali a guardia di un porto atlantico | Europe Explorer",
    "description": "Scopri La Rochelle: il Porto Vecchio, le torri difensive medievali e la storia di una città mercantile affacciata sull’Atlantico.",
    "kicker": "Un porto atlantico protetto da torri medievali",
    "lead": "La Rochelle divenne un crocevia commerciale sull’Atlantico e le sue torri di pietra continuano a segnare l’ingresso a uno dei porti storici più riconoscibili di Francia.",
    "support": "La mappa si apre sul Porto Vecchio e sulle sue torri medievali; la rete geografica di Europe Explorer seleziona gli altri luoghi vicini.",
    "cta": "Esplora La Rochelle sulla mappa",
    "storyTitle": "Un porto tra commercio e autonomia",
    "factLabel": "Lo sapevi?",
    "fact": "La Tour de la Lanterne fu usata come faro e poi come prigione; sulle pareti restano centinaia di incisioni lasciate dai detenuti.",
    "imageAlt": "Il Porto Vecchio di La Rochelle con il suo storico lungomare",
    "back": "Torna in Nuova Aquitania",
    "story": "La Rochelle acquistò importanza sulla costa atlantica già nel Medioevo, quando il commercio del sale e del vino alimentò la prosperità del porto. I privilegi municipali e le ampie relazioni commerciali aiutarono la città a conservare una notevole autonomia; nel XII secolo era già uno degli scali più importanti della Francia occidentale. L’ingresso del Porto Vecchio è sorvegliato dalle torri Saint-Nicolas e de la Chaîne, un tempo collegate da una pesante catena che poteva impedire il passaggio alle navi. Poco più avanti si trova la Tour de la Lanterne, la cui forma attuale si sviluppò tra il XII e il XV secolo. Fu faro e in seguito prigione. Nel XVI secolo La Rochelle divenne una delle principali roccaforti protestanti del regno."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "La Rochelle – Middeleeuwse torens bewaken een Atlantische haven | Europe Explorer",
    "description": "Ontdek La Rochelle met de Oude Haven, middeleeuwse verdedigingstorens en een handelsgeschiedenis aan de Atlantische kust.",
    "kicker": "Een Atlantische haven onder het oog van middeleeuwse torens",
    "lead": "La Rochelle groeide uit tot een handelsknooppunt aan de Atlantische kust; de stenen torens markeren nog altijd de toegang tot een van Frankrijks bekendste historische havens.",
    "support": "De kaart opent bij de Oude Haven en de middeleeuwse torens; andere nabijgelegen plaatsen worden gekozen door het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek La Rochelle op de kaart",
    "storyTitle": "Een haven gevormd door handel en zelfstandigheid",
    "factLabel": "Wist je dat?",
    "fact": "De Tour de la Lanterne diende als vuurtoren en later als gevangenis; honderden inscripties van gevangenen zijn nog in de muren te zien.",
    "imageAlt": "De Oude Haven van La Rochelle met de historische kade",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "La Rochelle groeide in de middeleeuwen uit tot een belangrijke Atlantische haven en dankte haar welvaart vooral aan de handel in zout en wijn. Stadsrechten en uitgebreide handelscontacten hielpen de stad haar zelfstandigheid te bewaren; in de twaalfde eeuw behoorde zij al tot de voornaamste havens van West-Frankrijk. De ingang van de Oude Haven wordt bewaakt door de torens Saint-Nicolas en de la Chaîne. Vroeger kon een zware ketting tussen beide torens worden gespannen om schepen de toegang te ontzeggen. Verderop staat de Tour de la Lanterne, die tussen de twaalfde en vijftiende eeuw haar huidige vorm kreeg. De toren diende als vuurtoren en later als gevangenis. In de zestiende eeuw werd La Rochelle een belangrijk protestants bolwerk van Frankrijk."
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
