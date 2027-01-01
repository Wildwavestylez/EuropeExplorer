import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/issoudun'
const DESTINATION_ID='fr-issoudun'
const CENTER={"lat":"46.9479","lon":"1.9898","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Issoudun%2C_Tour_blanche%2C_vue_du_Parc_Fran%C3%A7ois_Mitterrand.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Issoudun,_Tour_blanche,_vue_du_Parc_François_Mitterrand.jpg","author":"Joecoolandcharlie","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3968,"height":2976}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Issoudun","Issoudun, France","Issoudun, Indre","Issoudun, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "title": "Issoudun – Bílá věž, středověké Berry a hospic Saint-Roch | Europe Explorer",
    "description": "Poznejte Tour Blanche, opevněný beffroi a bývalý Hôtel-Dieu, dnes muzeum Hospice Saint-Roch.",
    "kicker": "Město mezi dvěma královstvími",
    "lead": "Issoudun leží v historickém Berry a jeho středověké opevnění připomíná soupeření francouzské koruny s Plantagenety.",
    "support": "Mapa vás zavede k Tour Blanche v historickém jádru; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Issoudun na mapě",
    "storyTitle": "Bílá věž a město péče",
    "factLabel": "Věděli jste?",
    "fact": "Tour Blanche měří 27 metrů a vznikala v letech 1195–1202.",
    "imageAlt": "Bílá věž nad historickým centrem Issoudunu",
    "back": "Zpět do Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Issoudun patřilo ve středověku k nejvýznamnějším městům Berry. Jeho poloha mezi francouzským královstvím a državami Plantagenetů z něj činila strategickou pevnost. Bílá věž, Tour Blanche, vznikala v letech 1195–1202 v době soupeření Richarda Lví srdce a Filipa Augusta. Válcový donjon dosahuje 27 metrů a jeho silné vápencové zdi připomínají vojenskou architekturu kolem roku 1200. Nedaleko stojí beffroi, opevněná brána, která kdysi spojovala hrad s městem a jejíž hodiny dodnes určují rytmus centra. Jinou kapitolu vypráví Musée de l’Hospice Saint-Roch. Bývalý Hôtel-Dieu, založený ve 12. století, poskytoval přístřeší poutníkům a chudým; později sloužil jako hospic a nemocnice. Dnes jeho historické prostory uchovávají paměť městské péče i umělecké sbírky. Issoudun propojuje středověké soupeření mocností s dlouhou tradicí solidarity."
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "title": "Issoudun – Weißer Turm, mittelalterliches Berry und Hospice Saint-Roch | Europe Explorer",
    "description": "Entdecken Sie die Tour Blanche, den befestigten Beffroi und das frühere Hôtel-Dieu, heute Musée de l’Hospice Saint-Roch.",
    "kicker": "Eine Stadt zwischen zwei Königreichen",
    "lead": "Issoudun liegt im historischen Berry; seine mittelalterlichen Befestigungen erinnern an den Konflikt zwischen der französischen Krone und den Plantagenets.",
    "support": "Die Karte öffnet sich an der Tour Blanche im historischen Zentrum; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Issoudun auf der Karte entdecken",
    "storyTitle": "Der Weiße Turm und eine Stadt der Fürsorge",
    "factLabel": "Schon gewusst?",
    "fact": "Die Tour Blanche ist 27 Meter hoch und entstand zwischen 1195 und 1202.",
    "imageAlt": "Der Weiße Turm über der Altstadt von Issoudun",
    "back": "Zurück nach Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Im Mittelalter gehörte Issoudun zu den bedeutendsten Orten des Berry. Seine Lage zwischen dem französischen Königreich und den Besitzungen der Plantagenets machte die Stadt zu einer strategisch wichtigen Festung. Der Weiße Turm, die Tour Blanche, entstand zwischen 1195 und 1202 während des Machtkampfs zwischen Richard Löwenherz und Philipp II. August. Der zylindrische Bergfried ist 27 Meter hoch; seine mächtigen Kalksteinmauern zeugen von der Wehrarchitektur um 1200. In der Nähe blieb auch der Beffroi erhalten, ein befestigtes Tor, das einst Burg und Stadt verband und dessen Uhr bis heute den Rhythmus des Zentrums prägt. Eine andere Geschichte erzählt das Musée de l’Hospice Saint-Roch. Das frühere Hôtel-Dieu wurde im 12. Jahrhundert gegründet, um Pilgern und Bedürftigen Unterkunft und Verpflegung zu bieten; später diente es als Hospiz und Krankenhaus. Heute bewahren seine historischen Räume die Erinnerung an jahrhundertelange Fürsorge und beherbergen Kunstsammlungen. Issoudun verbindet die mittelalterliche Geschichte um Macht und Grenzen mit städtischer Solidarität."
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "title": "Issoudun – the White Tower, medieval Berry and Hospice Saint-Roch | Europe Explorer",
    "description": "Discover the Tour Blanche, the fortified Beffroi and the former Hôtel-Dieu, now the Hospice Saint-Roch museum.",
    "kicker": "A town between two kingdoms",
    "lead": "Issoudun lies in historic Berry, where medieval fortifications recall the rivalry between the French crown and the Plantagenets.",
    "support": "The map opens at the Tour Blanche in the historic centre; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Issoudun on the map",
    "storyTitle": "The White Tower and a town of care",
    "factLabel": "Did you know?",
    "fact": "The Tour Blanche rises 27 metres and was built between 1195 and 1202.",
    "imageAlt": "The White Tower above the historic centre of Issoudun",
    "back": "Back to Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "In the Middle Ages, Issoudun was one of the leading towns of Berry. Its position between the French crown and Plantagenet-held Aquitaine made it a strategic frontier stronghold. The White Tower, or Tour Blanche, was built between 1195 and 1202 during the struggle involving Richard the Lionheart and Philip Augustus. The cylindrical keep rises 27 metres above its mound, with massive limestone walls reflecting military engineering around 1200. Nearby, the Beffroi survives as another fragment of the medieval defences: its fortified passage once linked the castle and town, while its clock still marks the rhythm of the centre. A different chapter unfolds at the Musée de l’Hospice Saint-Roch. Founded in the twelfth century as an Hôtel-Dieu, it offered shelter and food to pilgrims and people in need before becoming a hospice and hospital. Its historic buildings now preserve the memory of centuries of care and house art collections. Issoudun brings together the politics of a contested medieval frontier and a civic tradition of hospitality."
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "title": "Issoudun – la Torre Blanca, el Berry medieval y el Hospice Saint-Roch | Europe Explorer",
    "description": "Descubre la Tour Blanche, el beffroi fortificado y el antiguo Hôtel-Dieu, hoy museo Hospice Saint-Roch.",
    "kicker": "Una ciudad entre dos reinos",
    "lead": "Issoudun se encuentra en el Berry histórico, donde las fortificaciones medievales recuerdan la rivalidad entre la corona francesa y los Plantagenet.",
    "support": "El mapa se abre junto a la Tour Blanche en el centro histórico; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Issoudun en el mapa",
    "storyTitle": "La Torre Blanca y una ciudad solidaria",
    "factLabel": "¿Sabías que…?",
    "fact": "La Tour Blanche alcanza 27 metros y fue construida entre 1195 y 1202.",
    "imageAlt": "La Torre Blanca sobre el centro histórico de Issoudun",
    "back": "Volver a Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "En la Edad Media, Issoudun fue una de las localidades más importantes del Berry. Su posición entre la corona francesa y los dominios de los Plantagenet convirtió la ciudad en una fortaleza estratégica de frontera. La Torre Blanca, la Tour Blanche, se construyó entre 1195 y 1202 durante la disputa entre Ricardo Corazón de León y Felipe Augusto. El torreón cilíndrico alcanza 27 metros y conserva gruesos muros de piedra caliza, característicos de la ingeniería militar de finales del siglo XII. Cerca se mantiene el beffroi, una antigua puerta fortificada que comunicaba el castillo con la ciudad y cuyo reloj sigue marcando el tiempo del centro. Otro capítulo se descubre en el Musée de l’Hospice Saint-Roch. Fundado en el siglo XII como Hôtel-Dieu, acogía a peregrinos y personas necesitadas; con los siglos se convirtió en hospicio y hospital. Hoy sus edificios históricos conservan la memoria de siglos de asistencia y albergan colecciones artísticas. Issoudun reúne la historia de una frontera medieval disputada y una tradición de solidaridad urbana."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "title": "Issoudun – Tour Blanche, Berry médiéval et hospice Saint-Roch | Europe Explorer",
    "description": "Découvrez la Tour Blanche, le beffroi fortifié et l’ancien Hôtel-Dieu, aujourd’hui musée de l’Hospice Saint-Roch.",
    "kicker": "Une ville entre deux royaumes",
    "lead": "Issoudun se trouve dans le Berry historique, où les fortifications médiévales rappellent la rivalité entre la couronne de France et les Plantagenêts.",
    "support": "La carte s’ouvre près de la Tour Blanche, dans le centre historique ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Issoudun sur la carte",
    "storyTitle": "La Tour Blanche et une ville solidaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Tour Blanche atteint 27 mètres et fut construite entre 1195 et 1202.",
    "imageAlt": "La Tour Blanche au-dessus du centre historique d’Issoudun",
    "back": "Retour au Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Au Moyen Âge, Issoudun comptait parmi les principales villes du Berry. Sa position entre le royaume de France et les possessions des Plantagenêts en faisait une place forte stratégique. La Tour Blanche fut élevée entre 1195 et 1202, au temps de l’affrontement entre Richard Cœur de Lion et Philippe Auguste. Ce donjon cylindrique atteint 27 mètres et conserve de puissantes murailles de calcaire, témoignage de l’ingénierie militaire autour de 1200. À proximité subsiste le beffroi, ancienne porte fortifiée qui reliait le château à la ville et dont l’horloge rythme encore le centre. Un autre chapitre se découvre au musée de l’Hospice Saint-Roch. Fondé au XIIe siècle comme Hôtel-Dieu, l’établissement accueillait pèlerins et personnes démunies avant de devenir hospice puis hôpital. Ses bâtiments historiques conservent aujourd’hui la mémoire de siècles de soins et abritent des collections artistiques. Issoudun associe l’histoire d’une frontière médiévale disputée à une tradition de solidarité urbaine."
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "title": "Issoudun – Torre Bianca, Berry medievale e Hospice Saint-Roch | Europe Explorer",
    "description": "Scopri la Tour Blanche, il beffroi fortificato e l’antico Hôtel-Dieu, oggi museo dell’Hospice Saint-Roch.",
    "kicker": "Una città tra due regni",
    "lead": "Issoudun si trova nel Berry storico, dove le fortificazioni medievali ricordano la rivalità tra la corona francese e i Plantageneti.",
    "support": "La mappa si apre presso la Tour Blanche nel centro storico; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Issoudun sulla mappa",
    "storyTitle": "La Torre Bianca e una città solidale",
    "factLabel": "Lo sapevi?",
    "fact": "La Tour Blanche è alta 27 metri e fu costruita tra il 1195 e il 1202.",
    "imageAlt": "La Torre Bianca sopra il centro storico di Issoudun",
    "back": "Torna al Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "Nel Medioevo Issoudun era una delle città più importanti del Berry. La sua posizione tra il regno di Francia e i territori dei Plantageneti ne faceva una fortezza strategica di frontiera. La Tour Blanche fu costruita tra il 1195 e il 1202 durante il conflitto tra Riccardo Cuor di Leone e Filippo Augusto. Il mastio cilindrico raggiunge i 27 metri e conserva possenti mura in pietra calcarea, testimonianza dell’ingegneria militare intorno al 1200. Nelle vicinanze si trova anche il beffroi, un’antica porta fortificata che collegava il castello alla città e il cui orologio scandisce ancora il centro. Un’altra storia è raccontata dal Musée de l’Hospice Saint-Roch. Fondato nel XII secolo come Hôtel-Dieu, offriva riparo a pellegrini e persone bisognose; in seguito divenne ospizio e ospedale. Oggi gli edifici storici custodiscono la memoria di secoli di assistenza e ospitano collezioni d’arte. Issoudun unisce la storia di una frontiera medievale contesa a una tradizione di solidarietà cittadina."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "title": "Issoudun – de Witte Toren, middeleeuws Berry en Hospice Saint-Roch | Europe Explorer",
    "description": "Ontdek de Tour Blanche, de versterkte beffroi en het voormalige Hôtel-Dieu, nu het museum Hospice Saint-Roch.",
    "kicker": "Een stad tussen twee koninkrijken",
    "lead": "Issoudun ligt in het historische Berry, waar middeleeuwse vestingwerken herinneren aan de rivaliteit tussen de Franse kroon en de Plantagenets.",
    "support": "De kaart opent bij de Tour Blanche in het historische centrum; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Issoudun op de kaart",
    "storyTitle": "De Witte Toren en een stad van zorg",
    "factLabel": "Wist je dat?",
    "fact": "De Tour Blanche is 27 meter hoog en werd tussen 1195 en 1202 gebouwd.",
    "imageAlt": "De Witte Toren boven het historische centrum van Issoudun",
    "back": "Terug naar Centre-Val de Loire",
    "region": "Centre-Val de Loire",
    "story": "In de middeleeuwen was Issoudun een van de belangrijkste plaatsen in de Berry. De ligging tussen het Franse koninkrijk en de gebieden van de Plantagenets maakte de stad tot een strategische grensvesting. De Witte Toren, de Tour Blanche, werd tussen 1195 en 1202 gebouwd tijdens de machtsstrijd tussen Richard Leeuwenhart en Filips Augustus. De cilindervormige donjon is 27 meter hoog en heeft zware kalkstenen muren die de militaire bouwkunst rond 1200 laten zien. Vlakbij staat ook de beffroi, een versterkte poort die vroeger het kasteel met de stad verbond; de klok bepaalt nog altijd het ritme van het centrum. Een ander hoofdstuk vertelt het Musée de l’Hospice Saint-Roch. Het voormalige Hôtel-Dieu werd in de twaalfde eeuw gesticht om pelgrims en behoeftigen onderdak en voedsel te bieden en veranderde later in een hospice en ziekenhuis. De historische gebouwen bewaren nu de herinnering aan eeuwen zorg en herbergen kunstcollecties. Issoudun verbindt de geschiedenis van een betwiste middeleeuwse grens met stedelijke solidariteit."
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
