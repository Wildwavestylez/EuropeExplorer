import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/rochefort"
const DESTINATION_ID="fr-rochefort"
const CENTER={"lat":"45.941482","lon":"-0.955933","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://upload.wikimedia.org/wikipedia/commons/d/d7/Forge.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Forge.jpg","author":"Berrucomons","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3456,"height":2304}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Rochefort","Rochefort, France","Rochefort, Charente-Maritime","Rochefort-sur-Mer","Rochefort, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Rochefort – Královský arzenál na řece Charentě | Europe Explorer",
    "description": "Poznejte Rochefort: plánované námořní město, královskou provazárnu a dědictví francouzského loďstva.",
    "kicker": "Královské město postavené pro námořnictvo",
    "lead": "Rochefort vyrostl z rozhodnutí Ludvíka XIV. vybudovat na Charentě bezpečný arzenál, který měl posílit francouzskou moc na moři.",
    "support": "Mapa se otevře u Corderie Royale a historického námořního arzenálu; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Rochefort na mapě",
    "storyTitle": "Město navržené kolem loděnic",
    "factLabel": "Věděli jste?",
    "fact": "Corderie Royale měří 374 metrů a patřila k nejdelším průmyslovým budovám své doby.",
    "imageAlt": "Kovářská dílna při rekonstrukci fregaty Hermione v Rochefortu",
    "back": "Zpět do Nové Akvitánie",
    "story": "Rochefort vznikl jako plánované královské přístavní město. Když Ludvík XIV. hledal bezpečné místo pro nový námořní arzenál, rozhodla poloha na Charentě: řeka spojovala vnitrozemí s Atlantikem a okolní ostrovy chránily přístup od moře. Roku 1666 začala výstavba loděnic i pravoúhlého města. Nejvýraznější stavbou se stala Corderie Royale, královská provazárna dokončená roku 1669. Její délka 374 metrů umožňovala vyrábět dlouhá lana pro plachetnice francouzského námořnictva. Arzenál se postupně rozrostl o sklady, kovárny, slévárny i doky a po více než dvě století určoval život města. Výroba lan skončila v roce 1862 a arzenál byl uzavřen roku 1927. Následná obnova proměnila průmyslové dědictví v kulturní čtvrť podél řeky."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Rochefort – Königliches Arsenal an der Charente | Europe Explorer",
    "description": "Entdecken Sie Rochefort: eine geplante Marinestadt, die königliche Seilerei und das Erbe der französischen Flotte.",
    "kicker": "Eine Stadt für die königliche Marine",
    "lead": "Rochefort entstand auf Wunsch Ludwigs XIV. als geschützter Standort für ein Arsenal, das Frankreichs maritime Macht stärken sollte.",
    "support": "Die Karte öffnet sich an der Corderie Royale und dem historischen Marinearsenal; weitere Ziele zeigt das geografische Netzwerk von Europe Explorer.",
    "cta": "Rochefort auf der Karte entdecken",
    "storyTitle": "Eine Stadt nach dem Raster der Werften",
    "factLabel": "Schon gewusst?",
    "fact": "Die Corderie Royale ist 374 Meter lang und gehörte zu den größten Industriebauten ihrer Zeit.",
    "imageAlt": "Schmiedewerkstatt beim Wiederaufbau der Fregatte Hermione in Rochefort",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Rochefort entstand als geplante königliche Hafenstadt. Als Ludwig XIV. einen geschützten Standort für ein neues Marinearsenal suchte, überzeugte die Lage an der Charente: Der Fluss verband das Hinterland mit dem Atlantik, während vorgelagerte Inseln den Zugang vom Meer schützten. 1666 begannen der Bau des Arsenals und die Anlage eines streng rechtwinkligen Stadtplans. Das markanteste Gebäude wurde die Corderie Royale, die königliche Seilerei, die 1669 fertiggestellt wurde. Mit 374 Metern Länge bot sie Platz für die Herstellung langer Taue für die Segelschiffe der französischen Marine. Das Arsenal wuchs um Lager, Schmieden, Gießereien und Docks und prägte mehr als zwei Jahrhunderte lang das Leben der Stadt. Die Seilproduktion endete 1862, das Arsenal wurde 1927 geschlossen."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Rochefort – A royal naval arsenal on the Charente | Europe Explorer",
    "description": "Discover Rochefort: a planned naval town, the royal rope manufactory and the legacy of France’s sailing fleet.",
    "kicker": "A town built for the royal navy",
    "lead": "Rochefort grew from Louis XIV’s decision to establish a sheltered arsenal on the Charente and strengthen France’s maritime power.",
    "support": "The map opens at the Corderie Royale and the historic naval dockyard; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Rochefort on the map",
    "storyTitle": "A town laid out around the dockyard",
    "factLabel": "Did you know?",
    "fact": "The Corderie Royale is 374 metres long and was among the largest industrial buildings of its age.",
    "imageAlt": "Forge workshop during the reconstruction of the Hermione frigate in Rochefort",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Rochefort was created as a planned royal port. When Louis XIV sought a sheltered site for a new naval arsenal, the position on the Charente offered a strategic answer: the river connected the inland region to the Atlantic, while nearby islands protected the approach from the sea. Work on the dockyard and its ordered grid of streets began in 1666. Its defining building became the Corderie Royale, the royal rope manufactory completed in 1669. At 374 metres long, it provided space to make the long cables required by the French sailing fleet. The arsenal expanded with warehouses, forges, foundries and dry docks, shaping the town for more than two centuries. Rope production ended in 1862 and the naval yard closed in 1927."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Rochefort – Un arsenal real a orillas del Charente | Europe Explorer",
    "description": "Descubre Rochefort: una ciudad naval planificada, la fábrica real de cordajes y el legado de la flota francesa.",
    "kicker": "Una ciudad creada para la Marina real",
    "lead": "Rochefort nació de la decisión de Luis XIV de instalar un arsenal protegido junto al Charente para reforzar el poder marítimo francés.",
    "support": "El mapa se abre junto a la Corderie Royale y el antiguo arsenal naval; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Rochefort en el mapa",
    "storyTitle": "Una ciudad trazada alrededor del arsenal",
    "factLabel": "¿Sabías que…?",
    "fact": "La Corderie Royale mide 374 metros y fue uno de los mayores edificios industriales de su época.",
    "imageAlt": "Forja de trabajo durante la reconstrucción de la fragata Hermione en Rochefort",
    "back": "Volver a Nueva Aquitania",
    "story": "Rochefort nació como una ciudad portuaria real concebida de antemano. Cuando Luis XIV buscó un lugar protegido para instalar un nuevo arsenal naval, la posición junto al Charente ofrecía una solución estratégica: el río comunicaba el interior con el Atlántico y las islas cercanas resguardaban la entrada desde el mar. Las obras del arsenal y de la ciudad trazada en cuadrícula comenzaron en 1666. Su edificio más emblemático fue la Corderie Royale, la fábrica real de cordajes terminada en 1669. Con 374 metros de longitud, permitía fabricar las largas maromas necesarias para los barcos de vela de la Marina francesa. El arsenal incorporó almacenes, fraguas, fundiciones y diques, y marcó la vida local durante más de dos siglos. La producción de cordajes cesó en 1862 y el arsenal cerró en 1927."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Rochefort – Un arsenal royal au bord de la Charente | Europe Explorer",
    "description": "Découvrez Rochefort : une ville maritime planifiée, la Corderie Royale et l’héritage de la flotte française.",
    "kicker": "Une ville créée pour la Marine royale",
    "lead": "Rochefort naît de la décision de Louis XIV d’installer un arsenal protégé sur la Charente afin de renforcer la puissance maritime française.",
    "support": "La carte s’ouvre sur la Corderie Royale et l’ancien arsenal maritime ; les autres destinations viennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Rochefort sur la carte",
    "storyTitle": "Une ville organisée autour de l’arsenal",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Corderie Royale mesure 374 mètres et compte parmi les grands bâtiments industriels de son époque.",
    "imageAlt": "Atelier de forge lors de la reconstruction de la frégate Hermione à Rochefort",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Rochefort est créée comme une ville portuaire royale conçue de toutes pièces. Lorsque Louis XIV cherche un site protégé pour établir un nouvel arsenal, la Charente offre une position stratégique : le fleuve relie l’arrière-pays à l’Atlantique et les îles voisines protègent l’accès depuis la mer. La construction de l’arsenal et de la ville au plan régulier commence en 1666. Son édifice le plus emblématique est la Corderie Royale, manufacture de cordages achevée en 1669. Longue de 374 mètres, elle permet de fabriquer les grands câbles nécessaires aux navires à voile de la Marine française. L’arsenal s’étend avec des magasins, des forges, des fonderies et des formes de radoub ; il rythme la vie locale pendant plus de deux siècles."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Rochefort – Un arsenale reale sulle rive della Charente | Europe Explorer",
    "description": "Scopri Rochefort: una città navale progettata, la manifattura reale di cordami e l’eredità della flotta francese.",
    "kicker": "Una città costruita per la Marina reale",
    "lead": "Rochefort nacque dalla decisione di Luigi XIV di creare un arsenale protetto sulla Charente per rafforzare la potenza marittima francese.",
    "support": "La mappa si apre sulla Corderie Royale e sull’antico arsenale navale; gli altri luoghi sono selezionati dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Rochefort sulla mappa",
    "storyTitle": "Una città disegnata attorno all’arsenale",
    "factLabel": "Lo sapevi?",
    "fact": "La Corderie Royale è lunga 374 metri e fu uno dei maggiori edifici industriali del suo tempo.",
    "imageAlt": "Officina di forgiatura durante la ricostruzione della fregata Hermione a Rochefort",
    "back": "Torna in Nuova Aquitania",
    "story": "Rochefort nasce come città portuale reale progettata secondo un piano preciso. Quando Luigi XIV cerca un luogo protetto per un nuovo arsenale navale, la posizione sulla Charente offre una soluzione strategica: il fiume collega l’entroterra all’Atlantico e le isole vicine difendono l’accesso dal mare. I lavori dell’arsenale e della città a isolati regolari iniziano nel 1666. L’edificio più rappresentativo è la Corderie Royale, la manifattura reale di cordami completata nel 1669. Lunga 374 metri, permette di produrre le grandi gomene necessarie alle navi a vela della Marina francese. L’arsenale si amplia con magazzini, fucine, fonderie e bacini di carenaggio, segnando la vita cittadina per oltre due secoli. La produzione di cordami termina nel 1862 e l’arsenale chiude nel 1927."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Rochefort – Een koninklijk marinearsenaal aan de Charente | Europe Explorer",
    "description": "Ontdek Rochefort: een geplande marinehavenstad, de koninklijke touwslagerij en het erfgoed van de Franse vloot.",
    "kicker": "Een stad gebouwd voor de koninklijke marine",
    "lead": "Rochefort ontstond uit het besluit van Lodewijk XIV om aan de Charente een beschut arsenaal te vestigen en de Franse zeemacht te versterken.",
    "support": "De kaart opent bij de Corderie Royale en het historische marinearsenaal; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Rochefort op de kaart",
    "storyTitle": "Een stad rond de scheepswerf",
    "factLabel": "Wist je dat?",
    "fact": "De Corderie Royale is 374 meter lang en behoorde tot de grootste industriële gebouwen van haar tijd.",
    "imageAlt": "Smederij tijdens de reconstructie van het fregat Hermione in Rochefort",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Rochefort werd gesticht als een geplande koninklijke havenstad. Toen Lodewijk XIV een beschutte plek zocht voor een nieuw marinearsenaal, bleek de ligging aan de Charente strategisch: de rivier verbond het achterland met de Atlantische Oceaan en nabijgelegen eilanden beschermden de toegang vanaf zee. In 1666 begonnen de bouw van het arsenaal en de aanleg van de rechte stratenstructuur. Het bekendste gebouw werd de Corderie Royale, de koninklijke touwslagerij die in 1669 gereedkwam. Met een lengte van 374 meter bood zij ruimte om lange kabels voor de zeilschepen van de Franse marine te maken. Het arsenaal groeide met pakhuizen, smederijen, gieterijen en droogdokken en bepaalde meer dan twee eeuwen het stadsleven. De touwproductie stopte in 1862; het marinearsenaal sloot in 1927."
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
