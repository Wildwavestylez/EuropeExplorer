import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/saint-nazaire'
const DESTINATION_ID='fr-saint-nazaire'
const CENTER={"lat":"47.275419","lon":"-2.204659","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Saint-Nazaire_submarine_base.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Saint-Nazaire_submarine_base.jpg","author":"KenSwe72","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":4080,"height":3072}
const REGION_PATH='/places/france/pays-de-la-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Nazaire","Saint Nazaire","Saint-Nazaire, France","Saint-Nazaire, Loire-Atlantique","Saint-Nazaire, Pays de la Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Pays de la Loire",
    "country": "Francie",
    "title": "Saint-Nazaire – přístav, loděnice a ponorková základna | Europe Explorer",
    "description": "Poznejte transatlantický přístav, loděnice v Penhoëtu a proměněnou ponorkovou základnu.",
    "kicker": "Město Atlantiku a lodí",
    "lead": "Saint-Nazaire vypráví příběh zaoceánských lodí, průmyslového přístavu a poválečné obnovy na pobřeží Atlantiku.",
    "support": "Mapa se otevře u bývalé ponorkové základny a kulturního areálu Ville-Port; další body vycházejí z aktuální geografické sítě Europe Exploreru.",
    "cta": "Prozkoumat Saint-Nazaire na mapě",
    "storyTitle": "Přístav, loděnice a proměna města",
    "story": "Saint-Nazaire vyrostlo z malé námořnické obce v přístav, který změnil celé ústí Loiry. Roku 1838 bylo určeno jako předpřístav Nantes, v roce 1856 získalo první uzavřený přístavní bazén a od šedesátých let 19. století se stalo důležitým bodem transatlantických linek i stavby zaoceánských lodí. Loděnice v Penhoëtu daly vzniknout slavným parníkům a dodnes určují průmyslový charakter města. Druhá světová válka přinesla výstavbu mohutné ponorkové základny a ničivé bombardování; po válce bylo zničeno přibližně 85 procent města. Základna zůstala stát, ale postupně se proměnila v kulturní centrum s muzeem Escal’Atlantic a veřejnými prostory. Saint-Nazaire tak čte svou historii mezi přístavem, loděnicemi a obnovou města.",
    "factLabel": "Věděli jste?",
    "fact": "Saint-Nazaire a okolní kapsa odporu byly osvobozeny až 11. května 1945.",
    "imageAlt": "Bývalá ponorková základna v Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Pays de la Loire",
    "country": "Frankreich",
    "title": "Saint-Nazaire – Hafen, Werften und U-Boot-Bunker | Europe Explorer",
    "description": "Entdecken Sie den Transatlantikhafen, die Werften von Penhoët und den umgenutzten U-Boot-Bunker.",
    "kicker": "Stadt des Atlantiks und der Schiffe",
    "lead": "Saint-Nazaire erzählt von Ozeandampfern, industrieller Hafenarbeit und dem Wiederaufbau an der Atlantikküste.",
    "support": "Die Karte öffnet sich am ehemaligen U-Boot-Bunker und dem Kulturquartier Ville-Port; weitere Punkte folgen dem aktuellen geografischen Netzwerk von Europe Explorer.",
    "cta": "Saint-Nazaire auf der Karte entdecken",
    "storyTitle": "Hafen, Werften und Stadtwandel",
    "story": "Saint-Nazaire entwickelte sich aus einem kleinen Fischerdorf zu einem Hafen, der die gesamte Loire-Mündung veränderte. 1838 wurde der Ort zum Vorhafen von Nantes bestimmt; 1856 entstand das erste geschlossene Hafenbecken. Ab den 1860er Jahren wurde Saint-Nazaire zu einem wichtigen Ausgangspunkt transatlantischer Linien und des Passagierschiffbaus. Die Werften von Penhoët bauten berühmte Ozeandampfer und prägen bis heute die industrielle Identität der Stadt. Im Zweiten Weltkrieg entstand hier ein gewaltiger U-Boot-Bunker; alliierte Bombardierungen zerstörten große Teile der Stadt. Nach Kriegsende lagen rund 85 Prozent von Saint-Nazaire in Trümmern. Der Bunker blieb erhalten und wurde schrittweise zu einem Kulturort mit Escal’Atlantic und öffentlichen Räumen umgestaltet.",
    "factLabel": "Schon gewusst?",
    "fact": "Saint-Nazaire und die umliegende Widerstandstasche wurden erst am 11. Mai 1945 befreit.",
    "imageAlt": "Ehemaliger U-Boot-Bunker in Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Saint-Nazaire – harbour, shipyards and submarine base | Europe Explorer",
    "description": "Discover the transatlantic port, the Penhoët shipyards and the transformed submarine base.",
    "kicker": "A city of the Atlantic and ships",
    "lead": "Saint-Nazaire tells a story of ocean liners, industrial harbour work and post-war renewal on the Atlantic coast.",
    "support": "The map opens at the former submarine base and Ville-Port cultural quarter; nearby points follow Europe Explorer’s current geographic network.",
    "cta": "Explore Saint-Nazaire on the map",
    "storyTitle": "Harbour, shipyards and urban change",
    "story": "Saint-Nazaire grew from a small seafaring settlement into a port that reshaped the mouth of the Loire. In 1838 it was designated as Nantes’s outer harbour, and the first wet dock was completed in 1856. From the 1860s, the town became a major Atlantic passenger port and a centre for building ocean liners. The Penhoët shipyards produced celebrated vessels and remain central to the city’s industrial identity. During the Second World War, German forces built a vast submarine base here, while Allied bombing devastated the surrounding town. By the end of the war, about 85 per cent of Saint-Nazaire had been destroyed. The concrete base survived and was gradually integrated into the waterfront as a cultural venue, including the Escal’Atlantic museum.",
    "factLabel": "Did you know?",
    "fact": "The Saint-Nazaire pocket was not liberated until 11 May 1945.",
    "imageAlt": "The former submarine base in Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Saint-Nazaire – puerto, astilleros y base de submarinos | Europe Explorer",
    "description": "Descubre el puerto transatlántico, los astilleros de Penhoët y la antigua base de submarinos transformada.",
    "kicker": "Una ciudad del Atlántico y los barcos",
    "lead": "Saint-Nazaire cuenta la historia de los grandes transatlánticos, el puerto industrial y la reconstrucción tras la guerra.",
    "support": "El mapa se abre junto a la antigua base de submarinos y el barrio cultural Ville-Port; los demás puntos siguen la red geográfica actual de Europe Explorer.",
    "cta": "Explorar Saint-Nazaire en el mapa",
    "storyTitle": "Puerto, astilleros y transformación urbana",
    "story": "Saint-Nazaire pasó de ser una pequeña localidad marinera a convertirse en un puerto que transformó la desembocadura del Loira. En 1838 fue designada antepuerto de Nantes y en 1856 se terminó su primer dique húmedo. Desde la década de 1860 se convirtió en un punto clave de las rutas transatlánticas y de la construcción de grandes transatlánticos. Los astilleros de Penhoët construyeron barcos célebres y siguen definiendo la identidad industrial de la ciudad. Durante la Segunda Guerra Mundial se levantó aquí una enorme base de submarinos y los bombardeos aliados devastaron la ciudad. Al terminar la guerra, el 85 % de la ciudad estaba destruido. La base de hormigón permaneció en pie y se integró poco a poco en el frente portuario como espacio cultural, con el museo Escal’Atlantic.",
    "factLabel": "¿Sabías que…?",
    "fact": "La bolsa de Saint-Nazaire no fue liberada hasta el 11 de mayo de 1945.",
    "imageAlt": "La antigua base de submarinos de Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Pays de la Loire",
    "country": "France",
    "title": "Saint-Nazaire – port, chantiers navals et base sous-marine | Europe Explorer",
    "description": "Découvrez le port transatlantique, les chantiers de Penhoët et l’ancienne base sous-marine reconvertie.",
    "kicker": "Une ville de l’Atlantique et des navires",
    "lead": "Saint-Nazaire raconte l’histoire des paquebots, du port industriel et de la reconstruction sur la côte atlantique.",
    "support": "La carte s’ouvre près de l’ancienne base sous-marine et du quartier culturel Ville-Port ; les autres points suivent le réseau géographique actuel d’Europe Explorer.",
    "cta": "Explorer Saint-Nazaire sur la carte",
    "storyTitle": "Port, chantiers et métamorphose urbaine",
    "story": "Saint-Nazaire est passée d’un petit bourg de marins à un port qui a transformé l’estuaire de la Loire. En 1838, la ville devient l’avant-port de Nantes ; le premier bassin à flot est achevé en 1856. À partir des années 1860, elle s’impose comme port transatlantique et centre de construction des grands paquebots. Les chantiers de Penhoët donnent naissance à des navires célèbres et restent au cœur de son identité industrielle. Pendant la Seconde Guerre mondiale, une immense base sous-marine est construite ici et les bombardements alliés ravagent la ville. À la fin du conflit, environ 85 % de Saint-Nazaire est détruit. La base de béton demeure, puis s’intègre peu à peu au paysage urbain comme lieu culturel, avec le musée Escal’Atlantic.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La poche de Saint-Nazaire ne fut libérée que le 11 mai 1945.",
    "imageAlt": "L’ancienne base sous-marine de Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Pays de la Loire",
    "country": "Francia",
    "title": "Saint-Nazaire – porto, cantieri navali e base sottomarina | Europe Explorer",
    "description": "Scopri il porto transatlantico, i cantieri di Penhoët e l’ex base sottomarina trasformata.",
    "kicker": "Una città dell’Atlantico e delle navi",
    "lead": "Saint-Nazaire racconta la storia dei transatlantici, del porto industriale e della ricostruzione sulla costa atlantica.",
    "support": "La mappa si apre presso l’ex base sottomarina e il quartiere culturale Ville-Port; gli altri punti seguono l’attuale rete geografica di Europe Explorer.",
    "cta": "Esplora Saint-Nazaire sulla mappa",
    "storyTitle": "Porto, cantieri e trasformazione urbana",
    "story": "Saint-Nazaire passò da piccolo borgo di marinai a porto capace di trasformare l’estuario della Loira. Nel 1838 fu designata come avamporto di Nantes e nel 1856 venne completato il primo bacino galleggiante. Dagli anni Sessanta dell’Ottocento divenne un importante scalo transatlantico e un centro per la costruzione dei grandi transatlantici. I cantieri di Penhoët realizzarono navi celebri e ancora oggi definiscono l’identità industriale della città. Durante la Seconda guerra mondiale fu costruita qui una gigantesca base per sommergibili e i bombardamenti alleati devastarono la città. Alla fine del conflitto circa l’85% di Saint-Nazaire era distrutto. La base di cemento rimase in piedi e fu gradualmente trasformata in uno spazio culturale con il museo Escal’Atlantic.",
    "factLabel": "Lo sapevi?",
    "fact": "La sacca di Saint-Nazaire fu liberata soltanto l’11 maggio 1945.",
    "imageAlt": "L’ex base sottomarina di Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Pays de la Loire",
    "country": "Frankrijk",
    "title": "Saint-Nazaire – haven, scheepswerven en onderzeebootbasis | Europe Explorer",
    "description": "Ontdek de trans-Atlantische haven, de scheepswerven van Penhoët en de herbestemde onderzeebootbasis.",
    "kicker": "Stad van de Atlantische Oceaan en schepen",
    "lead": "Saint-Nazaire vertelt het verhaal van oceaanstomers, havenindustrie en de wederopbouw aan de Atlantische kust.",
    "support": "De kaart opent bij de voormalige onderzeebootbasis en de culturele wijk Ville-Port; andere punten volgen het huidige geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Saint-Nazaire op de kaart",
    "storyTitle": "Haven, scheepswerven en stadsverandering",
    "story": "Saint-Nazaire groeide van een klein vissers- en zeemansdorp uit tot een haven die de monding van de Loire veranderde. In 1838 werd het aangewezen als voorhaven van Nantes; in 1856 kwam het eerste natte dok gereed. Vanaf de jaren 1860 werd de stad een belangrijk vertrekpunt voor trans-Atlantische lijnen en de bouw van oceaanstomers. De scheepswerven van Penhoët bouwden beroemde passagiersschepen en bepalen nog altijd het industriële karakter van de stad. Tijdens de Tweede Wereldoorlog verrees hier een enorme onderzeebootbasis en verwoestten geallieerde bombardementen een groot deel van Saint-Nazaire. Aan het einde van de oorlog was ongeveer 85 procent verwoest. De betonnen basis bleef staan en werd later een culturele plek met onder meer het museum Escal’Atlantic.",
    "factLabel": "Wist je dat?",
    "fact": "De pocket van Saint-Nazaire werd pas op 11 mei 1945 bevrijd.",
    "imageAlt": "De voormalige onderzeebootbasis in Saint-Nazaire",
    "back": "Retour à Pays de la Loire"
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
