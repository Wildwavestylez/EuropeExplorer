import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/vierzon'
const DESTINATION_ID='fr-vierzon'
const CENTER={"lat":"47.220934","lon":"2.067440","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Vierzon_-_bassin_central_du_canal.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Vierzon_-_bassin_central_du_canal.JPG","author":"Remi Mathis","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Vierzon","Vierzon, France","Vierzon, Cher","Vierzon, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Vierzon – průmyslové dědictví, kanál Berry a architektura art deco | Europe Explorer",
    "description": "Objevte průmyslovou minulost Vierzonu, přístavní bazén kanálu Berry, čtvrť art deco a zelené břehy řeky Cher.",
    "kicker": "Město pěti řek a technických vynálezů",
    "lead": "Vierzon leží na soutoku řek Cher a Yèvre a jeho identitu po generace utvářely voda, železnice a průmysl.",
    "support": "Mapa se otevře u historického přístavního bazénu kanálu Berry; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Vierzon na mapě",
    "storyTitle": "Kanál, továrny a město v proměně",
    "story": "Vierzon vyrostl na křižovatce vodních cest a pozemních tras mezi Berry a Sologne. Městem protékají Cher a Yèvre a jeho okolí propojuje také kanál Berry, vybudovaný v 19. století jako 261 kilometrů dlouhá vodní cesta. Přístavní bazén a staré zdymadlo připomínají dobu, kdy kanál přivážel suroviny a odvážel výrobky místních továren. Průmyslový rozmach přinesla především Société Française de Vierzon, známá výrobou zemědělských strojů, ale také železniční dílny, porcelánky, sklárny a textilní podniky. Jejich dědictví je stále čitelné v městské architektuře a v průmyslových areálech. Vedle továren nabízí Vierzon i elegantní stavby art deco, středověké jádro a zahradní Square Lucien-Beaufrère. Město dnes spojuje technickou paměť s říční krajinou a cyklotrasami, které vedou podél kanálu a do lesů Sologne.",
    "factLabel": "Věděli jste?",
    "fact": "Kanál Berry měří 261 kilometrů a v 19. století spojoval povodí Cheru a Loiry.",
    "imageAlt": "Most přes přístavní bazén kanálu Berry a řeku Yèvre ve Vierzonu",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Vierzon – Industriegeschichte, Canal de Berry und Art-déco-Architektur | Europe Explorer",
    "description": "Entdecken Sie Vierzons Industriegeschichte, das Hafenbecken des Canal de Berry, Art-déco-Bauten und die Ufer des Cher.",
    "kicker": "Eine Stadt der fünf Flüsse und technischen Erfindungen",
    "lead": "Vierzon liegt am Zusammenfluss von Cher und Yèvre; Wasserwege, Eisenbahn und Industrie prägten die Stadt über Generationen.",
    "support": "Die Karte öffnet sich am historischen Hafenbecken des Canal de Berry; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Vierzon auf der Karte entdecken",
    "storyTitle": "Kanal, Fabriken und eine Stadt im Wandel",
    "story": "Vierzon entwickelte sich an einer Kreuzung von Wasserwegen und Landstraßen zwischen Berry und Sologne. Cher und Yèvre durchqueren das Stadtgebiet; hinzu kommt der Canal de Berry, eine im 19. Jahrhundert angelegte, 261 Kilometer lange Wasserstraße. Das Hafenbecken und die alte Schleuse erinnern an die Zeit, als der Kanal Rohstoffe zu den Fabriken brachte und ihre Erzeugnisse abtransportierte. Den industriellen Aufschwung prägte vor allem die Société Française de Vierzon mit ihren Landmaschinen. Daneben bestimmten Eisenbahnwerkstätten, Porzellanmanufakturen, Glashütten und Textilbetriebe die Wirtschaft. Ihre Spuren sind noch heute in Industrieanlagen und Stadtarchitektur sichtbar. Neben dem industriellen Erbe besitzt Vierzon bemerkenswerte Art-déco-Bauten, einen mittelalterlichen Stadtkern und den grünen Square Lucien-Beaufrère. Heute verbindet die Stadt ihre technische Vergangenheit mit Flusslandschaften und Radwegen entlang des Kanals bis in die Wälder der Sologne.",
    "factLabel": "Schon gewusst?",
    "fact": "Der 261 Kilometer lange Canal de Berry verband im 19. Jahrhundert die Einzugsgebiete von Cher und Loire.",
    "imageAlt": "Brücke über das Hafenbecken des Canal de Berry und die Yèvre in Vierzon",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Vierzon – industrial heritage, the Canal de Berry and Art Deco | Europe Explorer",
    "description": "Explore Vierzon’s industrial past, the Canal de Berry basin, Art Deco architecture and the green banks of the Cher.",
    "kicker": "A town of five rivers and mechanical invention",
    "lead": "Vierzon stands where the Cher and Yèvre meet, and its identity has long been shaped by waterways, railways and industry.",
    "support": "The map opens by the historic Canal de Berry basin; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Vierzon on the map",
    "storyTitle": "Canals, factories and a changing town",
    "story": "Vierzon grew at the meeting point of waterways and overland routes between Berry and Sologne. The Cher and Yèvre flow through the town, while the Canal de Berry added a 261-kilometre navigable route in the nineteenth century. Its basin and old lock recall the days when barges delivered raw materials to local works and carried finished goods away. Industrial growth was led by the Société Française de Vierzon, known for agricultural machinery, alongside railway workshops, porcelain makers, glassworks and textile factories. Their legacy remains visible in industrial buildings and the town’s architecture. Vierzon also has a notable Art Deco heritage, a medieval centre and the landscaped Square Lucien-Beaufrère. Today, the town links its technical history with river scenery and cycling routes that follow the canal towards the forests of Sologne.",
    "factLabel": "Did you know?",
    "fact": "The 261-kilometre Canal de Berry was built in the nineteenth century to connect the Cher and Loire basins.",
    "imageAlt": "Bridge over the Canal de Berry basin and the Yèvre river in Vierzon",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Vierzon – patrimonio industrial, canal de Berry y arquitectura art déco | Europe Explorer",
    "description": "Descubre el pasado industrial de Vierzon, el puerto del canal de Berry, la arquitectura art déco y las orillas del Cher.",
    "kicker": "Una ciudad de cinco ríos e inventos mecánicos",
    "lead": "Vierzon se encuentra donde confluyen el Cher y el Yèvre; el agua, el ferrocarril y la industria marcaron su identidad durante generaciones.",
    "support": "El mapa se abre junto al antiguo puerto del canal de Berry; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Vierzon en el mapa",
    "storyTitle": "Canales, fábricas y una ciudad en transformación",
    "story": "Vierzon creció en un cruce de vías fluviales y rutas terrestres entre Berry y Sologne. Los ríos Cher y Yèvre atraviesan la ciudad y, en el siglo XIX, el canal de Berry añadió una vía navegable de 261 kilómetros. Su dársena y la antigua esclusa recuerdan la época en que las barcazas llevaban materias primas a las fábricas y transportaban sus productos. El desarrollo industrial estuvo encabezado por la Société Française de Vierzon, conocida por su maquinaria agrícola, junto con talleres ferroviarios, fábricas de porcelana, cristalerías e industrias textiles. Su legado aún se reconoce en los edificios industriales y en la arquitectura urbana. Vierzon conserva también ejemplos de art déco, un núcleo medieval y el jardín público Square Lucien-Beaufrère. Hoy la ciudad une su memoria técnica con los paisajes fluviales y las rutas ciclistas que siguen el canal hacia los bosques de Sologne.",
    "factLabel": "¿Sabías que…?",
    "fact": "El canal de Berry tiene 261 kilómetros y en el siglo XIX conectaba las cuencas del Cher y del Loira.",
    "imageAlt": "Puente sobre la dársena del canal de Berry y el río Yèvre en Vierzon",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Vierzon – patrimoine industriel, canal de Berry et architecture Art déco | Europe Explorer",
    "description": "Découvrez le passé industriel de Vierzon, le bassin du canal de Berry, l’architecture Art déco et les rives du Cher.",
    "kicker": "Une ville de cinq rivières et d’inventions mécaniques",
    "lead": "Vierzon se trouve au confluent du Cher et de l’Yèvre ; l’eau, le chemin de fer et l’industrie ont façonné son identité.",
    "support": "La carte s’ouvre près du bassin historique du canal de Berry ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Vierzon sur la carte",
    "storyTitle": "Canal, usines et ville en mutation",
    "story": "Vierzon s’est développée au croisement des voies d’eau et des routes entre le Berry et la Sologne. Le Cher et l’Yèvre traversent la ville, tandis que le canal de Berry, construit au XIXe siècle, ajouta une voie navigable de 261 kilomètres. Son bassin et son ancienne écluse rappellent l’époque où les péniches apportaient les matières premières aux usines et emportaient leurs productions. L’essor industriel fut notamment porté par la Société Française de Vierzon, célèbre pour ses machines agricoles, mais aussi par les ateliers ferroviaires, les manufactures de porcelaine, les verreries et le textile. Ces activités ont laissé des traces dans les bâtiments industriels et le paysage urbain. Vierzon possède également un patrimoine Art déco, un noyau médiéval et le jardin du Square Lucien-Beaufrère. Aujourd’hui, la ville associe cette mémoire technique aux paysages de rivière et aux itinéraires cyclables qui longent le canal vers les forêts de Sologne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Long de 261 kilomètres, le canal de Berry reliait au XIXe siècle les bassins du Cher et de la Loire.",
    "imageAlt": "Pont sur le bassin du canal de Berry et l’Yèvre à Vierzon",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Vierzon – patrimonio industriale, canale di Berry e architettura Art Déco | Europe Explorer",
    "description": "Scopri il passato industriale di Vierzon, il bacino del canale di Berry, gli edifici Art Déco e le rive del Cher.",
    "kicker": "Una città di cinque fiumi e invenzioni meccaniche",
    "lead": "Vierzon sorge alla confluenza del Cher e dell’Yèvre; acqua, ferrovie e industria ne hanno modellato l’identità per generazioni.",
    "support": "La mappa si apre presso il bacino storico del canale di Berry; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Vierzon sulla mappa",
    "storyTitle": "Canali, fabbriche e una città in trasformazione",
    "story": "Vierzon si sviluppò all’incrocio tra vie d’acqua e strade terrestri fra Berry e Sologne. Il Cher e l’Yèvre attraversano la città; nel XIX secolo il canale di Berry aggiunse una via navigabile lunga 261 chilometri. Il bacino e la vecchia chiusa ricordano il periodo in cui le chiatte portavano materie prime alle fabbriche e ne trasportavano i prodotti. La crescita industriale fu guidata soprattutto dalla Société Française de Vierzon, nota per le macchine agricole, insieme alle officine ferroviarie, alle manifatture di porcellana, alle vetrerie e al tessile. Le tracce di queste attività sono ancora visibili negli edifici industriali e nell’architettura urbana. Vierzon conserva anche interessanti esempi di Art Déco, un nucleo medievale e il giardino Square Lucien-Beaufrère. Oggi la città unisce la memoria tecnica ai paesaggi fluviali e ai percorsi ciclabili lungo il canale verso le foreste della Sologne.",
    "factLabel": "Lo sapevi?",
    "fact": "Il canale di Berry è lungo 261 chilometri e nel XIX secolo collegava i bacini del Cher e della Loira.",
    "imageAlt": "Ponte sul bacino del canale di Berry e sul fiume Yèvre a Vierzon",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Vierzon – industrieel erfgoed, het Canal de Berry en art-decoarchitectuur | Europe Explorer",
    "description": "Ontdek het industriële verleden van Vierzon, het havenbekken van het Canal de Berry, art deco en de oevers van de Cher.",
    "kicker": "Een stad van vijf rivieren en technische uitvindingen",
    "lead": "Vierzon ligt bij de samenvloeiing van de Cher en de Yèvre; waterwegen, spoorwegen en industrie vormden de stad door de generaties heen.",
    "support": "De kaart opent bij het historische havenbekken van het Canal de Berry; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Vierzon op de kaart",
    "storyTitle": "Kanalen, fabrieken en een stad in verandering",
    "story": "Vierzon groeide op het kruispunt van waterwegen en landroutes tussen Berry en Sologne. De Cher en de Yèvre stromen door de stad; in de negentiende eeuw kwam daar het 261 kilometer lange Canal de Berry bij. Het havenbekken en de oude sluis herinneren aan de tijd waarin vrachtschepen grondstoffen naar de fabrieken brachten en producten afvoerden. De industriële groei werd vooral gedragen door de Société Française de Vierzon, bekend om landbouwmachines, naast spoorwegwerkplaatsen, porseleinfabrieken, glasblazerijen en textielbedrijven. Hun sporen zijn nog zichtbaar in industriële gebouwen en het stadsbeeld. Vierzon heeft ook opmerkelijke art-decoarchitectuur, een middeleeuwse kern en het groene Square Lucien-Beaufrère. Tegenwoordig verbindt de stad haar technische verleden met rivierlandschappen en fietsroutes langs het kanaal richting de bossen van Sologne.",
    "factLabel": "Wist je dat?",
    "fact": "Het Canal de Berry is 261 kilometer lang en verbond in de negentiende eeuw de stroomgebieden van de Cher en de Loire.",
    "imageAlt": "Brug over het havenbekken van het Canal de Berry en de Yèvre in Vierzon",
    "back": "Terug naar Centre-Val de Loire"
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
