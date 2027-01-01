import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/lannion'
const DESTINATION_ID='fr-lannion'
const CENTER={"lat":"48.73603","lon":"-3.45848","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/5/5e/Lannion_04.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Lannion_04.jpg","author":"Jean-Christophe Orlianges","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":2896,"height":1944}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Lannion","Lannion, France","Lannion, Côtes-d’Armor","Lannion, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Lannion – Historické město Trégoru nad řekou Léguer | Europe Explorer",
    "description": "Poznejte Lannion na řece Léguer: hrázděné domy starého Trégoru, kostel v Brélévenez a schodiště se 142 stupni.",
    "kicker": "Historické město Trégoru nad řekou Léguer",
    "lead": "Lannion spojuje hrázděné uličky historického Trégoru s kostelem v Brélévenez, k němuž stoupá slavné žulové schodiště.",
    "support": "Mapa se otevře u kostela v Brélévenez; okolní cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Lannion na mapě",
    "storyTitle": "Příběh města na řece Léguer",
    "factLabel": "Věděli jste?",
    "fact": "Schodiště ke kostelu v Brélévenez má 142 žulových stupňů.",
    "imageAlt": "Kostel Nejsvětější Trojice v Brélévenez nad historickým Lannionem",
    "back": "Zpět do Bretaně",
    "story": "Lannion leží na ústí řeky Léguer a po staletí bylo významným sídlem historického Trégoru. Staré město si zachovalo úzké dlážděné uličky a pozoruhodný soubor přibližně třiceti hrázděných domů, které připomínají obchodní prosperitu někdejšího přístavu. Nad střechami se zvedá kostel Nejsvětější Trojice v Brélévenez, k němuž vede žulové schodiště se 142 stupni; jeho románské jádro pochází z 12. století. V centru stojí také kostel Saint-Jean-du-Baly a měšťanské domy z 18. století. Lannion dnes spojuje toto architektonické dědictví s výzkumem a telekomunikačním průmyslem. Jen několik kilometrů od města se údolí Goas Lagorn otevírá směrem k pobřeží a propojuje lesní stezky s krajinou moře. Město tak nabízí historii i současný život."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Lannion – Historische Stadt des Trégor am Léguer | Europe Explorer",
    "description": "Entdecken Sie Lannion am Léguer: Fachwerkhäuser des alten Trégor, die Kirche von Brélévenez und ihre 142 Stufen.",
    "kicker": "Historische Stadt des Trégor am Léguer",
    "lead": "Lannion verbindet die Fachwerkgassen des historischen Trégor mit der Kirche von Brélévenez hoch über der Stadt.",
    "support": "Die Karte öffnet sich an der Kirche von Brélévenez; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Lannion auf der Karte entdecken",
    "storyTitle": "Die Geschichte der Stadt am Léguer",
    "factLabel": "Schon gewusst?",
    "fact": "Die Granittreppe zur Kirche von Brélévenez hat 142 Stufen.",
    "imageAlt": "Dreifaltigkeitskirche von Brélévenez über der Altstadt von Lannion",
    "back": "Zurück in die Bretagne",
    "story": "Lannion liegt an der Mündung des Léguer und war über Jahrhunderte ein bedeutender Ort des Trégor. Die Altstadt bewahrt enge gepflasterte Gassen und rund dreißig Fachwerkhäuser, die an den Wohlstand früherer Händler und Handwerker erinnern. Über den Dächern erhebt sich die Dreifaltigkeitskirche von Brélévenez, erreichbar über eine Granittreppe mit 142 Stufen; ihr romanischer Kern stammt aus dem 12. Jahrhundert. Im Zentrum stehen außerdem die Kirche Saint-Jean-du-Baly und Bürgerhäuser des 18. Jahrhunderts. Heute verbindet Lannion dieses Erbe mit Forschung und Telekommunikation. Wenige Kilometer entfernt führt das Tal von Goas Lagorn durch bewaldete Wege hinunter zur Küste und macht den Übergang zwischen Stadt, Wald und Meer erlebbar."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Lannion – The historic Trégor town above the Léguer | Europe Explorer",
    "description": "Explore Lannion on the Léguer: Trégor’s timber-framed streets, Brélévenez church and its staircase of 142 steps.",
    "kicker": "The historic Trégor town above the Léguer",
    "lead": "Lannion pairs the timber-framed lanes of historic Trégor with the hilltop church of Brélévenez and its long granite stairway.",
    "support": "The map opens at Brélévenez church; nearby destinations are selected by Europe Explorer’s geographic network.",
    "cta": "Explore Lannion on the map",
    "storyTitle": "The story of a town on the Léguer",
    "factLabel": "Did you know?",
    "fact": "The granite staircase leading to Brélévenez church has 142 steps.",
    "imageAlt": "Church of the Trinity at Brélévenez above historic Lannion",
    "back": "Back to Brittany",
    "story": "Lannion stands where the River Léguer opens towards the sea and was once a stronghold of the historic Trégor region. Its old centre holds narrow cobbled lanes and around thirty timber-framed houses, reminders of the merchants and craftspeople who shaped the town. Above the rooftops, the church of Brélévenez rises at the top of a granite staircase of 142 steps; its Romanesque origins reach back to the twelfth century. Saint-Jean-du-Baly and eighteenth-century townhouses add other layers to the streetscape. Lannion is now also a centre for telecommunications and technology, so medieval architecture and modern research share the same setting. Beyond the town, the Goas Lagorn valley leads through woodland paths towards the coast, where the river landscape opens to the sea."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Lannion – La ciudad histórica de Trégor junto al Léguer | Europe Explorer",
    "description": "Descubre Lannion junto al Léguer: casas con entramado de madera, la iglesia de Brélévenez y sus 142 escalones.",
    "kicker": "La ciudad histórica de Trégor junto al Léguer",
    "lead": "Lannion reúne las callejuelas con casas de entramado de madera del Trégor y la iglesia de Brélévenez, en lo alto.",
    "support": "El mapa se abre junto a la iglesia de Brélévenez; los demás destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Lannion en el mapa",
    "storyTitle": "La historia de una ciudad junto al Léguer",
    "factLabel": "¿Sabías que…?",
    "fact": "La escalinata de granito que sube a Brélévenez tiene 142 peldaños.",
    "imageAlt": "Iglesia de la Trinidad de Brélévenez sobre el casco antiguo de Lannion",
    "back": "Volver a Bretaña",
    "story": "Lannion se encuentra en la desembocadura del río Léguer y durante siglos fue un centro importante del Trégor histórico. Su casco antiguo conserva callejuelas empedradas y unas treinta casas con entramado de madera, recuerdo de la prosperidad de comerciantes y artesanos. Sobre los tejados se alza la iglesia de la Trinidad de Brélévenez, a la que conduce una escalinata de granito de 142 peldaños; su núcleo románico se remonta al siglo XII. En el centro destacan también la iglesia de Saint-Jean-du-Baly y casas burguesas del siglo XVIII. Hoy Lannion combina este patrimonio con la investigación y las telecomunicaciones. A pocos kilómetros, el valle de Goas Lagorn enlaza senderos forestales con el litoral y muestra la transición entre el río y el mar."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Lannion – La ville historique du Trégor au bord du Léguer | Europe Explorer",
    "description": "Découvrez Lannion au bord du Léguer : maisons à pans de bois, église de Brélévenez et escalier de 142 marches.",
    "kicker": "La ville historique du Trégor au bord du Léguer",
    "lead": "Lannion associe les ruelles à pans de bois du Trégor historique à l’église de Brélévenez, perchée au-dessus de la ville.",
    "support": "La carte s’ouvre près de l’église de Brélévenez ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Lannion sur la carte",
    "storyTitle": "L’histoire d’une ville sur le Léguer",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’escalier de granit qui mène à Brélévenez compte 142 marches.",
    "imageAlt": "Église de la Trinité de Brélévenez au-dessus du centre historique de Lannion",
    "back": "Retour en Bretagne",
    "story": "Lannion s’est développée à l’embouchure du Léguer et fut longtemps une place forte du Trégor historique. Son centre ancien conserve des ruelles pavées et un ensemble remarquable d’une trentaine de maisons à pans de bois, témoins de la prospérité des marchands et des artisans. Au-dessus des toits se dresse l’église de la Trinité de Brélévenez, accessible par un escalier de granit de 142 marches ; son noyau roman remonte au XIIe siècle. Le centre accueille aussi l’église Saint-Jean-du-Baly et de belles demeures bourgeoises du XVIIIe siècle. Aujourd’hui, Lannion associe ce patrimoine bâti à la recherche et aux télécommunications. À quelques kilomètres, la vallée de Goas Lagorn prolonge les chemins boisés jusqu’au littoral et révèle le passage du paysage fluvial aux horizons marins."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Lannion – La città storica del Trégor sul fiume Léguer | Europe Explorer",
    "description": "Scopri Lannion sul Léguer: case a graticcio, la chiesa di Brélévenez e la scalinata di 142 gradini.",
    "kicker": "La città storica del Trégor sul fiume Léguer",
    "lead": "Lannion unisce i vicoli con case a graticcio del Trégor storico alla chiesa di Brélévenez, sopra la città.",
    "support": "La mappa si apre presso la chiesa di Brélévenez; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Lannion sulla mappa",
    "storyTitle": "La storia della città sul Léguer",
    "factLabel": "Lo sapevi?",
    "fact": "La scalinata di granito che conduce a Brélévenez conta 142 gradini.",
    "imageAlt": "Chiesa della Trinità di Brélévenez sopra il centro storico di Lannion",
    "back": "Torna in Bretagna",
    "story": "Lannion sorge alla foce del fiume Léguer e per secoli fu un centro importante dello storico territorio del Trégor. Il centro antico conserva vicoli lastricati e circa trenta case a graticcio, testimonianza della prosperità di mercanti e artigiani. Sopra i tetti si innalza la chiesa della Trinità di Brélévenez, raggiungibile attraverso una scalinata di granito di 142 gradini; il suo nucleo romanico risale al XII secolo. Nel cuore della città si trovano anche la chiesa di Saint-Jean-du-Baly e dimore borghesi del Settecento. Oggi Lannion affianca a questo patrimonio la ricerca e le telecomunicazioni. A pochi chilometri, la valle di Goas Lagorn accompagna i sentieri nel bosco verso la costa, dove il paesaggio del fiume incontra quello del mare."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Lannion – De historische stad Trégor aan de Léguer | Europe Explorer",
    "description": "Ontdek Lannion aan de Léguer: vakwerkhuizen, de kerk van Brélévenez en de trap met 142 treden.",
    "kicker": "De historische stad Trégor aan de Léguer",
    "lead": "Lannion verbindt de vakwerkstraatjes van het historische Trégor met de hooggelegen kerk van Brélévenez.",
    "support": "De kaart opent bij de kerk van Brélévenez; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Lannion op de kaart",
    "storyTitle": "Het verhaal van een stad aan de Léguer",
    "factLabel": "Wist je dat?",
    "fact": "De granieten trap naar de kerk van Brélévenez telt 142 treden.",
    "imageAlt": "Drievuldigheidskerk van Brélévenez boven het historische centrum van Lannion",
    "back": "Terug naar Bretagne",
    "story": "Lannion ligt bij de monding van de rivier de Léguer en was eeuwenlang een belangrijk centrum van het historische Trégor. De oude stad heeft smalle geplaveide straatjes en ongeveer dertig vakwerkhuizen behouden, herinneringen aan de vroegere welvaart van kooplieden en ambachtslieden. Boven de daken staat de Drievuldigheidskerk van Brélévenez, bereikbaar via een granieten trap met 142 treden; de romaanse kern dateert uit de twaalfde eeuw. In het centrum staan ook de kerk Saint-Jean-du-Baly en statige burgerhuizen uit de achttiende eeuw. Tegenwoordig verbindt Lannion dit erfgoed met onderzoek en telecommunicatie. Op enkele kilometers afstand lopen de bospaden van de vallei van Goas Lagorn door naar de kust, waar het rivierlandschap overgaat in zeegezichten."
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
