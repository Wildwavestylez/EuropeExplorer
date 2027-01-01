import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/villeneuve-sur-lot"
const DESTINATION_ID="fr-villeneuve-sur-lot"
const CENTER={"lat":"44.406556","lon":"0.705778","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: RKuBr, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Place_Lafayette_Villeneuve-sur-Lot.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Place_Lafayette_Villeneuve-sur-Lot.jpg","author":"RKuBr","license":"CC0 1.0","licenseUrl":"https://creativecommons.org/publicdomain/zero/1.0/","width":4032,"height":3024}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Villeneuve-sur-Lot","Villeneuve sur Lot","Villeneuve-sur-Lot, France","Villeneuve-sur-Lot, Lot-et-Garonne","Villeneuve-sur-Lot, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Villeneuve-sur-Lot – středověká bastida na obou březích řeky Lot | Europe Explorer",
    "description": "Objevte Villeneuve-sur-Lot, bastidu založenou roku 1264 s náměstím Lafayette, starými branami a mostem Cieutat.",
    "kicker": "Město vystavěné podle pravidelného středověkého plánu",
    "lead": "Villeneuve-sur-Lot vzniklo jako královská bastida na řece Lot. Jeho pravoúhlé ulice se dodnes sbíhají k náměstí Place Lafayette.",
    "support": "Mapa Europe Exploreru vás zavede na Place Lafayette, k mostu Cieutat a ke kostelu Sainte-Catherine.",
    "cta": "Prozkoumat Villeneuve-sur-Lot na mapě",
    "storyTitle": "Bastida, která spojila oba břehy řeky Lot",
    "factLabel": "Věděli jste?",
    "fact": "Město založil roku 1264 Alphonse de Poitiers. Jeho pravidelný půdorys se soustředí kolem náměstí Place Lafayette.",
    "imageAlt": "Place Lafayette, hlavní náměstí středověké bastidy Villeneuve-sur-Lot",
    "back": "Zpět do Nové Akvitánie",
    "story": "Villeneuve-sur-Lot patří k charakteristickým bastidám jihozápadní Francie. Nové město založil roku 1264 Alphonse de Poitiers, bratr krále Ludvíka IX., ve spolupráci s benediktinským opatstvím Eysses. Mělo přivést obyvatele do bezpečnějšího a lépe organizovaného sídla na obou březích řeky Lot. Plán města vychází z pravoúhlé sítě ulic, jejímž středem je Place Lafayette s podloubími a obchodními domy. Po roce 1313 získala bastida kamenné a cihlové opevnění s branami a věžemi; dodnes se připomínají zejména věže Porte de Paris a Porte de Pujols. Řeku překonává historický most Cieutat, který pomáhal propojit obě části města. Dnešní podobu centra doplňuje kostel Sainte-Catherine, založený v 19. století, s věží vysokou přes 55 metrů. Villeneuve-sur-Lot tak zachovává čitelnou strukturu plánovaného středověkého města, zatímco jeho nábřeží a most připomínají, jak důležitá byla řeka pro každodenní život."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Villeneuve-sur-Lot – eine mittelalterliche Bastide an beiden Ufern des Lot | Europe Explorer",
    "description": "Entdecken Sie Villeneuve-sur-Lot, die 1264 gegründete Bastide mit Place Lafayette, historischen Stadttoren und der Cieutat-Brücke.",
    "kicker": "Eine Stadt nach mittelalterlichem Raster",
    "lead": "Villeneuve-sur-Lot entstand als königliche Bastide am Fluss Lot. Das rechtwinklige Straßennetz führt bis heute zum zentralen Place Lafayette.",
    "support": "Die Europe-Explorer-Karte führt zum Place Lafayette, zur Cieutat-Brücke und zur Kirche Sainte-Catherine.",
    "cta": "Villeneuve-sur-Lot auf der Karte entdecken",
    "storyTitle": "Eine Bastide, die beide Ufer des Lot verbindet",
    "factLabel": "Schon gewusst?",
    "fact": "Alphonse de Poitiers gründete die Stadt 1264. Ihr regelmäßiger Grundriss ist um den Place Lafayette angeordnet.",
    "imageAlt": "Place Lafayette, der zentrale Platz der mittelalterlichen Bastide Villeneuve-sur-Lot",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Villeneuve-sur-Lot gehört zu den charakteristischen Bastiden Südwestfrankreichs. Alphonse de Poitiers, Bruder des Königs Ludwig IX., gründete die neue Stadt 1264 gemeinsam mit der Benediktinerabtei Eysses. Sie sollte Menschen in einer besser geschützten und planmäßig angelegten Siedlung an beiden Ufern des Lot zusammenführen. Der Grundriss folgt einem rechtwinkligen Straßennetz, dessen Mittelpunkt der Place Lafayette mit Arkaden und Handelshäusern ist. Nach 1313 erhielt die Bastide eine Befestigung aus Stein und Backstein mit Stadttoren und Türmen. Besonders bekannt sind die Tore Porte de Paris und Porte de Pujols. Die historische Cieutat-Brücke verbindet die beiden Stadtteile über den Fluss. Das heutige Stadtbild wird außerdem von der im 19. Jahrhundert gegründeten Kirche Sainte-Catherine geprägt, deren Turm mehr als 55 Meter hoch ist. Villeneuve-sur-Lot bewahrt damit die klare Struktur einer geplanten mittelalterlichen Stadt, während Ufer und Brücke an die Bedeutung des Lot für Handel und Alltag erinnern."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Villeneuve-sur-Lot – a medieval bastide on both banks of the Lot | Europe Explorer",
    "description": "Discover Villeneuve-sur-Lot, the bastide founded in 1264, with Place Lafayette, historic gates and the Cieutat Bridge.",
    "kicker": "A town laid out on a medieval grid",
    "lead": "Villeneuve-sur-Lot began as a planned royal bastide on the River Lot. Its regular street pattern still converges on Place Lafayette.",
    "support": "The Europe Explorer map leads to Place Lafayette, the Cieutat Bridge and Sainte-Catherine Church.",
    "cta": "Explore Villeneuve-sur-Lot on the map",
    "storyTitle": "A bastide joining both banks of the Lot",
    "factLabel": "Did you know?",
    "fact": "Alphonse de Poitiers founded the town in 1264. Its orderly plan is organised around the central Place Lafayette.",
    "imageAlt": "Place Lafayette, the central square of the medieval bastide of Villeneuve-sur-Lot",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Villeneuve-sur-Lot is one of the distinctive bastide towns of south-western France. Alphonse de Poitiers, brother of King Louis IX, founded it in 1264 in partnership with the Benedictine abbey of Eysses. The new settlement was designed to bring people together in a more secure and carefully planned town on both banks of the River Lot. Its layout follows a regular grid of streets centred on Place Lafayette, where arcades and merchant houses frame the square. After 1313, stone and brick fortifications, gates and towers were added. The historic entrances are remembered in the names Porte de Paris and Porte de Pujols. The Cieutat Bridge links the two sides of the town across the river and has long shaped its movement and trade. Another landmark is Sainte-Catherine Church, founded in the nineteenth century, whose bell tower rises more than 55 metres. Villeneuve-sur-Lot still reads clearly as a planned medieval town, while its riverfront and bridge reveal how closely daily life was tied to the Lot."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Villeneuve-sur-Lot – una bastida medieval a ambas orillas del Lot | Europe Explorer",
    "description": "Descubre Villeneuve-sur-Lot, la bastida fundada en 1264, con la Place Lafayette, puertas históricas y el puente de Cieutat.",
    "kicker": "Una ciudad trazada según un plano medieval",
    "lead": "Villeneuve-sur-Lot nació como bastida real junto al río Lot. Su trazado regular de calles sigue convergiendo en la Place Lafayette.",
    "support": "El mapa de Europe Explorer te lleva a la Place Lafayette, al puente de Cieutat y a la iglesia de Sainte-Catherine.",
    "cta": "Explorar Villeneuve-sur-Lot en el mapa",
    "storyTitle": "Una bastida que une las dos orillas del Lot",
    "factLabel": "¿Sabías que…?",
    "fact": "Alfonso de Poitiers fundó la ciudad en 1264. Su trazado regular se organiza alrededor de la Place Lafayette.",
    "imageAlt": "Place Lafayette, la plaza central de la bastida medieval de Villeneuve-sur-Lot",
    "back": "Volver a Nueva Aquitania",
    "story": "Villeneuve-sur-Lot es una de las bastidas más características del suroeste de Francia. Alfonso de Poitiers, hermano del rey Luis IX, fundó la nueva ciudad en 1264 junto con la abadía benedictina de Eysses. El proyecto buscaba reunir a la población en un asentamiento más seguro y ordenado a ambas orillas del río Lot. La planta sigue una cuadrícula regular de calles cuyo centro es la Place Lafayette, rodeada de soportales y antiguas casas comerciales. Después de 1313 se levantaron fortificaciones de piedra y ladrillo, con puertas y torres. Entre sus accesos históricos destacan la Porte de Paris y la Porte de Pujols. El puente de Cieutat conecta los dos lados de la ciudad sobre el río y ha sido esencial para los desplazamientos y el comercio. Otro elemento destacado es la iglesia de Sainte-Catherine, fundada en el siglo XIX, cuyo campanario supera los 55 metros. Villeneuve-sur-Lot conserva así la estructura legible de una ciudad medieval planificada, mientras el puente y las riberas recuerdan la importancia del Lot."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Villeneuve-sur-Lot – une bastide médiévale sur les deux rives du Lot | Europe Explorer",
    "description": "Découvrez Villeneuve-sur-Lot, bastide fondée en 1264, avec la place Lafayette, ses portes anciennes et le pont des Cieutat.",
    "kicker": "Une ville organisée selon un plan médiéval régulier",
    "lead": "Villeneuve-sur-Lot est née comme bastide royale au bord du Lot. Son réseau de rues à angle droit converge toujours vers la place Lafayette.",
    "support": "La carte Europe Explorer vous conduit à la place Lafayette, au pont des Cieutat et à l’église Sainte-Catherine.",
    "cta": "Explorer Villeneuve-sur-Lot sur la carte",
    "storyTitle": "Une bastide qui relie les deux rives du Lot",
    "factLabel": "Le saviez-vous ?",
    "fact": "Alphonse de Poitiers a fondé la ville en 1264. Son plan régulier s’organise autour de la place Lafayette.",
    "imageAlt": "La place Lafayette, place centrale de la bastide médiévale de Villeneuve-sur-Lot",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Villeneuve-sur-Lot compte parmi les bastides emblématiques du Sud-Ouest. Alphonse de Poitiers, frère du roi Louis IX, fonde la ville nouvelle en 1264 avec l’abbaye bénédictine d’Eysses. Le projet vise à rassembler la population dans une cité plus sûre et soigneusement organisée sur les deux rives du Lot. Le plan adopte une trame orthogonale dont le cœur est la place Lafayette, bordée de couverts et de maisons de commerce. Après 1313, la bastide se dote de fortifications en pierre et en brique, de portes et de tours. Les portes de Paris et de Pujols en gardent le souvenir. Le pont des Cieutat relie les deux parties de la ville au-dessus de la rivière et accompagne depuis des siècles les échanges et les déplacements. L’église Sainte-Catherine, fondée au XIXe siècle, complète le paysage urbain avec son clocher de plus de 55 mètres. Villeneuve-sur-Lot conserve ainsi la structure claire d’une ville médiévale planifiée, tandis que ses quais et son pont rappellent le rôle essentiel du Lot."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Villeneuve-sur-Lot – una bastide medievale sulle due rive del Lot | Europe Explorer",
    "description": "Scopri Villeneuve-sur-Lot, bastide fondata nel 1264, con Place Lafayette, le antiche porte e il ponte Cieutat.",
    "kicker": "Una città progettata secondo una griglia medievale",
    "lead": "Villeneuve-sur-Lot nacque come bastide reale sul fiume Lot. La sua rete regolare di strade converge ancora oggi su Place Lafayette.",
    "support": "La mappa di Europe Explorer conduce a Place Lafayette, al ponte Cieutat e alla chiesa di Sainte-Catherine.",
    "cta": "Esplora Villeneuve-sur-Lot sulla mappa",
    "storyTitle": "Una bastide che collega entrambe le rive del Lot",
    "factLabel": "Lo sapevi?",
    "fact": "La città fu fondata nel 1264 da Alphonse de Poitiers. Il suo impianto regolare ruota intorno a Place Lafayette.",
    "imageAlt": "Place Lafayette, la piazza centrale della bastide medievale di Villeneuve-sur-Lot",
    "back": "Torna in Nuova Aquitania",
    "story": "Villeneuve-sur-Lot è una delle bastides più caratteristiche della Francia sud-occidentale. Alphonse de Poitiers, fratello del re Luigi IX, fondò la nuova città nel 1264 insieme all’abbazia benedettina di Eysses. L’insediamento fu progettato per riunire la popolazione in una città più sicura e ordinata su entrambe le rive del Lot. Il piano segue una griglia regolare di strade che convergono su Place Lafayette, circondata da portici e antiche case commerciali. Dopo il 1313 la bastide fu dotata di fortificazioni in pietra e mattoni, porte e torri. Le antiche entrate sono ricordate dalla Porte de Paris e dalla Porte de Pujols. Il ponte Cieutat collega le due parti della città sopra il fiume e da secoli sostiene gli spostamenti e gli scambi. Completa il paesaggio la chiesa di Sainte-Catherine, fondata nel XIX secolo, con un campanile alto oltre 55 metri. Villeneuve-sur-Lot conserva così la struttura riconoscibile di una città medievale pianificata, mentre il fiume resta al centro della sua storia."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Villeneuve-sur-Lot – een middeleeuwse bastide aan beide oevers van de Lot | Europe Explorer",
    "description": "Ontdek Villeneuve-sur-Lot, de in 1264 gestichte bastide met Place Lafayette, historische stadspoorten en de Cieutatbrug.",
    "kicker": "Een stad volgens een middeleeuws stratenplan",
    "lead": "Villeneuve-sur-Lot ontstond als koninklijke bastide aan de rivier de Lot. Het regelmatige stratenpatroon komt nog altijd samen op Place Lafayette.",
    "support": "De kaart van Europe Explorer leidt naar Place Lafayette, de Cieutatbrug en de kerk Sainte-Catherine.",
    "cta": "Ontdek Villeneuve-sur-Lot op de kaart",
    "storyTitle": "Een bastide die beide oevers van de Lot verbindt",
    "factLabel": "Wist je dat?",
    "fact": "Alphonse de Poitiers stichtte de stad in 1264. Het regelmatige stadsplan is opgebouwd rond Place Lafayette.",
    "imageAlt": "Place Lafayette, het centrale plein van de middeleeuwse bastide Villeneuve-sur-Lot",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Villeneuve-sur-Lot is een van de kenmerkende bastidesteden van Zuidwest-Frankrijk. Alphonse de Poitiers, broer van koning Lodewijk IX, stichtte de nieuwe stad in 1264 samen met de benedictijner abdij van Eysses. De nederzetting moest een veiliger en zorgvuldig geplande woonplaats vormen aan beide oevers van de Lot. Het stratenplan bestaat uit een regelmatig raster rond Place Lafayette, met arcades en oude handelshuizen. Na 1313 kreeg de bastide stenen en bakstenen verdedigingswerken, stadspoorten en torens. De Porte de Paris en Porte de Pujols herinneren aan die omwalling. De historische Cieutatbrug verbindt de stadsdelen over de rivier en was eeuwenlang belangrijk voor verkeer en handel. Ook de kerk Sainte-Catherine bepaalt het stadsbeeld. Zij werd in de negentiende eeuw gesticht en heeft een toren van meer dan 55 meter. Villeneuve-sur-Lot bewaart zo de herkenbare structuur van een geplande middeleeuwse stad, terwijl de rivieroevers en de brug het blijvende belang van de Lot tonen."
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}">${PHOTO?.src?`<meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}">`:``}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}">${PHOTO?.src?`<meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${esc(t.imageAlt)}">`:``}
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><div class="hero-action"><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
${PHOTO?`<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure>`:``}</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>
<section class="explore">${discovery}</section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}

export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
