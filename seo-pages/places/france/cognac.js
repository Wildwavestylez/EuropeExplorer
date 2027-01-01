import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/cognac'
const DESTINATION_ID='fr-cognac'
const CENTER={"lat":"45.698611","lon":"-0.328889","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO = {"src":"https://upload.wikimedia.org/wikipedia/commons/c/cc/Cognac_ch%C3%A2teau_%281%29.JPG","filePage":"https://commons.wikimedia.org/wiki/File:Cognac_ch%C3%A2teau_%281%29.JPG","author":"Père Igor","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/","width":3118,"height":2343}
const REGION_PATH='/places/france/nouvelle-aquitaine'
const COUNTRY_PATH='/places/france'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Cognac","Cognac, France","Cognac, Charente","Cognac, Nouvelle-Aquitaine"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Nová Akvitánie",
    "country": "Francie",
    "title": "Cognac – královský zámek a město na Charentě | Europe Explorer",
    "description": "Poznejte Cognac: zámek, kde se narodil František I., středověké věže Porte Saint-Jacques a historické nábřeží Charenty.",
    "kicker": "Královský zámek nad řekou Charentou",
    "lead": "Zámek, věže Saint-Jacques a historické nábřeží vytvářejí osobitou tvář města, v němž se potkává královská minulost s říčním obchodem.",
    "support": "Mapa se otevře u zámku Cognac na břehu Charenty; další cíle vybírá geografická síť Europe Exploreru.",
    "cta": "Prozkoumat Cognac na mapě",
    "storyTitle": "Zámek, královské rodiště a říční obchod",
    "factLabel": "Věděli jste?",
    "fact": "Ve zdejším zámku se 12. září 1494 narodil budoucí francouzský král František I.",
    "imageAlt": "Zámek Cognac nad řekou Charentou",
    "back": "Zpět do Nové Akvitánie",
    "story": "Cognac vyrostl na březích Charenty, kde se říční obchod spojil s výrobou vinné pálenky, která později získala jméno města. Nad řekou stojí zámek Cognac, jehož počátky sahají k pevnosti z 10. století. V 15. století se proměnil v panské sídlo a 12. září 1494 se zde narodil budoucí král František I. Renesanční přestavba dodala zámku průčelí obrácené k řece. Od roku 1795 areál využíval obchodní dům Baron Otard, který ocenil stabilní podmínky starých sklepů pro zrání destilátu. Historické centrum připomínají věže Porte Saint-Jacques, pozůstatek středověkého vstupu do města, i románský kostel Saint-Léger. Ulice Grande a nábřeží propojují památky s někdejšími obchodními domy. Cognac vypráví příběh říčního přístavu, královského rodiště a řemesla, které proslavilo Charente."
  },
  "de": {
    "locale": "de_DE",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankreich",
    "title": "Cognac – königliches Schloss an der Charente | Europe Explorer",
    "description": "Entdecken Sie Cognac mit dem Schloss, in dem Franz I. geboren wurde, den mittelalterlichen Türmen der Porte Saint-Jacques und dem historischen Flussufer.",
    "kicker": "Königliches Schloss über der Charente",
    "lead": "Schloss, Saint-Jacques-Türme und historische Ufer prägen eine Stadt, in der königliche Geschichte auf Flusshandel trifft.",
    "support": "Die Karte öffnet sich am Château de Cognac am Ufer der Charente; weitere Ziele wählt das geografische Netzwerk von Europe Explorer.",
    "cta": "Cognac auf der Karte entdecken",
    "storyTitle": "Schloss, königlicher Geburtsort und Flusshandel",
    "factLabel": "Schon gewusst?",
    "fact": "Im Château de Cognac wurde am 12. September 1494 der spätere König Franz I. geboren.",
    "imageAlt": "Château de Cognac über dem Fluss Charente",
    "back": "Zurück nach Nouvelle-Aquitaine",
    "story": "Cognac entstand an der Charente, wo Flusshandel und die Herstellung des später nach der Stadt benannten Weinbrands zusammenkamen. Das Château de Cognac geht auf eine Festung des 10. Jahrhunderts zurück. Im 15. Jahrhundert wurde es zur Residenz; am 12. September 1494 kam hier der spätere König Franz I. zur Welt. Der Renaissanceumbau gab dem Schloss seine repräsentative Flussfassade. 1795 übernahm Baron Otard das Anwesen und nutzte die alten Keller zur Reifung seiner Destillate. Das Zentrum bewahren die Türme der Porte Saint-Jacques, ein Rest des mittelalterlichen Stadttors, und die romanische Kirche Saint-Léger. Rue Grande und Flussufer verbinden die Denkmäler mit früheren Handelshäusern. Cognac erzählt von Flusshafen, königlichem Geburtsort und einem Handwerk, das die Charente prägte."
  },
  "en": {
    "locale": "en_GB",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Cognac – royal château on the River Charente | Europe Explorer",
    "description": "Explore Cognac, with the château where Francis I was born, the medieval Porte Saint-Jacques towers and the historic riverfront.",
    "kicker": "A royal château above the Charente",
    "lead": "The château, Saint-Jacques towers and old quays shape a town where royal history meets the life of a trading river port.",
    "support": "The map opens at the Château de Cognac on the Charente; nearby destinations come from Europe Explorer’s geographic network.",
    "cta": "Explore Cognac on the map",
    "storyTitle": "A château, a royal birthplace and river trade",
    "factLabel": "Did you know?",
    "fact": "The future King Francis I was born at the Château de Cognac on 12 September 1494.",
    "imageAlt": "Château de Cognac overlooking the River Charente",
    "back": "Back to Nouvelle-Aquitaine",
    "story": "Cognac grew along the Charente, where river trade met the production of the wine spirit that later took the town’s name. The Château de Cognac began as a tenth-century fortress. It became a lordly residence in the fifteenth century, and on 12 September 1494 the future King Francis I was born here. Renaissance rebuilding gave the château its ceremonial river façade. In 1795 Baron Otard acquired the property and used the old cellars to age eaux-de-vie. The historic centre preserves the towers of the Porte Saint-Jacques, a remnant of the medieval town entrance, and the Romanesque church of Saint-Léger. Rue Grande and the quays link these landmarks with former trading houses. Cognac brings together a river port, royal history and a craft that made the Charente famous."
  },
  "es": {
    "locale": "es_ES",
    "region": "Nueva Aquitania",
    "country": "Francia",
    "title": "Cognac – castillo real a orillas del Charente | Europe Explorer",
    "description": "Descubre Cognac, el castillo donde nació Francisco I, las torres medievales de la Porte Saint-Jacques y el histórico paseo fluvial.",
    "kicker": "Un castillo real sobre el río Charente",
    "lead": "El castillo, las torres Saint-Jacques y los antiguos muelles definen una ciudad donde la historia real se encuentra con el comercio fluvial.",
    "support": "El mapa se abre junto al Château de Cognac, a orillas del Charente; otros destinos proceden de la red geográfica de Europe Explorer.",
    "cta": "Explorar Cognac en el mapa",
    "storyTitle": "Castillo, cuna real y comercio fluvial",
    "factLabel": "¿Sabías que…?",
    "fact": "El futuro rey Francisco I nació en el Château de Cognac el 12 de septiembre de 1494.",
    "imageAlt": "Castillo de Cognac sobre el río Charente",
    "back": "Volver a Nueva Aquitania",
    "story": "Cognac creció a orillas del Charente, donde el comercio fluvial se unió a la producción del aguardiente que más tarde tomó el nombre de la ciudad. El Château de Cognac se originó como fortaleza del siglo X. En el siglo XV se convirtió en residencia señorial y el 12 de septiembre de 1494 nació allí el futuro rey Francisco I. La reforma renacentista dio al castillo su fachada hacia el río. En 1795 Baron Otard adquirió el edificio y aprovechó las antiguas bodegas para la crianza de aguardientes. El centro conserva las torres de la Porte Saint-Jacques, vestigio de la entrada medieval, y la iglesia románica de Saint-Léger. La rue Grande y los muelles enlazan estos monumentos con antiguas casas comerciales. Cognac reúne un puerto fluvial, historia real y un oficio que dio fama a Charente."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Nouvelle-Aquitaine",
    "country": "France",
    "title": "Cognac – château royal au bord de la Charente | Europe Explorer",
    "description": "Découvrez Cognac, le château où naquit François Ier, les tours médiévales de la porte Saint-Jacques et les quais historiques.",
    "kicker": "Un château royal au-dessus de la Charente",
    "lead": "Le château, les tours Saint-Jacques et les quais anciens dessinent une ville où l’histoire royale rencontre le commerce fluvial.",
    "support": "La carte s’ouvre près du château de Cognac, au bord de la Charente ; les autres destinations proviennent du réseau géographique d’Europe Explorer.",
    "cta": "Explorer Cognac sur la carte",
    "storyTitle": "Château, naissance royale et commerce fluvial",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le futur roi François Ier est né au château de Cognac le 12 septembre 1494.",
    "imageAlt": "Château de Cognac dominant la rivière Charente",
    "back": "Retour en Nouvelle-Aquitaine",
    "story": "Cognac s’est développée sur les rives de la Charente, où le commerce fluvial a accompagné la production de l’eau-de-vie qui a pris le nom de la ville. Le château de Cognac domine le fleuve ; ses origines remontent à une forteresse du Xe siècle. Devenu demeure seigneuriale au XVe siècle, il voit naître François Ier le 12 septembre 1494. La Renaissance lui donne une façade tournée vers la rivière. En 1795, la maison Baron Otard acquiert le château et utilise les anciennes caves pour le vieillissement des eaux-de-vie. Dans le centre, les tours de la porte Saint-Jacques rappellent l’entrée médiévale et l’église romane Saint-Léger témoigne de l’ancien prieuré. Rue Grande et quais relient les monuments aux maisons de négoce. Cognac unit héritage royal, port fluvial et savoir-faire local."
  },
  "it": {
    "locale": "it_IT",
    "region": "Nuova Aquitania",
    "country": "Francia",
    "title": "Cognac – castello reale sulle rive della Charente | Europe Explorer",
    "description": "Scopri Cognac, il castello dove nacque Francesco I, le torri medievali della Porte Saint-Jacques e gli storici moli sul fiume.",
    "kicker": "Un castello reale sopra la Charente",
    "lead": "Il castello, le torri Saint-Jacques e gli antichi quai raccontano una città dove storia regale e commercio fluviale si incontrano.",
    "support": "La mappa si apre presso il castello di Cognac sulla Charente; gli altri luoghi provengono dalla rete geografica di Europe Explorer.",
    "cta": "Esplora Cognac sulla mappa",
    "storyTitle": "Castello, nascita reale e commercio fluviale",
    "factLabel": "Lo sapevi?",
    "fact": "Il futuro re Francesco I nacque nel castello di Cognac il 12 settembre 1494.",
    "imageAlt": "Castello di Cognac affacciato sul fiume Charente",
    "back": "Torna in Nuova Aquitania",
    "story": "Cognac si è sviluppata sulle rive della Charente, dove il commercio fluviale si è intrecciato con la produzione dell’acquavite che ha preso il nome della città. Il castello di Cognac nacque come fortezza nel X secolo. Nel XV secolo divenne una residenza signorile e il 12 settembre 1494 vi nacque il futuro re Francesco I. Le trasformazioni rinascimentali gli diedero una facciata rivolta verso il fiume. Nel 1795 la casa Baron Otard acquistò il castello e usò le antiche cantine per l’invecchiamento delle acquaviti. Il centro conserva le torri della Porte Saint-Jacques, resto dell’accesso medievale, e la chiesa romanica di Saint-Léger. Rue Grande e i quai collegano i monumenti alle antiche case commerciali. Cognac unisce porto fluviale, storia regale e savoir-faire locale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Nouvelle-Aquitaine",
    "country": "Frankrijk",
    "title": "Cognac – koninklijk kasteel aan de Charente | Europe Explorer",
    "description": "Ontdek Cognac met het kasteel waar Frans I werd geboren, de middeleeuwse torens van de Porte Saint-Jacques en de historische rivierkade.",
    "kicker": "Een koninklijk kasteel boven de Charente",
    "lead": "Het kasteel, de Saint-Jacques-torens en de oude kades geven de stad haar karakter, waar koninklijke geschiedenis en rivierhandel samenkomen.",
    "support": "De kaart opent bij het Château de Cognac aan de Charente; andere bestemmingen komen uit het geografische netwerk van Europe Explorer.",
    "cta": "Ontdek Cognac op de kaart",
    "storyTitle": "Kasteel, koninklijke geboorte en rivierhandel",
    "factLabel": "Wist je dat?",
    "fact": "De latere koning Frans I werd op 12 september 1494 geboren in het Château de Cognac.",
    "imageAlt": "Château de Cognac boven de rivier de Charente",
    "back": "Terug naar Nouvelle-Aquitaine",
    "story": "Cognac groeide aan de oevers van de Charente, waar rivierhandel samenkwam met de productie van de wijndistillaat die later de naam van de stad kreeg. Het Château de Cognac ontstond als vesting in de tiende eeuw. In de vijftiende eeuw werd het een adellijke residentie; op 12 september 1494 werd hier de latere koning Frans I geboren. De renaissanceverbouwing gaf het kasteel een gevel aan de rivierzijde. In 1795 verwierf Baron Otard het gebouw en gebruikte de oude kelders voor de rijping van eaux-de-vie. Het centrum bewaart de torens van de Porte Saint-Jacques, een overblijfsel van de middeleeuwse stadspoort, en de romaanse kerk Saint-Léger. Rue Grande en de kades verbinden deze monumenten met vroegere handelshuizen. Zo verbindt Cognac rivierhandel, koninklijke geschiedenis en vakmanschap."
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
