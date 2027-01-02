import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/montpellier'
const DESTINATION_ID='fr-montpellier'
const CENTER={lat:'43.609190',lon:'3.881520',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Place_de_la_Com%C3%A9die_%C3%A0_Montpellier.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Place_de_la_Com%C3%A9die_%C3%A0_Montpellier.jpg","author":"Pierre-Félix Vautrin","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":3000,"height":4000}
const REGION_PATH='/places/france/occitanie'
const COUNTRY_PATH='/places/france'
const ALIASES=["Montpellier","Montpellier, Hérault","Montpellier, Occitanie","Montpellier, France"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Occitanie",
    "country": "Francie",
    "title": "Montpellier – univerzitní město vědy a kultury | Europe Explorer",
    "description": "Objevte Montpellier: historický Écusson, Place de la Comédie, lékařskou fakultu a botanickou zahradu.",
    "kicker": "Město, kde se potkává věda a Středomoří",
    "lead": "Montpellier spojuje tisíciletou obchodní historii s tradicí medicíny, univerzity a městského života.",
    "support": "Mapa vás zavede do Écussonu, na Place de la Comédie, ke katedrále Saint-Pierre i Jardin des Plantes.",
    "cta": "Prozkoumat Montpellier na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Lékařská výuka byla povolena roku 1180, univerzita byla oficiálně založena roku 1289.",
    "storyTitle": "Od středověkých učenců k městskému srdci",
    "imageAlt": "Place de la Comédie v Montpellier",
    "story": "Montpellier vzniklo kolem roku 980 na obchodních cestách mezi Středozemím a vnitrozemím. Směna koření, látek a léčivých surovin přitahovala obchodníky i učence. Roku 1180 bylo povoleno vyučovat medicínu; lékařská škola získala statut roku 1220 a univerzita byla založena papežskou bulou roku 1289. Tato tradice dodnes určuje tvář města. V uličkách Écussonu se střídají středověké domy, měšťanské paláce a dvory; katedrála Saint-Pierre připomíná někdejší biskupství. Roku 1593 založil Jindřich IV. na návrh Pierra Richera de Bellevala Jardin des Plantes, první královskou botanickou zahradu ve Francii. Place de la Comédie se později stalo novým městským srdcem a dnešní Opéra Comédie byla otevřena roku 1888. Montpellier spojuje vědu, obchod a živý veřejný prostor.",
    "back": "Zpět do Occitanie"
  },
  "de": {
    "locale": "de_DE",
    "region": "Occitanie",
    "country": "Frankreich",
    "title": "Montpellier – Universitätsstadt der Wissenschaft und Kultur | Europe Explorer",
    "description": "Entdecken Sie Montpellier: Écusson, Place de la Comédie, medizinische Fakultät und Botanischer Garten.",
    "kicker": "Eine Stadt zwischen Wissen und Mittelmeer",
    "lead": "Montpellier verbindet eine tausendjährige Handelsgeschichte mit Medizin, Universität und lebendigem Stadtleben.",
    "support": "Die Karte führt durch den Écusson, zum Place de la Comédie, zur Kathedrale Saint-Pierre und zum Jardin des Plantes.",
    "cta": "Montpellier auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Medizinunterricht wurde 1180 erlaubt; 1289 wurde die Universität offiziell gegründet.",
    "storyTitle": "Von mittelalterlichen Gelehrten zum Stadtzentrum",
    "imageAlt": "Der Place de la Comédie in Montpellier",
    "story": "Montpellier entstand um 980 an Handelswegen zwischen Mittelmeer und Hinterland. Der Handel mit Gewürzen, Stoffen und Heilpflanzen zog Händler und Gelehrte an. 1180 wurde Medizinunterricht erlaubt; die medizinische Schule erhielt 1220 ihre Satzung, 1289 gründete eine päpstliche Bulle die Universität. Diese Tradition prägt die Stadt bis heute. In den Gassen des Écusson liegen mittelalterliche Häuser, Stadtpalais und Höfe; Saint-Pierre erinnert an das frühere Bistum. 1593 ließ Heinrich IV. auf Vorschlag von Pierre Richer de Belleval den Jardin des Plantes anlegen, Frankreichs ersten königlichen Botanischen Garten. Später wurde der Place de la Comédie zum Mittelpunkt. Die heutige Opéra Comédie öffnete 1888. Montpellier verbindet Wissenschaft, Handel und urbanes Leben.",
    "back": "Zurück nach Occitanie"
  },
  "en": {
    "locale": "en_US",
    "region": "Occitanie",
    "country": "France",
    "title": "Montpellier – a university city of science and culture | Europe Explorer",
    "description": "Discover Montpellier: the Écusson, Place de la Comédie, medical school and botanical garden.",
    "kicker": "A city where learning meets the Mediterranean",
    "lead": "Montpellier combines a thousand-year trading past with a lasting tradition of medicine, learning and public life.",
    "support": "The map guides you through the Écusson to Place de la Comédie, Saint-Pierre Cathedral and the Jardin des Plantes.",
    "cta": "Explore Montpellier on the map",
    "factLabel": "Did you know?",
    "fact": "Medical teaching was authorised in 1180, and the university was formally founded in 1289.",
    "storyTitle": "From medieval scholarship to the civic heart",
    "imageAlt": "Place de la Comédie in Montpellier",
    "story": "Montpellier emerged around 980 on trade routes linking the Mediterranean and inland region. Trade in spices, textiles and medicinal plants drew merchants and scholars. In 1180, teaching medicine was authorised; the medical school received its charter in 1220, and a papal bull established the university in 1289. That academic tradition still shapes the city. In the Écusson’s lanes, medieval houses, merchant mansions and courtyards sit beside Saint-Pierre Cathedral, a reminder of the former bishopric. In 1593, Henry IV commissioned Pierre Richer de Belleval to create the Jardin des Plantes, France’s first royal botanical garden. Later, Place de la Comédie became the civic heart. The present Opéra Comédie opened in 1888. Montpellier brings together learning, trade and public life.",
    "back": "Back to Occitanie"
  },
  "es": {
    "locale": "es_ES",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Montpellier – ciudad universitaria de ciencia y cultura | Europe Explorer",
    "description": "Descubre Montpellier: el Écusson, Place de la Comédie, la facultad de medicina y el jardín botánico.",
    "kicker": "Una ciudad entre el conocimiento y el Mediterráneo",
    "lead": "Montpellier une una historia comercial milenaria con una larga tradición de medicina, universidad y vida urbana.",
    "support": "El mapa te guía por el Écusson, Place de la Comédie, la catedral de Saint-Pierre y el Jardin des Plantes.",
    "cta": "Explorar Montpellier en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "La enseñanza de la medicina se autorizó en 1180 y la universidad se fundó oficialmente en 1289.",
    "storyTitle": "De los sabios medievales al corazón urbano",
    "imageAlt": "Place de la Comédie en Montpellier",
    "story": "Montpellier nació hacia 980 en las rutas entre el Mediterráneo y el interior. El comercio de especias, tejidos y plantas medicinales atrajo a mercaderes y estudiosos. En 1180 se autorizó enseñar medicina; la escuela médica recibió estatutos en 1220 y una bula papal fundó la universidad en 1289. Esa tradición sigue definiendo la ciudad. En las calles del Écusson se suceden casas medievales, palacetes y patios; la catedral de Saint-Pierre recuerda la antigua sede episcopal. En 1593, Enrique IV encargó a Pierre Richer de Belleval crear el Jardin des Plantes, primer jardín botánico real de Francia. Después, la Place de la Comédie se convirtió en el corazón urbano. La Opéra Comédie actual abrió en 1888. Montpellier une conocimiento, comercio y vida pública.",
    "back": "Volver a Occitanie"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Occitanie",
    "country": "France",
    "title": "Montpellier – ville universitaire de science et de culture | Europe Explorer",
    "description": "Découvrez Montpellier : Écusson, place de la Comédie, faculté de médecine et jardin botanique.",
    "kicker": "Une ville entre savoir et Méditerranée",
    "lead": "Montpellier associe une longue histoire marchande à une tradition de médecine, d’université et de vie publique.",
    "support": "La carte mène dans l’Écusson, place de la Comédie, à la cathédrale Saint-Pierre et au Jardin des Plantes.",
    "cta": "Explorer Montpellier sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’enseignement de la médecine est autorisé en 1180 et l’université officiellement fondée en 1289.",
    "storyTitle": "Des savants médiévaux au cœur de la ville",
    "imageAlt": "La place de la Comédie à Montpellier",
    "story": "Montpellier apparaît vers 980 sur les routes reliant la Méditerranée à l’arrière-pays. Le commerce des épices, des tissus et des plantes médicinales attire marchands et savants. En 1180, l’enseignement de la médecine est autorisé ; l’école médicale reçoit ses statuts en 1220 et une bulle pontificale fonde l’université en 1289. Cette tradition marque encore la ville. Dans l’Écusson se succèdent maisons médiévales, hôtels particuliers et cours ; la cathédrale Saint-Pierre rappelle l’ancien évêché. En 1593, Henri IV confie à Pierre Richer de Belleval le Jardin des Plantes, premier jardin botanique royal de France. La place de la Comédie devient ensuite le cœur urbain. L’Opéra Comédie actuel est inauguré en 1888. Montpellier associe savoir, commerce et vie publique.",
    "back": "Retour à Occitanie"
  },
  "it": {
    "locale": "it_IT",
    "region": "Occitanie",
    "country": "Francia",
    "title": "Montpellier – città universitaria di scienza e cultura | Europe Explorer",
    "description": "Scopri Montpellier: Écusson, Place de la Comédie, facoltà di medicina e giardino botanico.",
    "kicker": "Una città tra sapere e Mediterraneo",
    "lead": "Montpellier unisce una storia commerciale millenaria alla tradizione della medicina, dell’università e della vita pubblica.",
    "support": "La mappa conduce nell’Écusson, a Place de la Comédie, alla cattedrale di Saint-Pierre e al Jardin des Plantes.",
    "cta": "Esplora Montpellier sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "L’insegnamento della medicina fu autorizzato nel 1180 e l’università fondata ufficialmente nel 1289.",
    "storyTitle": "Dagli studiosi medievali al cuore urbano",
    "imageAlt": "Place de la Comédie a Montpellier",
    "story": "Montpellier nacque intorno al 980 sulle rotte tra Mediterraneo ed entroterra. Il commercio di spezie, tessuti e piante medicinali attirò mercanti e studiosi. Nel 1180 fu autorizzato l’insegnamento della medicina; la scuola ricevette statuti nel 1220 e una bolla papale fondò l’università nel 1289. Questa tradizione caratterizza ancora la città. Nei vicoli dell’Écusson si alternano case medievali, palazzi mercantili e cortili; la cattedrale di Saint-Pierre ricorda l’antica sede vescovile. Nel 1593 Enrico IV affidò a Pierre Richer de Belleval il Jardin des Plantes, primo giardino botanico reale di Francia. Poi Place de la Comédie divenne il cuore cittadino. L’Opéra Comédie attuale fu inaugurata nel 1888. Montpellier unisce sapere, commercio e vita urbana.",
    "back": "Torna a Occitanie"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Occitanie",
    "country": "Frankrijk",
    "title": "Montpellier – universiteitsstad van wetenschap en cultuur | Europe Explorer",
    "description": "Ontdek Montpellier: de Écusson, Place de la Comédie, medische faculteit en botanische tuin.",
    "kicker": "Een stad waar kennis de Middellandse Zee ontmoet",
    "lead": "Montpellier verbindt een lange handelsgeschiedenis met een blijvende traditie van geneeskunde, wetenschap en stadsleven.",
    "support": "De kaart leidt door de Écusson naar Place de la Comédie, de kathedraal Saint-Pierre en de Jardin des Plantes.",
    "cta": "Ontdek Montpellier op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Medisch onderwijs werd in 1180 toegestaan en de universiteit officieel gesticht in 1289.",
    "storyTitle": "Van middeleeuwse geleerden tot stadshart",
    "imageAlt": "Place de la Comédie in Montpellier",
    "story": "Montpellier ontstond rond 980 op handelsroutes tussen de Middellandse Zee en het binnenland. Handel in specerijen, stoffen en geneeskrachtige planten trok kooplieden en geleerden. In 1180 werd geneeskundeonderwijs toegestaan; de medische school kreeg statuten in 1220 en een pauselijke bul stichtte de universiteit in 1289. Die traditie vormt de stad nog altijd. In de Écusson staan middeleeuwse huizen, koopmanspaleizen en binnenplaatsen; de kathedraal Saint-Pierre herinnert aan het vroegere bisdom. In 1593 liet Hendrik IV Pierre Richer de Belleval de Jardin des Plantes aanleggen, de eerste koninklijke botanische tuin van Frankrijk. Later werd Place de la Comédie het stadshart. De huidige Opéra Comédie opende in 1888. Montpellier verbindt wetenschap, handel en stadsleven.",
    "back": "Terug naar Occitanie"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Montpellier';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
