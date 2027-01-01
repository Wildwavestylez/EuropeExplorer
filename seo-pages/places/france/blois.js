import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/blois'
const DESTINATION_ID='fr-blois'
const CENTER={"lat":"47.5861","lon":"1.3359","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Ch%C3%A2teau_royal_de_Blois.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Château_royal_de_Blois.jpg","author":"Mmo75","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":2048,"height":1416}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Blois","Blois, France","Blois, Loir-et-Cher","Blois, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Blois – královský zámek a čtyři epochy francouzské architektury | Europe Explorer",
    "description": "Objevte královský zámek Blois, historické uličky a most Jacquese Gabriela nad Loirou.",
    "kicker": "Královské město nad Loirou",
    "lead": "Blois se rozkládá na skalním ostrohu nad Loirou a jeho zámek zachycuje několik zásadních epoch francouzské královské architektury.",
    "support": "Mapa se otevře u nádvoří královského zámku Blois; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Blois na mapě",
    "storyTitle": "Čtyři křídla, čtyři epochy",
    "story": "Blois se zvedá nad Loirou na skalním ostrohu, kde je opevněné sídlo doloženo už v raném středověku. Královský zámek je výjimečným přehledem francouzských stavebních slohů: jeho čtyři křídla vznikala v různých epochách a odrážejí proměny královského dvora. Křídlo Ludvíka XII. spojuje cihlu a kámen v duchu francouzské renesance, zatímco křídlo Františka I. proslulo monumentálním točitým schodištěm a lodžiemi inspirovanými Itálií. Pozdější křídlo Gastona Orleánského přináší klasicistní symetrii. Zámek hostil deset francouzských královen a sedm králů; právě zde Jindřich III. svolal generální stavy v letech 1576 a 1588 během náboženských válek. V historickém centru se dochovala katedrála Saint-Louis, kostel Saint-Nicolas a schodišťové uličky k řece. Most Jacquese Gabriela propojuje oba břehy Loiry a dotváří panorama města. Blois zůstává živým městem, jehož ulice vyrůstají z vrstev minulosti.",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Blois hostil deset francouzských královen a sedm králů.",
    "imageAlt": "Nádvoří královského zámku Blois",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Blois – das Königsschloss und vier Epochen französischer Architektur | Europe Explorer",
    "description": "Entdecken Sie das Königsschloss Blois, historische Gassen und die Brücke Pont Jacques-Gabriel über der Loire.",
    "kicker": "Königsstadt über der Loire",
    "lead": "Blois liegt auf einem Felsvorsprung über der Loire; sein Schloss vereint mehrere prägende Epochen französischer Hofarchitektur.",
    "support": "Die Karte öffnet sich am Innenhof des Königsschlosses von Blois; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Blois auf der Karte entdecken",
    "storyTitle": "Vier Flügel, vier Epochen",
    "story": "Blois erhebt sich auf einem Felsvorsprung über der Loire, wo bereits im frühen Mittelalter eine befestigte Anlage belegt ist. Das königliche Schloss bietet einen Überblick über die französische Baugeschichte: Seine vier Flügel entstanden in unterschiedlichen Epochen und spiegeln den Wandel des Hofes wider. Der Flügel Ludwigs XII. verbindet Backstein und Naturstein in französischer Renaissanceform; der Flügel Franz’ I. ist für seine monumentale Wendeltreppe und die von Italien inspirierten Loggien bekannt. Der spätere Flügel Gaston d’Orléans zeigt klassizistische Symmetrie. Das Schloss empfing zehn Königinnen und sieben Könige Frankreichs. Hier berief Heinrich III. 1576 und 1588 die Generalstände ein, um auf die Religionskriege zu reagieren. In der Altstadt stehen die Kathedrale Saint-Louis und die Kirche Saint-Nicolas; Treppengassen führen hinunter zum Fluss. Die Brücke Pont Jacques-Gabriel verbindet beide Loireufer und prägt das Stadtbild. Blois ist eine lebendige Stadt, deren Straßen die Schichten ihrer Vergangenheit sichtbar machen.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Schloss von Blois empfing zehn Königinnen und sieben Könige Frankreichs.",
    "imageAlt": "Der Innenhof des Königsschlosses von Blois",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Blois – the Royal Château and four eras of French architecture | Europe Explorer",
    "description": "Discover the Royal Château of Blois, historic lanes and the Pont Jacques-Gabriel across the Loire.",
    "kicker": "A royal town above the Loire",
    "lead": "Blois stands on a rocky spur above the Loire; its château brings together several defining eras of French court architecture.",
    "support": "The map opens at the courtyard of the Royal Château of Blois; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Blois on the map",
    "storyTitle": "Four wings, four eras",
    "story": "Blois rises above the Loire on a rocky spur where a fortified site is recorded from the early Middle Ages. The Royal Château offers a remarkable panorama of French architectural history: its four wings belong to different periods and reveal how the royal court changed. The Louis XII wing combines brick and stone in the French Renaissance manner, while the François I wing is celebrated for its monumental spiral staircase and loggias inspired by Italian models. The later Gaston d’Orléans wing introduces classical symmetry. The château welcomed ten queens and seven kings of France. It was here that Henry III summoned the Estates General in 1576 and 1588 during the Wars of Religion. Beyond the castle, the old town preserves Saint-Louis Cathedral, the church of Saint-Nicolas and steep lanes descending towards the river. The Pont Jacques-Gabriel links the two banks and shapes the Loire panorama. Blois remains a living town whose streets reveal successive layers of the past.",
    "factLabel": "Did you know?",
    "fact": "The Château of Blois welcomed ten queens and seven kings of France.",
    "imageAlt": "The courtyard of the Royal Château of Blois",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Blois – castillo real y cuatro épocas de arquitectura francesa | Europe Explorer",
    "description": "Descubre el castillo real de Blois, las calles históricas y el puente Jacques-Gabriel sobre el Loira.",
    "kicker": "Una ciudad real sobre el Loira",
    "lead": "Blois se alza sobre un promontorio junto al Loira; su castillo reúne varias épocas decisivas de la arquitectura cortesana francesa.",
    "support": "El mapa se abre en el patio del castillo real de Blois; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Blois en el mapa",
    "storyTitle": "Cuatro alas, cuatro épocas",
    "story": "Blois se alza sobre el Loira, en un promontorio rocoso donde ya se documenta una fortificación en la Alta Edad Media. El castillo real ofrece una panorámica de la arquitectura francesa: sus cuatro alas pertenecen a épocas distintas y muestran la evolución de la corte. El ala de Luis XII combina ladrillo y piedra según el gusto renacentista francés; la de Francisco I destaca por su escalera monumental y sus logias inspiradas en modelos italianos. El ala posterior de Gastón de Orleans introduce la simetría clásica. El castillo recibió a diez reinas y siete reyes de Francia. Aquí Enrique III convocó los Estados Generales en 1576 y 1588, durante las guerras de religión. El casco antiguo conserva la catedral de Saint-Louis, la iglesia de Saint-Nicolas y callejuelas con escaleras que descienden hacia el río. El puente Jacques-Gabriel une ambas orillas y define el paisaje del Loira. Blois sigue siendo una ciudad viva donde las calles muestran las capas de su pasado.",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Blois recibió a diez reinas y siete reyes de Francia.",
    "imageAlt": "El patio del castillo real de Blois",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Blois – château royal et quatre époques de l’architecture française | Europe Explorer",
    "description": "Découvrez le château royal de Blois, les ruelles historiques et le pont Jacques-Gabriel sur la Loire.",
    "kicker": "Une ville royale au-dessus de la Loire",
    "lead": "Blois s’élève sur un éperon dominant la Loire ; son château réunit plusieurs grandes périodes de l’architecture de cour française.",
    "support": "La carte s’ouvre dans la cour du château royal de Blois ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Blois sur la carte",
    "storyTitle": "Quatre ailes, quatre époques",
    "story": "Blois s’élève au-dessus de la Loire, sur un éperon rocheux où une place fortifiée est attestée dès le haut Moyen Âge. Le château royal offre un panorama de l’architecture française : ses quatre ailes appartiennent à des époques différentes et racontent l’évolution de la cour. L’aile Louis XII associe brique et pierre dans l’esprit de la Renaissance française ; celle de François Ier est célèbre pour son escalier monumental et ses loggias inspirées de modèles italiens. L’aile plus tardive de Gaston d’Orléans introduit la symétrie classique. Le château a accueilli dix reines et sept rois de France. C’est ici qu’Henri III convoqua les États généraux en 1576 et 1588, au temps des guerres de Religion. La vieille ville conserve la cathédrale Saint-Louis, l’église Saint-Nicolas et des ruelles en escalier qui descendent vers le fleuve. Le pont Jacques-Gabriel relie les deux rives et compose le paysage ligérien. Blois demeure une ville vivante où les rues révèlent les couches de son passé.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Blois a accueilli dix reines et sept rois de France.",
    "imageAlt": "La cour du château royal de Blois",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Blois – castello reale e quattro epoche dell’architettura francese | Europe Explorer",
    "description": "Scopri il castello reale di Blois, le vie storiche e il ponte Jacques-Gabriel sulla Loira.",
    "kicker": "Una città reale sopra la Loira",
    "lead": "Blois sorge su uno sperone roccioso sopra la Loira; il suo castello riunisce diverse epoche fondamentali dell’architettura di corte francese.",
    "support": "La mappa si apre nel cortile del castello reale di Blois; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Blois sulla mappa",
    "storyTitle": "Quattro ali, quattro epoche",
    "story": "Blois sorge sopra la Loira, su uno sperone roccioso dove è attestata una fortificazione già nell’alto Medioevo. Il castello reale offre una panoramica dell’architettura francese: le sue quattro ali appartengono a epoche diverse e raccontano l’evoluzione della corte. L’ala di Luigi XII combina mattoni e pietra secondo il gusto rinascimentale francese; quella di Francesco I è famosa per la scala monumentale e le logge ispirate ai modelli italiani. L’ala successiva di Gastone d’Orléans introduce la simmetria classica. Il castello accolse dieci regine e sette re di Francia. Qui Enrico III convocò gli Stati Generali nel 1576 e nel 1588, durante le guerre di religione. Il centro storico conserva la cattedrale di Saint-Louis, la chiesa di Saint-Nicolas e vicoli con scalinate verso il fiume. Il ponte Jacques-Gabriel collega le due rive e completa il panorama della Loira. Blois è una città viva, in cui le strade mostrano le stratificazioni della storia.",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Blois ospitò dieci regine e sette re di Francia.",
    "imageAlt": "Il cortile del castello reale di Blois",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Blois – het koninklijke kasteel en vier tijdperken Franse architectuur | Europe Explorer",
    "description": "Ontdek het koninklijke kasteel van Blois, historische straatjes en de Pont Jacques-Gabriel over de Loire.",
    "kicker": "Een koninklijke stad boven de Loire",
    "lead": "Blois ligt op een rotsachtige uitloper boven de Loire; het kasteel verenigt verschillende bepalende tijdperken van de Franse hofarchitectuur.",
    "support": "De kaart opent op de binnenplaats van het koninklijke kasteel van Blois; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Blois op de kaart",
    "storyTitle": "Vier vleugels, vier tijdperken",
    "story": "Blois ligt boven de Loire op een rotsachtige uitloper waar al in de vroege middeleeuwen een versterkte plek bestond. Het koninklijke kasteel biedt een overzicht van de Franse bouwgeschiedenis: de vier vleugels stammen uit verschillende perioden en laten zien hoe het hof veranderde. De vleugel van Lodewijk XII combineert baksteen en natuursteen in Franse renaissancestijl; die van Frans I is beroemd om de monumentale wenteltrap en loggia’s die op Italiaanse voorbeelden zijn geïnspireerd. De latere vleugel van Gaston d’Orléans brengt klassieke symmetrie. Het kasteel ontving tien koninginnen en zeven koningen van Frankrijk. Hier riep Hendrik III in 1576 en 1588 de Staten-Generaal bijeen tijdens de godsdienstoorlogen. In de oude stad staan ook de kathedraal Saint-Louis en de kerk Saint-Nicolas; steile straatjes met trappen lopen naar de rivier. De Pont Jacques-Gabriel verbindt beide oevers en bepaalt het Loirepanorama. Blois is een levende stad waar de straten de verschillende lagen van het verleden tonen.",
    "factLabel": "Wist je dat?",
    "fact": "Het kasteel van Blois ontving tien koninginnen en zeven koningen van Frankrijk.",
    "imageAlt": "De binnenplaats van het koninklijke kasteel van Blois",
    "back": "Terug naar Centre-Val de Loire"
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
