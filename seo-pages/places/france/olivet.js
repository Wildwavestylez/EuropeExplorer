import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/olivet'
const DESTINATION_ID='fr-olivet'
const CENTER={"lat":"47.870694","lon":"1.876361","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Olivet_-_moulin_des_B%C3%A9chets.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Olivet_-_moulin_des_Béchets.jpg","author":"Fab5669","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3264,"height":2448}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Olivet","Olivet, France","Olivet, Loiret","Olivet, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Olivet – mlýny na řece Loiret a krajina jižně od Orléans | Europe Explorer",
    "description": "Poznejte historické mlýny, říční stezky a klidnou krajinu Olivetu u Orléans.",
    "kicker": "Město na březích Loiret",
    "lead": "Olivet si zachovalo venkovský charakter kolem řeky Loiret, jejích mlýnů a historických sídel, přestože je součástí aglomerace Orléans.",
    "support": "Mapa se otevře u Moulin des Béchets na řece Loiret; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Olivet na mapě",
    "storyTitle": "Mlýny a život u řeky",
    "story": "Olivet se rozkládá jižně od Orléans podél řeky Loiret, která je krátkým vodním ramenem napájeným podzemním propojením s Loirou. Dříve se obec nazývala Saint-Martin-sur-Loiret a její život určovaly mlýny, vinice a ovocné sady. Na březích se zachovaly staré vodní mlýny, například Moulin des Béchets, jehož počátky se kladou do 15. století. Proud řeky poháněl mletí obilí a drobné hospodářství, zatímco okolní sídla a zámky připomínají proměnu krajiny v rezidenční místo. V 19. století se břehy Loiret staly oblíbeným cílem výletů, loděk a letních podniků. Dnes tudy vedou pěší stezky kolem vody, parků a historických mlýnů. Olivet si i při růstu metropolitního zázemí uchovává klidný charakter říčního města.",
    "factLabel": "Věděli jste?",
    "fact": "Moulin des Béchets byl v 16. století v majetku řeholnic z kláštera La Madeleine v Orléans.",
    "imageAlt": "Moulin des Béchets na břehu řeky Loiret v Olivetu",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Olivet – Mühlen am Loiret und die Landschaft südlich von Orléans | Europe Explorer",
    "description": "Entdecken Sie historische Mühlen, Uferwege und die ruhige Landschaft von Olivet bei Orléans.",
    "kicker": "Stadt am Ufer des Loiret",
    "lead": "Olivet bewahrt rund um den Fluss Loiret, seine Mühlen und historischen Anwesen einen ländlichen Charakter – trotz der Nähe zu Orléans.",
    "support": "Die Karte öffnet sich an der Moulin des Béchets am Loiret; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Olivet auf der Karte entdecken",
    "storyTitle": "Mühlen und Leben am Fluss",
    "story": "Olivet liegt südlich von Orléans am Fluss Loiret, einem kurzen Gewässer, das über ein unterirdisches System mit der Loire verbunden ist. Früher hieß der Ort Saint-Martin-sur-Loiret; Mühlen, Weinberge und Obstgärten prägten lange seinen Alltag. Am Ufer stehen historische Wassermühlen, darunter die Moulin des Béchets, deren Ursprünge vermutlich ins 15. Jahrhundert reichen. Die Strömung trieb Getreidemühlen und kleine Gewerbe an, während Herrenhäuser und Schlösser den Wandel der Landschaft zum Wohn- und Erholungsort zeigen. Im 19. Jahrhundert wurden die Ufer des Loiret zu beliebten Ausflugszielen mit Booten und Sommerlokalen. Heute führen Spazierwege an Wasser, Parks und alten Mühlen vorbei. Trotz des Wachstums der Metropole Orléans bewahrt Olivet den ruhigen Charakter einer Flussstadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Moulin des Béchets gehörte im 16. Jahrhundert den Nonnen des Klosters La Madeleine in Orléans.",
    "imageAlt": "Die Moulin des Béchets am Ufer des Loiret in Olivet",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Olivet – Loiret river mills and the landscape south of Orléans | Europe Explorer",
    "description": "Discover historic watermills, riverside paths and the peaceful landscape of Olivet near Orléans.",
    "kicker": "A town beside the Loiret",
    "lead": "Olivet retains a rural character around the Loiret, its old mills and historic estates, even as part of the Orléans metropolitan area.",
    "support": "The map opens at the Moulin des Béchets on the Loiret; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Olivet on the map",
    "storyTitle": "Mills and life beside the river",
    "story": "Olivet lies south of Orléans along the Loiret, a short river fed by an underground connection with the Loire. Once known as Saint-Martin-sur-Loiret, the town grew around mills, vineyards and orchards. Historic watermills remain along the banks, including the Moulin des Béchets, whose origins are thought to reach back to the fifteenth century. The river powered grain milling and small local trades, while nearby manor houses and châteaux reflect the landscape’s gradual shift towards a place of residence and leisure. During the nineteenth century, the Loiret became a popular setting for boating and riverside cafés. Today, paths follow the water past parks, old mills and leafy properties. Even as the Orléans metropolitan area has expanded, Olivet retains the calm character of a riverside town.",
    "factLabel": "Did you know?",
    "fact": "In the sixteenth century, the Moulin des Béchets belonged to the nuns of Orléans’s La Madeleine monastery.",
    "imageAlt": "The Moulin des Béchets beside the Loiret river in Olivet",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Olivet – molinos del Loiret y paisajes al sur de Orléans | Europe Explorer",
    "description": "Descubre molinos históricos, senderos junto al río y el paisaje tranquilo de Olivet, cerca de Orléans.",
    "kicker": "Una ciudad junto al Loiret",
    "lead": "Olivet conserva un ambiente rural alrededor del Loiret, sus antiguos molinos y fincas históricas, aunque forma parte del área metropolitana de Orléans.",
    "support": "El mapa se abre junto al Moulin des Béchets, a orillas del Loiret; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Olivet en el mapa",
    "storyTitle": "Molinos y vida junto al río",
    "story": "Olivet se encuentra al sur de Orléans, junto al río Loiret, un curso corto alimentado por una conexión subterránea con el Loira. Antiguamente llamada Saint-Martin-sur-Loiret, la localidad creció alrededor de molinos, viñedos y huertos. A lo largo de las orillas se conservan antiguos molinos de agua, entre ellos el Moulin des Béchets, cuyos orígenes se remontan probablemente al siglo XV. La corriente impulsaba la molienda de grano y pequeños oficios, mientras que las casas señoriales y los castillos cercanos reflejan la transformación del paisaje en lugar residencial y de descanso. En el siglo XIX, las riberas del Loiret se convirtieron en un destino popular para paseos en barca y cafés de verano. Hoy los senderos siguen el agua entre parques y molinos históricos.",
    "factLabel": "¿Sabías que…?",
    "fact": "En el siglo XVI, el Moulin des Béchets pertenecía a las religiosas del monasterio de La Madeleine de Orléans.",
    "imageAlt": "El Moulin des Béchets junto al río Loiret en Olivet",
    "back": "Volver a Centro-Valle del Loira"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Olivet – moulins du Loiret et paysages au sud d’Orléans | Europe Explorer",
    "description": "Découvrez les moulins historiques, les chemins de berge et le paysage paisible d’Olivet, près d’Orléans.",
    "kicker": "Une ville au bord du Loiret",
    "lead": "Olivet conserve un esprit de campagne autour du Loiret, de ses moulins et de ses demeures anciennes, malgré son intégration à l’agglomération d’Orléans.",
    "support": "La carte s’ouvre près du moulin des Béchets, au bord du Loiret ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Olivet sur la carte",
    "storyTitle": "Moulins et vie au bord de l’eau",
    "story": "Olivet se trouve au sud d’Orléans, le long du Loiret, une courte rivière alimentée par une résurgence souterraine de la Loire. Autrefois appelée Saint-Martin-sur-Loiret, la commune a longtemps vécu au rythme des moulins, des vignes et des vergers. Plusieurs moulins à eau anciens subsistent sur les berges, dont le moulin des Béchets, dont les origines remonteraient au XVe siècle. Le courant faisait tourner les meules et soutenait de petites activités locales, tandis que les demeures et châteaux voisins témoignent de la transformation du paysage en lieu de résidence et de villégiature. Au XIXe siècle, les rives du Loiret devinrent un espace de promenade, de canotage et de cafés d’été. Aujourd’hui, des sentiers suivent la rivière entre parcs, moulins et propriétés arborées.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Au XVIe siècle, le moulin des Béchets appartenait aux religieuses du monastère de la Madeleine d’Orléans.",
    "imageAlt": "Le moulin des Béchets sur les rives du Loiret à Olivet",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Olivet – mulini sul Loiret e paesaggi a sud di Orléans | Europe Explorer",
    "description": "Scopri antichi mulini, sentieri lungo il fiume e il paesaggio tranquillo di Olivet, vicino a Orléans.",
    "kicker": "Una città sulle rive del Loiret",
    "lead": "Olivet conserva un carattere rurale attorno al Loiret, ai suoi mulini e alle dimore storiche, pur facendo parte dell’area metropolitana di Orléans.",
    "support": "La mappa si apre presso il Moulin des Béchets sul Loiret; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Olivet sulla mappa",
    "storyTitle": "Mulini e vita lungo il fiume",
    "story": "Olivet si trova a sud di Orléans, lungo il Loiret, un breve corso d’acqua alimentato da una connessione sotterranea con la Loira. Un tempo chiamata Saint-Martin-sur-Loiret, la località è cresciuta attorno a mulini, vigneti e frutteti. Lungo le rive restano antichi mulini ad acqua, tra cui il Moulin des Béchets, le cui origini risalirebbero al XV secolo. La corrente alimentava la macinazione dei cereali e piccole attività locali, mentre dimore signorili e castelli vicini raccontano la trasformazione del paesaggio in luogo residenziale e di villeggiatura. Nell’Ottocento le rive del Loiret divennero una meta apprezzata per gite in barca e caffè estivi. Oggi i sentieri seguono il fiume tra parchi, vecchi mulini e giardini alberati.",
    "factLabel": "Lo sapevi?",
    "fact": "Nel XVI secolo il Moulin des Béchets apparteneva alle religiose del monastero di La Madeleine a Orléans.",
    "imageAlt": "Il Moulin des Béchets sulle rive del Loiret a Olivet",
    "back": "Torna al Centro-Valle della Loira"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Olivet – molens aan de Loiret en het landschap ten zuiden van Orléans | Europe Explorer",
    "description": "Ontdek historische watermolens, wandelpaden langs de rivier en het rustige landschap van Olivet bij Orléans.",
    "kicker": "Een stad aan de Loiret",
    "lead": "Olivet bewaart een landelijk karakter rond de Loiret, de oude molens en historische landhuizen, ondanks de groei van de agglomeratie Orléans.",
    "support": "De kaart opent bij de Moulin des Béchets aan de Loiret; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Olivet op de kaart",
    "storyTitle": "Molens en leven aan de rivier",
    "story": "Olivet ligt ten zuiden van Orléans langs de Loiret, een korte rivier die via een ondergrondse verbinding door de Loire wordt gevoed. De plaats heette vroeger Saint-Martin-sur-Loiret en leefde lange tijd van molens, wijngaarden en boomgaarden. Langs de oevers staan nog historische watermolens, waaronder de Moulin des Béchets, waarvan de oorsprong waarschijnlijk teruggaat tot de vijftiende eeuw. De stroming dreef graanmolens en kleine ambachten aan; landhuizen en kastelen in de omgeving laten zien hoe het landschap ook een woon- en recreatiegebied werd. In de negentiende eeuw waren de oevers van de Loiret geliefd voor boottochtjes en zomerterrassen. Tegenwoordig lopen wandelpaden langs het water, parken en oude molens.",
    "factLabel": "Wist je dat?",
    "fact": "In de zestiende eeuw was de Moulin des Béchets eigendom van de nonnen van het klooster La Madeleine in Orléans.",
    "imageAlt": "De Moulin des Béchets aan de oever van de Loiret in Olivet",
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
