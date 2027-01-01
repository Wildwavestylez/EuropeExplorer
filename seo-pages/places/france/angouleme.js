import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/angouleme'
const DESTINATION_ID='fr-angouleme'
const CENTER={"lat":"45.648890","lon":"0.151670","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/3/31/Cath%C3%A9drale_Saint-Pierre_d%27Angoul%C3%AAme%2C_October_2023.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Saint-Pierre_d%27Angoul%C3%AAme,_October_2023.jpg","author":"Myriam Thyes","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3900,"height":2900}
const REGION_PATH='/places/france/nouvelle-aquitaine'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Angoulême","Angouleme","Angoulême, France","Angoulême, Charente","Angoulême, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Angoulême – románská katedrála a město komiksu | Europe Explorer",
    "description": "Objevte Angoulême: románskou katedrálu svatého Petra, promenády na hradbách a město, které proslavila kultura komiksu.",
    "kicker": "Město komiksu na skalním ostrohu nad Charentou",
    "lead": "Románská silueta katedrály svatého Petra dominuje městu, jehož ulice zdobí také monumentální komiksové malby.",
    "support": "Mapa se otevře u katedrály svatého Petra v historickém centru; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Angoulême na mapě",
    "storyTitle": "Od románské katedrály k městu komiksu",
    "factLabel": "Věděli jste?",
    "fact": "Angoulême vstoupilo v roce 2019 do Sítě kreativních měst UNESCO v oblasti literatury.",
    "imageAlt": "Románská katedrála svatého Petra v Angoulême",
    "back": "Zpět do Nové Akvitánie",
    "story": "Angoulême se zvedá na skalním ostrohu nad údolím Charenty. Staré město si uchovalo půdorys opevněného sídla a promenády na místě hradeb nabízejí pohledy na řeku i dolní město. Dominantou je románská katedrála svatého Petra, jejíž stavba začala kolem roku 1100 a která byla vysvěcena roku 1128. V 19. století ji obnovil architekt Paul Abadie. Angoulême je také městem komiksu: od roku 1974 hostilo mezinárodní festival, kolem něhož vyrostla Cité internationale de la bande dessinée, muzeum i trasa malovaných komiksových stěn. UNESCO zařadilo město do Sítě kreativních měst v oblasti literatury v roce 2019. Historický ostroh, románské umění a současná obrazová kultura tu tvoří neobvyklý celek a dávají městu osobitou tvář."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Angoulême – romanische Kathedrale und Comicstadt | Europe Explorer",
    "description": "Entdecken Sie Angoulême mit der romanischen Kathedrale Saint-Pierre, den alten Stadtmauern und seiner lebendigen Comic-Kultur.",
    "kicker": "Comicstadt auf einem Felsrücken über der Charente",
    "lead": "Die romanische Kathedrale Saint-Pierre prägt die Silhouette der Stadt, deren Straßen zugleich von großen Comic-Wandbildern belebt werden.",
    "support": "Die Karte öffnet sich an der Kathedrale Saint-Pierre in der Altstadt; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Angoulême auf der Karte entdecken",
    "storyTitle": "Von der romanischen Kathedrale zur Comicstadt",
    "factLabel": "Schon gewusst?",
    "fact": "2019 wurde Angoulême in das UNESCO-Netzwerk der Kreativen Städte für Literatur aufgenommen.",
    "imageAlt": "Romanische Kathedrale Saint-Pierre in Angoulême",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Angoulême liegt auf einem Felsrücken über der Charente. Die Altstadt bewahrt den Grundriss der befestigten Siedlung; Promenaden an den früheren Mauern eröffnen Blicke auf Fluss und Unterstadt. Wahrzeichen ist die romanische Kathedrale Saint-Pierre: Der Bau begann um 1100, die Weihe erfolgte 1128. Im 19. Jahrhundert prägte Architekt Paul Abadie mit einer Restaurierung ihr heutiges Erscheinungsbild. Angoulême ist auch eine Stadt des Comics. Seit 1974 fand hier ein internationales Festival statt; daraus entstand ein Kulturumfeld mit der Cité internationale de la bande dessinée, einem Museum und einem Rundgang zu Comic-Wandbildern. 2019 nahm die UNESCO Angoulême in ihr Netzwerk der Kreativen Städte für Literatur auf. Stadthügel, romanische Kunst und Bildkultur prägen den Ort."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Angoulême – Romanesque cathedral and city of comics | Europe Explorer",
    "description": "Explore Angoulême, from its Romanesque Cathedral of Saint Peter and historic ramparts to its internationally recognised comic culture.",
    "kicker": "A comic-art city on the ridge above the Charente",
    "lead": "The Romanesque Cathedral of Saint Peter shapes the skyline of a town whose streets are also animated by monumental comic murals.",
    "support": "The map opens at Saint Peter’s Cathedral in the historic centre; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Angoulême on the map",
    "storyTitle": "From Romanesque cathedral to city of comics",
    "factLabel": "Did you know?",
    "fact": "In 2019 UNESCO named Angoulême a Creative City of Literature.",
    "imageAlt": "Romanesque Cathedral of Saint Peter in Angoulême",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Angoulême rises on a rocky ridge above the Charente. Its old town retains the shape of a former fortified settlement, and paths along the ramparts overlook the river and lower town. The landmark is the Romanesque Cathedral of Saint Peter: construction began around 1100 and it was consecrated in 1128. A nineteenth-century restoration by architect Paul Abadie helped shape its present appearance. Angoulême is also a city of comics. It hosted an international festival from 1974, fostering a cultural scene that includes the Cité internationale de la bande dessinée, a museum and a trail of comic murals. In 2019 UNESCO added Angoulême to its Creative Cities Network for Literature. Its hilltop centre, Romanesque art and visual culture give the city its character."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Angoulême – catedral románica y ciudad del cómic | Europe Explorer",
    "description": "Descubre Angoulême, su catedral románica de San Pedro, las antiguas murallas y la cultura del cómic que identifica a la ciudad.",
    "kicker": "Ciudad del cómic sobre un promontorio junto al Charente",
    "lead": "La catedral románica de San Pedro domina el perfil urbano de una ciudad cuyas calles también exhiben grandes murales de cómic.",
    "support": "El mapa se abre junto a la catedral de San Pedro en el casco histórico; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Angoulême en el mapa",
    "storyTitle": "De la catedral románica a la ciudad del cómic",
    "factLabel": "¿Sabías que…?",
    "fact": "En 2019 la UNESCO incorporó Angoulême a su Red de Ciudades Creativas en literatura.",
    "imageAlt": "Catedral románica de San Pedro en Angoulême",
    "back": "Volver a Nueva Aquitania",
    "story": "Angulema se alza sobre un promontorio rocoso junto al Charente. El casco antiguo conserva el trazado de la ciudad fortificada, y los paseos junto a las murallas ofrecen vistas del río y la parte baja. Su hito es la catedral románica de San Pedro: las obras comenzaron hacia 1100 y fue consagrada en 1128. La restauración del siglo XIX dirigida por Paul Abadie contribuyó a su aspecto actual. Angulema también es una ciudad del cómic. Desde 1974 acogió un festival internacional, que impulsó la Cité internationale de la bande dessinée, un museo y un recorrido de murales. En 2019 la UNESCO incorporó Angulema a su Red de Ciudades Creativas en literatura. El casco histórico, el arte románico y la cultura visual conviven aquí de forma singular."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Angoulême – cathédrale romane et capitale de la bande dessinée | Europe Explorer",
    "description": "Découvrez Angoulême, sa cathédrale romane Saint-Pierre, ses anciens remparts et la culture de la bande dessinée qui marque la ville.",
    "kicker": "La ville de la bande dessinée sur un promontoire de la Charente",
    "lead": "La cathédrale romane Saint-Pierre domine une ville dont les rues accueillent aussi de grandes fresques de bande dessinée.",
    "support": "La carte s’ouvre près de la cathédrale Saint-Pierre, dans le centre historique ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Angoulême sur la carte",
    "storyTitle": "De la cathédrale romane à la ville de la bande dessinée",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 2019, l’UNESCO a intégré Angoulême à son Réseau des villes créatives pour la littérature.",
    "imageAlt": "Cathédrale romane Saint-Pierre à Angoulême",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Angoulême s’élève sur un éperon rocheux au-dessus de la Charente. La vieille ville conserve le tracé de la cité fortifiée ; les promenades sur les remparts offrent des vues sur le fleuve et la ville basse. Son monument emblématique est la cathédrale romane Saint-Pierre : sa construction commence vers 1100 et l’édifice est consacré en 1128. Au XIXe siècle, une restauration menée par Paul Abadie contribue à son apparence actuelle. Angoulême est aussi une ville de bande dessinée. Elle accueille un festival international depuis 1974, autour duquel se sont développés la Cité internationale de la bande dessinée, un musée et un parcours de murs peints. En 2019, l’UNESCO intègre Angoulême à son Réseau des villes créatives pour la littérature."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Angoulême – cattedrale romanica e città del fumetto | Europe Explorer",
    "description": "Scopri Angoulême, la cattedrale romanica di Saint-Pierre, le antiche mura e la cultura del fumetto che caratterizza la città.",
    "kicker": "La città del fumetto sul promontorio della Charente",
    "lead": "La cattedrale romanica di Saint-Pierre domina una città le cui strade sono animate anche da grandi murales dedicati ai fumetti.",
    "support": "La mappa si apre presso la cattedrale di Saint-Pierre nel centro storico; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Angoulême sulla mappa",
    "storyTitle": "Dalla cattedrale romanica alla città del fumetto",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2019 l’UNESCO ha inserito Angoulême nella Rete delle città creative per la letteratura.",
    "imageAlt": "Cattedrale romanica di Saint-Pierre ad Angoulême",
    "back": "Torna in Nuova Aquitania",
    "story": "Angoulême sorge su uno sperone roccioso sopra la Charente. Il centro storico conserva l’impianto dell’antico insediamento fortificato e le passeggiate lungo le mura offrono scorci sul fiume e sulla città bassa. Il simbolo è la cattedrale romanica di Saint-Pierre: i lavori iniziarono intorno al 1100 e fu consacrata nel 1128. Nel XIX secolo l’architetto Paul Abadie guidò un restauro che ne definì l’aspetto attuale. Angoulême è anche città del fumetto. Dal 1974 ospita un festival internazionale, attorno al quale sono nati la Cité internationale de la bande dessinée, un museo e un itinerario di murales. Nel 2019 l’UNESCO ha inserito Angoulême nella Rete delle città creative per la letteratura. Il centro storico, l’arte romanica e la cultura visiva ne definiscono il carattere."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Angoulême – romaanse kathedraal en stripstad | Europe Explorer",
    "description": "Ontdek Angoulême met de romaanse kathedraal Saint-Pierre, de oude stadsmuren en de stripcultuur die de stad haar karakter geeft.",
    "kicker": "Stripstad op de heuvel boven de Charente",
    "lead": "De romaanse kathedraal Saint-Pierre bepaalt de skyline van een stad waar ook monumentale stripmuurschilderingen de straten kleuren.",
    "support": "De kaart opent bij de kathedraal Saint-Pierre in het historische centrum; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Angoulême op de kaart",
    "storyTitle": "Van romaanse kathedraal tot stripstad",
    "factLabel": "Wist je dat?",
    "fact": "In 2019 nam UNESCO Angoulême op in het netwerk van creatieve steden voor literatuur.",
    "imageAlt": "Romaanse kathedraal Saint-Pierre in Angoulême",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Angoulême ligt op een rotsachtige heuvelrug boven de Charente. De oude stad heeft de structuur van de vroegere vestingplaats behouden; wandelpaden langs de muren bieden uitzicht op de rivier en de benedenstad. Blikvanger is de romaanse kathedraal Saint-Pierre. De bouw begon rond 1100 en de kerk werd in 1128 ingewijd. De restauratie onder leiding van architect Paul Abadie in de negentiende eeuw bepaalde mede het huidige uiterlijk. Angoulême staat ook bekend als stripstad. Sinds 1974 vond er een internationaal festival plaats, dat de Cité internationale de la bande dessinée, een museum en een route langs stripmuurschilderingen hielp vormen. In 2019 nam UNESCO Angoulême op in het netwerk van creatieve steden voor literatuur."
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
