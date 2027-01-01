import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/saint-malo'
const DESTINATION_ID='fr-saint-malo'
const CENTER={"lat":"48.6498","lon":"-2.0256","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/9/9d/Saint-malo_avec_ses_remparts.jpg","filePage":"https://commons.wikimedia.org/wiki/File:Saint-malo_avec_ses_remparts.jpg","author":"Loforêt","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4000,"height":2250}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Saint-Malo","Saint Malo","Saint-Malo, France","Saint-Malo, Ille-et-Vilaine","Saint-Malo, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Saint-Malo – Korzárské město za žulovými hradbami | Europe Explorer",
    "description": "Poznejte Saint-Malo: opevněné Intra-Muros, příběhy korzárů a odkaz mořeplavce Jacquese Cartiera.",
    "kicker": "Korzárské město za žulovými hradbami",
    "lead": "Saint-Malo střeží pobřeží Bretaně prstencem hradeb, z něhož se otevírá výhled na moře i ostrovy.",
    "support": "Mapa se otevře u brány Saint-Vincent a historického jádra Intra-Muros; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Saint-Malo na mapě",
    "storyTitle": "Hradby, korzáři a cesta do Kanady",
    "factLabel": "Věděli jste?",
    "fact": "Jacques Cartier vyplul ze Saint-Malo roku 1534 na cestu k pobřeží dnešní Kanady.",
    "imageAlt": "Žulové hradby Saint-Malo a pevnost Fort National",
    "back": "Zpět do Bretaně",
    "story": "Saint-Malo vyrostlo na skalnatém výběžku u ústí řeky Rance a jeho opevněné jádro je známé jako Cité corsaire. První hradby vznikaly už ve 12. století; po požáru roku 1661 byla žulová zeď znovu vystavěna a v letech 1708–1744 rozšířena inženýrem Garangeauem, spolupracovníkem Vaubana. Okruh měří asi 1 754 metrů a otevírá výhled na moře, ostrovy i střechy Intra-Muros. Přístav proslavili korzáři, kteří v době válek získávali od francouzského krále povolení zajímat nepřátelské lodě. Roku 1534 odtud vyplul Jacques Cartier na cestu, která vedla k francouzskému poznávání Kanady; později se proslavil také kapitán Robert Surcouf. Město těžce zasáhly boje roku 1944, ale hradby zůstaly zachovány a staré ulice byly postupně obnoveny."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Saint-Malo – Die Korsarenstadt hinter Granitmauern | Europe Explorer",
    "description": "Entdecken Sie Saint-Malo: das befestigte Intra-Muros, die Geschichte der Korsaren und Jacques Cartiers Seefahrer-Erbe.",
    "kicker": "Die Korsarenstadt hinter Granitmauern",
    "lead": "Saint-Malo bewacht die bretonische Küste mit einem Mauerring und weiten Blicken auf Meer und Inseln.",
    "support": "Die Karte öffnet sich am Tor Saint-Vincent und der Altstadt Intra-Muros; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Saint-Malo auf der Karte entdecken",
    "storyTitle": "Stadtmauern, Korsaren und der Weg nach Kanada",
    "factLabel": "Schon gewusst?",
    "fact": "Jacques Cartier brach 1534 von Saint-Malo zu seiner Reise nach Kanada auf.",
    "imageAlt": "Granitmauern von Saint-Malo und das Fort National",
    "back": "Zurück in die Bretagne",
    "story": "Saint-Malo entstand auf einer Felszunge an der Mündung der Rance; seine Altstadt ist als Cité corsaire bekannt. Erste Mauern gab es bereits im 12. Jahrhundert. Nach dem Brand von 1661 wurde die Granitmauer neu errichtet und 1708–1744 von Garangeau, einem Mitarbeiter Vaubans, erweitert. Der Rundgang ist etwa 1.754 Meter lang und bietet Blicke auf Meer und Dächer von Intra-Muros. Berühmt wurde der Hafen durch Korsaren, die in Kriegszeiten vom französischen König Kaperbriefe erhielten. 1534 brach Jacques Cartier von hier zu seiner Reise auf, die Frankreichs Erkundung Kanadas einleitete; später wurde auch Robert Surcouf bekannt. Die Kämpfe von 1944 trafen die Stadt schwer, doch die Mauern blieben erhalten und die Altstadt wurde wiederaufgebaut."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Saint-Malo – The corsair city behind granite walls | Europe Explorer",
    "description": "Discover Saint-Malo: the walled quarter of Intra-Muros, its privateer history and the legacy of explorer Jacques Cartier.",
    "kicker": "The corsair city behind granite walls",
    "lead": "Saint-Malo guards the Breton coast with a ring of ramparts and open views across the sea and islands.",
    "support": "The map opens at Porte Saint-Vincent and the Intra-Muros old town; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Saint-Malo on the map",
    "storyTitle": "Ramparts, privateers and the route to Canada",
    "factLabel": "Did you know?",
    "fact": "Jacques Cartier sailed from Saint-Malo in 1534 on his voyage to the shores of present-day Canada.",
    "imageAlt": "Granite ramparts of Saint-Malo with Fort National offshore",
    "back": "Back to Brittany",
    "story": "Saint-Malo grew on a rocky headland at the mouth of the Rance; its walled old town is known as the Cité corsaire. The first walls date from the twelfth century. After a fire in 1661, the granite ramparts were rebuilt and extended from 1708 to 1744 by Garangeau, an engineer associated with Vauban. The circuit is about 1,754 metres long, with views over the sea and Intra-Muros rooftops. The harbour became famous for privateers, sailors authorised by the French crown during wartime to capture enemy ships. In 1534 Jacques Cartier sailed from Saint-Malo on the voyage that began France’s exploration of Canada; captain Robert Surcouf later added to its maritime reputation. Fighting in 1944 devastated much of the town, but the ramparts survived and historic streets were rebuilt."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Saint-Malo – La ciudad corsaria tras murallas de granito | Europe Explorer",
    "description": "Descubre Saint-Malo: el recinto de Intra-Muros, la historia de los corsarios y el legado del explorador Jacques Cartier.",
    "kicker": "La ciudad corsaria tras murallas de granito",
    "lead": "Saint-Malo protege la costa bretona con un anillo de murallas y amplias vistas al mar y las islas.",
    "support": "El mapa se abre junto a la puerta Saint-Vincent y el casco de Intra-Muros; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Saint-Malo en el mapa",
    "storyTitle": "Murallas, corsarios y el camino hacia Canadá",
    "factLabel": "¿Sabías que…?",
    "fact": "Jacques Cartier zarpó de Saint-Malo en 1534 rumbo a las costas de la actual Canadá.",
    "imageAlt": "Murallas de granito de Saint-Malo y el Fort National",
    "back": "Volver a Bretaña",
    "story": "Saint-Malo creció sobre un promontorio rocoso en la desembocadura del Rance y su casco amurallado se conoce como la Cité corsaire. Las primeras murallas datan del siglo XII. Tras el incendio de 1661, la muralla de granito fue reconstruida y ampliada entre 1708 y 1744 por Garangeau, colaborador de Vauban. El recorrido mide unos 1.754 metros y ofrece vistas al mar y a Intra-Muros. El puerto alcanzó fama por sus corsarios, marineros autorizados por la corona francesa en tiempos de guerra para capturar barcos enemigos. En 1534 Jacques Cartier zarpó de Saint-Malo en el viaje que inició la exploración francesa de Canadá; más tarde, Robert Surcouf reforzó su reputación. Los combates de 1944 destruyeron gran parte del casco urbano, pero las murallas sobrevivieron y las calles fueron reconstruidas."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Saint-Malo – La cité corsaire derrière ses remparts de granit | Europe Explorer",
    "description": "Découvrez Saint-Malo : l’enceinte d’Intra-Muros, l’histoire des corsaires et l’héritage du navigateur Jacques Cartier.",
    "kicker": "La cité corsaire derrière ses remparts de granit",
    "lead": "Saint-Malo protège la côte bretonne par un anneau de remparts ouvert sur la mer et les îlots.",
    "support": "La carte s’ouvre près de la porte Saint-Vincent et d’Intra-Muros ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Saint-Malo sur la carte",
    "storyTitle": "Remparts, corsaires et route du Canada",
    "factLabel": "Le saviez-vous ?",
    "fact": "Jacques Cartier quitte Saint-Malo en 1534 pour rejoindre les côtes du Canada actuel.",
    "imageAlt": "Remparts de granit de Saint-Malo et Fort National au large",
    "back": "Retour en Bretagne",
    "story": "Saint-Malo s’est développée sur un promontoire rocheux à l’embouchure de la Rance ; sa vieille ville est connue comme la Cité corsaire. Les premiers remparts datent du XIIe siècle. Après l’incendie de 1661, l’enceinte de granit est reconstruite puis agrandie de 1708 à 1744 par Garangeau, proche de Vauban. Le chemin de ronde s’étend sur 1 754 mètres et offre des vues sur la mer et les toits d’Intra-Muros. Le port doit sa renommée aux corsaires, marins autorisés par le roi à capturer les navires ennemis en temps de guerre. En 1534, Jacques Cartier quitte Saint-Malo pour ouvrir à la France l’exploration du Canada ; Robert Surcouf contribue à la légende malouine. Les combats de 1944 détruisent une grande partie de la ville, mais les remparts subsistent et les rues sont reconstruites."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Saint-Malo – La città dei corsari dietro le mura di granito | Europe Explorer",
    "description": "Scopri Saint-Malo: il quartiere fortificato di Intra-Muros, la storia dei corsari e l’eredità di Jacques Cartier.",
    "kicker": "La città dei corsari dietro le mura di granito",
    "lead": "Saint-Malo protegge la costa bretone con una cerchia di mura affacciata sul mare e sugli isolotti.",
    "support": "La mappa si apre presso la porta Saint-Vincent e il centro di Intra-Muros; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Saint-Malo sulla mappa",
    "storyTitle": "Mura, corsari e la rotta verso il Canada",
    "factLabel": "Lo sapevi?",
    "fact": "Jacques Cartier partì da Saint-Malo nel 1534 per raggiungere le coste dell’attuale Canada.",
    "imageAlt": "Mura di granito di Saint-Malo e Fort National sul mare",
    "back": "Torna in Bretagna",
    "story": "Saint-Malo si sviluppò su un promontorio roccioso alla foce della Rance e il suo centro fortificato è noto come Cité corsaire. Le prime mura risalgono al XII secolo. Dopo l’incendio del 1661, la cinta di granito fu ricostruita e ampliata tra il 1708 e il 1744 da Garangeau, legato a Vauban. Il percorso sulle mura misura circa 1.754 metri e offre vedute sul mare e sui tetti di Intra-Muros. Il porto divenne famoso per i corsari, marinai autorizzati dal re in guerra a catturare navi nemiche. Nel 1534 Jacques Cartier partì da Saint-Malo per il viaggio che avviò l’esplorazione francese del Canada; in seguito Robert Surcouf contribuì alla fama marittima della città. I combattimenti del 1944 distrussero gran parte del centro, ma le mura rimasero in piedi e le strade furono ricostruite."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Saint-Malo – De kapersstad achter granieten muren | Europe Explorer",
    "description": "Ontdek Saint-Malo: de ommuurde wijk Intra-Muros, de geschiedenis van kapers en de nalatenschap van ontdekkingsreiziger Jacques Cartier.",
    "kicker": "De kapersstad achter granieten muren",
    "lead": "Saint-Malo bewaakt de Bretonse kust met een ring van stadsmuren en uitzicht over zee en eilanden.",
    "support": "De kaart opent bij Porte Saint-Vincent en de oude stad Intra-Muros; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Saint-Malo op de kaart",
    "storyTitle": "Stadsmuren, kapers en de route naar Canada",
    "factLabel": "Wist je dat?",
    "fact": "Jacques Cartier vertrok in 1534 vanuit Saint-Malo op weg naar het huidige Canada.",
    "imageAlt": "Granieten stadsmuren van Saint-Malo met Fort National op zee",
    "back": "Terug naar Bretagne",
    "story": "Saint-Malo groeide op een rotsachtige landtong bij de monding van de Rance; de ommuurde oude stad staat bekend als de Cité corsaire. De eerste muren dateren uit de twaalfde eeuw. Na de brand van 1661 werd de granieten omwalling herbouwd en tussen 1708 en 1744 uitgebreid door Garangeau, medewerker van Vauban. De wandeling is ongeveer 1.754 meter lang en biedt uitzicht op zee en Intra-Muros. De haven werd beroemd door kapers, zeelieden die in oorlogstijd van de Franse koning toestemming kregen vijandelijke schepen buit te maken. In 1534 vertrok Jacques Cartier vanuit Saint-Malo voor de Franse verkenning van Canada; later droeg Robert Surcouf bij aan de maritieme faam. De gevechten van 1944 verwoestten de stad grotendeels, maar de muren bleven staan en de straten werden herbouwd."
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
