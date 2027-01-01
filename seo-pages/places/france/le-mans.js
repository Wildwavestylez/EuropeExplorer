import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/le-mans'
const DESTINATION_ID='fr-le-mans'
const CENTER={"lat":"48.00917","lon":"0.19889","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/e/e0/Le_Mans_-_Cathedrale_St_Julien_ext_01.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Le_Mans_-_Cathedrale_St_Julien_ext_01.jpg","author":"Selbymay","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":4416,"height":2925}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Le Mans","Le Mans, France","Le Mans, Sarthe","Le Mans, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Le Mans – římské hradby a dědictví Plantagenetů | Europe Explorer",
    "description": "Poznejte historickou čtvrť Cité Plantagenêt, gallořímské hradby a katedrálu Saint-Julien.",
    "kicker": "Město římských hradeb a královské historie",
    "lead": "Le Mans spojuje zachované římské opevnění, hrázděné uličky Cité Plantagenêt a katedrálu, která připomíná dynastii Plantagenetů.",
    "support": "Mapa se otevře u katedrály Saint-Julien v historické čtvrti Cité Plantagenêt; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Le Mans na mapě",
    "storyTitle": "Od římských hradeb k Plantagenetům",
    "factLabel": "Věděli jste?",
    "fact": "Jindřich II. Anglický, syn Geoffroye z Anjou a Matyldy, se narodil v Le Mans roku 1133.",
    "imageAlt": "Katedrála Saint-Julien v historickém centru Le Mans",
    "back": "Zpět do Pays de la Loire",
    "story": "Le Mans se rozvíjelo na březích řeky Sarthe a jeho staré město si dodnes uchovává mimořádně souvislý historický celek. Čtvrť Cité Plantagenêt obepínají zbytky gallořímských hradeb z konce 3. a počátku 4. století, jejichž cihlové a pískovcové pásy zdobí geometrické vzory. Uvnitř opevnění se vinou dlážděné uličky mezi hrázděnými domy a renesančními paláci. Nad nimi se zvedá katedrála Saint-Julien, jejíž románská loď přechází do gotického chóru a ukrývá cenné středověké vitráže. Město je úzce spjato s dynastií Plantagenetů: právě zde se roku 1128 oženil Geoffroy z Anjou s Matyldou, pozdější rodiče Jindřicha II. Anglického. Jejich syn Jindřich se v Le Mans narodil roku 1133. Historické centrum tak spojuje římské dědictví, středověkou politiku a živou městskou kulturu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Le Mans – römische Stadtmauer und Erbe der Plantagenets | Europe Explorer",
    "description": "Entdecken Sie die Cité Plantagenêt, die gallorömische Stadtmauer und die Kathedrale Saint-Julien.",
    "kicker": "Eine Stadt der Römermauern und Königsgeschichte",
    "lead": "Le Mans verbindet erhaltene römische Befestigungen, Fachwerkgassen der Cité Plantagenêt und eine Kathedrale, die an die Plantagenets erinnert.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Julien in der historischen Cité Plantagenêt; weitere Punkte folgen dem geografischen Netzwerk von Europe Explorer.",
    "cta": "Le Mans auf der Karte entdecken",
    "storyTitle": "Von den Römermauern zu den Plantagenets",
    "factLabel": "Schon gewusst?",
    "fact": "Heinrich II. von England, Sohn von Geoffroy von Anjou und Matilda, wurde 1133 in Le Mans geboren.",
    "imageAlt": "Kathedrale Saint-Julien in der historischen Altstadt von Le Mans",
    "back": "Zurück nach Pays de la Loire",
    "story": "Le Mans entwickelte sich an den Ufern der Sarthe; seine Altstadt bildet bis heute ein bemerkenswert geschlossenes historisches Ensemble. Das Viertel Cité Plantagenêt wird von Resten einer gallorömischen Stadtmauer aus dem späten 3. und frühen 4. Jahrhundert umgeben. Ihre Bänder aus Ziegel und hellem Stein tragen geometrische Muster. Innerhalb der Mauern führen gepflasterte Gassen zwischen Fachwerkhäusern und Renaissancepalais hindurch. Darüber erhebt sich die Kathedrale Saint-Julien: Ihr romanisches Langhaus geht in einen gotischen Chor über und bewahrt bedeutende mittelalterliche Glasfenster. Le Mans ist eng mit den Plantagenets verbunden. Hier heirateten 1128 Geoffroy von Anjou und Matilda, die späteren Eltern Heinrichs II. von England; ihr Sohn Heinrich wurde 1133 in Le Mans geboren."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Le Mans – Roman walls and Plantagenet heritage | Europe Explorer",
    "description": "Discover the Cité Plantagenêt, its Gallo-Roman walls and the remarkable Saint-Julien Cathedral.",
    "kicker": "A city of Roman walls and royal history",
    "lead": "Le Mans brings together surviving Roman fortifications, the half-timbered lanes of the Cité Plantagenêt and a cathedral linked to the Plantagenets.",
    "support": "The map opens at Saint-Julien Cathedral in the historic Cité Plantagenêt; nearby points follow Europe Explorer’s geographic network.",
    "cta": "Explore Le Mans on the map",
    "storyTitle": "From Roman walls to the Plantagenets",
    "factLabel": "Did you know?",
    "fact": "Henry II of England, son of Geoffrey of Anjou and Matilda, was born in Le Mans in 1133.",
    "imageAlt": "Saint-Julien Cathedral in the historic centre of Le Mans",
    "back": "Back to Pays de la Loire",
    "story": "Le Mans grew beside the Sarthe, and its old town still forms an unusually coherent historic quarter. The Cité Plantagenêt is enclosed by remains of a Gallo-Roman wall built in the late third and early fourth centuries. Its bands of red brick and pale stone are decorated with intricate geometric patterns. Inside the walls, cobbled lanes wind between half-timbered houses and Renaissance mansions. Above them rises Saint-Julien Cathedral, where a Romanesque nave meets a Gothic choir and medieval stained glass fills the interior with colour. The city is closely linked with the Plantagenet dynasty: in 1128 Geoffrey of Anjou married Matilda here, and their son Henry, later Henry II of England, was born in Le Mans in 1133."
  },
  "es": {
    "locale": "es_ES",
    "region": "Países del Loira",
    "country": "Francia",
    "title": "Le Mans – murallas romanas y legado de los Plantagenet | Europe Explorer",
    "description": "Descubre la Cité Plantagenêt, sus murallas galorromanas y la catedral de Saint-Julien.",
    "kicker": "Una ciudad de murallas romanas e historia real",
    "lead": "Le Mans reúne fortificaciones romanas conservadas, calles con entramado de madera en la Cité Plantagenêt y una catedral ligada a los Plantagenet.",
    "support": "El mapa se abre junto a la catedral de Saint-Julien, en la histórica Cité Plantagenêt; los demás puntos siguen la red geográfica de Europe Explorer.",
    "cta": "Explorar Le Mans en el mapa",
    "storyTitle": "De las murallas romanas a los Plantagenet",
    "factLabel": "¿Sabías que…?",
    "fact": "Enrique II de Inglaterra, hijo de Godofredo de Anjou y Matilde, nació en Le Mans en 1133.",
    "imageAlt": "Catedral de Saint-Julien en el centro histórico de Le Mans",
    "back": "Volver a los Países del Loira",
    "story": "Le Mans creció junto al río Sarthe y su casco antiguo conserva un conjunto histórico de notable continuidad. El barrio de la Cité Plantagenêt está rodeado por restos de una muralla galorromana construida entre finales del siglo III y comienzos del IV. Sus franjas de ladrillo rojo y piedra clara muestran elaborados motivos geométricos. Dentro de las murallas, las calles empedradas serpentean entre casas con entramado de madera y palacetes renacentistas. Sobre ellas se alza la catedral de Saint-Julien, donde una nave románica se une a un coro gótico y las vidrieras medievales llenan el interior de color. La ciudad está ligada a los Plantagenet: en 1128 se casaron aquí Godofredo de Anjou y Matilde, y su hijo Enrique, futuro Enrique II de Inglaterra, nació en Le Mans en 1133."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Le Mans – enceinte romaine et héritage des Plantagenêts | Europe Explorer",
    "description": "Découvrez la Cité Plantagenêt, ses remparts gallo-romains et la cathédrale Saint-Julien.",
    "kicker": "Une ville de remparts romains et d’histoire royale",
    "lead": "Le Mans réunit des fortifications romaines conservées, les ruelles à pans de bois de la Cité Plantagenêt et une cathédrale liée aux Plantagenêts.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Julien, dans la Cité Plantagenêt ; les autres points suivent le réseau géographique d’Europe Explorer.",
    "cta": "Explorer Le Mans sur la carte",
    "storyTitle": "Des remparts romains aux Plantagenêts",
    "factLabel": "Le saviez-vous ?",
    "fact": "Henri II d’Angleterre, fils de Geoffroy d’Anjou et de Mathilde, naquit au Mans en 1133.",
    "imageAlt": "Cathédrale Saint-Julien dans le centre historique du Mans",
    "back": "Retour aux Pays de la Loire",
    "story": "Le Mans s’est développée sur les rives de la Sarthe et son centre ancien forme encore un ensemble historique d’une remarquable cohérence. La Cité Plantagenêt est entourée de vestiges d’une enceinte gallo-romaine construite à la fin du IIIe et au début du IVe siècle. Ses bandes de briques rouges et de pierre claire composent des motifs géométriques. À l’intérieur, des ruelles pavées serpentent entre maisons à pans de bois et hôtels particuliers de la Renaissance. Au-dessus se dresse la cathédrale Saint-Julien : sa nef romane rejoint un chœur gothique et ses vitraux médiévaux donnent à l’édifice une lumière singulière. Le Mans est aussi lié aux Plantagenêts : Geoffroy d’Anjou et Mathilde s’y marièrent en 1128, et leur fils Henri, futur Henri II d’Angleterre, y naquit en 1133."
  },
  "it": {
    "locale": "it_IT",
    "region": "Paesi della Loira",
    "country": "Francia",
    "title": "Le Mans – mura romane ed eredità dei Plantageneti | Europe Explorer",
    "description": "Scopri la Cité Plantagenêt, le mura gallo-romane e la cattedrale di Saint-Julien.",
    "kicker": "Una città di mura romane e storia reale",
    "lead": "Le Mans riunisce fortificazioni romane conservate, vicoli con case a graticcio della Cité Plantagenêt e una cattedrale legata ai Plantageneti.",
    "support": "La mappa si apre presso la cattedrale di Saint-Julien, nella storica Cité Plantagenêt; gli altri punti seguono la rete geografica di Europe Explorer.",
    "cta": "Esplora Le Mans sulla mappa",
    "storyTitle": "Dalle mura romane ai Plantageneti",
    "factLabel": "Lo sapevi?",
    "fact": "Enrico II d’Inghilterra, figlio di Goffredo d’Angiò e Matilde, nacque a Le Mans nel 1133.",
    "imageAlt": "Cattedrale di Saint-Julien nel centro storico di Le Mans",
    "back": "Torna ai Paesi della Loira",
    "story": "Le Mans si sviluppò sulle rive della Sarthe e il suo centro storico conserva ancora un insieme urbano di notevole continuità. Il quartiere della Cité Plantagenêt è circondato dai resti di una cinta gallo-romana costruita tra la fine del III e l’inizio del IV secolo. Le fasce di mattoni rossi e pietra chiara formano motivi geometrici. All’interno delle mura, le strade acciottolate si snodano tra case a graticcio e palazzi rinascimentali. Sopra i tetti si innalza la cattedrale di Saint-Julien, dove la navata romanica incontra il coro gotico e le vetrate medievali colorano l’interno. Le Mans è legata anche ai Plantageneti: nel 1128 Geoffroy d’Angiò sposò qui Matilde e il loro figlio Enrico, futuro Enrico II d’Inghilterra, nacque in città nel 1133."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Le Mans – Romeinse stadsmuren en Plantagenet-erfgoed | Europe Explorer",
    "description": "Ontdek de Cité Plantagenêt, de Gallo-Romeinse stadsmuren en de kathedraal Saint-Julien.",
    "kicker": "Een stad van Romeinse muren en koninklijke geschiedenis",
    "lead": "Le Mans verenigt bewaard gebleven Romeinse verdedigingswerken, vakwerkstraatjes in de Cité Plantagenêt en een kathedraal die met de Plantagenets verbonden is.",
    "support": "De kaart opent bij de kathedraal Saint-Julien in de historische Cité Plantagenêt; andere punten volgen het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Le Mans op de kaart",
    "storyTitle": "Van Romeinse muren tot de Plantagenets",
    "factLabel": "Wist je dat?",
    "fact": "Hendrik II van Engeland, zoon van Geoffrey van Anjou en Mathilde, werd in 1133 in Le Mans geboren.",
    "imageAlt": "Kathedraal Saint-Julien in het historische centrum van Le Mans",
    "back": "Terug naar Pays de la Loire",
    "story": "Le Mans groeide aan de oevers van de Sarthe en de oude stad vormt nog altijd een opvallend samenhangend historisch geheel. De wijk Cité Plantagenêt wordt omringd door resten van een Gallo-Romeinse stadsmuur uit het einde van de derde en het begin van de vierde eeuw. De banden van rode baksteen en lichte steen tonen verfijnde geometrische patronen. Binnen de muren slingeren geplaveide straatjes tussen vakwerkhuizen en renaissancepaleizen. Daarboven verheft zich de kathedraal Saint-Julien, waar een romaans schip overgaat in een gotisch koor en middeleeuwse glas-in-loodramen het interieur kleuren. Le Mans is nauw verbonden met de Plantagenets: in 1128 trouwden Geoffrey van Anjou en Mathilde hier; hun zoon Hendrik, later Hendrik II van Engeland, werd in 1133 in Le Mans geboren."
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
