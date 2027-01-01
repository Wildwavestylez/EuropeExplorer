import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/lorient'
const DESTINATION_ID='fr-lorient'
const CENTER={"lat":"47.727549","lon":"-3.366160","zoom":"15"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/9/90/0_Base_sous-marine_de_Lorient.JPG","filePage":"https://commons.wikimedia.org/wiki/File:0_Base_sous-marine_de_Lorient.JPG","author":"Jean-Pol GRANDMONT","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","width":5046,"height":3364}
const REGION_PATH='/places/france/bretagne'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Lorient","Lorient, France","Lorient, Morbihan","Lorient, Bretagne"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bretaň",
    "country": "Francie",
    "title": "Lorient – přístav Východoindické společnosti a námořní historie | Europe Explorer",
    "description": "Poznejte Lorient: přístav založený Východoindickou společností, ponorkovou základnu Keroman a její dnešní námořní kulturní čtvrť.",
    "kicker": "Přístav, který se proměnil v námořní město",
    "lead": "Lorient vyrostl z obchodního přístavu na řece Scorff a jeho moderní tvář stále připomíná někdejší námořní základna Keroman.",
    "support": "Mapa se otevře u historické ponorkové základny Keroman; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Lorient na mapě",
    "storyTitle": "Od obchodního přístavu k La Base",
    "factLabel": "Věděli jste?",
    "fact": "Tři hlavní betonové bloky základny Keroman vznikly v letech 1941–1943.",
    "imageAlt": "Ponorkový bunkr Keroman III v přístavu Lorient",
    "back": "Zpět do Bretaně",
    "story": "Lorient vznikl v 17. století jako přístav Francouzské Východoindické společnosti. Jeho jméno se odvozuje od lodi Soleil d’Orient, která dala jméno novému obchodnímu centru na řece Scorff. Přístav rostl díky dálkovému obchodu a stavbě lodí; později se stal důležitou základnou francouzského námořnictva. Za druhé světové války zde německé námořnictvo vybudovalo rozsáhlou ponorkovou základnu Keroman. Tři hlavní betonové bloky vznikly v letech 1941–1943 a přivedly město do centra bitvy o Atlantik. Spojenecké bombardování v roce 1943 zničilo většinu Lorientu, zatímco bunkry zůstaly stát. Po válce se město obnovilo a bývalá základna se proměnila v kulturní a námořní čtvrť La Base s muzeem ponorky Flore a Cité de la Voile Éric Tabarly."
  },
  "de": {
    "locale": "de_DE",
    "region": "Bretagne",
    "country": "Frankreich",
    "title": "Lorient – Hafen der Ostindienkompanie und maritime Geschichte | Europe Explorer",
    "description": "Entdecken Sie Lorient: den Hafen der Ostindienkompanie, die U-Boot-Basis Keroman und das heutige maritime Kulturviertel.",
    "kicker": "Ein Hafen wird zur maritimen Stadt",
    "lead": "Lorient entstand als Handelshafen am Scorff; die ehemalige U-Boot-Basis Keroman prägt bis heute das maritime Erbe der Stadt.",
    "support": "Die Karte öffnet sich an der historischen U-Boot-Basis Keroman; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Lorient auf der Karte entdecken",
    "storyTitle": "Vom Handelshafen zu La Base",
    "factLabel": "Schon gewusst?",
    "fact": "Die drei großen Betonbunker von Keroman entstanden zwischen 1941 und 1943.",
    "imageAlt": "U-Boot-Bunker Keroman III im Hafen von Lorient",
    "back": "Zurück in die Bretagne",
    "story": "Lorient entstand im 17. Jahrhundert als Hafen der Französischen Ostindienkompanie. Der Name geht auf das Schiff Soleil d’Orient zurück, das dem Handelszentrum am Fluss Scorff seinen Namen gab. Der Hafen wuchs durch Überseehandel und Schiffbau und wurde später Marinestützpunkt. Im Zweiten Weltkrieg errichtete die deutsche Kriegsmarine hier die U-Boot-Basis Keroman. Die drei wichtigsten Betonbunker entstanden 1941–1943 und machten Lorient zu einem strategischen Ort der Atlantikschlacht. Alliierte Bombenangriffe zerstörten 1943 einen Großteil der Stadt, während die Bunker bestehen blieben. Nach dem Krieg wurde Lorient wiederaufgebaut; das ehemalige Militärgelände ist heute La Base, ein maritimes Kulturviertel mit dem U-Boot-Museum Flore und der Cité de la Voile Éric Tabarly."
  },
  "en": {
    "locale": "en_GB",
    "region": "Brittany",
    "country": "France",
    "title": "Lorient – East India Company port and maritime heritage | Europe Explorer",
    "description": "Explore Lorient, founded as an East India Company port, and discover the Keroman submarine base and its new maritime cultural quarter.",
    "kicker": "A trading port shaped by the sea",
    "lead": "Lorient grew from a trading port on the Scorff, while the former Keroman submarine base remains a striking part of its maritime story.",
    "support": "The map opens at the historic Keroman submarine base; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Lorient on the map",
    "storyTitle": "From trading port to La Base",
    "factLabel": "Did you know?",
    "fact": "The three main concrete blocks of the Keroman base were built between 1941 and 1943.",
    "imageAlt": "Keroman III submarine bunker in the harbour of Lorient",
    "back": "Back to Brittany",
    "story": "Lorient began in the seventeenth century as a port for the French East India Company. Its name is linked to the ship Soleil d’Orient, which gave the new trading settlement on the River Scorff its identity. The harbour expanded through overseas commerce and shipbuilding before becoming an important French naval base. During the Second World War, the German navy built the vast Keroman submarine base here. Its three main concrete bunkers were constructed between 1941 and 1943, placing Lorient at the centre of the Battle of the Atlantic. Allied bombing in 1943 destroyed much of the city, while the bunkers survived. Lorient was rebuilt after the war, and the former military site has since become La Base, a maritime quarter with the submarine museum Flore and the Cité de la Voile Éric Tabarly."
  },
  "es": {
    "locale": "es_ES",
    "region": "Bretaña",
    "country": "Francia",
    "title": "Lorient – puerto de las Indias Orientales y patrimonio marítimo | Europe Explorer",
    "description": "Descubre Lorient, puerto de la Compañía de las Indias Orientales, la base submarina de Keroman y su nuevo barrio marítimo.",
    "kicker": "Un puerto comercial marcado por el mar",
    "lead": "Lorient creció como puerto comercial junto al Scorff y la antigua base submarina de Keroman sigue definiendo su historia marítima.",
    "support": "El mapa se abre en la histórica base submarina de Keroman; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Lorient en el mapa",
    "storyTitle": "Del puerto comercial a La Base",
    "factLabel": "¿Sabías que…?",
    "fact": "Los tres grandes bloques de hormigón de Keroman se construyeron entre 1941 y 1943.",
    "imageAlt": "Búnker submarino Keroman III en el puerto de Lorient",
    "back": "Volver a Bretaña",
    "story": "Lorient nació en el siglo XVII como puerto de la Compañía Francesa de las Indias Orientales. Su nombre se relaciona con el barco Soleil d’Orient, que dio identidad al nuevo centro comercial junto al río Scorff. El puerto creció con el comercio marítimo y la construcción naval. Durante la Segunda Guerra Mundial, la marina alemana construyó aquí la base submarina de Keroman. Sus tres grandes búnkeres de hormigón se levantaron entre 1941 y 1943 y situaron a Lorient en el centro de la batalla del Atlántico. Los bombardeos aliados de 1943 destruyeron buena parte de la ciudad, pero los búnkeres resistieron. Tras la guerra, Lorient fue reconstruida y la antigua base se transformó en La Base, un barrio marítimo con el submarino museo Flore y la Cité de la Voile Éric Tabarly."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bretagne",
    "country": "France",
    "title": "Lorient – port des Indes et patrimoine maritime | Europe Explorer",
    "description": "Découvrez Lorient, port de la Compagnie des Indes, la base sous-marine de Keroman et son nouveau quartier maritime et culturel.",
    "kicker": "Un port de commerce façonné par la mer",
    "lead": "Lorient s’est développée comme port de commerce sur le Scorff ; l’ancienne base de Keroman demeure un repère de son histoire maritime.",
    "support": "La carte s’ouvre près de l’ancienne base sous-marine de Keroman ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Lorient sur la carte",
    "storyTitle": "Du port de commerce à La Base",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les trois grands blocs de béton de Keroman sont construits entre 1941 et 1943.",
    "imageAlt": "Bunker sous-marin Keroman III dans le port de Lorient",
    "back": "Retour en Bretagne",
    "story": "Lorient naît au XVIIe siècle comme port de la Compagnie française des Indes orientales. Son nom est lié au navire Soleil d’Orient, qui donne son identité au nouveau comptoir établi sur le Scorff. Le port se développe grâce au commerce lointain et à la construction navale. Pendant la Seconde Guerre mondiale, la Kriegsmarine y fait construire la base sous-marine de Keroman. Ses trois principaux blocs de béton sont édifiés entre 1941 et 1943, plaçant Lorient au cœur de la bataille de l’Atlantique. Les bombardements alliés de 1943 détruisent une grande partie de la ville, tandis que les bunkers résistent. Après la guerre, Lorient est reconstruite et l’ancien site militaire devient La Base, un quartier maritime avec le sous-marin-musée Flore et la Cité de la Voile Éric Tabarly."
  },
  "it": {
    "locale": "it_IT",
    "region": "Bretagna",
    "country": "Francia",
    "title": "Lorient – porto della Compagnia delle Indie e storia marittima | Europe Explorer",
    "description": "Scopri Lorient, porto della Compagnia francese delle Indie orientali, la base sottomarina di Keroman e il nuovo quartiere marittimo.",
    "kicker": "Un porto commerciale plasmato dal mare",
    "lead": "Lorient nacque come porto commerciale sullo Scorff; l’ex base sottomarina di Keroman racconta ancora la storia marittima della città.",
    "support": "La mappa si apre presso l’antica base sottomarina di Keroman; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Lorient sulla mappa",
    "storyTitle": "Dal porto commerciale a La Base",
    "factLabel": "Lo sapevi?",
    "fact": "I tre grandi blocchi di cemento di Keroman furono costruiti tra il 1941 e il 1943.",
    "imageAlt": "Bunker sottomarino Keroman III nel porto di Lorient",
    "back": "Torna in Bretagna",
    "story": "Lorient nacque nel XVII secolo come porto della Compagnia francese delle Indie orientali. Il suo nome è legato alla nave Soleil d’Orient, che diede identità al nuovo centro commerciale sorto sul fiume Scorff. Il porto crebbe grazie ai traffici oceanici e alla cantieristica. Durante la Seconda guerra mondiale la marina tedesca vi costruì la base sottomarina di Keroman. I tre principali bunker di cemento furono realizzati tra il 1941 e il 1943, facendo di Lorient un punto strategico della battaglia dell’Atlantico. I bombardamenti alleati del 1943 distrussero gran parte della città, mentre i bunker rimasero in piedi. Ricostruita nel dopoguerra, Lorient ha trasformato l’ex area militare in La Base, quartiere marittimo con il sommergibile-museo Flore e la Cité de la Voile Éric Tabarly."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Bretagne",
    "country": "Frankrijk",
    "title": "Lorient – haven van de Oost-Indische Compagnie en maritiem erfgoed | Europe Explorer",
    "description": "Ontdek Lorient, de haven van de Oost-Indische Compagnie, de onderzeebootbasis Keroman en de nieuwe maritieme cultuurwijk.",
    "kicker": "Een handelshaven gevormd door de zee",
    "lead": "Lorient groeide uit tot een handelshaven aan de Scorff; de voormalige onderzeebootbasis Keroman vertelt nog steeds het maritieme verhaal.",
    "support": "De kaart opent bij de historische onderzeebootbasis Keroman; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Lorient op de kaart",
    "storyTitle": "Van handelshaven naar La Base",
    "factLabel": "Wist je dat?",
    "fact": "De drie grote betonnen blokken van Keroman werden tussen 1941 en 1943 gebouwd.",
    "imageAlt": "Onderzeebootbunker Keroman III in de haven van Lorient",
    "back": "Terug naar Bretagne",
    "story": "Lorient ontstond in de zeventiende eeuw als haven van de Franse Oost-Indische Compagnie. De naam verwijst naar het schip Soleil d’Orient, dat zijn naam gaf aan de nieuwe handelsplaats aan de rivier de Scorff. De haven groeide door overzeese handel en scheepsbouw. Tijdens de Tweede Wereldoorlog bouwde de Duitse marine hier de onderzeebootbasis Keroman. De drie belangrijkste betonnen bunkers verrezen tussen 1941 en 1943 en maakten Lorient tot een strategische plek in de Slag om de Atlantische Oceaan. Geallieerde bombardementen verwoestten in 1943 een groot deel van de stad, terwijl de bunkers overeind bleven. Na de oorlog werd Lorient herbouwd; het voormalige militaire terrein is nu La Base, een maritieme wijk met onderzeebootmuseum Flore en de Cité de la Voile Éric Tabarly."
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
