import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/agen"
const DESTINATION_ID="fr-agen"
const CENTER={"lat":"44.208100","lon":"0.606700","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Bertrand472009, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Pont_Canal.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Pont_Canal.jpg","author":"Bertrand472009","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3834,"height":2319}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Agen","Agen, France","Agen, Lot-et-Garonne","Agen, Nouvelle-Aquitaine","Agen, Garonne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Agen – město mostu přes kanál a katedrály na cestě do Santiaga | Europe Explorer",
    "description": "Objevte Agen, historické město na Garonně s monumentálním kanálovým mostem Pont-Canal a katedrálou Saint-Caprais.",
    "kicker": "Město, které propojuje řeky a poutní cesty",
    "lead": "Agen vyrostl nad Garonnou na křižovatce obchodních a poutních tras. Jeho panorama určují katedrála Saint-Caprais a mimořádný most Pont-Canal.",
    "support": "Mapa Europe Exploreru vás zavede k mostu Pont-Canal, historickému centru a katedrále Saint-Caprais.",
    "cta": "Prozkoumat Agen na mapě",
    "storyTitle": "Od středověké katedrály k technickému divu 19. století",
    "factLabel": "Věděli jste?",
    "fact": "Pont-Canal měří 540 metrů, má 23 oblouků a do provozu byl uveden v březnu 1856.",
    "imageAlt": "Pont-Canal d'Agen, kamenný kanálový most přes Garonnu",
    "back": "Zpět do Nové Akvitánie",
    "story": "Agen leží na vyvýšeném břehu Garonny, jejíž tok po staletí určoval obchod, dopravu i podobu města. Historické centrum připomíná dlouhý vývoj katedrály Saint-Caprais: její stavební fáze sahají od 12. přes 15. až do 19. století a chrám je součástí světového dědictví poutních cest do Santiaga de Compostela. Ještě výrazněji však Agen proslavil Pont-Canal, odvážná stavba, která převádí Canal de Garonne přes samotnou řeku. Projekt vznikl v návaznosti na rozšíření vodní cesty směrem k Bordeaux; práce probíhaly v letech 1839 až 1843. Most je dlouhý 540 metrů, případně 580 metrů včetně napojení, a nese jej 23 oblouků. Do provozu byl uveden v roce 1856. Dnes po něm vede pěší i cyklistická trasa a jeho kamenné oblouky připomínají dobu, kdy se inženýrství snažilo konkurovat železnici i proměňujícímu se obchodu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Agen – die Kanalbrücke und die Kathedrale am Jakobsweg | Europe Explorer",
    "description": "Entdecken Sie Agen an der Garonne mit dem eindrucksvollen Pont-Canal und der Kathedrale Saint-Caprais.",
    "kicker": "Eine Stadt zwischen Flusswegen und Pilgerrouten",
    "lead": "Agen entstand oberhalb der Garonne an alten Handels- und Pilgerwegen. Das Stadtbild prägen die Kathedrale Saint-Caprais und die außergewöhnliche Kanalbrücke Pont-Canal.",
    "support": "Die Europe-Explorer-Karte führt zum Pont-Canal, in die historische Altstadt und zur Kathedrale Saint-Caprais.",
    "cta": "Agen auf der Karte entdecken",
    "storyTitle": "Von der mittelalterlichen Kathedrale zum Ingenieurbau des 19. Jahrhunderts",
    "factLabel": "Schon gewusst?",
    "fact": "Der Pont-Canal ist 540 Meter lang, besitzt 23 Bögen und wurde im März 1856 in Betrieb genommen.",
    "imageAlt": "Pont-Canal d'Agen, die steinerne Kanalbrücke über die Garonne",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Agen liegt auf einer Anhöhe über der Garonne, deren Lauf Handel, Verkehr und Stadtentwicklung über Jahrhunderte beeinflusste. Im historischen Zentrum erzählt die Kathedrale Saint-Caprais von einer langen Baugeschichte: Ihre Bauphasen reichen vom 12. über das 15. bis ins 19. Jahrhundert. Sie gehört zum UNESCO-Welterbe der Jakobswege nach Santiago de Compostela. Noch stärker prägt eine technische Meisterleistung das Bild der Stadt: Der Pont-Canal führt den Canal de Garonne über den Fluss. Das Vorhaben entstand als Teil einer Wasserstraße in Richtung Bordeaux; gebaut wurde zwischen 1839 und 1843. Die Brücke misst 540 Meter, mit den Anschlussbereichen etwa 580 Meter, und ruht auf 23 Bögen. Im März 1856 wurde sie eröffnet. Heute lässt sich das Bauwerk zu Fuß oder mit dem Fahrrad überqueren. Seine steinernen Bögen erinnern an eine Zeit, in der Wasserwege den Warentransport neu ordnen und mit der aufkommenden Eisenbahn konkurrieren sollten."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Agen – the canal bridge and cathedral on the route to Santiago | Europe Explorer",
    "description": "Discover Agen on the Garonne, home to the remarkable Pont-Canal and the historic Saint-Caprais Cathedral.",
    "kicker": "A town shaped by river routes and pilgrimage",
    "lead": "Agen grew above the Garonne at the meeting point of trade and pilgrimage routes. Its landmarks include Saint-Caprais Cathedral and the remarkable Pont-Canal.",
    "support": "The Europe Explorer map leads to the Pont-Canal, the historic centre and Saint-Caprais Cathedral.",
    "cta": "Explore Agen on the map",
    "storyTitle": "From a medieval cathedral to a 19th-century engineering landmark",
    "factLabel": "Did you know?",
    "fact": "The Pont-Canal is 540 metres long, has 23 arches and opened to traffic in March 1856.",
    "imageAlt": "Pont-Canal d'Agen, the stone canal bridge crossing the Garonne",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Agen stands on higher ground above the Garonne, a river that shaped the town’s trade, transport and growth for centuries. In the historic centre, Saint-Caprais Cathedral reflects a long building history, with phases dating from the twelfth, fifteenth and nineteenth centuries. It is included in the UNESCO World Heritage listing for the Routes of Santiago de Compostela. The town’s most striking feat of engineering, however, carries a canal over the river itself. The Pont-Canal was conceived as part of a waterway extending towards Bordeaux, and construction took place between 1839 and 1843. The bridge is 540 metres long, or about 580 metres including its approaches, and rests on 23 arches. It entered service in March 1856. Today, walkers and cyclists can cross it and look out over the Garonne. Its elegant stone spans recall an age when canals were expected to transform regional commerce just as railways were beginning to reshape it."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Agen – el puente-canal y la catedral en el Camino de Santiago | Europe Explorer",
    "description": "Descubre Agen, ciudad junto al Garona, con el extraordinario Pont-Canal y la histórica catedral de Saint-Caprais.",
    "kicker": "Una ciudad entre rutas fluviales y caminos de peregrinación",
    "lead": "Agen creció sobre el Garona, en un cruce de rutas comerciales y de peregrinación. Su perfil reúne la catedral de Saint-Caprais y el singular Pont-Canal.",
    "support": "El mapa de Europe Explorer te lleva al Pont-Canal, al centro histórico y a la catedral de Saint-Caprais.",
    "cta": "Explorar Agen en el mapa",
    "storyTitle": "De la catedral medieval a la ingeniería del siglo XIX",
    "factLabel": "¿Sabías que…?",
    "fact": "El Pont-Canal mide 540 metros, tiene 23 arcos y entró en servicio en marzo de 1856.",
    "imageAlt": "Pont-Canal de Agen, el puente de piedra que lleva el canal sobre el Garona",
    "back": "Volver a Nueva Aquitania",
    "story": "Agen se alza sobre una terraza junto al Garona, un río que durante siglos condicionó el comercio, el transporte y el crecimiento urbano. En el centro histórico destaca la catedral de Saint-Caprais, cuyo largo proceso constructivo abarca etapas de los siglos XII, XV y XIX. El templo forma parte del bien inscrito por la UNESCO para los Caminos de Santiago de Compostela. Sin embargo, la obra más singular de la ciudad es una proeza de ingeniería: el Pont-Canal, que permite al Canal de Garonne cruzar el propio río. El proyecto se concibió como parte de una vía navegable hacia Burdeos y las obras se desarrollaron entre 1839 y 1843. El puente mide 540 metros —unos 580 con los tramos de conexión— y descansa sobre 23 arcos. Entró en servicio en marzo de 1856. Hoy puede recorrerse a pie o en bicicleta, mientras sus grandes arcos de piedra recuerdan la ambición de las infraestructuras fluviales en los albores del ferrocarril."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Agen – le pont-canal et la cathédrale sur les chemins de Saint-Jacques | Europe Explorer",
    "description": "Découvrez Agen, au bord de la Garonne, avec son remarquable pont-canal et la cathédrale Saint-Caprais.",
    "kicker": "Une ville entre voies fluviales et chemins de pèlerinage",
    "lead": "Agen s’est développée au-dessus de la Garonne, au croisement des routes commerciales et des chemins de pèlerinage. La cathédrale Saint-Caprais et le pont-canal en marquent le paysage.",
    "support": "La carte Europe Explorer vous conduit au pont-canal, dans le centre historique et à la cathédrale Saint-Caprais.",
    "cta": "Explorer Agen sur la carte",
    "storyTitle": "De la cathédrale médiévale à l’exploit technique du XIXe siècle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le pont-canal mesure 540 mètres, compte 23 arches et a été mis en service en mars 1856.",
    "imageAlt": "Le pont-canal d’Agen, ouvrage de pierre qui fait passer le canal au-dessus de la Garonne",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Agen domine la Garonne depuis une terrasse qui a longtemps favorisé les échanges et les déplacements. Dans le centre ancien, la cathédrale Saint-Caprais témoigne d’un chantier au long cours, avec des étapes de construction du XIIe au XVe puis au XIXe siècle. Elle est inscrite au patrimoine mondial au titre des chemins de Saint-Jacques-de-Compostelle. L’ouvrage le plus spectaculaire de la ville est toutefois le pont-canal, qui permet au Canal de Garonne de franchir le fleuve. Imaginé dans le prolongement du canal du Midi vers Bordeaux, il est construit entre 1839 et 1843. Long de 540 mètres — environ 580 mètres avec les raccordements — il repose sur 23 arches. Sa mise en service intervient en mars 1856. Aujourd’hui, piétons et cyclistes peuvent le traverser et contempler la vallée. Ses arches de pierre rappellent l’ambition des grands travaux hydrauliques à l’époque où le chemin de fer bouleversait déjà les transports."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Agen – il ponte-canale e la cattedrale lungo il Cammino di Santiago | Europe Explorer",
    "description": "Scopri Agen, sulla Garonna, con il notevole Pont-Canal e la storica cattedrale di Saint-Caprais.",
    "kicker": "Una città tra vie fluviali e percorsi di pellegrinaggio",
    "lead": "Agen è cresciuta sopra la Garonna, all’incrocio di antiche rotte commerciali e di pellegrinaggio. La cattedrale di Saint-Caprais e il Pont-Canal ne definiscono il profilo.",
    "support": "La mappa di Europe Explorer conduce al Pont-Canal, al centro storico e alla cattedrale di Saint-Caprais.",
    "cta": "Esplora Agen sulla mappa",
    "storyTitle": "Dalla cattedrale medievale all’ingegneria del XIX secolo",
    "factLabel": "Lo sapevi?",
    "fact": "Il Pont-Canal misura 540 metri, ha 23 arcate ed entrò in servizio nel marzo 1856.",
    "imageAlt": "Pont-Canal d'Agen, il ponte in pietra che porta il canale sopra la Garonna",
    "back": "Torna in Nuova Aquitania",
    "story": "Agen sorge su un terrazzo sopra la Garonna, il cui corso ha influenzato per secoli il commercio, i trasporti e lo sviluppo urbano. Nel centro storico spicca la cattedrale di Saint-Caprais, frutto di una lunga vicenda costruttiva con fasi del XII, XV e XIX secolo. L’edificio è incluso nel patrimonio mondiale dell’UNESCO dedicato ai Cammini di Santiago de Compostela. L’opera più singolare della città è però il Pont-Canal, che permette al Canal de Garonne di attraversare il fiume. Il progetto nacque come parte di una via d’acqua verso Bordeaux e i lavori si svolsero tra il 1839 e il 1843. Il ponte è lungo 540 metri, circa 580 contando i raccordi, e poggia su 23 arcate. Entrò in servizio nel marzo 1856. Oggi lo si può attraversare a piedi o in bicicletta, ammirando la valle della Garonna e la precisione delle sue strutture in pietra."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Agen – het kanaalviaduct en de kathedraal aan de pelgrimsroute | Europe Explorer",
    "description": "Ontdek Agen aan de Garonne, met het bijzondere Pont-Canal en de historische kathedraal Saint-Caprais.",
    "kicker": "Een stad tussen waterwegen en pelgrimsroutes",
    "lead": "Agen groeide boven de Garonne op een kruispunt van handels- en pelgrimsroutes. De kathedraal Saint-Caprais en het bijzondere Pont-Canal bepalen het stadsbeeld.",
    "support": "De kaart van Europe Explorer leidt naar het Pont-Canal, de historische binnenstad en de kathedraal Saint-Caprais.",
    "cta": "Ontdek Agen op de kaart",
    "storyTitle": "Van middeleeuwse kathedraal tot technisch meesterwerk uit de 19e eeuw",
    "factLabel": "Wist je dat?",
    "fact": "Het Pont-Canal is 540 meter lang, heeft 23 bogen en werd in maart 1856 in gebruik genomen.",
    "imageAlt": "Pont-Canal d'Agen, de stenen kanaalbrug over de Garonne",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Agen ligt op een hoger gelegen oever boven de Garonne, een rivier die eeuwenlang handel, vervoer en de groei van de stad bepaalde. In het historische centrum vertelt de kathedraal Saint-Caprais een lange bouwgeschiedenis, met bouwfasen uit de twaalfde, vijftiende en negentiende eeuw. De kerk maakt deel uit van de UNESCO-werelderfgoedinschrijving voor de pelgrimsroutes naar Santiago de Compostela. Het opvallendste technische bouwwerk van Agen is echter het Pont-Canal, dat het Canal de Garonne over de rivier voert. Het project was bedoeld als onderdeel van een vaarverbinding richting Bordeaux; de bouw vond plaats tussen 1839 en 1843. De brug is 540 meter lang, ongeveer 580 meter inclusief de aansluitingen, en rust op 23 bogen. In maart 1856 werd zij in gebruik genomen. Tegenwoordig kunnen wandelaars en fietsers eroverheen en de Garonnevallei bekijken. De stenen bogen herinneren aan de grote ambities van de waterbouw in de tijd dat ook de spoorwegen opkwamen."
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
