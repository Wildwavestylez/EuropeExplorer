import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/beaune'
const DESTINATION_ID='fr-beaune'
const CENTER={"lat":"47.0245","lon":"4.838","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Hospices_de_Beaune.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Hospices_de_Beaune.jpg","author":"Cristophe Finot","license":"CC BY-SA 2.5","licenseUrl":"https://creativecommons.org/licenses/by-sa/2.5/","width":1725,"height":1449}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Beaune","Beaune, France","Beaune, Côte-d'Or","Beaune, Bourgogne-Franche-Comté"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francie",
    "title": "Beaune – barevné střechy hospicu a srdce burgundských vín | Europe Explorer",
    "description": "Objevte Hospices de Beaune, kostel Notre-Dame, městské hradby a slavné vinice Côte de Beaune.",
    "kicker": "Město, kde se setkává dobročinnost a víno",
    "lead": "Beaune je historickým centrem burgundského vinařství, proslulým střechami Hospices, středověkými ulicemi a okolními vinicemi.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Beaune na mapě",
    "storyTitle": "Příběh města a jeho dědictví",
    "story": "Beaune vyrostlo na místě římského opevněného sídla a od středověku těžilo z polohy na obchodních cestách Burgundska. Jeho nejslavnější památkou je Hôtel-Dieu, známý jako Hospices de Beaune, který založili Nicolas Rolin a Guigone de Salins a otevřeli roku 1452 jako nemocnici pro chudé a nemocné. Nádvoří s barevnými glazovanými taškami se stalo jedním z nejznámějších obrazů Burgundska. Město uchovává také kolegiátní kostel Notre-Dame z 12. století, historické domy, hradby a sklepy obchodníků s vínem. Beaune leží uprostřed vinic Côte de Beaune, jejichž jména Pommard, Volnay, Meursault či Puligny-Montrachet patří k nejznámějším v burgundském vinařství. Každoročně v listopadu se zde koná slavná aukce vín Hospices, jejíž výtěžek podporuje charitativní účely.",
    "factLabel": "Věděli jste?",
    "fact": "Hospices de Beaune otevřely roku 1452 jako nemocnice pro chudé a nemocné.",
    "imageAlt": "Vnitřní nádvoří Hospices de Beaune s barevnými střechami",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Zpět do Bourgogne-Franche-Comté"
  },
  "de": {
    "locale": "de_DE",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankreich",
    "title": "Beaune – farbige Dächer des Hospizes und das Herz der Burgunderweine | Europe Explorer",
    "description": "Entdecken Sie das Hôtel-Dieu, die Stiftskirche Notre-Dame, die Stadtmauern und die Weinberge der Côte de Beaune.",
    "kicker": "Eine Stadt zwischen Wohltätigkeit und Wein",
    "lead": "Beaune ist ein historisches Zentrum des burgundischen Weinbaus, bekannt für das Hospiz, mittelalterliche Gassen und Weinberge.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Beaune auf der Karte",
    "storyTitle": "Geschichte und kulturelles Erbe",
    "story": "Beaune entstand an der Stelle eines römischen Kastells und profitierte im Mittelalter von seiner Lage an den Handelswegen Burgunds. Das Hôtel-Dieu, bekannt als Hospices de Beaune, wurde von Nicolas Rolin und Guigone de Salins gegründet und 1452 als Krankenhaus für Arme und Kranke eröffnet. Der Innenhof mit farbig glasierten Dachziegeln wurde zu einem bekannten Bild Burgunds. Die Stadt bewahrt außerdem die Stiftskirche Notre-Dame aus dem 12. Jahrhundert, historische Häuser, Stadtmauern und Weinkeller. Beaune liegt mitten in den Weinbergen der Côte de Beaune mit berühmten Namen wie Pommard, Volnay, Meursault und Puligny-Montrachet. Im November findet die Weinversteigerung der Hospices statt, deren Erlös wohltätigen Zwecken zugutekommt.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Hospices de Beaune wurde 1452 als Krankenhaus für Arme und Kranke eröffnet.",
    "imageAlt": "Der Innenhof des Hospices de Beaune mit seinen farbigen Dächern",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Zurück nach Bourgogne-Franche-Comté"
  },
  "en": {
    "locale": "en_GB",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Beaune – the colourful Hospices roofs and the heart of Burgundy wine | Europe Explorer",
    "description": "Discover the Hospices de Beaune, Notre-Dame collegiate church, medieval walls and the vineyards of the Côte de Beaune.",
    "kicker": "A town where charity and wine meet",
    "lead": "Beaune is a historic centre of Burgundy wine, known for the glazed roofs of its Hospices, medieval streets and vineyards.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Beaune on the map",
    "storyTitle": "A town shaped by its history",
    "story": "Beaune grew on the site of a Roman fortified settlement and prospered through its position on Burgundy’s medieval trade routes. Its best-known landmark is the Hôtel-Dieu, or Hospices de Beaune, founded by Nicolas Rolin and Guigone de Salins and opened in 1452 as a hospital for the poor and sick. Its courtyard, with colourful glazed roof tiles, has become one of Burgundy’s most recognisable sights. The town also preserves the twelfth-century collegiate church of Notre-Dame, historic houses, medieval walls and wine merchants’ cellars. Beaune sits among the vineyards of the Côte de Beaune, whose appellations include Pommard, Volnay, Meursault and Puligny-Montrachet. Each November, the Hospices wine auction raises money for charitable causes.",
    "factLabel": "Did you know?",
    "fact": "The Hospices de Beaune opened in 1452 as a hospital for the poor and sick.",
    "imageAlt": "The courtyard of the Hospices de Beaune with its colourful tiled roofs",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Back to Bourgogne-Franche-Comté"
  },
  "es": {
    "locale": "es_ES",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Beaune – los tejados de colores del hospicio y el corazón del vino borgoñón | Europe Explorer",
    "description": "Descubre los Hospices de Beaune, la colegiata de Notre-Dame, las murallas y los viñedos de la Côte de Beaune.",
    "kicker": "Una ciudad donde se encuentran la caridad y el vino",
    "lead": "Beaune es un centro histórico del vino de Borgoña, conocido por los tejados del hospicio, sus calles medievales y viñedos.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Beaune en el mapa",
    "storyTitle": "Una ciudad marcada por su historia",
    "story": "Beaune creció sobre un recinto fortificado romano y prosperó por su posición en las rutas comerciales medievales de Borgoña. Su monumento más famoso es el Hôtel-Dieu, conocido como Hospices de Beaune, fundado por Nicolas Rolin y Guigone de Salins y abierto en 1452 como hospital para pobres y enfermos. Su patio, con tejados de tejas vidriadas de colores, se convirtió en una imagen emblemática de Borgoña. La ciudad conserva también la colegiata de Notre-Dame del siglo XII, casas históricas, murallas y bodegas. Beaune está rodeada por los viñedos de la Côte de Beaune, con nombres como Pommard, Volnay, Meursault y Puligny-Montrachet. Cada noviembre, la subasta de vinos de los Hospices recauda fondos benéficos.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los Hospices de Beaune abrieron en 1452 como hospital para pobres y enfermos.",
    "imageAlt": "El patio interior de los Hospices de Beaune con sus tejados de colores",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Volver a Bourgogne-Franche-Comté"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bourgogne-Franche-Comté",
    "country": "France",
    "title": "Beaune – les toits colorés des Hospices et le cœur des vins de Bourgogne | Europe Explorer",
    "description": "Découvrez les Hospices de Beaune, la collégiale Notre-Dame, les remparts et les vignobles de la Côte de Beaune.",
    "kicker": "Une ville où se rencontrent solidarité et vin",
    "lead": "Beaune est un centre historique du vignoble bourguignon, connu pour les toits des Hospices, ses rues médiévales et les vignes alentour.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Beaune sur la carte",
    "storyTitle": "Une ville façonnée par son histoire",
    "story": "Beaune s’est développée sur l’emplacement d’un castrum romain et a prospéré grâce aux routes commerciales de Bourgogne. Son monument le plus célèbre est l’Hôtel-Dieu, appelé Hospices de Beaune, fondé par Nicolas Rolin et Guigone de Salins et ouvert en 1452 comme hôpital pour les pauvres et les malades. Sa cour aux tuiles vernissées colorées est devenue une image emblématique de la Bourgogne. La ville conserve aussi la collégiale Notre-Dame du XIIe siècle, des maisons anciennes, des remparts et des caves de négociants. Beaune se trouve au cœur des vignobles de la Côte de Beaune, dont les appellations Pommard, Volnay, Meursault et Puligny-Montrachet sont mondialement connues. Chaque novembre, la vente des vins des Hospices soutient des œuvres caritatives.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les Hospices de Beaune ouvrent en 1452 comme hôpital destiné aux pauvres et aux malades.",
    "imageAlt": "La cour intérieure des Hospices de Beaune et ses toits colorés",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Retour à Bourgogne-Franche-Comté"
  },
  "it": {
    "locale": "it_IT",
    "region": "Bourgogne-Franche-Comté",
    "country": "Francia",
    "title": "Beaune – i tetti colorati degli Hospices e il cuore dei vini di Borgogna | Europe Explorer",
    "description": "Scopri gli Hospices de Beaune, la collegiata di Notre-Dame, le mura e i vigneti della Côte de Beaune.",
    "kicker": "Una città dove si incontrano solidarietà e vino",
    "lead": "Beaune è un centro storico del vino di Borgogna, celebre per i tetti degli Hospices, le strade medievali e i vigneti.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Beaune sulla mappa",
    "storyTitle": "Una città plasmata dalla sua storia",
    "story": "Beaune sorse sul sito di un insediamento fortificato romano e prosperò grazie alle vie commerciali medievali della Borgogna. Il monumento più celebre è l’Hôtel-Dieu, noto come Hospices de Beaune, fondato da Nicolas Rolin e Guigone de Salins e aperto nel 1452 come ospedale per poveri e malati. Il cortile con le tegole smaltate colorate è diventato un’immagine riconoscibile della regione. La città conserva anche la collegiata di Notre-Dame del XII secolo, case storiche, mura e cantine. Beaune si trova tra i vigneti della Côte de Beaune, con denominazioni come Pommard, Volnay, Meursault e Puligny-Montrachet. Ogni novembre l’asta dei vini degli Hospices raccoglie fondi per opere di beneficenza.",
    "factLabel": "Lo sapevi?",
    "fact": "Gli Hospices de Beaune aprirono nel 1452 come ospedale per poveri e malati.",
    "imageAlt": "Il cortile interno degli Hospices de Beaune con i suoi tetti colorati",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Torna a Bourgogne-Franche-Comté"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bourgogne-Franche-Comté",
    "country": "Frankrijk",
    "title": "Beaune – de kleurrijke daken van het hospitium en het hart van Bourgondische wijn | Europe Explorer",
    "description": "Ontdek de Hospices de Beaune, de collegiale kerk Notre-Dame, de stadsmuren en de wijngaarden van de Côte de Beaune.",
    "kicker": "Een stad waar liefdadigheid en wijn samenkomen",
    "lead": "Beaune is een historisch centrum van de Bourgondische wijnbouw, bekend om de daken van het hospitium en middeleeuwse straten.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Beaune op de kaart",
    "storyTitle": "Een stad gevormd door haar geschiedenis",
    "story": "Beaune ontstond op de plek van een Romeinse versterkte nederzetting en bloeide dankzij de middeleeuwse handelsroutes van Bourgondië. Het Hôtel-Dieu, de Hospices de Beaune, werd gesticht door Nicolas Rolin en Guigone de Salins en in 1452 geopend als ziekenhuis voor armen en zieken. De binnenplaats met kleurrijke geglazuurde dakpannen werd een herkenbaar beeld van Bourgondië. De stad bewaart ook de twaalfde-eeuwse collegiale kerk Notre-Dame, historische huizen, stadsmuren en wijnkelders. Beaune ligt midden in de wijngaarden van de Côte de Beaune, met beroemde appellaties als Pommard, Volnay, Meursault en Puligny-Montrachet. De jaarlijkse wijnveiling van de Hospices in november ondersteunt goede doelen.",
    "factLabel": "Wist je dat?",
    "fact": "De Hospices de Beaune openden in 1452 als ziekenhuis voor armen en zieken.",
    "imageAlt": "De binnenplaats van de Hospices de Beaune met kleurrijke daken",
    "photoCredit": "Photo: Cristophe Finot · CC BY-SA 2.5",
    "back": "Terug naar Bourgogne-Franche-Comté"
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
