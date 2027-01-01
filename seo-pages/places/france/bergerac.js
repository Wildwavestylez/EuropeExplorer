import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/bergerac"
const DESTINATION_ID="fr-bergerac"
const CENTER={"lat":"44.85052","lon":"0.48291","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Bergerac_-_Place_de_la_Myrpe.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Bergerac_-_Place_de_la_Myrpe.jpg","author":"Benjamin Smith","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":6256,"height":4174}
const REGION_PATH="/places/france/nouvelle-aquitaine"
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Bergerac","Bergerac, France","Bergerac, Dordogne","Bergerac, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Bergerac – starý přístav, víno a příběh Dordogne | Europe Explorer",
    "description": "Poznejte Bergerac, historické město na Dordogne, jeho hrázděné domy, starý most a dědictví obchodu s vínem.",
    "kicker": "Město, které otevřela řeka",
    "lead": "Bergerac vyrostl díky Dordogne: řeka spojovala zdejší vinice s Atlantikem a proměnila město v důležitý obchodní přístav.",
    "support": "Mapa vás zavede na Place de la Myrpe do historického centra Bergeracu; okolní místa vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Bergerac na mapě",
    "storyTitle": "Dordogne jako obchodní cesta",
    "factLabel": "Věděli jste?",
    "fact": "Most přes Dordogne je v Bergeracu doložen od roku 1209; dnešní kamenný a cihlový most vznikl po povodni v letech 1822–1825.",
    "imageAlt": "Place de la Myrpe v Bergeracu, historické náměstí s domy s hrázděnými patry",
    "back": "Zpět do Nové Akvitánie",
    "story": "Bergerac vyrostl na břehu Dordogne a jeho osudy po staletí určovala řeka. Ta spojovala vnitrozemí s Atlantikem a umožnila městu vyvážet víno z okolních vinic do vzdálených přístavů. Obchodní kontakty vedly nejen do Anglie, ale také do Nizozemska a dalších částí severní Evropy. Staré centrum dodnes připomíná tuto dobu domy s hrázděnými patry, úzkými ulicemi a náměstími, která se otevírají směrem k řece. Na Place de la Myrpe stojí výrazné historické domy a socha Cyrana, postavy, kterou městu proslavil Edmond Rostand. Nedaleko leží starý přístav a most přes Dordogne. Původní most je doložen od roku 1209; povodeň v roce 1783 jej strhla a dnešní kamenná a cihlová stavba vznikla v letech 1822 až 1825."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Bergerac – alter Hafen, Wein und die Geschichte der Dordogne | Europe Explorer",
    "description": "Entdecken Sie Bergerac an der Dordogne mit Fachwerkhäusern, alter Brücke und dem Erbe des Weinhandels.",
    "kicker": "Eine Stadt, die der Fluss öffnete",
    "lead": "Bergerac verdankte seinen Aufstieg der Dordogne: Der Fluss verband die Weinberge mit dem Atlantik und machte die Stadt zu einem Handelsplatz.",
    "support": "Die Karte führt zur Place de la Myrpe in der Altstadt von Bergerac; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Bergerac auf der Karte entdecken",
    "storyTitle": "Die Dordogne als Handelsweg",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Brücke in Bergerac ist seit 1209 belegt; die heutige Stein- und Ziegelbrücke entstand nach dem Hochwasser zwischen 1822 und 1825.",
    "imageAlt": "Place de la Myrpe in Bergerac mit historischen Fachwerkhäusern",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Bergerac entstand am Ufer der Dordogne, und der Fluss prägte über Jahrhunderte das Leben der Stadt. Er verband das Hinterland mit dem Atlantik und ermöglichte den Weinexport aus den umliegenden Anbaugebieten in weit entfernte Häfen. Handelsbeziehungen reichten nach England, in die Niederlande und in weitere Teile Nordeuropas. Die Altstadt erinnert mit Fachwerkhäusern, engen Gassen und Plätzen zum Fluss hin noch heute an diese Zeit. Auf der Place de la Myrpe stehen markante historische Häuser und eine Statue des Cyrano, dessen Verbindung zur Stadt Edmond Rostand bekannt machte. In der Nähe liegen der alte Hafen und die Brücke über die Dordogne. Der Fluss und seine Ufer bilden bis heute den natürlichen Rahmen des Stadtlebens."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bergerac – an old river port shaped by wine and trade | Europe Explorer",
    "description": "Discover Bergerac on the Dordogne, with its timber-framed streets, historic bridge and long wine-trading heritage.",
    "kicker": "A town opened to the world by its river",
    "lead": "Bergerac grew through the Dordogne, which connected local vineyards with the Atlantic and made the town an important trading port.",
    "support": "The map opens at Place de la Myrpe in Bergerac’s historic centre; nearby places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore Bergerac on the map",
    "storyTitle": "The Dordogne as a trading route",
    "factLabel": "Did you know?",
    "fact": "A bridge at Bergerac is recorded from 1209; the present stone-and-brick crossing was built after the 1783 flood, between 1822 and 1825.",
    "imageAlt": "Place de la Myrpe in Bergerac, a historic square with timber-framed houses",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Bergerac grew on the banks of the Dordogne, and for centuries the river shaped the town’s fortunes. It linked the inland vineyards with the Atlantic, allowing local wine to travel to distant ports. Trading connections reached England, the Netherlands and other parts of northern Europe. The old centre still reflects that mercantile past through timber-framed houses, narrow streets and small squares that open towards the water. Place de la Myrpe is one of its most evocative corners, with historic façades and a statue of Cyrano, the literary figure Edmond Rostand made part of the town’s identity. Nearby are the old river port and the bridge across the Dordogne. The river and its banks remain a defining part of everyday life in the town."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Bergerac – un antiguo puerto fluvial marcado por el vino y el comercio | Europe Explorer",
    "description": "Descubre Bergerac junto a la Dordoña, con sus casas de entramado de madera, su puente histórico y su pasado comercial.",
    "kicker": "Una ciudad abierta al mundo por su río",
    "lead": "Bergerac prosperó gracias a la Dordoña, que conectaba los viñedos locales con el Atlántico y convirtió la ciudad en un puerto comercial.",
    "support": "El mapa se abre en la Place de la Myrpe, en el centro histórico de Bergerac; la red geográfica de Europe Explorer selecciona los lugares cercanos.",
    "cta": "Explorar Bergerac en el mapa",
    "storyTitle": "La Dordoña como ruta comercial",
    "factLabel": "¿Sabías que…?",
    "fact": "En Bergerac se documenta un puente desde 1209; el actual, de piedra y ladrillo, se construyó entre 1822 y 1825 tras la crecida de 1783.",
    "imageAlt": "Place de la Myrpe en Bergerac, plaza histórica con casas de entramado de madera",
    "back": "Volver a Nueva Aquitania",
    "story": "Bergerac creció a orillas del río Dordoña, que durante siglos marcó el destino de la ciudad. El curso fluvial conectaba el interior con el Atlántico y permitía enviar los vinos de los viñedos cercanos a puertos lejanos. Las relaciones comerciales alcanzaban Inglaterra, los Países Bajos y otras regiones del norte de Europa. El casco antiguo conserva huellas de aquella prosperidad en sus casas con entramado de madera, calles estrechas y pequeñas plazas abiertas hacia el agua. La Place de la Myrpe es uno de sus rincones más característicos, con fachadas antiguas y una estatua de Cyrano, personaje literario que Edmond Rostand vinculó a la ciudad. Cerca se encuentran el viejo puerto fluvial y el puente sobre la Dordoña."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Bergerac – ancien port fluvial, vin et histoire de la Dordogne | Europe Explorer",
    "description": "Découvrez Bergerac au bord de la Dordogne, ses maisons à pans de bois, son pont historique et son passé de commerce du vin.",
    "kicker": "Une ville ouverte sur le monde par sa rivière",
    "lead": "Bergerac s’est développée grâce à la Dordogne, qui reliait les vignobles à l’Atlantique et fit de la ville un port de commerce.",
    "support": "La carte s’ouvre sur la place de la Myrpe, dans le centre ancien de Bergerac ; le réseau géographique d’Europe Explorer sélectionne les lieux proches.",
    "cta": "Explorer Bergerac sur la carte",
    "storyTitle": "La Dordogne, voie de commerce",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un pont est attesté à Bergerac dès 1209 ; l’ouvrage actuel en pierre et en brique a été construit de 1822 à 1825 après la crue de 1783.",
    "imageAlt": "Place de la Myrpe à Bergerac, place historique bordée de maisons à pans de bois",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Bergerac s’est développée sur les rives de la Dordogne, dont le cours a façonné le destin de la ville pendant des siècles. La rivière reliait l’intérieur des terres à l’Atlantique et permettait d’expédier les vins du vignoble voisin vers des ports lointains. Les échanges commerciaux s’étendaient à l’Angleterre, aux Pays-Bas et à d’autres régions du nord de l’Europe. Le centre ancien garde la trace de cette prospérité avec ses maisons à pans de bois, ses ruelles et ses petites places tournées vers l’eau. La place de la Myrpe en est l’un des lieux les plus évocateurs, avec ses façades anciennes et la statue de Cyrano, personnage littéraire qu’Edmond Rostand a associé à la ville. À proximité se trouvent le vieux port fluvial et le pont sur la Dordogne."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Bergerac – antico porto fluviale, vino e storia della Dordogna | Europe Explorer",
    "description": "Scopri Bergerac sulla Dordogna, tra case a graticcio, il ponte storico e il passato legato al commercio del vino.",
    "kicker": "Una città aperta al mondo dal suo fiume",
    "lead": "Bergerac crebbe grazie alla Dordogna, che collegava i vigneti locali all’Atlantico e trasformò la città in un porto commerciale.",
    "support": "La mappa si apre su Place de la Myrpe nel centro storico di Bergerac; la rete geografica di Europe Explorer seleziona i luoghi vicini.",
    "cta": "Esplora Bergerac sulla mappa",
    "storyTitle": "La Dordogna come via commerciale",
    "factLabel": "Lo sapevi?",
    "fact": "A Bergerac è documentato un ponte dal 1209; quello attuale, in pietra e mattoni, fu costruito tra il 1822 e il 1825 dopo la piena del 1783.",
    "imageAlt": "Place de la Myrpe a Bergerac, piazza storica con case a graticcio",
    "back": "Torna in Nuova Aquitania",
    "story": "Bergerac si sviluppò sulle rive della Dordogna, il cui corso ha segnato per secoli il destino della città. Il fiume collegava l’entroterra all’Atlantico e permetteva di spedire il vino dei vigneti vicini verso porti lontani. I rapporti commerciali raggiungevano l’Inghilterra, i Paesi Bassi e altre regioni dell’Europa settentrionale. Il centro storico conserva tracce di quella prosperità nelle case a graticcio, nelle stradine e nelle piccole piazze rivolte verso l’acqua. Place de la Myrpe è uno degli angoli più caratteristici, con facciate antiche e una statua di Cyrano, personaggio letterario che Edmond Rostand legò alla città. Poco distante si trovano il vecchio porto fluviale e il ponte sulla Dordogna."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Bergerac – oude rivierhaven, wijn en de geschiedenis van de Dordogne | Europe Explorer",
    "description": "Ontdek Bergerac aan de Dordogne, met vakwerkhuizen, de historische brug en het erfgoed van de wijnhandel.",
    "kicker": "Een stad die door de rivier met de wereld verbonden werd",
    "lead": "Bergerac groeide dankzij de Dordogne, die de wijngaarden met de Atlantische Oceaan verbond en de stad tot handelsplaats maakte.",
    "support": "De kaart opent bij Place de la Myrpe in het historische centrum van Bergerac; nabijgelegen plaatsen worden gekozen door het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Bergerac op de kaart",
    "storyTitle": "De Dordogne als handelsroute",
    "factLabel": "Wist je dat?",
    "fact": "Een brug bij Bergerac wordt al in 1209 vermeld; de huidige brug van steen en baksteen werd na de overstroming van 1783 tussen 1822 en 1825 gebouwd.",
    "imageAlt": "Place de la Myrpe in Bergerac, historisch plein met vakwerkhuizen",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Bergerac groeide aan de oevers van de Dordogne, en de rivier bepaalde eeuwenlang het lot van de stad. Via het water stonden de wijngaarden in het binnenland in verbinding met de Atlantische Oceaan, zodat lokale wijn naar verre havens kon worden vervoerd. De handelscontacten reikten tot Engeland, Nederland en andere delen van Noord-Europa. Het oude centrum herinnert met vakwerkhuizen, smalle straten en pleinen aan het water nog altijd aan die handelsgeschiedenis. Place de la Myrpe is een van de meest karakteristieke plekken, met historische gevels en een standbeeld van Cyrano, de literaire figuur die Edmond Rostand met de stad verbond. Vlakbij liggen de oude rivierhaven en de brug over de Dordogne."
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
