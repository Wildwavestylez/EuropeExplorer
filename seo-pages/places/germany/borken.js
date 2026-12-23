import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/borken'
const DESTINATION_ID='de-borken'
const CENTER={lat:'51.8430',lon:'6.8570',zoom:'15'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={src:'https://commons.wikimedia.org/wiki/Special:FilePath/Borken%2C_Sint-Remigiustsjerke.jpg',filePage:'https://commons.wikimedia.org/wiki/File:Borken,_Sint-Remigiustsjerke.jpg',author:'RomkeHoekstra',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}
const REGION_PATH='/places/germany/nordrhein-westfalen'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "country": "Německo",
    "region": "Severní Porýní-Vestfálsko",
    "title": "Borken – město pěti věží a historického Münsterlandu | Europe Explorer",
    "description": "Objevte Borken v západním Münsterlandu: pět středověkých městských věží, kostel sv. Remigia, historické centrum a kulturní fórum FARB.",
    "kicker": "Pět středověkých věží a klidný rytmus západního Münsterlandu",
    "lead": "Borken zve do historického centra, kde se středověké městské věže potkávají s živým tržištěm, gotickým kostelem sv. Remigia a moderním kulturním fórem v budově staré radnice.",
    "support": "Prozkoumejte na mapě Europe Exploreru historické centrum, pět věží, FARB, vodní hrad Gemen i zelené okolí Münsterlandu.",
    "cta": "Prozkoumat Borken na mapě",
    "storyTitle": "Město, které si uchovalo pět strážců minulosti",
    "factLabel": "Věděli jste?",
    "fact": "Z původních osmi městských věží Borkenu se dochovalo pět, které dnes propojuje krátká pěší trasa.",
    "imageAlt": "Gotický kostel svatého Remigia v Borkenu",
    "back": "Zpět do Německa",
    "story": "Borken leží v západním Münsterlandu, nedaleko nizozemských hranic, a jeho historie je stále čitelná v ulicích starého centra. Město získalo městská práva ve středověku a postupně se opevnilo příkopy, branami a osmi věžemi. Z někdejšího obranného systému zůstalo pět věží, které dnes tvoří osobitou pěší trasu kolem historického jádra. Nad tržištěm se zvedá kostel sv. Remigia, zatímco FARB – Forum Altes Rathaus Borken – propojuje starou radnici a gotický kostel Heilig Geist v současný kulturní prostor s muzeem, výstavami a turistickými informacemi. Za městem připomíná vodní hrad Gemen šlechtickou minulost regionu. Borken přitom neztrácí svůj klidný charakter: městské uličky, zelené parky a stezky podél říčky Aa zvou k pomalému objevování, které snadno přeroste v cyklovýlet po Münsterlandu."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Nordrhein-Westfalen",
    "title": "Borken – die Stadt der fünf Türme im westlichen Münsterland | Europe Explorer",
    "description": "Entdecken Sie Borken im westlichen Münsterland mit fünf mittelalterlichen Stadttürmen, St. Remigius, historischem Zentrum und dem Kulturforum FARB.",
    "kicker": "Fünf mittelalterliche Türme und westmünsterländische Gelassenheit",
    "lead": "Im historischen Zentrum von Borken treffen erhaltene Stadttürme auf einen lebendigen Marktplatz, die gotische St.-Remigius-Kirche und das moderne Kulturforum im Alten Rathaus.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, fünf Türme, das FARB, die Wasserburg Gemen und das grüne Münsterland.",
    "cta": "Borken auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit fünf steinernen Erinnerungen",
    "factLabel": "Schon gewusst?",
    "fact": "Von Borkens einst acht Stadttürmen sind fünf erhalten geblieben. Sie lassen sich heute auf einem kurzen Rundgang erkunden.",
    "imageAlt": "Gotische St.-Remigius-Kirche in Borken",
    "back": "Zurück nach Deutschland",
    "story": "Borken liegt im westlichen Münsterland, nahe der niederländischen Grenze, und seine Geschichte ist im alten Stadtkern bis heute sichtbar. Im Mittelalter erhielt der Ort Stadtrechte und wurde nach und nach mit Gräben, Toren und acht Türmen befestigt. Von dieser einstigen Verteidigungsanlage sind fünf Türme geblieben, die heute einen besonderen Spaziergang rund um die historische Innenstadt bilden. Über dem Marktplatz erhebt sich die St.-Remigius-Kirche. Das FARB – Forum Altes Rathaus Borken – vereint das historische Rathaus und die gotische Heilig-Geist-Kirche zu einem modernen Kulturort mit Stadtmuseum, Ausstellungen und Tourist-Information. Am Stadtrand erzählt die Wasserburg Gemen von der adeligen Vergangenheit der Region. Zugleich bewahrt Borken einen entspannten Charakter: kleine Straßen, grüne Parks und Wege entlang der Borkener Aa laden zum langsamen Entdecken ein, das sich leicht zu einer Radtour durch das Münsterland erweitern lässt."
  },
  "en": {
    "locale": "en_US",
    "country": "Germany",
    "region": "North Rhine-Westphalia",
    "title": "Borken – the town of five towers in western Münsterland | Europe Explorer",
    "description": "Explore Borken in western Münsterland, with five medieval town towers, St Remigius Church, a historic centre and the FARB cultural forum.",
    "kicker": "Five medieval towers and the easy-going spirit of western Münsterland",
    "lead": "Borken’s historic centre brings together surviving medieval towers, a lively market square, Gothic St Remigius Church and a contemporary cultural forum inside the old town hall.",
    "support": "Explore the old town, five towers, FARB, Gemen moated castle and the green Münsterland around Borken on the Europe Explorer map.",
    "cta": "Explore Borken on the map",
    "storyTitle": "A town watched over by five surviving towers",
    "factLabel": "Did you know?",
    "fact": "Five of Borken’s original eight town towers survive today and are linked by a short walking route around the old centre.",
    "imageAlt": "Gothic St Remigius Church in Borken",
    "back": "Back to Germany",
    "story": "Borken lies in western Münsterland, close to the Dutch border, and its past remains visible in the streets of the old centre. The settlement received town rights in the Middle Ages and gradually gained a defensive system of moats, gates and eight towers. Five of those towers have survived, now forming a distinctive walking route around the historic core. St Remigius Church rises near the market square, while FARB—the Forum Altes Rathaus Borken—brings the former town hall and the Gothic Holy Spirit Church together as a modern cultural venue with a town museum, exhibitions and tourist information. On the edge of town, Gemen moated castle recalls the region’s aristocratic history. Borken still feels relaxed and approachable: quiet streets, green parks and paths beside the Borkener Aa invite visitors to explore at an unhurried pace, easily extending a town visit into a cycling trip through Münsterland."
  },
  "es": {
    "locale": "es_ES",
    "country": "Alemania",
    "region": "Renania del Norte-Westfalia",
    "title": "Borken – la ciudad de las cinco torres en Münsterland | Europe Explorer",
    "description": "Descubre Borken, en el oeste de Münsterland: cinco torres medievales, la iglesia de San Remigio, un centro histórico y el foro cultural FARB.",
    "kicker": "Cinco torres medievales y el ritmo tranquilo de Münsterland",
    "lead": "El centro histórico de Borken reúne torres medievales conservadas, una animada plaza del mercado, la iglesia gótica de San Remigio y un espacio cultural en el antiguo ayuntamiento.",
    "support": "Explora en el mapa de Europe Explorer el casco antiguo, las cinco torres, FARB, el castillo de Gemen y los paisajes verdes de Münsterland.",
    "cta": "Explorar Borken en el mapa",
    "storyTitle": "Una ciudad que conserva cinco guardianes de piedra",
    "factLabel": "¿Sabías que…?",
    "fact": "De las ocho torres que tuvo Borken, cinco siguen en pie y se pueden recorrer en una breve ruta a pie por el centro histórico.",
    "imageAlt": "Iglesia gótica de San Remigio en Borken",
    "back": "Volver a Alemania",
    "story": "Borken se encuentra en el oeste de Münsterland, cerca de la frontera neerlandesa, y su pasado todavía se reconoce en las calles del centro antiguo. En la Edad Media obtuvo derechos de ciudad y fue reforzando sus defensas con fosos, puertas y ocho torres. De aquel sistema defensivo se conservan cinco torres, hoy enlazadas en un paseo singular alrededor del casco histórico. Junto a la plaza del mercado se alza la iglesia de San Remigio. FARB, el Foro del Antiguo Ayuntamiento de Borken, reúne el histórico consistorio y la iglesia gótica del Espíritu Santo en un espacio cultural moderno con museo municipal, exposiciones e información turística. A las afueras, el castillo de Gemen recuerda el pasado aristocrático de la región. Borken mantiene además un ambiente sereno: sus calles, parques y senderos junto al río Aa invitan a descubrirlo sin prisa y a continuar en bicicleta por los paisajes de Münsterland."
  },
  "fr": {
    "locale": "fr_FR",
    "country": "Allemagne",
    "region": "Rhénanie-du-Nord-Westphalie",
    "title": "Borken – la ville aux cinq tours du Münsterland occidental | Europe Explorer",
    "description": "Découvrez Borken, dans le Münsterland occidental : cinq tours médiévales, l’église Saint-Remigius, un centre historique et le forum culturel FARB.",
    "kicker": "Cinq tours médiévales et la douceur du Münsterland occidental",
    "lead": "Le centre historique de Borken associe des tours médiévales préservées, une place du marché animée, l’église gothique Saint-Remigius et un espace culturel installé dans l’ancien hôtel de ville.",
    "support": "Explorez sur la carte Europe Explorer la vieille ville, les cinq tours, le FARB, le château d’eau de Gemen et les paysages verdoyants du Münsterland.",
    "cta": "Explorer Borken sur la carte",
    "storyTitle": "Une ville gardée par cinq témoins de pierre",
    "factLabel": "Le saviez-vous ?",
    "fact": "Cinq des huit anciennes tours de Borken sont encore debout et se découvrent lors d’une courte promenade autour du centre historique.",
    "imageAlt": "Église gothique Saint-Remigius à Borken",
    "back": "Retour en Allemagne",
    "story": "Borken se situe dans le Münsterland occidental, près de la frontière néerlandaise, et son passé reste lisible dans les rues du vieux centre. La localité obtint des droits urbains au Moyen Âge et se dota peu à peu de fossés, de portes et de huit tours défensives. Cinq de ces tours ont traversé les siècles et dessinent aujourd’hui un itinéraire original autour du cœur historique. Près de la place du marché s’élève l’église Saint-Remigius. Le FARB, Forum Altes Rathaus Borken, réunit l’ancien hôtel de ville et l’église gothique du Saint-Esprit dans un lieu culturel contemporain, avec musée municipal, expositions et office de tourisme. À la périphérie, le château d’eau de Gemen évoque l’histoire aristocratique de la région. Borken conserve une atmosphère paisible : ruelles, parcs et chemins le long de la rivière Aa invitent à la découverte tranquille, que l’on peut prolonger à vélo dans les paysages du Münsterland."
  },
  "it": {
    "locale": "it_IT",
    "country": "Germania",
    "region": "Renania Settentrionale-Vestfalia",
    "title": "Borken – la città delle cinque torri nel Münsterland occidentale | Europe Explorer",
    "description": "Scopri Borken, nel Münsterland occidentale: cinque torri medievali, la chiesa di San Remigio, il centro storico e il forum culturale FARB.",
    "kicker": "Cinque torri medievali e il ritmo tranquillo del Münsterland occidentale",
    "lead": "Il centro storico di Borken unisce torri medievali conservate, una vivace piazza del mercato, la chiesa gotica di San Remigio e un moderno spazio culturale nell’antico municipio.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, le cinque torri, FARB, il castello con fossato di Gemen e il verde Münsterland.",
    "cta": "Esplora Borken sulla mappa",
    "storyTitle": "Una città custodita da cinque torri della memoria",
    "factLabel": "Lo sapevi?",
    "fact": "Delle otto torri che un tempo difendevano Borken, cinque sono ancora visibili e collegate da un breve itinerario a piedi.",
    "imageAlt": "Chiesa gotica di San Remigio a Borken",
    "back": "Torna in Germania",
    "story": "Borken si trova nel Münsterland occidentale, vicino al confine olandese, e il suo passato è ancora leggibile nelle strade del centro antico. Nel Medioevo ottenne i diritti di città e sviluppò progressivamente un sistema difensivo con fossati, porte e otto torri. Cinque di queste strutture sono sopravvissute e oggi formano un percorso suggestivo attorno al nucleo storico. Vicino alla piazza del mercato sorge la chiesa di San Remigio. FARB, Forum Altes Rathaus Borken, riunisce l’antico municipio e la chiesa gotica dello Spirito Santo in un moderno luogo culturale con museo cittadino, mostre e informazioni turistiche. Ai margini della città, il castello con fossato di Gemen racconta il passato nobiliare della regione. Borken conserva un’atmosfera rilassata: stradine, parchi e sentieri lungo il fiume Aa invitano a scoprire con calma, magari proseguendo in bicicletta tra i paesaggi del Münsterland."
  },
  "nl": {
    "locale": "nl_NL",
    "country": "Duitsland",
    "region": "Noordrijn-Westfalen",
    "title": "Borken – de stad van vijf torens in het westelijke Münsterland | Europe Explorer",
    "description": "Ontdek Borken in het westelijke Münsterland met vijf middeleeuwse stadstorens, de Sint-Remigiuskerk, een historisch centrum en cultuurforum FARB.",
    "kicker": "Vijf middeleeuwse torens en de rustige sfeer van het westelijke Münsterland",
    "lead": "In het historische centrum van Borken komen bewaard gebleven middeleeuwse torens, een levendig marktplein, de gotische Sint-Remigiuskerk en een modern cultuurcentrum in het oude stadhuis samen.",
    "support": "Verken op de Europe Explorer-kaart de oude binnenstad, vijf torens, FARB, waterburcht Gemen en het groene Münsterland.",
    "cta": "Ontdek Borken op de kaart",
    "storyTitle": "Een stad met vijf stenen herinneringen",
    "factLabel": "Wist je dat?",
    "fact": "Van de oorspronkelijke acht stadstorens van Borken zijn er vijf bewaard gebleven; ze vormen samen een korte wandelroute rond het oude centrum.",
    "imageAlt": "Gotische Sint-Remigiuskerk in Borken",
    "back": "Terug naar Duitsland",
    "story": "Borken ligt in het westelijke Münsterland, vlak bij de Nederlandse grens, en het verleden is nog goed zichtbaar in de straten van het oude centrum. In de middeleeuwen kreeg de plaats stadsrechten en werd ze geleidelijk versterkt met grachten, poorten en acht torens. Vijf van die torens zijn behouden en vormen nu een bijzondere wandelroute rond de historische kern. Bij het marktplein staat de Sint-Remigiuskerk. FARB, het Forum Altes Rathaus Borken, brengt het oude raadhuis en de gotische Heilige-Geestkerk samen in een eigentijdse culturele plek met stadsmuseum, tentoonstellingen en toeristeninformatie. Aan de rand van de stad herinnert waterburcht Gemen aan de adellijke geschiedenis van de streek. Borken heeft nog altijd een ontspannen karakter: rustige straatjes, groene parken en paden langs de Aa nodigen uit om op je gemak te ontdekken en de tocht eventueel op de fiets door het Münsterland voort te zetten."
  }
}

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Borken','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'North Rhine-Westphalia, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Borken','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Borken</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Borken</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="3713" height="5201" fetchpriority="high"><figcaption class="photo-credit">© ${PHOTO.author} · <a href="${PHOTO.filePage}" rel="noopener">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="noopener">${PHOTO.license}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><aside class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</aside></section>${discovery}</main><footer class="foot"><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a><span>EUROPE EXPLORER · DISCOVER EUROPE</span></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=300,s-maxage=3600'}})}
