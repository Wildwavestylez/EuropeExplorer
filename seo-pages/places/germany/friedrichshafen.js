import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/friedrichshafen'
const DESTINATION_ID='de-friedrichshafen'
const CENTER={lat:'47.6513',lon:'9.4833',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Friedrichshafen_castle.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Friedrichshafen_castle.jpg","author":"Doris Antony","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Friedrichshafen – město Zeppelinů u Bodamského jezera | Europe Explorer",
    "description": "Objevte Friedrichshafen: přístavní promenádu u Bodamského jezera, Zeppelin Museum, Dornier Museum a barokní Schlosskirche.",
    "kicker": "Bádensko-Württembersko · Bodamské jezero",
    "lead": "Friedrichshafen spojuje příběh vzducholodí a technického průkopnictví s otevřenou atmosférou přístavu, jezera a alpských výhledů.",
    "support": "Prozkoumejte přístav, historické centrum, Schlosskirche i muzea na mapě Europe Exploreru.",
    "cta": "Objevit Friedrichshafen na mapě",
    "storyTitle": "Od starého Buchhornu k městu vzducholodí",
    "story": "Friedrichshafen vznikl roku 1811, kdy se někdejší říšské město Buchhorn přejmenovalo a začalo rozvíjet jako württemberské sídlo u Bodamského jezera. Světovou pověst mu přinesly vzducholodě: hrabě Ferdinand von Zeppelin zde na počátku 20. století rozvíjel své letecké projekty a město se stalo symbolem technického průkopnictví. Přístav, dlouhá promenáda a výhledy na jezero i Alpy dávají Friedrichshafenu námořní atmosféru. Zeppelin Museum vypráví příběh vzdušné plavby v historické budově přístavního nádraží, zatímco Dornier Museum připomíná letectví a kosmonautiku. Věže barokní Schlosskirche odkazují na někdejší klášter Hofen. Město bylo za druhé světové války těžce zasaženo; jeho dnešní tvář vypráví také o obnově a proměně přístavu v moderní kulturní centrum Bodamského jezera.",
    "factLabel": "Věděli jste?",
    "fact": "Město získalo jméno Friedrichshafen při založení roku 1811, kdy bylo přejmenováno někdejší Buchhorn.",
    "imageAlt": "Zámek a barokní Schlosskirche ve Friedrichshafenu nad Bodamským jezerem",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Friedrichshafen – Zeppelin-Stadt am Bodensee | Europe Explorer",
    "description": "Entdecke Friedrichshafen: Uferpromenade, Zeppelin Museum, Dornier Museum und die barocke Schlosskirche am Bodensee.",
    "kicker": "Baden-Württemberg · Bodensee",
    "lead": "Friedrichshafen verbindet die Geschichte der Luftschiffe und technischen Pioniergeist mit Hafenflair, Seeufer und Alpenblick.",
    "support": "Entdecke Hafen, Altstadt, Schlosskirche und Museen auf der Europe-Explorer-Karte.",
    "cta": "Friedrichshafen auf der Karte entdecken",
    "storyTitle": "Vom alten Buchhorn zur Zeppelin-Stadt",
    "story": "Friedrichshafen entstand 1811, als die ehemalige Reichsstadt Buchhorn umbenannt wurde und sich als württembergische Stadt am Bodensee entwickelte. Weltbekannt wurde der Ort durch Luftschiffe: Graf Ferdinand von Zeppelin verfolgte hier zu Beginn des 20. Jahrhunderts seine Flugprojekte, und die Stadt wurde zum Sinnbild technischen Pioniergeistes. Hafen, lange Uferpromenade und Blicke über den See bis zu den Alpen verleihen Friedrichshafen maritime Atmosphäre. Das Zeppelin Museum erzählt im historischen Hafenbahnhof die Geschichte der Luftschifffahrt, das Dornier Museum zeigt Luft- und Raumfahrt. Die Türme der barocken Schlosskirche erinnern an das einstige Kloster Hofen. Die Kriegsschäden und der Wiederaufbau prägen bis heute das Stadtbild.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Stadt erhielt ihren Namen 1811, als das frühere Buchhorn in Friedrichshafen umbenannt wurde.",
    "imageAlt": "Schloss und barocke Schlosskirche in Friedrichshafen am Bodensee",
    "back": "Zurück zu Deutschland"
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Friedrichshafen – the Zeppelin city on Lake Constance | Europe Explorer",
    "description": "Discover Friedrichshafen: its lakeside harbour, Zeppelin Museum, Dornier Museum and landmark Baroque Schlosskirche.",
    "kicker": "Baden-Württemberg · Lake Constance",
    "lead": "Friedrichshafen blends the pioneering story of airships with a relaxed waterfront, historic harbour and Alpine views.",
    "support": "Explore the harbour, old town, Schlosskirche and museums on the Europe Explorer map.",
    "cta": "Explore Friedrichshafen on the map",
    "storyTitle": "From old Buchhorn to the Zeppelin city",
    "story": "Friedrichshafen took shape in 1811, when the former imperial town of Buchhorn was renamed and developed as a Württemberg settlement on Lake Constance. Its fame came through airships: Count Ferdinand von Zeppelin pursued pioneering aviation projects here in the early twentieth century, making the town a symbol of technical ambition. The harbour, long lakeside promenade and views towards the Alps give Friedrichshafen a maritime character. The Zeppelin Museum tells the story of airship travel inside the historic harbour railway station, while the Dornier Museum explores aviation and spaceflight. The towers of the Baroque Schlosskirche recall the former monastery of Hofen. Wartime destruction and rebuilding still shape the city’s identity.",
    "factLabel": "Did you know?",
    "fact": "Friedrichshafen was named in 1811, when the former imperial town of Buchhorn was renamed.",
    "imageAlt": "Friedrichshafen Castle and Baroque Schlosskirche beside Lake Constance",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Friedrichshafen – la ciudad de los zepelines en el lago de Constanza | Europe Explorer",
    "description": "Descubre Friedrichshafen: su puerto, el Museo Zeppelin, el Museo Dornier y la iglesia barroca Schlosskirche.",
    "kicker": "Baden-Wurtemberg · Lago de Constanza",
    "lead": "Friedrichshafen combina la historia pionera de los dirigibles con un paseo junto al lago, un puerto histórico y vistas alpinas.",
    "support": "Explora el puerto, el centro histórico, Schlosskirche y sus museos en el mapa de Europe Explorer.",
    "cta": "Explorar Friedrichshafen en el mapa",
    "storyTitle": "De la antigua Buchhorn a la ciudad de los zepelines",
    "story": "Friedrichshafen nació como ciudad en 1811, cuando la antigua ciudad imperial de Buchhorn cambió de nombre y comenzó a desarrollarse junto al lago de Constanza. Su fama llegó gracias a los dirigibles: el conde Ferdinand von Zeppelin impulsó aquí proyectos aeronáuticos pioneros a comienzos del siglo XX, y la ciudad quedó ligada a la innovación técnica. El puerto, el largo paseo junto al agua y las vistas hacia los Alpes dan a Friedrichshafen un carácter marítimo. El Museo Zeppelin cuenta la historia de los viajes en dirigible en la antigua estación portuaria, mientras el Museo Dornier presenta la aviación y el espacio. Las torres de la iglesia barroca Schlosskirche recuerdan al antiguo monasterio de Hofen. La destrucción bélica y la reconstrucción aún marcan su identidad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La ciudad recibió el nombre de Friedrichshafen en 1811, cuando se renombró la antigua Buchhorn.",
    "imageAlt": "Castillo de Friedrichshafen y la iglesia barroca Schlosskirche junto al lago de Constanza",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Friedrichshafen – la ville des Zeppelin au lac de Constance | Europe Explorer",
    "description": "Découvrez Friedrichshafen : son port, le musée Zeppelin, le musée Dornier et l’église baroque Schlosskirche.",
    "kicker": "Bade-Wurtemberg · Lac de Constance",
    "lead": "Friedrichshafen mêle l’histoire pionnière des dirigeables à une promenade lacustre, un port historique et des vues alpines.",
    "support": "Explorez le port, le centre historique, la Schlosskirche et les musées sur la carte Europe Explorer.",
    "cta": "Explorer Friedrichshafen sur la carte",
    "storyTitle": "De l’ancienne Buchhorn à la ville des Zeppelin",
    "story": "Friedrichshafen prit forme en 1811, lorsque l’ancienne ville impériale de Buchhorn fut rebaptisée et se développa au bord du lac de Constance. Sa renommée vint des dirigeables : le comte Ferdinand von Zeppelin y poursuivit ses projets aéronautiques pionniers au début du XXe siècle, faisant de la ville un symbole d’innovation. Le port, la longue promenade et les vues sur le lac jusqu’aux Alpes donnent à Friedrichshafen une atmosphère maritime. Le musée Zeppelin retrace les voyages en dirigeable dans l’ancienne gare portuaire, tandis que le musée Dornier explore l’aéronautique et l’espace. Les tours de l’église baroque Schlosskirche rappellent l’ancien monastère de Hofen. Les destructions et la reconstruction marquent encore son identité.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La ville prit le nom de Friedrichshafen en 1811, lorsque l’ancienne Buchhorn fut rebaptisée.",
    "imageAlt": "Château de Friedrichshafen et église baroque Schlosskirche au bord du lac de Constance",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Friedrichshafen – la città degli Zeppelin sul lago di Costanza | Europe Explorer",
    "description": "Scopri Friedrichshafen: il porto sul lago, il Museo Zeppelin, il Museo Dornier e la barocca Schlosskirche.",
    "kicker": "Baden-Württemberg · Lago di Costanza",
    "lead": "Friedrichshafen unisce la storia pionieristica dei dirigibili a un lungolago vivace, un porto storico e panorami alpini.",
    "support": "Esplora porto, centro storico, Schlosskirche e musei sulla mappa di Europe Explorer.",
    "cta": "Esplora Friedrichshafen sulla mappa",
    "storyTitle": "Dall’antica Buchhorn alla città degli Zeppelin",
    "story": "Friedrichshafen nacque nel 1811, quando l’antica città imperiale di Buchhorn cambiò nome e iniziò a svilupparsi sulle rive del lago di Costanza. La fama arrivò grazie ai dirigibili: il conte Ferdinand von Zeppelin portò qui avanti progetti pionieristici all’inizio del Novecento, legando la città all’innovazione tecnica. Il porto, la lunga passeggiata e i panorami verso le Alpi conferiscono a Friedrichshafen un carattere marittimo. Il Museo Zeppelin racconta i viaggi in dirigibile nell’antica stazione portuale, mentre il Museo Dornier esplora l’aviazione e lo spazio. Le torri della barocca Schlosskirche ricordano l’antico monastero di Hofen. Le distruzioni e la ricostruzione segnano ancora la sua identità.",
    "factLabel": "Lo sapevi?",
    "fact": "La città prese il nome di Friedrichshafen nel 1811, quando l’antica Buchhorn fu rinominata.",
    "imageAlt": "Castello di Friedrichshafen e barocca Schlosskirche sulle rive del lago di Costanza",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Friedrichshafen – de Zeppelin-stad aan de Bodensee | Europe Explorer",
    "description": "Ontdek Friedrichshafen: de havenpromenade, het Zeppelin Museum, Dornier Museum en de barokke Schlosskirche.",
    "kicker": "Baden-Württemberg · Bodensee",
    "lead": "Friedrichshafen verbindt het pioniersverhaal van de zeppelins met een levendige haven, een promenade langs het meer en Alpenzicht.",
    "support": "Verken de haven, oude stad, Schlosskirche en musea op de Europe Explorer-kaart.",
    "cta": "Ontdek Friedrichshafen op de kaart",
    "storyTitle": "Van het oude Buchhorn naar de Zeppelin-stad",
    "story": "Friedrichshafen kreeg in 1811 zijn naam, toen de voormalige rijksstad Buchhorn werd hernoemd en zich ontwikkelde aan de Bodensee. De internationale bekendheid kwam door luchtschepen: graaf Ferdinand von Zeppelin werkte hier begin twintigste eeuw aan baanbrekende luchtvaartprojecten, waardoor de stad een symbool werd van technische vernieuwing. De haven, lange promenade en uitzichten over het meer richting Alpen geven Friedrichshafen een maritieme sfeer. Het Zeppelin Museum vertelt de geschiedenis van de luchtscheepvaart in het historische havenstation, terwijl het Dornier Museum luchtvaart en ruimtevaart belicht. De torens van de barokke Schlosskirche herinneren aan het voormalige klooster Hofen. Oorlogsschade en wederopbouw bepalen nog altijd het stadsbeeld.",
    "factLabel": "Wist je dat?",
    "fact": "De stad kreeg in 1811 de naam Friedrichshafen, toen het vroegere Buchhorn werd hernoemd.",
    "imageAlt": "Kasteel van Friedrichshafen en de barokke Schlosskirche aan de Bodensee",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Friedrichshafen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Friedrichshafen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Friedrichshafen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Friedrichshafen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
