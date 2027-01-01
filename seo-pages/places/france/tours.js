import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/tours'
const DESTINATION_ID='fr-tours'
const CENTER={"lat":"47.3942","lon":"0.6848","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Tours_-_Place_Plumereau_-_1.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Tours_-_Place_Plumereau_-_1.jpg","author":"Benjamin Smith","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":5980,"height":4485}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Tours","Tours, France","Tours, Indre-et-Loire","Tours, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "title": "Tours – katedrála Saint-Gatien a hrázděné uličky starého města | Europe Explorer",
    "description": "Objevte gotickou katedrálu, Place Plumereau a baziliku Saint-Martin v historickém srdci Touraine.",
    "kicker": "Město katedrály a starých uliček",
    "lead": "Tours je historickým centrem Touraine, kde se gotická architektura setkává s živým univerzitním městem.",
    "support": "Mapa se otevře u Place Plumereau v srdci Vieux Tours; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Tours na mapě",
    "storyTitle": "Katedrála, poutníci a Place Plumereau",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála Saint-Gatien vznikala postupně od roku 1170 až do roku 1575.",
    "imageAlt": "Hrázděné domy na Place Plumereau v Tours",
    "back": "Zpět do Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours je historickým srdcem Touraine a jeho příběh sahá od římské Caesarodunum po královské sídlo na Loiře. Nejvýraznější památkou je katedrála Saint-Gatien, jejíž stavba probíhala od 12. do 16. století. Průčelí zdobí kamenná krajka, interiér vysoké klenby a vitráže ze 13. století; v chóru jsou také hrobky dětí Karla VIII. a Anny Bretaňské. V historickém jádru se zachovaly hrázděné domy a úzké uličky kolem Place Plumereau. Náměstí nese jméno Charlese Plumereaua, který roku 1885 odkázal městu svůj majetek, a dodnes je živým centrem staré čtvrti. Bazilika Saint-Martin připomíná biskupa, jehož hrob přitahoval poutníky po celý středověk. Obnova Vieux Tours zahájená v 60. letech pomohla uchovat historickou strukturu. Tours spojuje architekturu, náboženské dějiny a každodenní život univerzitního města."
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "title": "Tours – Kathedrale Saint-Gatien und Fachwerkgassen der Altstadt | Europe Explorer",
    "description": "Entdecken Sie die gotische Kathedrale, die Place Plumereau und die Basilika Saint-Martin im Herzen der Touraine.",
    "kicker": "Stadt der Kathedrale und alten Gassen",
    "lead": "Tours ist das historische Zentrum der Touraine, wo gotische Architektur auf das lebendige Leben einer Universitätsstadt trifft.",
    "support": "Die Karte öffnet sich an der Place Plumereau im Herzen des Vieux Tours; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Tours auf der Karte entdecken",
    "storyTitle": "Kathedrale, Pilger und Place Plumereau",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale Saint-Gatien wurde schrittweise von 1170 bis 1575 errichtet.",
    "imageAlt": "Fachwerkhäuser an der Place Plumereau in Tours",
    "back": "Zurück nach Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours ist das historische Zentrum der Touraine. Die Stadt entwickelte sich aus dem römischen Caesarodunum und wurde später zu einer königlichen Residenz an der Loire. Ihr markantestes Bauwerk ist die Kathedrale Saint-Gatien, deren Bau vom 12. bis ins 16. Jahrhundert dauerte. Die Fassade wirkt wie steinerne Spitze; im Inneren beeindrucken hohe Gewölbe und Glasfenster aus dem 13. Jahrhundert. Im Chor befinden sich außerdem die Grabmäler der Kinder von Karl VIII. und Anne de Bretagne. In der Altstadt sind Fachwerkhäuser und enge Gassen rund um die Place Plumereau erhalten. Der Platz trägt den Namen von Charles Plumereau, der der Stadt 1885 sein Vermögen vermachte, und bildet heute das lebendige Herz des Viertels. Die Basilika Saint-Martin erinnert an den Bischof, dessen Grab im Mittelalter zahlreiche Pilger anzog. Die seit den 1960er-Jahren betriebene Sanierung des Vieux Tours bewahrte viel von dieser Struktur. Tours verbindet Architektur, Religionsgeschichte und den Alltag einer Universitätsstadt."
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "title": "Tours – Saint-Gatien Cathedral and the timber-framed old town | Europe Explorer",
    "description": "Explore the Gothic cathedral, Place Plumereau and the Basilica of Saint-Martin in the historic heart of Touraine.",
    "kicker": "A city of cathedral and old lanes",
    "lead": "Tours is the historic centre of Touraine, where Gothic architecture meets the lively rhythm of a university city.",
    "support": "The map opens at Place Plumereau in the heart of Vieux Tours; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Tours on the map",
    "storyTitle": "Cathedral, pilgrims and Place Plumereau",
    "factLabel": "Did you know?",
    "fact": "Saint-Gatien Cathedral was built in stages from 1170 to 1575.",
    "imageAlt": "Timber-framed houses on Place Plumereau in Tours",
    "back": "Back to Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours is the historic heart of Touraine, a city whose story runs from the Roman settlement of Caesarodunum to a royal residence on the Loire. Its most striking monument is Saint-Gatien Cathedral, built in stages from the twelfth to the sixteenth century. The west front is famed for intricate stonework, while the interior holds soaring vaults, thirteenth-century stained glass and the sculpted tombs of the children of Charles VIII and Anne of Brittany. Around Place Plumereau, the old centre preserves timber-framed houses and narrow lanes. The square takes its name from Charles Plumereau, who left his fortune to the town in 1885, and remains a lively meeting place. Nearby, the Basilica of Saint-Martin recalls the bishop whose shrine made Tours an important medieval pilgrimage destination. A conservation effort begun in the 1960s helped protect Vieux Tours. Today, the city balances layered heritage with university life, markets and a strong cultural scene."
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "title": "Tours – catedral de Saint-Gatien y calles con entramado de madera | Europe Explorer",
    "description": "Descubre la catedral gótica, la plaza Plumereau y la basílica de Saint-Martin en el corazón histórico de Touraine.",
    "kicker": "Una ciudad de catedral y callejuelas",
    "lead": "Tours es el centro histórico de Touraine, donde la arquitectura gótica convive con la vida dinámica de una ciudad universitaria.",
    "support": "El mapa se abre en la plaza Plumereau, en el corazón del Vieux Tours; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Tours en el mapa",
    "storyTitle": "Catedral, peregrinos y plaza Plumereau",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de Saint-Gatien se construyó por etapas entre 1170 y 1575.",
    "imageAlt": "Casas con entramado de madera en la plaza Plumereau de Tours",
    "back": "Volver a Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours es el corazón histórico de Touraine, una ciudad cuya trayectoria va desde el asentamiento romano de Caesarodunum hasta una residencia real a orillas del Loira. Su monumento más destacado es la catedral de Saint-Gatien, construida por etapas entre los siglos XII y XVI. La fachada presenta una delicada ornamentación pétrea y el interior conserva bóvedas elevadas, vidrieras del siglo XIII y las tumbas esculpidas de los hijos de Carlos VIII y Ana de Bretaña. En torno a la plaza Plumereau se mantienen casas con entramado de madera y callejuelas estrechas. La plaza lleva el nombre de Charles Plumereau, que legó su fortuna a la ciudad en 1885, y sigue siendo un animado punto de encuentro. La basílica de Saint-Martin recuerda al obispo cuya tumba convirtió Tours en un importante destino de peregrinación medieval. La restauración del Vieux Tours, iniciada en los años sesenta, ayudó a conservar el tejido histórico. Hoy la ciudad combina patrimonio, vida universitaria y cultura."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "title": "Tours – cathédrale Saint-Gatien et ruelles à colombages du Vieux Tours | Europe Explorer",
    "description": "Découvrez la cathédrale gothique, la place Plumereau et la basilique Saint-Martin au cœur historique de la Touraine.",
    "kicker": "Une ville de cathédrale et de ruelles",
    "lead": "Tours est le cœur historique de la Touraine, où l’architecture gothique rencontre l’énergie d’une ville universitaire.",
    "support": "La carte s’ouvre place Plumereau, au cœur du Vieux Tours ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Tours sur la carte",
    "storyTitle": "Cathédrale, pèlerins et place Plumereau",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale Saint-Gatien fut construite par étapes de 1170 à 1575.",
    "imageAlt": "Maisons à colombages de la place Plumereau à Tours",
    "back": "Retour au Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours est le cœur historique de la Touraine, une ville dont l’histoire va de la cité romaine de Caesarodunum à une résidence royale sur la Loire. Son monument le plus remarquable est la cathédrale Saint-Gatien, construite par étapes du XIIe au XVIe siècle. Sa façade déploie une dentelle de pierre ; à l’intérieur, les hautes voûtes côtoient des vitraux du XIIIe siècle et les tombeaux sculptés des enfants de Charles VIII et d’Anne de Bretagne. Autour de la place Plumereau, le vieux centre conserve maisons à colombages et ruelles étroites. La place porte le nom de Charles Plumereau, qui légua sa fortune à la ville en 1885, et demeure un lieu de rencontre animé. La basilique Saint-Martin rappelle l’évêque dont le tombeau fit de Tours un grand centre de pèlerinage médiéval. La restauration du Vieux Tours, engagée dans les années 1960, a contribué à préserver ce patrimoine. Tours associe héritage architectural, vie universitaire et dynamisme culturel."
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "title": "Tours – cattedrale di Saint-Gatien e vicoli a graticcio del centro | Europe Explorer",
    "description": "Scopri la cattedrale gotica, Place Plumereau e la basilica di Saint-Martin nel cuore storico della Touraine.",
    "kicker": "Una città di cattedrale e vicoli antichi",
    "lead": "Tours è il centro storico della Touraine, dove l’architettura gotica incontra il ritmo vivace di una città universitaria.",
    "support": "La mappa si apre in Place Plumereau, nel cuore del Vieux Tours; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Tours sulla mappa",
    "storyTitle": "Cattedrale, pellegrini e Place Plumereau",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Saint-Gatien fu costruita in più fasi dal 1170 al 1575.",
    "imageAlt": "Case a graticcio in Place Plumereau a Tours",
    "back": "Torna al Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours è il cuore storico della Touraine, una città la cui vicenda va dall’insediamento romano di Caesarodunum a una residenza reale sulla Loira. Il monumento più imponente è la cattedrale di Saint-Gatien, costruita in più fasi dal XII al XVI secolo. La facciata presenta una raffinata trama di pietra; all’interno si ammirano alte volte, vetrate del XIII secolo e le tombe scolpite dei figli di Carlo VIII e Anna di Bretagna. Intorno a Place Plumereau il centro antico conserva case a graticcio e vicoli stretti. La piazza prende il nome da Charles Plumereau, che nel 1885 lasciò il proprio patrimonio alla città, ed è ancora oggi un vivace luogo d’incontro. La basilica di Saint-Martin ricorda il vescovo la cui tomba rese Tours una meta di pellegrinaggio medievale. Il restauro del Vieux Tours, avviato negli anni Sessanta, ha preservato il tessuto storico. Oggi Tours unisce architettura, vita universitaria e cultura."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "title": "Tours – kathedraal Saint-Gatien en vakwerkstraten in de oude stad | Europe Explorer",
    "description": "Ontdek de gotische kathedraal, Place Plumereau en de basiliek Saint-Martin in het historische hart van Touraine.",
    "kicker": "Een stad van kathedraal en oude straatjes",
    "lead": "Tours is het historische centrum van Touraine, waar gotische architectuur samengaat met het levendige ritme van een universiteitsstad.",
    "support": "De kaart opent op Place Plumereau in het hart van Vieux Tours; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Tours op de kaart",
    "storyTitle": "Kathedraal, pelgrims en Place Plumereau",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal Saint-Gatien werd in fasen gebouwd tussen 1170 en 1575.",
    "imageAlt": "Vakwerkhuizen aan Place Plumereau in Tours",
    "back": "Terug naar Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Tours is het historische hart van Touraine. De stad groeide van de Romeinse nederzetting Caesarodunum uit tot een koninklijke residentie aan de Loire. Het opvallendste monument is de kathedraal Saint-Gatien, waaraan van de twaalfde tot de zestiende eeuw werd gebouwd. De westgevel heeft verfijnd steenwerk; binnen zijn hoge gewelven, glas-in-loodramen uit de dertiende eeuw en gebeeldhouwde graven van de kinderen van Karel VIII en Anna van Bretagne te zien. Rond Place Plumereau zijn vakwerkhuizen en smalle straatjes bewaard gebleven. Het plein is genoemd naar Charles Plumereau, die in 1885 zijn vermogen aan de stad naliet, en vormt nog altijd een levendig ontmoetingspunt. De basiliek Saint-Martin herinnert aan de bisschop wiens graf Tours tot een belangrijk middeleeuws pelgrimsoord maakte. De restauratie van Vieux Tours, begonnen in de jaren zestig, hielp het historische stadsweefsel te behouden. Tegenwoordig combineert Tours erfgoed met universiteitsleven en cultuur."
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
