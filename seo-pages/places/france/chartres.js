import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/chartres'
const DESTINATION_ID='fr-chartres'
const CENTER={"lat":"48.4473","lon":"1.4890","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Chartres-Cathedral.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Chartres-Cathedral.jpg","author":"MathKnight","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2606,"height":1966}
const REGION_PATH='/places/france/centre-val-de-loire'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Chartres","Chartres, France","Chartres, Eure-et-Loir","Chartres, Centre-Val de Loire"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Centre-Val de Loire",
    "country": "Francie",
    "title": "Chartres – gotická katedrála, vitráže a Maison Picassiette | Europe Explorer",
    "description": "Poznejte katedrálu Notre-Dame zapsanou na seznamu UNESCO, středověké uličky a mozaikový dům Maison Picassiette.",
    "kicker": "Město, kde světlo vypráví středověký příběh",
    "lead": "Chartres dominuje údolí Eure a jeho katedrála patří k nejucelenějším památkám vrcholné gotiky v Evropě.",
    "support": "Mapa se otevře u katedrály Notre-Dame v historickém centru; další body odpovídají aktuálnímu geografickému pokrytí Europe Exploreru.",
    "cta": "Prozkoumat Chartres na mapě",
    "storyTitle": "Katedrála světla a dům z rozbitých talířů",
    "story": "Chartres se ve středověku stalo jedním z nejvýznamnějších poutních center západní Evropy. Katedrála Notre-Dame, postavená převážně mezi lety 1194 a 1260, spojuje mimořádně jednotnou gotickou architekturu s bohatou sochařskou výzdobou. Devět portálů a 176 vitrážových oken vytváří soubor, který nemá v evropském sakrálním umění obdoby; barevné sklo pokrývá přibližně 2 600 metrů čtverečních. UNESCO zapsalo katedrálu na seznam světového dědictví v roce 1979. V okolních ulicích se zachovaly hrázděné domy, staré opevnění a Maison du Saumon, výrazný měšťanský dům z přelomu 15. a 16. století. Zcela jinou podobu umění představuje Maison Picassiette. Raymond Isidore začal od roku 1938 zdobit svůj dům a zahradu mozaikami z rozbitých talířů, keramiky a barevného skla. Chartres tak vedle velkolepé katedrály nabízí i osobní, svérázný příběh umělecké posedlosti.",
    "factLabel": "Věděli jste?",
    "fact": "Katedrála v Chartres uchovává 176 vitrážových oken a přibližně 2 600 m² historického skla.",
    "imageAlt": "Západní průčelí gotické katedrály Notre-Dame v Chartres",
    "back": "Zpět do Centre-Val de Loire"
  },
  "de": {
    "locale": "de_DE",
    "region": "Centre-Val de Loire",
    "country": "Frankreich",
    "title": "Chartres – gotische Kathedrale, Glasfenster und Maison Picassiette | Europe Explorer",
    "description": "Entdecken Sie die UNESCO-Kathedrale Notre-Dame, mittelalterliche Gassen und das Mosaikhaus Maison Picassiette.",
    "kicker": "Eine Stadt, in der Licht mittelalterliche Geschichten erzählt",
    "lead": "Chartres überragt das Eure-Tal; seine Kathedrale gehört zu den geschlossensten Meisterwerken der Hochgotik in Europa.",
    "support": "Die Karte öffnet sich an der Kathedrale Notre-Dame im historischen Zentrum; weitere Punkte spiegeln die aktuelle geografische Abdeckung von Europe Explorer wider.",
    "cta": "Chartres auf der Karte entdecken",
    "storyTitle": "Eine Kathedrale aus Licht und ein Haus aus Scherben",
    "story": "Im Mittelalter entwickelte sich Chartres zu einem der bedeutendsten Wallfahrtsorte Westeuropas. Die Kathedrale Notre-Dame wurde größtenteils zwischen 1194 und 1260 errichtet und verbindet eine außergewöhnlich einheitliche gotische Architektur mit reicher Bildhauerei. Neun Portale und 176 Glasfenster bilden ein Ensemble von europäischem Rang; die historischen Scheiben umfassen rund 2.600 Quadratmeter. 1979 nahm die UNESCO die Kathedrale in die Welterbeliste auf. In den umliegenden Straßen stehen Fachwerkhäuser, Reste der Stadtbefestigung und das Maison du Saumon, ein markantes Bürgerhaus aus dem späten 15. und frühen 16. Jahrhundert. Eine ganz andere Form der Kunst zeigt das Maison Picassiette. Raymond Isidore begann 1938, sein Haus und den Garten mit Mosaiken aus zerbrochenem Geschirr, Keramik und farbigem Glas zu schmücken. So erzählt Chartres neben seiner monumentalen Kathedrale auch eine sehr persönliche Geschichte künstlerischer Leidenschaft.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kathedrale von Chartres besitzt 176 Glasfenster mit insgesamt rund 2.600 Quadratmetern historischer Verglasung.",
    "imageAlt": "Westfassade der gotischen Kathedrale Notre-Dame in Chartres",
    "back": "Zurück nach Centre-Val de Loire"
  },
  "en": {
    "locale": "en_GB",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Chartres – Gothic cathedral, stained glass and Maison Picassiette | Europe Explorer",
    "description": "Discover UNESCO-listed Notre-Dame Cathedral, medieval streets and the mosaic-covered Maison Picassiette.",
    "kicker": "A town where light tells a medieval story",
    "lead": "Chartres rises above the Eure valley, and its cathedral is one of Europe’s most coherent monuments of High Gothic architecture.",
    "support": "The map opens beside Notre-Dame Cathedral in the historic centre; nearby points reflect Europe Explorer’s current geographic coverage.",
    "cta": "Explore Chartres on the map",
    "storyTitle": "A cathedral of light and a house made of broken plates",
    "story": "In the Middle Ages, Chartres became one of western Europe’s most important pilgrimage centres. Notre-Dame Cathedral was built largely between 1194 and 1260, combining an unusually unified Gothic design with an exceptional programme of sculpture. Its nine portals and 176 stained-glass windows form an ensemble of rare completeness; the historic glass covers about 2,600 square metres. UNESCO added the cathedral to the World Heritage List in 1979. The surrounding streets preserve timber-framed houses, traces of the medieval walls and the Maison du Saumon, a striking merchant’s house from the late fifteenth and early sixteenth centuries. A very different artistic vision appears at Maison Picassiette. From 1938, Raymond Isidore decorated his home and garden with mosaics made from broken crockery, ceramics and coloured glass. Chartres therefore offers more than a monumental cathedral: it also tells the intimate story of an individual artist’s lifelong obsession.",
    "factLabel": "Did you know?",
    "fact": "Chartres Cathedral preserves 176 stained-glass windows covering approximately 2,600 square metres.",
    "imageAlt": "The western façade of Gothic Notre-Dame Cathedral in Chartres",
    "back": "Back to Centre-Val de Loire"
  },
  "es": {
    "locale": "es_ES",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Chartres – catedral gótica, vidrieras y Maison Picassiette | Europe Explorer",
    "description": "Descubre la catedral de Notre-Dame, Patrimonio Mundial de la UNESCO, las calles medievales y la casa de mosaicos Maison Picassiette.",
    "kicker": "Una ciudad donde la luz cuenta una historia medieval",
    "lead": "Chartres domina el valle del Eure y su catedral es uno de los conjuntos más completos del gótico clásico europeo.",
    "support": "El mapa se abre junto a la catedral de Notre-Dame en el centro histórico; los demás puntos reflejan la cobertura geográfica actual de Europe Explorer.",
    "cta": "Explorar Chartres en el mapa",
    "storyTitle": "Una catedral de luz y una casa hecha de platos rotos",
    "story": "Durante la Edad Media, Chartres se convirtió en uno de los principales centros de peregrinación de Europa occidental. La catedral de Notre-Dame se construyó en gran parte entre 1194 y 1260 y combina una arquitectura gótica de extraordinaria unidad con una rica decoración escultórica. Sus nueve portadas y 176 vidrieras forman un conjunto excepcional; el vidrio histórico ocupa unos 2.600 metros cuadrados. La UNESCO incluyó la catedral en la lista del Patrimonio Mundial en 1979. En las calles cercanas se conservan casas con entramado de madera, restos de las murallas medievales y la Maison du Saumon, una notable vivienda burguesa de finales del siglo XV y comienzos del XVI. Una expresión artística muy distinta se encuentra en la Maison Picassiette. Desde 1938, Raymond Isidore decoró su casa y su jardín con mosaicos de platos rotos, cerámica y vidrio de colores. Chartres ofrece así, junto a su gran catedral, la historia íntima de una pasión artística singular.",
    "factLabel": "¿Sabías que…?",
    "fact": "La catedral de Chartres conserva 176 vidrieras que cubren aproximadamente 2.600 metros cuadrados.",
    "imageAlt": "La fachada occidental de la catedral gótica de Notre-Dame en Chartres",
    "back": "Volver a Centre-Val de Loire"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Centre-Val de Loire",
    "country": "France",
    "title": "Chartres – cathédrale gothique, vitraux et Maison Picassiette | Europe Explorer",
    "description": "Découvrez la cathédrale Notre-Dame classée à l’UNESCO, les rues médiévales et la maison en mosaïque de Picassiette.",
    "kicker": "Une ville où la lumière raconte le Moyen Âge",
    "lead": "Chartres domine la vallée de l’Eure et sa cathédrale compte parmi les ensembles les plus cohérents de l’art gothique européen.",
    "support": "La carte s’ouvre près de la cathédrale Notre-Dame, dans le centre historique ; les autres points reflètent la couverture géographique actuelle d’Europe Explorer.",
    "cta": "Explorer Chartres sur la carte",
    "storyTitle": "Une cathédrale de lumière et une maison de vaisselle brisée",
    "story": "Au Moyen Âge, Chartres devient l’un des grands centres de pèlerinage d’Europe occidentale. La cathédrale Notre-Dame est construite pour l’essentiel entre 1194 et 1260 ; son architecture gothique d’une remarquable unité s’accompagne d’un décor sculpté exceptionnel. Ses neuf portails et ses 176 vitraux forment un ensemble rare, couvrant environ 2 600 mètres carrés. L’UNESCO inscrit la cathédrale au patrimoine mondial en 1979. Dans les rues voisines subsistent des maisons à pans de bois, des vestiges des remparts et la Maison du Saumon, remarquable demeure marchande de la fin du XVe et du début du XVIe siècle. Une expression artistique très différente se découvre à la Maison Picassiette. À partir de 1938, Raymond Isidore décore sa maison et son jardin de mosaïques réalisées avec de la vaisselle cassée, de la céramique et du verre coloré. Chartres offre ainsi, à côté de sa cathédrale monumentale, le récit intime d’une passion artistique singulière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cathédrale de Chartres conserve 176 vitraux couvrant environ 2 600 mètres carrés.",
    "imageAlt": "La façade occidentale de la cathédrale gothique Notre-Dame de Chartres",
    "back": "Retour au Centre-Val de Loire"
  },
  "it": {
    "locale": "it_IT",
    "region": "Centre-Val de Loire",
    "country": "Francia",
    "title": "Chartres – cattedrale gotica, vetrate e Maison Picassiette | Europe Explorer",
    "description": "Scopri la cattedrale di Notre-Dame, patrimonio UNESCO, le strade medievali e la casa a mosaico Maison Picassiette.",
    "kicker": "Una città in cui la luce racconta il Medioevo",
    "lead": "Chartres domina la valle dell’Eure e la sua cattedrale è uno degli esempi più coerenti del gotico maturo in Europa.",
    "support": "La mappa si apre accanto alla cattedrale di Notre-Dame nel centro storico; gli altri punti riflettono l’attuale copertura geografica di Europe Explorer.",
    "cta": "Esplora Chartres sulla mappa",
    "storyTitle": "Una cattedrale di luce e una casa fatta di piatti rotti",
    "story": "Nel Medioevo Chartres divenne uno dei principali centri di pellegrinaggio dell’Europa occidentale. La cattedrale di Notre-Dame fu costruita in gran parte tra il 1194 e il 1260 e unisce un’architettura gotica di straordinaria unità a una ricca decorazione scultorea. I nove portali e le 176 vetrate formano un insieme eccezionale; il vetro storico copre circa 2.600 metri quadrati. L’UNESCO inserì la cattedrale nella lista del Patrimonio mondiale nel 1979. Nelle strade vicine si conservano case a graticcio, resti delle mura medievali e la Maison du Saumon, una notevole dimora mercantile tra la fine del XV e l’inizio del XVI secolo. Una forma d’arte completamente diversa si trova alla Maison Picassiette. Dal 1938 Raymond Isidore decorò la propria casa e il giardino con mosaici realizzati con piatti rotti, ceramica e vetro colorato. Chartres offre così, accanto alla sua cattedrale monumentale, il racconto personale di una passione artistica fuori dal comune.",
    "factLabel": "Lo sapevi?",
    "fact": "La cattedrale di Chartres conserva 176 vetrate che coprono circa 2.600 metri quadrati.",
    "imageAlt": "La facciata occidentale della cattedrale gotica di Notre-Dame a Chartres",
    "back": "Torna al Centre-Val de Loire"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Centre-Val de Loire",
    "country": "Frankrijk",
    "title": "Chartres – gotische kathedraal, glas-in-lood en Maison Picassiette | Europe Explorer",
    "description": "Ontdek de UNESCO-kathedraal Notre-Dame, middeleeuwse straten en het met mozaïek bedekte Maison Picassiette.",
    "kicker": "Een stad waar licht een middeleeuws verhaal vertelt",
    "lead": "Chartres torent uit boven de vallei van de Eure; de kathedraal is een van de meest samenhangende hooggotische monumenten van Europa.",
    "support": "De kaart opent bij de kathedraal Notre-Dame in het historische centrum; andere punten weerspiegelen de huidige geografische dekking van Europe Explorer.",
    "cta": "Ontdek Chartres op de kaart",
    "storyTitle": "Een kathedraal van licht en een huis van gebroken servies",
    "story": "In de middeleeuwen groeide Chartres uit tot een van de belangrijkste pelgrimsoorden van West-Europa. De kathedraal Notre-Dame werd grotendeels tussen 1194 en 1260 gebouwd en combineert een uitzonderlijk samenhangend gotisch ontwerp met rijk beeldhouwwerk. De negen portalen en 176 glas-in-loodramen vormen een bijzonder compleet geheel; het historische glas beslaat ongeveer 2.600 vierkante meter. UNESCO plaatste de kathedraal in 1979 op de Werelderfgoedlijst. In de omliggende straten staan vakwerkhuizen, resten van de middeleeuwse stadsmuren en het Maison du Saumon, een opvallend koopmanshuis uit de late vijftiende en vroege zestiende eeuw. Een heel andere kunstvorm is te zien in Maison Picassiette. Vanaf 1938 versierde Raymond Isidore zijn huis en tuin met mozaïeken van gebroken servies, keramiek en gekleurd glas. Zo biedt Chartres naast de monumentale kathedraal ook het persoonlijke verhaal van een eigenzinnige kunstenaarsobsessie.",
    "factLabel": "Wist je dat?",
    "fact": "De kathedraal van Chartres heeft 176 glas-in-loodramen met samen ongeveer 2.600 vierkante meter historisch glas.",
    "imageAlt": "De westgevel van de gotische kathedraal Notre-Dame in Chartres",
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
