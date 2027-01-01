import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/cholet'
const DESTINATION_ID='fr-cholet'
const CENTER={"lat":"47.068207","lon":"-0.897542","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Cholet_-_Mus%C3%A9e_du_textile_%281%29.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Cholet_-_Musée_du_textile_(1).jpg","author":"Selbymay","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":4515,"height":2956}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Cholet","Cholet, France","Cholet, Maine-et-Loire","Cholet, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Francie",
    "region": "Pays de la Loire",
    "title": "Cholet – červený kapesník a textilní dědictví | Europe Explorer",
    "description": "Poznejte město tkalců, bývalou bělírnu proměněnou v muzeum a příběh červenobílého kapesníku.",
    "kicker": "Město červeného kapesníku",
    "lead": "Cholet spojuje průmyslovou historii textilu s pamětí válek ve Vendée a živou kulturou západní Francie.",
    "support": "Mapa se otevře u Musée du Textile et de la Mode, v bývalé bělírně z roku 1881; další body vycházejí z geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Cholet na mapě",
    "storyTitle": "Od vlákna k červenému kapesníku",
    "story": "Cholet leží v krajině Mauges mezi údolím Loiry a bocage Vendée. Město proslavila textilní výroba, která po generace spojovala domácí tkalce, malé dílny a později továrny. Její poslední výraznou připomínkou je Musée du Textile et de la Mode, umístěné v bývalé bělírně postavené roku 1881 Calixte Ouvrardem. Stroje a ukázky výroby tu vysvětlují cestu od vlákna k látce i pracovní podmínky někdejších dělníků. Zvláštní místo má červenobílý kapesník Cholet, dnes symbol města. Jeho popularitu pomohla rozšířit píseň Théodora Botrela z roku 1900, inspirovaná válkami ve Vendée; průmyslník Léon Maret poté začal vyrábět kapesník podle jejího příběhu. Cholet však nese i paměť roku 1793, kdy se stalo strategickým bodem povstání ve Vendée a dějištěm významné bitvy.",
    "factLabel": "Věděli jste?",
    "fact": "Červenobílý kapesník se stal symbolem Cholet po písni Théodora Botrela z roku 1900.",
    "imageAlt": "Bývalá bělírna, dnes Musée du Textile et de la Mode v Cholet",
    "back": "Zpět do Pays de la Loire"
  },
  "de": {
    "locale": "de_DE",
    "country": "Frankreich",
    "region": "Pays de la Loire",
    "title": "Cholet – das rote Taschentuch und das textile Erbe | Europe Explorer",
    "description": "Entdecken Sie die Stadt der Weber, eine ehemalige Bleiche als Museum und die Geschichte des rot-weißen Taschentuchs.",
    "kicker": "Stadt des roten Taschentuchs",
    "lead": "Cholet verbindet die Industriegeschichte der Textilherstellung mit der Erinnerung an die Vendée-Kriege und einer lebendigen Kultur Westfrankreichs.",
    "support": "Die Karte öffnet sich am Musée du Textile et de la Mode in einer ehemaligen Bleiche von 1881; weitere Punkte folgen dem geografischen Netzwerk von Europe Explorer.",
    "cta": "Cholet auf der Karte entdecken",
    "storyTitle": "Von der Faser zum roten Taschentuch",
    "story": "Cholet liegt in der Landschaft Mauges zwischen dem Loiretal und dem Bocage der Vendée. Bekannt wurde die Stadt durch ihre Textilproduktion, die über Generationen Heimweberei, kleine Werkstätten und später Fabriken miteinander verband. Ein wichtiges Zeugnis ist das Musée du Textile et de la Mode in einer ehemaligen Bleiche, die Calixte Ouvrard 1881 errichten ließ. Maschinen und Vorführungen erklären dort den Weg von der Faser zum Stoff und erinnern an die Arbeitsbedingungen früherer Beschäftigter. Besonders bekannt ist das rot-weiße Taschentuch von Cholet, heute ein Wahrzeichen der Stadt. Seine Popularität wuchs durch Théodore Botrels Lied aus dem Jahr 1900, das an die Vendée-Kriege erinnert; der Unternehmer Léon Maret ließ daraufhin ein Taschentuch nach dem Liedmotiv herstellen.",
    "factLabel": "Schon gewusst?",
    "fact": "Das rot-weiße Taschentuch wurde nach Théodore Botrels Lied von 1900 zum Wahrzeichen von Cholet.",
    "imageAlt": "Ehemalige Bleiche, heute Musée du Textile et de la Mode in Cholet",
    "back": "Zurück nach Pays de la Loire"
  },
  "en": {
    "locale": "en_GB",
    "country": "France",
    "region": "Pays de la Loire",
    "title": "Cholet – the red handkerchief and its textile heritage | Europe Explorer",
    "description": "Discover a town of weavers, a former bleaching works turned museum and the story of its red-and-white handkerchief.",
    "kicker": "The town of the red handkerchief",
    "lead": "Cholet connects its textile-industrial past with the memory of the Vendée Wars and a lively cultural life in western France.",
    "support": "The map opens at the Textile and Fashion Museum, housed in an 1881 bleaching works; nearby points follow Europe Explorer’s geographic network.",
    "cta": "Explore Cholet on the map",
    "storyTitle": "From fibre to the red handkerchief",
    "story": "Cholet stands in the Mauges landscape between the Loire valley and the hedged countryside of the Vendée. The town became known for textile production, a trade that linked home-based weavers, small workshops and, later, factories. One of its last major witnesses is the Textile and Fashion Museum, housed in a former bleaching works built by Calixte Ouvrard in 1881. Working machinery and demonstrations explain the journey from fibre to fabric and recall the conditions of the people who once worked in the mills. Cholet’s red-and-white handkerchief is now the town’s best-known emblem. Its fame grew after Théodore Botrel’s 1900 song recalled the Vendée Wars; industrialist Léon Maret then began making the handkerchief described in the song.",
    "factLabel": "Did you know?",
    "fact": "The red-and-white handkerchief became Cholet’s emblem after Théodore Botrel’s song in 1900.",
    "imageAlt": "The former bleaching works, now the Textile and Fashion Museum in Cholet",
    "back": "Back to Pays de la Loire"
  },
  "es": {
    "locale": "es_ES",
    "country": "Francia",
    "region": "Países del Loira",
    "title": "Cholet – el pañuelo rojo y su patrimonio textil | Europe Explorer",
    "description": "Descubre la ciudad de los tejedores, una antigua fábrica convertida en museo y la historia de su pañuelo rojo y blanco.",
    "kicker": "La ciudad del pañuelo rojo",
    "lead": "Cholet une su pasado industrial textil con la memoria de las guerras de la Vendée y una vida cultural activa en el oeste de Francia.",
    "support": "El mapa se abre junto al Museo del Textil y la Moda, instalado en una antigua planta de blanqueo de 1881; los demás puntos siguen la red geográfica de Europe Explorer.",
    "cta": "Explorar Cholet en el mapa",
    "storyTitle": "De la fibra al pañuelo rojo",
    "story": "Cholet se encuentra en el paisaje de Mauges, entre el valle del Loira y el bocage de la Vendée. La ciudad se hizo conocida por su industria textil, una actividad que durante generaciones unió a tejedores domésticos, pequeños talleres y, más tarde, fábricas. Uno de sus últimos grandes testimonios es el Museo del Textil y la Moda, instalado en una antigua planta de blanqueo construida por Calixte Ouvrard en 1881. Las máquinas y demostraciones explican el recorrido desde la fibra hasta el tejido y recuerdan las condiciones de trabajo de quienes estuvieron en las fábricas. El pañuelo rojo y blanco de Cholet es hoy su emblema más conocido. Su fama creció tras la canción de Théodore Botrel de 1900; el industrial Léon Maret comercializó después el pañuelo.",
    "factLabel": "¿Sabías que…?",
    "fact": "El pañuelo rojo y blanco se convirtió en emblema de Cholet tras la canción de Théodore Botrel de 1900.",
    "imageAlt": "La antigua fábrica de blanqueo, hoy Museo del Textil y la Moda de Cholet",
    "back": "Volver a los Países del Loira"
  },
  "fr": {
    "locale": "fr_FR",
    "country": "France",
    "region": "Pays de la Loire",
    "title": "Cholet – le mouchoir rouge et l’héritage textile | Europe Explorer",
    "description": "Découvrez la ville des tisserands, une ancienne blanchisserie devenue musée et l’histoire du mouchoir rouge et blanc.",
    "kicker": "La ville du mouchoir rouge",
    "lead": "Cholet associe son passé industriel textile à la mémoire des guerres de Vendée et à une vie culturelle actuelle dans l’ouest de la France.",
    "support": "La carte s’ouvre au Musée du Textile et de la Mode, installé dans une ancienne blanchisserie de 1881 ; les autres points suivent le réseau géographique d’Europe Explorer.",
    "cta": "Explorer Cholet sur la carte",
    "storyTitle": "De la fibre au mouchoir rouge",
    "story": "Cholet se situe dans le paysage des Mauges, entre la vallée de la Loire et le bocage vendéen. La ville s’est fait connaître par son industrie textile, qui a longtemps relié le travail des tisserands à domicile, les petits ateliers puis les usines. L’un de ses derniers grands témoins est le Musée du Textile et de la Mode, installé dans une ancienne blanchisserie construite par Calixte Ouvrard en 1881. Les machines en fonctionnement et les démonstrations expliquent le passage de la fibre au tissu et rappellent les conditions de travail des ouvriers. Le mouchoir rouge et blanc de Cholet est aujourd’hui l’emblème de la ville. Sa renommée grandit après la chanson de Théodore Botrel de 1900 ; l’industriel Léon Maret lança ensuite le mouchoir.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le mouchoir rouge et blanc est devenu l’emblème de Cholet après la chanson de Théodore Botrel en 1900.",
    "imageAlt": "L’ancienne blanchisserie, aujourd’hui Musée du Textile et de la Mode à Cholet",
    "back": "Retour aux Pays de la Loire"
  },
  "it": {
    "locale": "it_IT",
    "country": "Francia",
    "region": "Paesi della Loira",
    "title": "Cholet – il fazzoletto rosso e il patrimonio tessile | Europe Explorer",
    "description": "Scopri la città dei tessitori, un’antica candeggiatura trasformata in museo e la storia del fazzoletto rosso e bianco.",
    "kicker": "La città del fazzoletto rosso",
    "lead": "Cholet unisce il passato industriale tessile alla memoria delle guerre di Vandea e a una vivace cultura della Francia occidentale.",
    "support": "La mappa si apre presso il Musée du Textile et de la Mode, ospitato in un’antica candeggiatura del 1881; gli altri punti seguono la rete geografica di Europe Explorer.",
    "cta": "Esplora Cholet sulla mappa",
    "storyTitle": "Dalla fibra al fazzoletto rosso",
    "story": "Cholet si trova nel paesaggio dei Mauges, tra la valle della Loira e il bocage della Vandea. La città divenne nota per la produzione tessile, un’attività che per generazioni collegò tessitori a domicilio, piccoli laboratori e poi fabbriche. Una delle testimonianze più importanti è il Musée du Textile et de la Mode, ospitato in un’antica candeggiatura costruita da Calixte Ouvrard nel 1881. I macchinari e le dimostrazioni illustrano il percorso dalla fibra al tessuto e ricordano le condizioni di lavoro degli operai. Il fazzoletto rosso e bianco di Cholet è oggi il simbolo più riconoscibile della città. La sua fama crebbe dopo la canzone di Théodore Botrel del 1900, dedicata alle guerre di Vandea; l’industriale Léon Maret iniziò poi a produrre il fazzoletto descritto nel brano.",
    "factLabel": "Lo sapevi?",
    "fact": "Il fazzoletto rosso e bianco divenne il simbolo di Cholet dopo la canzone di Théodore Botrel del 1900.",
    "imageAlt": "L’antica candeggiatura, oggi Musée du Textile et de la Mode a Cholet",
    "back": "Torna ai Paesi della Loira"
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Frankrijk",
    "region": "Pays de la Loire",
    "title": "Cholet – de rode zakdoek en het textielerfgoed | Europe Explorer",
    "description": "Ontdek de stad van de wevers, een voormalige blekerij die museum werd en het verhaal van de rood-witte zakdoek.",
    "kicker": "Stad van de rode zakdoek",
    "lead": "Cholet verbindt zijn industriële textielverleden met de herinnering aan de oorlogen in de Vendée en een levendige cultuur in West-Frankrijk.",
    "support": "De kaart opent bij het Musée du Textile et de la Mode, gevestigd in een blekerij uit 1881; andere punten volgen het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Cholet op de kaart",
    "storyTitle": "Van vezel tot rode zakdoek",
    "story": "Cholet ligt in het landschap van de Mauges, tussen het Loiredal en het heggenland van de Vendée. De stad werd bekend door de textielnijverheid, die generaties lang thuiswevers, kleine werkplaatsen en later fabrieken met elkaar verbond. Een van de laatste grote getuigen daarvan is het Musée du Textile et de la Mode, gevestigd in een voormalige blekerij die Calixte Ouvrard in 1881 liet bouwen. Werkende machines en demonstraties tonen de weg van vezel tot stof en herinneren aan de arbeidsomstandigheden van vroegere textielarbeiders. De rood-witte zakdoek van Cholet is tegenwoordig het bekendste symbool van de stad. De faam groeide na het lied van Théodore Botrel uit 1900; industrieel Léon Maret bracht daarna de zakdoek op de markt.",
    "factLabel": "Wist je dat?",
    "fact": "De rood-witte zakdoek werd na het lied van Théodore Botrel uit 1900 het symbool van Cholet.",
    "imageAlt": "De voormalige blekerij, nu het Musée du Textile et de la Mode in Cholet",
    "back": "Terug naar Pays de la Loire"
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
