import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/annecy'
const DESTINATION_ID='fr-annecy'
const CENTER={lat:'45.898640',lon:'6.127541',zoom:'17'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Annecy_-_Palais_de_l'Isle.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Annecy_-_Palais_de_l'Isle.jpg","author":"Tiia Monto","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3434,"height":2401}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Annecy","Annecy, France","Annecy, Haute-Savoie","Annecy, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Annecy – kanály, hrad a jezero | Europe Explorer",
    "description": "Annecy spojuje středověké kanály, Palais de l’Île, hrad a jezero pod alpskými vrcholy.",
    "kicker": "Město kanálů pod Alpami",
    "lead": "Annecy propojuje středověké uličky, vodní kanály a jezero obklopené alpskými horami.",
    "support": "Mapa vás provede od Palais de l’Île a hradu Annecy ke kanálům Thiou, mostům a jezerním promenádám.",
    "cta": "Prozkoumat Annecy na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Palais de l’Île stojí na skalnatém ostrůvku v řece Thiou a jeho nejstarší části pocházejí z 12. století.",
    "storyTitle": "Od římského Boutae k benátským kanálům",
    "imageAlt": "Palais de l’Île na řece Thiou v historickém centru Annecy",
    "story": "Annecy vyrostlo u jezera, kde řeka Thiou protéká starým městem. Už v neolitu zde stály osady na kůlech a římské Boutae leželo na cestě mezi Ženevou a Itálií. Středověké město se rozvíjelo kolem hradu hrabat ze Ženevy a kanálů, které poháněly mlýny a dílny. Palais de l’Île, sevřený rameny Thiou, sloužil jako opevněné sídlo, správní budova, soud i vězení; dnes připomíná architektonické dědictví města. Nad střechami se zvedá hrad Annecy, jehož nejstarší části odkazují na ženevské a savojské rody. Město ovlivnily náboženské proměny spojené s Františkem Saleským i připojení Savojska k Francii. Podloubí, mosty a nábřeží dodnes ukazují, jak voda formovala každodenní život. Za historickými fasádami se otevírá jezero a výhled na horské štíty.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Annecy – Kanäle, Schloss und See | Europe Explorer",
    "description": "Annecy verbindet mittelalterliche Kanäle, den Palais de l’Île, das Schloss und einen See vor den Alpen.",
    "kicker": "Stadt der Kanäle am Alpenrand",
    "lead": "Annecy vereint mittelalterliche Gassen, Wasserläufe und einen See vor der Kulisse der Alpen.",
    "support": "Die Karte führt vom Palais de l’Île und dem Schloss zu den Kanälen des Thiou, Brücken und Uferpromenaden.",
    "cta": "Annecy auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Der Palais de l’Île steht auf einer Felseninsel im Thiou; seine ältesten Teile stammen aus dem 12. Jahrhundert.",
    "storyTitle": "Vom römischen Boutae zur Stadt der Kanäle",
    "imageAlt": "Der Palais de l’Île am Fluss Thiou in der Altstadt von Annecy",
    "story": "Annecy entstand am Seeufer, wo der Thiou durch die Altstadt fließt. Schon im Neolithikum lagen Pfahlbausiedlungen am Wasser; das römische Boutae befand sich an einer Route zwischen Genf und Italien. Die mittelalterliche Stadt entwickelte sich rund um die Burg der Grafen von Genf und entlang der Kanäle, deren Wasser Mühlen und Werkstätten antrieb. Der Palais de l’Île zwischen den Armen des Thiou diente als befestigter Sitz, Verwaltungsgebäude, Gericht und Gefängnis; heute erinnert er an das bauliche Erbe der Stadt. Über den Dächern erhebt sich das Château d’Annecy, dessen älteste Teile an die Genfer und Savoyer Dynastien erinnern. Religiöse Veränderungen um Franz von Sales und der Anschluss Savoyens an Frankreich prägten die Geschichte.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Annecy – canals, castle and alpine lake | Europe Explorer",
    "description": "Annecy brings together medieval canals, the Palais de l’Île, a hilltop castle and a lake framed by the Alps.",
    "kicker": "A canal city beneath the Alps",
    "lead": "Annecy combines medieval lanes, flowing waterways and a lakeshore framed by Alpine peaks.",
    "support": "The map guides you from the Palais de l’Île and the castle to the Thiou canals, bridges and lakeside promenades.",
    "cta": "Explore Annecy on the map",
    "factLabel": "Did you know?",
    "fact": "The Palais de l’Île stands on a rocky island in the Thiou, with its oldest sections dating from the twelfth century.",
    "storyTitle": "From Roman Boutae to a city of canals",
    "imageAlt": "The Palais de l’Île on the Thiou River in Annecy’s historic centre",
    "story": "Annecy grew beside the lake where the Thiou River winds through the old town. Lakeshore settlements date back to the Neolithic period, while Roman Boutae stood on a route between Geneva and Italy. The medieval town developed around the castle of the Counts of Geneva and along channels whose water powered mills and workshops. Set between two branches of the Thiou, the Palais de l’Île served as a fortified residence, an administrative building, a courthouse and a prison; today it interprets the town’s architectural heritage. Above the rooftops rises the Château d’Annecy, whose oldest sections recall the Genevan and Savoyard dynasties. Religious change associated with Francis de Sales and Savoy’s later union with France also shaped the town.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Annecy – canales, castillo y lago alpino | Europe Explorer",
    "description": "Annecy reúne canales medievales, el Palais de l’Île, un castillo elevado y un lago rodeado por los Alpes.",
    "kicker": "La ciudad de los canales bajo los Alpes",
    "lead": "Annecy combina callejuelas medievales, cursos de agua y una orilla enmarcada por las cumbres alpinas.",
    "support": "El mapa te guía desde el Palais de l’Île y el castillo hasta los canales del Thiou, los puentes y los paseos junto al lago.",
    "cta": "Explorar Annecy en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El Palais de l’Île se alza sobre un islote rocoso del Thiou y sus partes más antiguas datan del siglo XII.",
    "storyTitle": "De la Boutae romana a la ciudad de los canales",
    "imageAlt": "El Palais de l’Île sobre el río Thiou en el centro histórico de Annecy",
    "story": "Annecy creció junto al lago, donde el río Thiou atraviesa el casco antiguo. En sus orillas hubo poblados lacustres desde el Neolítico, mientras que la localidad romana de Boutae ocupaba una ruta entre Ginebra e Italia. La ciudad medieval se desarrolló alrededor del castillo de los condes de Ginebra y junto a canales cuya corriente movía molinos y talleres. El Palais de l’Île, encajado entre dos brazos del Thiou, fue residencia fortificada, edificio administrativo, tribunal y prisión; hoy explica el patrimonio arquitectónico local. Sobre los tejados se alza el castillo de Annecy, cuyas partes antiguas recuerdan a las dinastías ginebrina y saboyana. También dejaron huella los cambios religiosos vinculados a Francisco de Sales y la incorporación de Saboya a Francia.",
    "back": "Volver a Auvergne-Rhône-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Annecy – canaux, château et lac alpin | Europe Explorer",
    "description": "Annecy associe canaux médiévaux, Palais de l’Île, château sur les hauteurs et lac entouré par les Alpes.",
    "kicker": "La ville des canaux au pied des Alpes",
    "lead": "Annecy réunit ruelles médiévales, cours d’eau et rives ouvertes sur les sommets alpins.",
    "support": "La carte vous conduit du Palais de l’Île et du château aux canaux du Thiou, aux ponts et aux promenades du lac.",
    "cta": "Explorer Annecy sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Palais de l’Île occupe un îlot rocheux du Thiou ; ses parties les plus anciennes remontent au XIIe siècle.",
    "storyTitle": "De Boutae romaine à la ville des canaux",
    "imageAlt": "Le Palais de l’Île sur le Thiou dans le centre historique d’Annecy",
    "story": "Annecy s’est développée au bord du lac, là où le Thiou traverse la vieille ville. Des habitats lacustres occupaient déjà ses rives au Néolithique, tandis que la cité romaine de Boutae se trouvait sur un axe entre Genève et l’Italie. La ville médiévale s’est organisée autour du château des comtes de Genève et des canaux dont l’eau faisait fonctionner moulins et ateliers. Posé entre deux bras du Thiou, le Palais de l’Île fut demeure fortifiée, bâtiment administratif, tribunal et prison ; il accueille aujourd’hui un centre consacré à l’architecture et au patrimoine. Au-dessus des toits se dresse le château d’Annecy, dont les parties anciennes rappellent les dynasties genevoise et savoyarde. Les transformations liées à François de Sales, puis le rattachement de la Savoie à la France, ont marqu",
    "back": "Retour en Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francia",
    "title": "Annecy – canali, castello e lago alpino | Europe Explorer",
    "description": "Annecy unisce canali medievali, Palais de l’Île, castello panoramico e un lago incorniciato dalle Alpi.",
    "kicker": "La città dei canali ai piedi delle Alpi",
    "lead": "Annecy combina vicoli medievali, corsi d’acqua e rive aperte sulle cime alpine.",
    "support": "La mappa conduce dal Palais de l’Île e dal castello ai canali del Thiou, ai ponti e alle passeggiate sul lago.",
    "cta": "Esplora Annecy sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il Palais de l’Île sorge su un isolotto roccioso del Thiou; le sue parti più antiche risalgono al XII secolo.",
    "storyTitle": "Dalla Boutae romana alla città dei canali",
    "imageAlt": "Il Palais de l’Île sul fiume Thiou nel centro storico di Annecy",
    "story": "Annecy è cresciuta sulle rive del lago, dove il fiume Thiou attraversa il centro storico. Insediamenti su palafitte esistevano già nel Neolitico, mentre la romana Boutae sorgeva lungo una via tra Ginevra e l’Italia. La città medievale si sviluppò attorno al castello dei conti di Ginevra e lungo i canali, la cui acqua azionava mulini e laboratori. Il Palais de l’Île, stretto tra due rami del Thiou, fu residenza fortificata, edificio amministrativo, tribunale e prigione; oggi racconta il patrimonio architettonico della città. Sopra i tetti si innalza il castello di Annecy, le cui parti più antiche ricordano le dinastie ginevrina e sabauda. La città fu segnata dai cambiamenti legati a Francesco di Sales e dall’annessione della Savoia alla Francia.",
    "back": "Torna ad Auvergne-Rhône-Alpes"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Annecy – kanalen, kasteel en Alpenmeer | Europe Explorer",
    "description": "Annecy verenigt middeleeuwse kanalen, het Palais de l’Île, een kasteel op de heuvel en een meer tussen de Alpen.",
    "kicker": "Kanalenstad aan de voet van de Alpen",
    "lead": "Annecy combineert middeleeuwse straatjes, stromend water en een oever met uitzicht op Alpentoppen.",
    "support": "De kaart leidt van het Palais de l’Île en het kasteel naar de kanalen van de Thiou, bruggen en promenades langs het meer.",
    "cta": "Ontdek Annecy op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Het Palais de l’Île staat op een rotsachtig eilandje in de Thiou; de oudste delen dateren uit de twaalfde eeuw.",
    "storyTitle": "Van Romeins Boutae naar de stad van de kanalen",
    "imageAlt": "Het Palais de l’Île aan de rivier Thiou in het historische centrum van Annecy",
    "story": "Annecy groeide aan het meer, waar de rivier Thiou door de oude stad stroomt. Langs de oevers lagen al in het neolithicum paalwoningen; de Romeinse nederzetting Boutae lag aan een route tussen Genève en Italië. De middeleeuwse stad ontwikkelde zich rond het kasteel van de graven van Genève en langs kanalen waarvan het water molens en werkplaatsen aandreef. Het Palais de l’Île, ingeklemd tussen twee armen van de Thiou, diende als versterkte woning, bestuursgebouw, rechtbank en gevangenis; tegenwoordig vertelt het over het erfgoed van de stad. Boven de daken torent het Château d’Annecy uit, waarvan de oudste delen herinneren aan de Geneefse en Savoyaardse dynastieën. Ook veranderingen rond Franciscus van Sales en de aansluiting van Savoye bij Frankrijk hebben de stad gevormd.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Annecy';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
