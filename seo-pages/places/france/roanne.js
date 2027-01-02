import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/roanne'
const DESTINATION_ID='fr-roanne'
const CENTER={lat:'46.0362',lon:'4.0683',zoom:'16'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Le%20Port%20de%20Roanne%20(1).jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Le%20Port%20de%20Roanne%20(1).jpg","author":"arneonreloi","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":2592,"height":1944}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Roanne","Roanne, France","Roanne, Loire","Roanne, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Roanne – přístavní město na Loiře s živou gastronomií | Europe Explorer",
    "description": "Roanne spojuje někdejší říční obchod, průmyslové dědictví a pověst výjimečné gastronomické adresy. Přístav a kanál Roanne–Digoin připomínají dobu, kdy město žilo dopravou po vodě, zatímco historické centrum vypráví příběh obchodníků a řemeslníků.",
    "kicker": "Město kanálu, řemesel a kuchařského umění",
    "lead": "Roanne spojuje někdejší říční obchod, průmyslové dědictví a pověst výjimečné gastronomické adresy. Přístav a kanál Roanne–Digoin připomínají dobu, kdy město žilo dopravou po vodě, zatímco historické centrum vypráví příběh obchodníků a řemeslníků.",
    "support": "Mapa vás provede starým centrem, kolem muzea Déchelette a historické pevnostní věže až k přístavu a začátku kanálu Roanne–Digoin.",
    "cta": "Prozkoumat na mapě Roanne",
    "factLabel": "Věděli jste?",
    "fact": "Přístav Roanne se po skončení obchodní plavby proměnil v městský přístav pro rekreační lodě a klidnou promenádu.",
    "storyTitle": "Od říčního obchodu k městu gastronomie",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne leží na Loiře v místě, kde se řeka stávala důležitou obchodní cestou mezi vnitrozemím a severem Francie. Její nepravidelný tok však komplikoval celoroční plavbu, a proto byl v 19. století vybudován kanál Roanne–Digoin. Práce začaly roku 1832 a kanál byl uveden do provozu v roce 1838; měřil přibližně 55 kilometrů a přinesl spolehlivější dopravu zboží. Přístavní čtvrť se rozvíjela kolem skladů a nábřeží, zatímco staré město uchovalo středověkou věž někdejšího hradu a kostel Saint-Étienne. Muzeum Josepha Déchelette sídlí v městském paláci a představuje archeologii i výtvarné umění. Roanne je dnes známé také gastronomií, kterou proslavila rodina Troisgros. Místní trhy a kulturní akce navazují na tuto tradici setkávání a dávají centru současný rytmus.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Roanne – Hafenstadt an der Loire mit lebendiger Gastronomie | Europe Explorer",
    "description": "Roanne verbindet den früheren Handel auf dem Fluss, industrielles Erbe und den Ruf einer bedeutenden Adresse der französischen Gastronomie. Der Hafen und der Kanal Roanne–Digoin erinnern an die Zeit des Warentransports auf dem Wasser; die Altstadt erzählt von Händlern und Handwerkern.",
    "kicker": "Eine Stadt des Kanals, des Handwerks und der Kochkunst",
    "lead": "Roanne verbindet den früheren Handel auf dem Fluss, industrielles Erbe und den Ruf einer bedeutenden Adresse der französischen Gastronomie. Der Hafen und der Kanal Roanne–Digoin erinnern an die Zeit des Warentransports auf dem Wasser; die Altstadt erzählt von Händlern und Handwerkern.",
    "support": "Die Karte führt durch die Altstadt, vorbei am Musée Déchelette und dem mittelalterlichen Burgturm bis zum Hafen und zum Beginn des Kanals Roanne–Digoin.",
    "cta": "Auf der Karte entdecken Roanne",
    "factLabel": "Schon gewusst?",
    "fact": "Der Hafen von Roanne wurde nach dem Ende des gewerblichen Schiffsverkehrs zu einem Freizeithafen und einer ruhigen Promenade umgestaltet.",
    "storyTitle": "Vom Flusshandel zur Stadt der Gastronomie",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne liegt an der Loire an einem Ort, an dem der Fluss einst eine wichtige Handelsverbindung zwischen dem Binnenland und Nordfrankreich bildete. Sein unregelmäßiger Wasserstand erschwerte jedoch die ganzjährige Schifffahrt. Deshalb entstand im 19. Jahrhundert der Kanal von Roanne nach Digoin. Die Arbeiten begannen 1832, 1838 wurde der rund 55 Kilometer lange Kanal eröffnet und bot einen zuverlässigeren Transportweg. Das Hafenviertel wuchs mit Lagerhäusern und Kais; in der Altstadt blieben der mittelalterliche Turm der früheren Burg und die Kirche Saint-Étienne erhalten. Das Musée Joseph Déchelette befindet sich in einem Stadtpalais und zeigt Archäologie und bildende Kunst. Heute ist Roanne zudem für seine Gastronomie bekannt, die besonders mit der Familie Troisgros verbunden ist.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Roanne – a Loire port town with a celebrated food culture | Europe Explorer",
    "description": "Roanne brings together the history of river trade, industrial heritage and a reputation for fine food. Its port and the Roanne–Digoin Canal recall the era when goods travelled by water, while the old centre preserves traces of merchants, craftspeople and medieval power.",
    "kicker": "A town of canals, craftsmanship and culinary heritage",
    "lead": "Roanne brings together the history of river trade, industrial heritage and a reputation for fine food. Its port and the Roanne–Digoin Canal recall the era when goods travelled by water, while the old centre preserves traces of merchants, craftspeople and medieval power.",
    "support": "The map leads through the old centre, past the Déchelette Museum and the medieval castle tower to the port and the start of the Roanne–Digoin Canal.",
    "cta": "Explore on the map Roanne",
    "factLabel": "Did you know?",
    "fact": "After commercial navigation ended, Roanne’s port became a marina and a peaceful waterside promenade.",
    "storyTitle": "From river trade to a city of gastronomy",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne stands on the Loire at a point where the river once formed an important trading route between inland France and the north. Its irregular flow made navigation unreliable throughout the year, so a canal from Roanne to Digoin was planned in the nineteenth century. Work began in 1832 and the roughly 55-kilometre waterway opened in 1838, providing a dependable route for freight. The port district grew around its quays and warehouses, while the old town retained a medieval tower from the former castle and the church of Saint-Étienne. The Joseph Déchelette Museum occupies an elegant town mansion and brings together archaeology and fine art. Roanne is now equally associated with gastronomy, especially the culinary legacy of the Troisgros family.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Roanne – puerto del Loira y ciudad de gran tradición gastronómica | Europe Explorer",
    "description": "Roanne reúne la historia del comercio fluvial, el patrimonio industrial y una reputación gastronómica destacada. El puerto y el canal de Roanne a Digoin recuerdan la época del transporte por agua, mientras que el casco antiguo conserva huellas de comerciantes, artesanos y poder medieval.",
    "kicker": "Una ciudad de canales, oficios y cultura culinaria",
    "lead": "Roanne reúne la historia del comercio fluvial, el patrimonio industrial y una reputación gastronómica destacada. El puerto y el canal de Roanne a Digoin recuerdan la época del transporte por agua, mientras que el casco antiguo conserva huellas de comerciantes, artesanos y poder medieval.",
    "support": "El mapa recorre el casco antiguo, pasa por el museo Déchelette y la torre del antiguo castillo, y llega al puerto y al inicio del canal de Roanne a Digoin.",
    "cta": "Explorar en el mapa Roanne",
    "factLabel": "¿Sabías que?",
    "fact": "Tras el fin de la navegación comercial, el puerto de Roanne se transformó en una marina y un paseo junto al agua.",
    "storyTitle": "Del comercio fluvial a la ciudad gastronómica",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne se encuentra junto al Loira, en un punto donde el río fue una importante vía comercial entre el interior y el norte de Francia. Su caudal irregular dificultaba la navegación durante todo el año, por lo que en el siglo XIX se construyó el canal de Roanne a Digoin. Las obras comenzaron en 1832 y la vía, de unos 55 kilómetros, entró en servicio en 1838 para ofrecer un transporte de mercancías más fiable. El barrio portuario creció alrededor de los muelles y almacenes; en el casco antiguo permanecen una torre medieval del antiguo castillo y la iglesia de Saint-Étienne. El museo Joseph Déchelette ocupa una mansión urbana y reúne colecciones arqueológicas y artísticas. Hoy Roanne también es conocida por su gastronomía, especialmente por el legado culinario de la familia Troisgros.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Roanne – port ligérien et ville de gastronomie | Europe Explorer",
    "description": "Roanne associe l’histoire du commerce fluvial, un patrimoine industriel et une réputation gastronomique reconnue. Le port et le canal de Roanne à Digoin rappellent l’époque du transport par voie d’eau, tandis que le centre ancien conserve les traces des marchands, des artisans et du pouvoir médiéval.",
    "kicker": "Une ville de canaux, de savoir-faire et d’art culinaire",
    "lead": "Roanne associe l’histoire du commerce fluvial, un patrimoine industriel et une réputation gastronomique reconnue. Le port et le canal de Roanne à Digoin rappellent l’époque du transport par voie d’eau, tandis que le centre ancien conserve les traces des marchands, des artisans et du pouvoir médiéval.",
    "support": "La carte traverse le vieux centre, passe par le musée Déchelette et la tour de l’ancien château, puis rejoint le port et le départ du canal de Roanne à Digoin.",
    "cta": "Explorer sur la carte Roanne",
    "factLabel": "Le saviez-vous ?",
    "fact": "Après la fin de la navigation commerciale, le port de Roanne est devenu un port de plaisance et une promenade paisible.",
    "storyTitle": "Du commerce fluvial à la ville de gastronomie",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne se trouve sur la Loire, à un endroit où le fleuve constituait autrefois un axe commercial entre l’intérieur du pays et le nord de la France. Son débit irrégulier rendait la navigation incertaine toute l’année ; au XIXe siècle, un canal reliant Roanne à Digoin fut donc aménagé. Les travaux commencèrent en 1832 et la voie d’eau, longue d’environ 55 kilomètres, ouvrit en 1838 pour fiabiliser le transport des marchandises. Le quartier portuaire se développa autour des quais et des entrepôts. Dans le centre ancien subsistent une tour médiévale de l’ancien château et l’église Saint-Étienne. Le musée Joseph Déchelette occupe un hôtel particulier et réunit archéologie et beaux-arts. Roanne est aujourd’hui également réputée pour sa gastronomie, notamment grâce à l’héritage.",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Roanne – porto sulla Loira e città della gastronomia | Europe Explorer",
    "description": "Roanne unisce la storia del commercio fluviale, il patrimonio industriale e una solida reputazione gastronomica. Il porto e il canale Roanne–Digoin ricordano l’epoca dei trasporti via acqua, mentre il centro storico conserva tracce di mercanti, artigiani e potere medievale.",
    "kicker": "Una città di canali, mestieri e cultura culinaria",
    "lead": "Roanne unisce la storia del commercio fluviale, il patrimonio industriale e una solida reputazione gastronomica. Il porto e il canale Roanne–Digoin ricordano l’epoca dei trasporti via acqua, mentre il centro storico conserva tracce di mercanti, artigiani e potere medievale.",
    "support": "La mappa attraversa il centro antico, passa dal museo Déchelette e dalla torre del castello medievale e raggiunge il porto e l’inizio del canale Roanne–Digoin.",
    "cta": "Esplora sulla mappa Roanne",
    "factLabel": "Lo sapevi?",
    "fact": "Dopo la fine della navigazione commerciale, il porto di Roanne è diventato un porto turistico e una tranquilla passeggiata sull’acqua.",
    "storyTitle": "Dal commercio fluviale alla città della gastronomia",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne sorge sulla Loira in un punto in cui il fiume era un’importante via commerciale tra l’entroterra e il nord della Francia. La portata irregolare rendeva difficile navigare durante tutto l’anno; per questo nell’Ottocento fu costruito il canale da Roanne a Digoin. I lavori iniziarono nel 1832 e il canale, lungo circa 55 chilometri, entrò in servizio nel 1838 offrendo un trasporto più affidabile. Il quartiere portuale si sviluppò attorno a banchine e magazzini; nel centro antico restano una torre medievale del castello e la chiesa di Saint-Étienne. Il museo Joseph Déchelette occupa un palazzo cittadino e riunisce archeologia e belle arti. Oggi Roanne è nota anche per la gastronomia, soprattutto per l’eredità culinaria della famiglia Troisgros.",
    "back": "Torna in Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Roanne – havenstad aan de Loire met een rijke eetcultuur | Europe Explorer",
    "description": "Roanne verbindt de geschiedenis van de rivierhandel met industrieel erfgoed en een sterke reputatie op culinair gebied. De haven en het kanaal van Roanne naar Digoin herinneren aan het goederenvervoer over water; de oude binnenstad bewaart sporen van kooplieden, ambachtslieden en middeleeuwse macht.",
    "kicker": "Een stad van kanalen, ambacht en culinaire traditie",
    "lead": "Roanne verbindt de geschiedenis van de rivierhandel met industrieel erfgoed en een sterke reputatie op culinair gebied. De haven en het kanaal van Roanne naar Digoin herinneren aan het goederenvervoer over water; de oude binnenstad bewaart sporen van kooplieden, ambachtslieden en middeleeuwse macht.",
    "support": "De kaart voert door het oude centrum, langs het Déchelette Museum en de middeleeuwse kasteeltoren naar de haven en het begin van het kanaal Roanne–Digoin.",
    "cta": "Ontdek op de kaart Roanne",
    "factLabel": "Wist je dat?",
    "fact": "Na het einde van de commerciële scheepvaart veranderde de haven van Roanne in een jachthaven en rustige wandelplek aan het water.",
    "storyTitle": "Van rivierhandel naar een gastronomische stad",
    "imageAlt": "The historic port basin and canal in Roanne",
    "story": "Roanne ligt aan de Loire op een plek waar de rivier ooit een belangrijke handelsroute vormde tussen het binnenland en Noord-Frankrijk. Door de wisselende waterstand was varen niet het hele jaar betrouwbaar. Daarom werd in de negentiende eeuw het kanaal van Roanne naar Digoin aangelegd. De werkzaamheden begonnen in 1832; in 1838 ging de ongeveer 55 kilometer lange waterweg open en werd goederenvervoer betrouwbaarder. De havenwijk groeide rond kades en pakhuizen. In de oude stad bleven een middeleeuwse toren van het vroegere kasteel en de kerk Saint-Étienne bewaard. Het Musée Joseph Déchelette is gevestigd in een stadspaleis en toont archeologie en beeldende kunst. Tegenwoordig staat Roanne ook bekend om zijn gastronomie, in het bijzonder de culinaire erfenis van de familie Troisgros.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Roanne';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
