import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/les-sables-d-olonne'
const DESTINATION_ID='fr-les-sables-d-olonne'
const CENTER={"lat":"46.493843","lon":"-1.794312","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/b/b7/Les_Sables_d%27Olonne-Tour_d%27Arundel.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Les_Sables_d%27Olonne-Tour_d%27Arundel.jpg","author":"Wattewyl","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/","width":2400,"height":3200}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Les Sables-d'Olonne","Les Sables-d'Olonne, France","Les Sables-d'Olonne, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Les Sables-d'Olonne – Přístav, pláž a závod kolem světa | Europe Explorer",
    "description": "Les Sables-d'Olonne spojuje atlantickou pláž, historický přístav, promenádu Remblai a námořní tradici závodu Vendée Globe.",
    "kicker": "Přístav, pláž a závod kolem světa",
    "lead": "Les Sables-d'Olonne spojuje atlantickou pláž, historický přístav, promenádu Remblai a námořní tradici závodu Vendée Globe.",
    "support": "Mapa se otevře u hlavní historické dominanty; další místa vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat město na mapě",
    "storyTitle": "Historie a charakter města",
    "factLabel": "Věděli jste?",
    "fact": "Tour d'Arundel chrání vstup do přístavu přes šest století a původně byla součástí opevnění Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel u vstupu do přístavu Les Sables-d'Olonne",
    "back": "Zpět do regionu",
    "story": "Les Sables-d'Olonne vyrůstalo z rybářských a námořnických čtvrtí na pobřeží Atlantiku. Historický přístav, dlouhá písečná Grande Plage a promenáda Remblai utvářely město jako přímořské letovisko už od 19. století. Remblai vznikal postupně jako ochrana proti moři a navátému písku, později se proměnil v oblíbenou pobřežní promenádu lemovanou vilami a kavárnami. U vstupu do přístavu stojí Tour d'Arundel, věž hradu Saint-Clair z 15. století, která se později změnila v maják. Město je dnes neoddělitelně spojeno se závodem Vendée Globe, jehož start přitahuje jachtaře z celého světa. Námořní tradici doplňují mokřady Olonne a divoké pobřeží. Přístav a pláž tak zůstávají součástí každodenního života."
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Les Sables-d'Olonne – Hafen, Strand und Weltumsegelung | Europe Explorer",
    "description": "Les Sables-d'Olonne verbindet Atlantikstrand, historischen Hafen, die Promenade Remblai und die Seefahrertradition der Vendée Globe.",
    "kicker": "Hafen, Strand und Weltumsegelung",
    "lead": "Les Sables-d'Olonne verbindet Atlantikstrand, historischen Hafen, die Promenade Remblai und die Seefahrertradition der Vendée Globe.",
    "support": "Die Karte öffnet sich an der wichtigsten historischen Sehenswürdigkeit; weitere Orte wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Stadt auf der Karte entdecken",
    "storyTitle": "Geschichte und Charakter der Stadt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Tour d’Arundel bewacht seit mehr als sechs Jahrhunderten die Hafeneinfahrt und gehörte einst zum Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel an der Hafeneinfahrt von Les Sables-d'Olonne",
    "back": "Zurück zur Region",
    "story": "Les Sables-d’Olonne entwickelte sich aus Fischer- und Seefahrervierteln an der Atlantikküste. Der historische Hafen, der lange Sandstrand Grande Plage und die Promenade Remblai prägten die Stadt seit dem 19. Jahrhundert als Seebad. Der Remblai entstand zunächst als Schutz vor Meer und Flugsand und wurde später zu einer beliebten Uferpromenade mit Villen und Cafés. An der Hafeneinfahrt steht der Tour d’Arundel, ein Turm des Château Saint-Clair aus dem 15. Jahrhundert, der später zum Leuchtturm wurde. Heute ist die Stadt eng mit der Vendée Globe verbunden, deren Start Segelbegeisterte aus aller Welt anzieht. Die Sümpfe von Olonne und die wilde Küste ergänzen die maritime Geschichte um eine natürliche Seite."
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Les Sables-d'Olonne – Harbour, beach and a race around the world | Europe Explorer",
    "description": "Les Sables-d'Olonne combines an Atlantic beach, a historic harbour, the Remblai promenade and the seafaring tradition of the Vendée Globe.",
    "kicker": "Harbour, beach and a race around the world",
    "lead": "Les Sables-d'Olonne combines an Atlantic beach, a historic harbour, the Remblai promenade and the seafaring tradition of the Vendée Globe.",
    "support": "The map opens at the principal historic landmark; further places are selected by Europe Explorer’s geographic network.",
    "cta": "Explore the city on the map",
    "storyTitle": "The story of the town",
    "factLabel": "Did you know?",
    "fact": "The Tour d’Arundel has guarded the harbour entrance for more than six centuries as part of Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel at the harbour entrance in Les Sables-d'Olonne",
    "back": "Back to the region",
    "story": "Les Sables-d’Olonne grew from fishing and seafaring quarters along the Atlantic. Its historic harbour, the long sandy Grande Plage and the Remblai promenade shaped the town as a seaside resort from the nineteenth century onwards. The Remblai was first developed to protect the settlement from the sea and drifting sand, then became a waterfront promenade lined with villas and cafés. At the harbour entrance stands the Tour d’Arundel, a fifteenth-century tower of Château Saint-Clair later converted into a lighthouse. The town is now inseparable from the Vendée Globe, the solo round-the-world yacht race whose start draws sailors and visitors from across the globe. The marshes of Olonne and wilder stretches of coast add a natural dimension to its maritime identity."
  },
  "es": {
    "locale": "es_ES",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Les Sables-d'Olonne – Puerto, playa y una vuelta al mundo | Europe Explorer",
    "description": "Les Sables-d'Olonne combina una playa atlántica, un puerto histórico, el paseo Remblai y la tradición marinera de la Vendée Globe.",
    "kicker": "Puerto, playa y una vuelta al mundo",
    "lead": "Les Sables-d'Olonne combina una playa atlántica, un puerto histórico, el paseo Remblai y la tradición marinera de la Vendée Globe.",
    "support": "El mapa se abre junto al principal monumento histórico; los demás lugares proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar la ciudad en el mapa",
    "storyTitle": "Historia y carácter de la ciudad",
    "factLabel": "¿Sabías que…?",
    "fact": "La Tour d’Arundel vigila la entrada del puerto desde hace más de seis siglos y formó parte del Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel en la entrada del puerto de Les Sables-d'Olonne",
    "back": "Volver a la región",
    "story": "Les Sables-d’Olonne nació de barrios de pescadores y marineros junto al Atlántico. Su puerto histórico, la larga playa Grande Plage y el paseo marítimo Remblai dieron forma a la ciudad como destino balneario desde el siglo XIX. El Remblai se construyó primero para proteger la localidad del mar y de la arena arrastrada por el viento; después se convirtió en un paseo bordeado de villas y cafés. Junto a la entrada del puerto se alza la Tour d’Arundel, una torre del siglo XV del Château Saint-Clair que más tarde se transformó en faro. Hoy la ciudad está ligada a la Vendée Globe, la vuelta al mundo en solitario cuya salida atrae a navegantes internacionales. Las marismas de Olonne y la costa salvaje completan su carácter marítimo."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Les Sables-d'Olonne – Port, plage et tour du monde à la voile | Europe Explorer",
    "description": "Les Sables-d'Olonne associe une plage atlantique, un port historique, la promenade du Remblai et l’esprit maritime du Vendée Globe.",
    "kicker": "Port, plage et tour du monde à la voile",
    "lead": "Les Sables-d'Olonne associe une plage atlantique, un port historique, la promenade du Remblai et l’esprit maritime du Vendée Globe.",
    "support": "La carte s’ouvre près du principal monument historique ; les autres lieux proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer la ville sur la carte",
    "storyTitle": "Histoire et caractère de la ville",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour d’Arundel veille sur l’entrée du port depuis plus de six siècles et appartenait au château Saint-Clair.",
    "imageAlt": "Tour d’Arundel à l’entrée du port des Sables-d'Olonne",
    "back": "Retour à la région",
    "story": "Les Sables-d’Olonne s’est développée à partir de quartiers de pêcheurs et de marins tournés vers l’Atlantique. Son port historique, la longue Grande Plage et la promenade du Remblai ont façonné la station balnéaire dès le XIXe siècle. Le Remblai fut d’abord aménagé pour protéger la ville des assauts de la mer et de l’ensablement, avant de devenir une promenade bordée de villas et de cafés. À l’entrée du port, la tour d’Arundel domine le chenal : ancien élément du château Saint-Clair, cette construction du XVe siècle fut ensuite transformée en phare. La ville est aujourd’hui indissociable du Vendée Globe, course autour du monde en solitaire dont le départ attire navigateurs et visiteurs. Les marais d’Olonne et les côtes sauvages rappellent la richesse naturelle du territoire."
  },
  "it": {
    "locale": "it_IT",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Les Sables-d'Olonne – Porto, spiaggia e giro del mondo a vela | Europe Explorer",
    "description": "Les Sables-d'Olonne unisce una spiaggia atlantica, un porto storico, la passeggiata del Remblai e la tradizione velica della Vendée Globe.",
    "kicker": "Porto, spiaggia e giro del mondo a vela",
    "lead": "Les Sables-d'Olonne unisce una spiaggia atlantica, un porto storico, la passeggiata del Remblai e la tradizione velica della Vendée Globe.",
    "support": "La mappa si apre presso il principale monumento storico; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora la città sulla mappa",
    "storyTitle": "Storia e carattere della città",
    "factLabel": "Lo sapevi?",
    "fact": "La Tour d’Arundel sorveglia l’ingresso del porto da oltre sei secoli e faceva parte dello Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel all’ingresso del porto di Les Sables-d'Olonne",
    "back": "Torna alla regione",
    "story": "Les Sables-d’Olonne nacque da quartieri di pescatori e marinai affacciati sull’Atlantico. Il porto storico, la lunga Grande Plage e la passeggiata del Remblai hanno definito la città come località balneare fin dal XIX secolo. Il Remblai fu realizzato inizialmente per proteggere l’abitato dal mare e dalla sabbia portata dal vento, poi divenne un lungomare fiancheggiato da ville e caffè. All’ingresso del porto si erge la Tour d’Arundel, torre del XV secolo dello Château Saint-Clair, trasformata in seguito in faro. Oggi la città è inseparabile dalla Vendée Globe, la regata in solitaria intorno al mondo che richiama velisti e visitatori. Le paludi di Olonne e i tratti di costa selvaggia completano la sua identità marittima."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Les Sables-d'Olonne – Haven, strand en een zeilrace rond de wereld | Europe Explorer",
    "description": "Les Sables-d'Olonne combineert een Atlantisch strand, een historische haven, boulevard Remblai en de zeiltraditie van de Vendée Globe.",
    "kicker": "Haven, strand en een zeilrace rond de wereld",
    "lead": "Les Sables-d'Olonne combineert een Atlantisch strand, een historische haven, boulevard Remblai en de zeiltraditie van de Vendée Globe.",
    "support": "De kaart opent bij het belangrijkste historische herkenningspunt; andere plaatsen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek de stad op de kaart",
    "storyTitle": "De geschiedenis en het karakter van de stad",
    "factLabel": "Wist je dat?",
    "fact": "De Tour d’Arundel bewaakt al meer dan zes eeuwen de haveningang en maakte deel uit van Château Saint-Clair.",
    "imageAlt": "Tour d’Arundel bij de haveningang van Les Sables-d'Olonne",
    "back": "Terug naar de regio",
    "story": "Les Sables-d’Olonne groeide uit vissers- en zeemanswijken aan de Atlantische kust. De historische haven, het lange zandstrand Grande Plage en de boulevard Remblai maakten de stad vanaf de negentiende eeuw tot een badplaats. De Remblai werd eerst aangelegd om de stad tegen zee en stuivend zand te beschermen en veranderde later in een promenade met villa’s en cafés. Bij de ingang van de haven staat de Tour d’Arundel, een vijftiende-eeuwse toren van Château Saint-Clair die later als vuurtoren diende. Tegenwoordig is de stad onlosmakelijk verbonden met de Vendée Globe, de solozeilrace rond de wereld. De moerassen van Olonne en de ruigere kuststroken geven de maritieme identiteit ook een natuurlijke kant."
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
