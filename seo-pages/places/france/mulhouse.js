import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/mulhouse'
const DESTINATION_ID='fr-mulhouse'
const CENTER={"lat":"47.7508","lon":"7.3359","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mulhouse_-_Town_hall.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Mulhouse_-_Town_hall.jpg","author":"Wladyslaw Sojka","license":"CC BY-SA 3.0 DE","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/de/deed.en","width":3772,"height":2520}
const REGION_PATH='/places/france/grand-est'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Mulhouse","Mulhouse, France","Mulhouse, Haut-Rhin","Mulhouse, Grand Est"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Grand Est",
    "country": "Francie",
    "title": "Mulhouse – průmyslové dědictví a alsaské město inovací | Europe Explorer",
    "description": "Objevte renesanční radnici na Place de la Réunion, textilní muzea, automobilovou sbírku a industriální čtvrti.",
    "kicker": "Město, které proměnilo průmyslovou minulost v novou energii",
    "lead": "Mulhouse na jihu Alsaska vyrostlo z někdejší samostatné republiky v průmyslové centrum propojující technická muzea, historii a současné umění.",
    "support": "Mapa se otevře v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Mulhouse na mapě",
    "storyTitle": "Město, které proměnilo průmyslovou minulost v novou energii",
    "story": "Mulhouse má v dějinách Alsaska výjimečné postavení. Od roku 1308 bylo svobodným říšským městem a v 16. století se spojilo se švýcarskými kantony. Jako samostatná republika si zachovalo nezávislost až do roku 1798, kdy se připojilo k Francii. Zásadní proměnu přinesl textilní průmysl: první manufaktura na potisk látek vznikla roku 1746 a v 19. století se město stalo jedním z center evropské textilní výroby. Dodnes to připomínají průmyslové areály, dělnické čtvrti a Muzeum potisku látek. Historické srdce tvoří Place de la Réunion s radnicí v rýnském renesančním stylu a chrámem Saint-Étienne. Mulhouse je proslulé také technickými sbírkami: Cité de l’Automobile vystavuje slavné automobily a Cité du Train mapuje dějiny železnice.",
    "factLabel": "Věděli jste?",
    "fact": "Mulhouse zůstalo samostatnou republikou až do roku 1798, kdy se připojilo k Francii.",
    "imageAlt": "Renesanční radnice na náměstí Place de la Réunion v Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Zpět do Grand Est"
  },
  "de": {
    "locale": "de_DE",
    "region": "Grand Est",
    "country": "Frankreich",
    "title": "Mulhouse – industrielles Erbe und elsässische Innovationsstadt | Europe Explorer",
    "description": "Entdecken Sie das Renaissance-Rathaus am Place de la Réunion, Textilmuseen und Automobilsammlungen.",
    "kicker": "Eine Stadt, die ihre Industriegeschichte in neue Energie verwandelt",
    "lead": "Mulhouse im südlichen Elsass entwickelte sich aus einer unabhängigen Republik zu einem Industriestandort mit Technikmuseen und zeitgenössischer Kreativität.",
    "support": "Die Karte öffnet sich in der historischen Innenstadt; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": " Mulhouse auf der Karte",
    "storyTitle": "Eine Stadt, die ihre Industriegeschichte in neue Energie verwandelt",
    "story": "Mulhouse nimmt in der Geschichte des Elsass eine besondere Stellung ein. Seit 1308 war es eine freie Reichsstadt und schloss sich im 16. Jahrhundert den Schweizer Kantonen an. Als unabhängige Republik bewahrte es seine Eigenständigkeit bis 1798, als es sich Frankreich anschloss. Die Textilindustrie veränderte die Stadt grundlegend: 1746 entstand die erste Stoffdruckmanufaktur, und im 19. Jahrhundert wurde Mulhouse zu einem Zentrum der europäischen Textilproduktion. Industrieanlagen, Arbeiterviertel und das Museum für Stoffdruck erinnern daran. Das historische Herz bildet der Place de la Réunion mit dem Rathaus im rheinischen Renaissancestil und dem Temple Saint-Étienne. Die Cité de l’Automobile zeigt berühmte Fahrzeuge, während die Cité du Train die Geschichte der Eisenbahn erzählt.",
    "factLabel": "Schon gewusst?",
    "fact": "Mulhouse blieb bis 1798 eine unabhängige Republik und schloss sich dann Frankreich an.",
    "imageAlt": "Das Renaissance-Rathaus am Place de la Réunion in Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Zurück nach Grand Est"
  },
  "en": {
    "locale": "en_GB",
    "region": "Grand Est",
    "country": "France",
    "title": "Mulhouse – industrial heritage and an Alsatian city of innovation | Europe Explorer",
    "description": "Discover the Renaissance town hall on Place de la Réunion, textile museums and automobile collections.",
    "kicker": "A city that turned its industrial past into new energy",
    "lead": "In southern Alsace, Mulhouse grew from an independent republic into an industrial centre of technical museums, history and creativity.",
    "support": "The map opens in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Mulhouse on the map",
    "storyTitle": "A city that turned its industrial past into new energy",
    "story": "Mulhouse holds an unusual place in Alsatian history. It became a free imperial town in 1308 and drew closer to the Swiss cantons during the fifteenth and sixteenth centuries. As an independent republic, it retained its status until 1798, when it joined France. Textile manufacturing transformed the town: its first printed-fabric manufactory opened in 1746, and during the nineteenth century Mulhouse became one of Europe’s major textile centres. Former factory sites, workers’ housing and the Museum of Printed Textiles preserve that legacy. The historic heart is Place de la Réunion, framed by the sixteenth-century town hall in Rhenish Renaissance style and Temple Saint-Étienne. The Cité de l’Automobile displays celebrated vehicles, while the Cité du Train explores railway history.",
    "factLabel": "Did you know?",
    "fact": "Mulhouse remained an independent republic until 1798, when it chose to join France.",
    "imageAlt": "The Renaissance town hall on Place de la Réunion in Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Back to Grand Est"
  },
  "es": {
    "locale": "es_ES",
    "region": "Gran Este",
    "country": "Francia",
    "title": "Mulhouse – patrimonio industrial y ciudad alsaciana de innovación | Europe Explorer",
    "description": "Descubre el ayuntamiento renacentista de Place de la Réunion, los museos textiles y las colecciones de automóviles.",
    "kicker": "Una ciudad que convirtió su pasado industrial en nueva energía",
    "lead": "En el sur de Alsacia, Mulhouse pasó de ser una república independiente a un centro industrial que hoy reúne museos técnicos e innovación.",
    "support": "El mapa se abre en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Mulhouse en el mapa",
    "storyTitle": "Una ciudad que convirtió su pasado industrial en nueva energía",
    "story": "Mulhouse ocupa un lugar singular en la historia de Alsacia. Se convirtió en ciudad imperial libre en 1308 y se acercó a los cantones suizos durante los siglos XV y XVI. Como república independiente mantuvo su autonomía hasta 1798, cuando decidió unirse a Francia. La industria textil transformó la ciudad: en 1746 abrió la primera manufactura de estampación de tejidos y durante el siglo XIX Mulhouse se convirtió en un gran centro textil europeo. Las antiguas fábricas, los barrios obreros y el Museo de la Estampación Textil conservan esa memoria. El corazón histórico es Place de la Réunion, rodeada por el ayuntamiento renacentista y el templo Saint-Étienne. La Cité de l’Automobile expone vehículos célebres y la Cité du Train recorre la historia del ferrocarril.",
    "factLabel": "¿Sabías que…?",
    "fact": "Mulhouse siguió siendo una república independiente hasta 1798, cuando decidió unirse a Francia.",
    "imageAlt": "El ayuntamiento renacentista de Place de la Réunion en Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Volver a Gran Este"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Grand Est",
    "country": "France",
    "title": "Mulhouse – patrimoine industriel et ville alsacienne d’innovation | Europe Explorer",
    "description": "Découvrez l’hôtel de ville Renaissance de la place de la Réunion, les musées du textile et les collections automobiles.",
    "kicker": "Une ville qui a transformé son passé industriel en nouvelle énergie",
    "lead": "Au sud de l’Alsace, Mulhouse est passée du statut de république indépendante à celui de centre industriel mêlant musées techniques et création.",
    "support": "La carte s’ouvre dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Mulhouse sur la carte",
    "storyTitle": "Une ville qui a transformé son passé industriel en nouvelle énergie",
    "story": "Mulhouse occupe une place singulière dans l’histoire de l’Alsace. Ville libre d’Empire à partir de 1308, elle se rapproche des cantons suisses aux XVe et XVIe siècles. Elle conserve son statut de république indépendante jusqu’en 1798, année de son rattachement à la France. L’industrie textile transforme alors profondément la ville : une première manufacture d’impression sur étoffes ouvre en 1746 et, au XIXe siècle, Mulhouse devient un grand centre textile européen. Les anciennes usines, les cités ouvrières et le musée de l’Impression sur étoffes témoignent de cette histoire. Le cœur ancien se trouve place de la Réunion, autour de l’hôtel de ville Renaissance et du temple Saint-Étienne. La Cité de l’Automobile présente des voitures célèbres et la Cité du Train retrace l’histoire ferroviaire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Mulhouse est restée une république indépendante jusqu’en 1798, avant son rattachement à la France.",
    "imageAlt": "L’hôtel de ville Renaissance sur la place de la Réunion à Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Retour au Grand Est"
  },
  "it": {
    "locale": "it_IT",
    "region": "Grand Est",
    "country": "Francia",
    "title": "Mulhouse – patrimonio industriale e città alsaziana dell’innovazione | Europe Explorer",
    "description": "Scopri il municipio rinascimentale di Place de la Réunion, i musei tessili e le collezioni automobilistiche.",
    "kicker": "Una città che ha trasformato il passato industriale in nuova energia",
    "lead": "Nel sud dell’Alsazia, Mulhouse è passata da repubblica indipendente a centro industriale che oggi unisce musei tecnici e creatività.",
    "support": "La mappa si apre nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Mulhouse sulla mappa",
    "storyTitle": "Una città che ha trasformato il passato industriale in nuova energia",
    "story": "Mulhouse occupa un posto particolare nella storia dell’Alsazia. Divenne città libera dell’Impero nel 1308 e si avvicinò ai cantoni svizzeri tra il XV e il XVI secolo. Come repubblica indipendente mantenne il proprio status fino al 1798, quando scelse di unirsi alla Francia. L’industria tessile trasformò la città: nel 1746 aprì la prima manifattura per la stampa dei tessuti e nel XIX secolo Mulhouse divenne uno dei principali centri tessili europei. Antiche fabbriche, quartieri operai e il Museo della Stampa su Tessuto conservano questa eredità. Il cuore storico è Place de la Réunion, con il municipio rinascimentale e il Temple Saint-Étienne. La Cité de l’Automobile espone vetture celebri e la Cité du Train racconta la storia ferroviaria.",
    "factLabel": "Lo sapevi?",
    "fact": "Mulhouse rimase una repubblica indipendente fino al 1798, quando decise di unirsi alla Francia.",
    "imageAlt": "Il municipio rinascimentale in Place de la Réunion a Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
    "back": "Torna al Grand Est"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Grand Est",
    "country": "Frankrijk",
    "title": "Mulhouse – industrieel erfgoed en Elzasser stad van vernieuwing | Europe Explorer",
    "description": "Ontdek het renaissance-stadhuis aan Place de la Réunion, textielmusea en autocollecties.",
    "kicker": "Een stad die haar industriële verleden omzette in nieuwe energie",
    "lead": "In Zuid-Elzas groeide Mulhouse van een onafhankelijke republiek uit tot een industriestad met technische musea en hedendaagse creativiteit.",
    "support": "De kaart opent in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Mulhouse op de kaart",
    "storyTitle": "Een stad die haar industriële verleden omzette in nieuwe energie",
    "story": "Mulhouse neemt een bijzondere plaats in de geschiedenis van de Elzas in. De stad werd in 1308 een vrije rijksstad en zocht in de vijftiende en zestiende eeuw nauwere banden met de Zwitserse kantons. Als onafhankelijke republiek behield zij die status tot 1798, toen zij zich bij Frankrijk aansloot. De textielindustrie veranderde de stad ingrijpend: in 1746 opende de eerste fabriek voor het bedrukken van stoffen en in de negentiende eeuw werd Mulhouse een belangrijk Europees textielcentrum. Voormalige fabrieken, arbeiderswijken en het Museum voor Bedrukt Textiel bewaren deze geschiedenis. Het historische hart is Place de la Réunion, met het renaissance-stadhuis en de Temple Saint-Étienne. De Cité de l’Automobile toont beroemde voertuigen en de Cité du Train vertelt de spoorweggeschiedenis.",
    "factLabel": "Wist je dat?",
    "fact": "Mulhouse bleef tot 1798 een onafhankelijke republiek en sloot zich toen bij Frankrijk aan.",
    "imageAlt": "Het renaissance-stadhuis aan Place de la Réunion in Mulhouse",
    "photoCredit": "Photo: Wladyslaw Sojka · CC BY-SA 3.0 DE",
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
