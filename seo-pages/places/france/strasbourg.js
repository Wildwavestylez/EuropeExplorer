import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/strasbourg'
const DESTINATION_ID='fr-strasbourg'
const CENTER={"lat":"48.5819","lon":"7.7500","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Strasbourg_Cathedral.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Strasbourg_Cathedral.jpg","author":"Jonathan Martz","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3790,"height":2868}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Strasbourg","Strasbourg, France","Strasbourg, Bas-Rhin","Strasbourg, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Strasbourg – gotická katedrála a evropské dědictví | Europe Explorer",
    "description": "Objevte Strasbourg: gotickou katedrálu, čtvrť Petite France a historické centrum zapsané na seznamu UNESCO.",
    "kicker": "Město na křižovatce francouzské a německé Evropy",
    "lead": "Strasbourg propojuje gotickou katedrálu, hrázděné domy podél kanálů a městskou historii, v níž se po staletí potkávaly francouzské a německé vlivy.",
    "support": "Mapa se otevře u katedrály Notre-Dame v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Strasbourg na mapě",
    "storyTitle": "Město, jehož dějiny se čtou v kameni i ve vodě",
    "story": "Na místě dnešního Strasbourgu stálo římské Argentoratum, významná osada na Rýně. Strategická poloha mezi světy Francie a německých zemí určovala jeho podobu po celý středověk i novověk. Historické jádro Grande Île obklopují ramena řeky Ill a nad střechami domů se zvedá katedrála Notre-Dame, jejíž věž dosahuje 142 metrů. V uličkách Petite France se zachovaly hrázděné domy někdejších mlynářů, koželuhů a rybářů. UNESCO zapsalo Grande Île na seznam světového dědictví roku 1988; v roce 2017 ochranu rozšířilo také na čtvrť Neustadt, vystavěnou za německé správy po roce 1871. Strasbourg tak vypráví evropské dějiny bez ostrých hranic mezi kulturami. Právě zdejší poloha pomohla městu stát se důležitým bodem obchodu i diplomacie.",
    "factLabel": "Věděli jste?",
    "fact": "UNESCO nejprve v roce 1988 zapsalo Grande Île a roku 2017 rozšířilo památku o čtvrť Neustadt.",
    "imageAlt": "Gotická katedrála Notre-Dame nad historickým centrem Strasbourgu",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Straßburg – gotisches Münster und europäisches Kulturerbe | Europe Explorer",
    "description": "Entdecken Sie Straßburg mit dem gotischen Münster, dem Viertel Petite France und dem UNESCO-Welterbe der Altstadt.",
    "kicker": "Stadt an der Schnittstelle zwischen Frankreich und Deutschland",
    "lead": "Straßburg vereint ein gotisches Münster, Fachwerkhäuser an den Kanälen und eine Stadtgeschichte, die seit Jahrhunderten von französischen und deutschen Einflüssen geprägt ist.",
    "support": "Die Karte öffnet am Straßburger Münster im historischen Zentrum; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Straßburg auf der Karte entdecken",
    "storyTitle": "Eine Stadt, deren Geschichte sich in Stein und Wasser zeigt",
    "story": "Am Ort des heutigen Straßburgs lag das römische Argentoratum, eine bedeutende Siedlung am Rhein. Die strategische Lage zwischen Frankreich und den deutschen Ländern prägte die Stadt im Mittelalter und in der Neuzeit. Die Grande Île wird von Armen der Ill umflossen; über den Dächern erhebt sich das Münster mit seinem 142 Meter hohen Turm. In Petite France blieben Fachwerkhäuser der früheren Müller, Gerber und Fischer erhalten. 1988 nahm die UNESCO die Grande Île in die Welterbeliste auf. 2017 wurde das Gebiet um die Neustadt erweitert, die nach 1871 unter deutscher Verwaltung entstand. Straßburg erzählt europäische Geschichte als Begegnung unterschiedlicher Kulturen und Baustile. Seine Lage machte Straßburg zugleich zu einem wichtigen Ort für Handel und Diplomatie.",
    "factLabel": "Schon gewusst?",
    "fact": "Die UNESCO nahm 1988 zunächst die Grande Île auf und erweiterte das Welterbe 2017 um die Neustadt.",
    "imageAlt": "Das gotische Straßburger Münster über der historischen Altstadt",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Strasbourg – Gothic cathedral and European heritage | Europe Explorer",
    "description": "Discover Strasbourg’s Gothic cathedral, the half-timbered lanes of Petite France and its UNESCO-listed historic centre.",
    "kicker": "A city shaped by the meeting of France and Germany",
    "lead": "Strasbourg brings together a soaring Gothic cathedral, canal-side half-timbered houses and a history shaped by French and German influences.",
    "support": "The map opens at Notre-Dame Cathedral in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Strasbourg on the map",
    "storyTitle": "A city whose history is written in stone and water",
    "story": "Roman Argentoratum stood on the site of present-day Strasbourg, an important settlement on the Rhine. Its strategic position between the French and German-speaking worlds shaped the city through the Middle Ages and beyond. The historic Grande Île is encircled by branches of the Ill, while the cathedral rises above the rooftops with a 142-metre spire. In Petite France, half-timbered houses recall the millers, tanners and fishermen who once worked beside its canals. UNESCO first inscribed Grande Île in 1988. In 2017 the World Heritage property was extended to include Neustadt, the imperial district developed under German rule after 1871. Strasbourg’s streets reveal a European story of exchange rather than a single national tradition.",
    "factLabel": "Did you know?",
    "fact": "UNESCO listed Grande Île in 1988 and extended the World Heritage site to Neustadt in 2017.",
    "imageAlt": "The Gothic Notre-Dame Cathedral rising above Strasbourg’s historic centre",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Gran Este",
    "country": "Francia",
    "title": "Estrasburgo – catedral gótica y patrimonio europeo | Europe Explorer",
    "description": "Descubre Estrasburgo: su catedral gótica, las casas de entramado de Petite France y el centro histórico UNESCO.",
    "kicker": "Una ciudad entre las culturas francesa y alemana",
    "lead": "Estrasburgo reúne una catedral gótica monumental, casas con entramado de madera junto a los canales y una historia marcada por influencias francesas y alemanas.",
    "support": "El mapa se abre junto a la catedral de Notre-Dame, en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Estrasburgo en el mapa",
    "storyTitle": "Una ciudad cuya historia se lee en la piedra y el agua",
    "story": "En el lugar de la actual Estrasburgo se encontraba Argentoratum, un asentamiento romano importante junto al Rin. Su posición estratégica entre los mundos francés y germánico marcó la ciudad durante la Edad Media y la época moderna. La Grande Île histórica está rodeada por los brazos del río Ill y dominada por la catedral, cuya aguja alcanza 142 metros. En Petite France se conservan casas con entramado de madera vinculadas a antiguos molineros, curtidores y pescadores. La UNESCO inscribió la Grande Île en 1988 y amplió el bien en 2017 para incluir la Neustadt, el barrio imperial desarrollado bajo administración alemana después de 1871. Estrasburgo muestra cómo distintas culturas europeas se encontraron y dejaron huella en una misma ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La UNESCO inscribió la Grande Île en 1988 y amplió el sitio al barrio Neustadt en 2017.",
    "imageAlt": "La catedral gótica de Notre-Dame sobre el centro histórico de Estrasburgo",
    "back": "Volver a Gran Este"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Strasbourg – cathédrale gothique et patrimoine européen | Europe Explorer",
    "description": "Découvrez Strasbourg, sa cathédrale gothique, les maisons à colombages de la Petite France et son centre historique classé par l’UNESCO.",
    "kicker": "Une ville au carrefour des cultures française et germanique",
    "lead": "Strasbourg associe une cathédrale gothique remarquable, des maisons à colombages au bord des canaux et une histoire façonnée par les influences françaises et allemandes.",
    "support": "La carte s’ouvre près de la cathédrale Notre-Dame, dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Strasbourg sur la carte",
    "storyTitle": "Une ville dont l’histoire se lit dans la pierre et dans l’eau",
    "story": "À l’emplacement de Strasbourg se trouvait Argentoratum, une importante implantation romaine sur le Rhin. Sa position stratégique entre les mondes français et germanique a façonné la ville au Moyen Âge et à l’époque moderne. La Grande Île historique est entourée par les bras de l’Ill et dominée par la cathédrale, dont la flèche atteint 142 mètres. Dans la Petite France, les maisons à colombages rappellent les meuniers, tanneurs et pêcheurs qui travaillaient autrefois le long des canaux. L’UNESCO a inscrit la Grande Île en 1988, puis a étendu le bien en 2017 à la Neustadt, quartier impérial développé sous administration allemande après 1871. Strasbourg raconte ainsi une histoire européenne faite de rencontres culturelles et architecturales.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’UNESCO a inscrit la Grande Île en 1988, puis ajouté la Neustadt au bien en 2017.",
    "imageAlt": "La cathédrale gothique Notre-Dame dominant le centre historique de Strasbourg",
    "back": "Retour au Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Strasburgo – cattedrale gotica e patrimonio europeo | Europe Explorer",
    "description": "Scopri Strasburgo: la cattedrale gotica, le case a graticcio della Petite France e il centro storico UNESCO.",
    "kicker": "Una città all’incrocio tra cultura francese e tedesca",
    "lead": "Strasburgo unisce una grande cattedrale gotica, case a graticcio lungo i canali e una storia segnata dall’incontro tra influenze francesi e tedesche.",
    "support": "La mappa si apre presso la cattedrale di Notre-Dame, nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Strasburgo sulla mappa",
    "storyTitle": "Una città la cui storia si legge nella pietra e nell’acqua",
    "story": "Sul sito dell’odierna Strasburgo sorgeva Argentoratum, un importante insediamento romano sul Reno. La posizione strategica tra il mondo francese e quello germanico ne ha segnato la storia medievale e moderna. La Grande Île è circondata dai bracci dell’Ill e dominata dalla cattedrale, la cui guglia raggiunge 142 metri. Nella Petite France le case a graticcio ricordano mugnai, conciatori e pescatori che lavoravano lungo i canali. L’UNESCO ha iscritto la Grande Île nel 1988 e nel 2017 ha esteso il sito alla Neustadt, il quartiere imperiale sviluppato sotto l’amministrazione tedesca dopo il 1871. Strasburgo racconta così una storia europea di scambi, stratificazioni e incontri culturali. La posizione sul Reno favorì anche il commercio e gli scambi diplomatici.",
    "factLabel": "Lo sapevate?",
    "fact": "La Grande Île è stata iscritta dall’UNESCO nel 1988; la Neustadt è stata aggiunta nel 2017.",
    "imageAlt": "La cattedrale gotica di Notre-Dame sopra il centro storico di Strasburgo",
    "back": "Torna al Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Straatsburg – gotische kathedraal en Europees erfgoed | Europe Explorer",
    "description": "Ontdek Straatsburg met de gotische kathedraal, vakwerkhuizen in Petite France en het historische UNESCO-centrum.",
    "kicker": "Een stad waar Franse en Duitse culturen samenkomen",
    "lead": "Straatsburg verbindt een indrukwekkende gotische kathedraal, vakwerkhuizen langs de kanalen en een geschiedenis waarin Franse en Duitse invloeden elkaar ontmoetten.",
    "support": "De kaart opent bij de Notre-Damekathedraal in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Straatsburg op de kaart",
    "storyTitle": "Een stad waarvan de geschiedenis in steen en water te lezen is",
    "story": "Op de plek van het huidige Straatsburg lag het Romeinse Argentoratum, een belangrijke nederzetting aan de Rijn. De strategische ligging tussen de Franse en Duitse wereld bepaalde de stad in de middeleeuwen en daarna. Het historische Grande Île wordt omringd door armen van de Ill; boven de daken rijst de kathedraal uit met een torenspits van 142 meter. In Petite France herinneren vakwerkhuizen aan molenaars, leerlooiers en vissers die langs de kanalen werkten. UNESCO schreef Grande Île in 1988 in en breidde de Werelderfgoedsite in 2017 uit met Neustadt, de keizerlijke wijk die na 1871 onder Duits bestuur werd gebouwd. Straatsburg vertelt zo een Europees verhaal van culturele uitwisseling. De ligging aan de Rijn maakte de stad ook belangrijk voor handel en diplomatie.",
    "factLabel": "Wist je dat?",
    "fact": "UNESCO nam Grande Île in 1988 op en voegde Neustadt in 2017 aan het Werelderfgoed toe.",
    "imageAlt": "De gotische Notre-Damekathedraal boven het historische centrum van Straatsburg",
    "back": "Terug naar Grand Est"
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
