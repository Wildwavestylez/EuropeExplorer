import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/france/thonon-les-bains'
const DESTINATION_ID='fr-thonon-les-bains'
const CENTER={lat:'46.373200',lon:'6.478240',zoom:'17'}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Thonon-les-Bains._Ch%C3%A2teau_de_Ripaille._%283%29._2015-06-21.JPG?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Thonon-les-Bains._Ch%C3%A2teau_de_Ripaille._(3)._2015-06-21.JPG","author":"Espirat","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":4000,"height":3000}
const REGION_PATH='/places/france/auvergne-rhone-alpes'
const COUNTRY_PATH='/places/france'
const ALIASES=["Thonon-les-Bains","Thonon les Bains","Thonon-les-Bains, France","Thonon-les-Bains, Haute-Savoie","Thonon-les-Bains, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Thonon-les-Bains – zámek Ripaille a Ženevské jezero | Europe Explorer",
    "description": "Thonon-les-Bains spojuje savojské dědictví, lázeňskou tradici a zámek Ripaille na břehu Ženevského jezera.",
    "kicker": "Savojské dědictví nad Ženevským jezerem",
    "lead": "Thonon-les-Bains propojuje historické centrum Chablais, lázeňskou tradici a pobřeží Ženevského jezera.",
    "support": "Mapa vás provede od baziliky a přístavu Rives k zámku Ripaille, vinicím a promenádám nad jezerem.",
    "cta": "Prozkoumat Thonon-les-Bains na mapě",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Ripaille byl sídlem savojského vévody Amadea VIII. a později kartuziánským klášterem.",
    "storyTitle": "Mezi savojskými vévody a lázeňskou tradicí",
    "imageAlt": "Zámek Ripaille se čtyřmi věžemi u Ženevského jezera v Thonon-les-Bains",
    "story": "Thonon-les-Bains vyrostlo na svahu nad Ženevským jezerem, v historické oblasti Chablais, kde se po staletí setkávaly savojské, ženevské a alpské vlivy. Město proslavily minerální prameny a lázeňství, jejichž tradice sahá až do římské doby. Nad přístavem Rives se zvedá staré centrum s bazilikou sv. Františka Saleského a muzeem Chablais, zatímco historická lanovka spojuje horní město s nábřežím. Nejvýraznější památkou je zámek Ripaille na břehu jezera. Bývalé sídlo savojských vévodů se proměnilo v kartuziánský klášter a později v reprezentativní venkovské sídlo; jeho čtyři věže dnes obklopují vinice, les a zahrady. Thonon tak spojuje městský život, vodní hladinu a krajinu, v níž se panorama Alp otevírá téměř na každém kroku.",
    "back": "Zpět do Auvergne-Rhône-Alpes"
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Thonon-les-Bains – Schloss Ripaille am Genfersee | Europe Explorer",
    "description": "Thonon-les-Bains vereint savoyische Geschichte, Thermaltradition und Schloss Ripaille am Genfersee.",
    "kicker": "Savoyische Geschichte über dem Genfersee",
    "lead": "Thonon-les-Bains verbindet das historische Chablais, eine lange Kurtradition und das Ufer des Genfersees.",
    "support": "Die Karte führt von der Basilika und dem Hafen Rives zu Schloss Ripaille, Weinbergen und Uferwegen.",
    "cta": "Thonon-les-Bains auf der Karte entdecken",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Ripaille war Residenz des savoyischen Herzogs Amadeus VIII. und später ein Kartäuserkloster.",
    "storyTitle": "Zwischen Savoyer Herzögen und Kurtradition",
    "imageAlt": "Schloss Ripaille mit seinen vier Türmen am Genfersee in Thonon-les-Bains",
    "story": "Thonon-les-Bains liegt am Hang über dem Genfersee in der Landschaft Chablais, wo sich savoyische und alpine Einflüsse begegnen. Bekannt wurde die Stadt durch ihre Mineralquellen und den Kurbetrieb, dessen Tradition bis in die Römerzeit zurückreicht. Über dem Hafen von Rives erhebt sich die Altstadt mit der Basilika Saint-François-de-Sales und dem Chablais-Museum; eine historische Standseilbahn verbindet das Zentrum mit dem Seeufer. Das markanteste Denkmal ist Schloss Ripaille am Wasser. Die frühere Residenz der Herzöge von Savoyen wurde Kartäuserkloster und schließlich ein repräsentativer Landsitz. Heute liegen seine vier Türme zwischen Weinbergen, Wald und Gärten. Thonon verbindet städtisches Leben, die Weite des Sees und eine Landschaft, in der die Alpen den Horizont prägen.",
    "back": "Zurück nach Auvergne-Rhône-Alpes"
  },
  "en": {
    "locale": "en_US",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Thonon-les-Bains – Château de Ripaille by Lake Geneva | Europe Explorer",
    "description": "Thonon-les-Bains brings together Savoyard heritage, spa history and Château de Ripaille on the shores of Lake Geneva.",
    "kicker": "Savoyard heritage above Lake Geneva",
    "lead": "Thonon-les-Bains brings together the historic Chablais, a long spa tradition and the shores of Lake Geneva.",
    "support": "The map guides you from the basilica and Rives harbour to Château de Ripaille, vineyards and lakeside paths.",
    "cta": "Explore Thonon-les-Bains on the map",
    "factLabel": "Did you know?",
    "fact": "Château de Ripaille was once the residence of Amadeus VIII, Duke of Savoy, and later a Carthusian monastery.",
    "storyTitle": "Between Savoyard dukes and spa heritage",
    "imageAlt": "Château de Ripaille and its four towers beside Lake Geneva in Thonon-les-Bains",
    "story": "Thonon-les-Bains rises above Lake Geneva in the historic Chablais region, where Savoyard and Alpine influences have met for centuries. Its mineral springs made the town a spa destination, continuing a tradition associated with Roman times. Above the harbour at Rives, the old centre gathers around the Basilica of Saint-François-de-Sales and the Chablais Museum, while a historic funicular links the upper town with the waterfront. The landmark is Château de Ripaille beside the lake. Once a residence of the Dukes of Savoy, the estate became a Carthusian monastery before being transformed into a country residence. Its four towers now stand among vineyards, woodland and gardens. Thonon brings together a lively town, the lake and Alpine peaks across the horizon.",
    "back": "Back to Auvergne-Rhône-Alpes"
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Thonon-les-Bains – castillo de Ripaille y lago Lemán | Europe Explorer",
    "description": "Thonon-les-Bains reúne el legado de Saboya, la tradición termal y el castillo de Ripaille junto al lago Lemán.",
    "kicker": "Herencia de Saboya sobre el lago Lemán",
    "lead": "Thonon-les-Bains combina el histórico Chablais, una larga tradición termal y la orilla del lago Lemán.",
    "support": "El mapa te guía desde la basílica y el puerto de Rives hasta el castillo de Ripaille, los viñedos y los paseos junto al lago.",
    "cta": "Explorar Thonon-les-Bains en el mapa",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Ripaille fue residencia de Amadeo VIII, duque de Saboya, y más tarde monasterio cartujo.",
    "storyTitle": "Entre los duques de Saboya y la tradición termal",
    "imageAlt": "El castillo de Ripaille con sus cuatro torres junto al lago Lemán en Thonon-les-Bains",
    "story": "Thonon-les-Bains se alza sobre el lago Lemán, en la histórica región de Chablais, donde se cruzaron las influencias de Saboya, Ginebra y los Alpes. La ciudad ganó fama por sus manantiales minerales y su tradición termal, vinculada a la época romana. Sobre el puerto de Rives, el casco antiguo reúne la basílica de San Francisco de Sales y el Museo del Chablais; un funicular histórico conecta la parte alta con el paseo junto al agua. El monumento más emblemático es el castillo de Ripaille, a orillas del lago. Antigua residencia de los duques de Saboya, después fue monasterio cartujo y más tarde una elegante finca señorial. Sus cuatro torres aparecen hoy entre viñedos, bosque y jardines. Thonon combina la vida urbana y el paisaje alpino.",
    "back": "Volver a Auvernia-Ródano-Alpes"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Thonon-les-Bains – château de Ripaille et lac Léman | Europe Explorer",
    "description": "Thonon-les-Bains réunit héritage savoyard, tradition thermale et château de Ripaille au bord du Léman.",
    "kicker": "Héritage savoyard au-dessus du Léman",
    "lead": "Thonon-les-Bains associe le Chablais historique, une longue tradition thermale et les rives du Léman.",
    "support": "La carte vous conduit de la basilique et du port de Rives au château de Ripaille, aux vignes et aux promenades du lac.",
    "cta": "Explorer Thonon-les-Bains sur la carte",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Ripaille fut la résidence d’Amédée VIII, duc de Savoie, puis un monastère chartreux.",
    "storyTitle": "Entre ducs de Savoie et tradition thermale",
    "imageAlt": "Le château de Ripaille et ses quatre tours au bord du Léman à Thonon-les-Bains",
    "story": "Thonon-les-Bains domine le Léman depuis les pentes du Chablais, territoire où se rencontrent les influences savoyardes, genevoises et alpines. La ville doit sa renommée à ses sources minérales et à son activité thermale, déjà associée à l’époque romaine. Au-dessus du port de Rives, le centre ancien réunit la basilique Saint-François-de-Sales et le musée du Chablais ; un funiculaire historique relie la ville haute aux quais. Le site emblématique reste le château de Ripaille, au bord du lac. Ancienne résidence des ducs de Savoie, il devint ensuite une chartreuse avant d’être transformé en demeure de campagne. Ses quatre tours se dressent aujourd’hui au milieu des vignes, des bois et des jardins. Thonon associe patrimoine urbain, horizon lacustre et paysages alpins.",
    "back": "Retour à Auvergne-Rhône-Alpes"
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Thonon-les-Bains – castello di Ripaille e lago Lemano | Europe Explorer",
    "description": "Thonon-les-Bains unisce il patrimonio sabaudo, la tradizione termale e il castello di Ripaille sul lago Lemano.",
    "kicker": "Eredità sabauda sopra il lago Lemano",
    "lead": "Thonon-les-Bains riunisce lo storico Chablais, una lunga tradizione termale e le rive del lago Lemano.",
    "support": "La mappa conduce dalla basilica e dal porto di Rives al castello di Ripaille, ai vigneti e alle passeggiate sul lago.",
    "cta": "Esplora Thonon-les-Bains sulla mappa",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Ripaille fu residenza di Amedeo VIII, duca di Savoia, e in seguito monastero certosino.",
    "storyTitle": "Tra duchi di Savoia e tradizione termale",
    "imageAlt": "Il castello di Ripaille con le sue quattro torri sulle rive del lago Lemano a Thonon-les-Bains",
    "story": "Thonon-les-Bains si sviluppa sul pendio che domina il lago Lemano, nello storico Chablais, dove si incontrano influenze sabaude, ginevrine e alpine. La città è nota per le sorgenti minerali e la tradizione termale, già legata all’epoca romana. Sopra il porto di Rives, il centro storico raccoglie la basilica di San Francesco di Sales e il Museo dello Chablais; una funicolare storica collega la parte alta al lungolago. Il monumento più riconoscibile è il castello di Ripaille, affacciato sull’acqua. Antica residenza dei duchi di Savoia, divenne una certosa e poi una raffinata dimora di campagna. Le sue quattro torri emergono oggi tra vigneti, boschi e giardini. Thonon unisce vita cittadina, paesaggio lacustre e panorami alpini.",
    "back": "Torna ad Alvernia-Rodano-Alpi"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Thonon-les-Bains – Château de Ripaille aan het Meer van Genève | Europe Explorer",
    "description": "Thonon-les-Bains combineert Savoyaardse geschiedenis, kuurtraditie en Château de Ripaille aan het Meer van Genève.",
    "kicker": "Savoyaardse geschiedenis boven het Meer van Genève",
    "lead": "Thonon-les-Bains verbindt het historische Chablais, een lange kuurtraditie en de oevers van het Meer van Genève.",
    "support": "De kaart leidt van de basiliek en de haven van Rives naar Château de Ripaille, wijngaarden en wandelpaden langs het meer.",
    "cta": "Ontdek Thonon-les-Bains op de kaart",
    "factLabel": "Wist je dat?",
    "fact": "Château de Ripaille was ooit de residentie van Amadeus VIII, hertog van Savoye, en later een kartuizerklooster.",
    "storyTitle": "Tussen hertogen van Savoye en kuurtraditie",
    "imageAlt": "Château de Ripaille met zijn vier torens aan het Meer van Genève in Thonon-les-Bains",
    "story": "Thonon-les-Bains ligt tegen de helling boven het Meer van Genève, in de historische streek Chablais, waar Savoyaardse en Alpeninvloeden elkaar ontmoetten. De stad werd bekend door haar mineraalbronnen en kuurtraditie, die al met de Romeinse tijd wordt verbonden. Boven de haven van Rives ligt het oude centrum met de basiliek Saint-François-de-Sales en het Chablais-museum; een historische kabelspoorweg verbindt de bovenstad met de kade. Het herkenningspunt is Château de Ripaille aan het meer. Het voormalige verblijf van de hertogen van Savoye werd later een kartuizerklooster en vervolgens een statig buitenverblijf. De vier torens staan nu tussen wijngaarden, bos en tuinen. Thonon brengt stadsleven, het open water van het meer en een landschap samen waarin de Alpen aan de horizon verschijnen.",
    "back": "Terug naar Auvergne-Rhône-Alpes"
  }
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const style="\n@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');\n:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}\n.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}\n.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}\n.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}\n@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}\n@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}\n"

export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const cityName='Thonon-les-Bains';const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':cityName,'alternateName':ALIASES,'url':canonical,'description':t.description,'image':PHOTO.src,'containedInPlace':{'@type':'AdministrativeArea','name':t.region+', '+t.country},'address':{'@type':'PostalAddress','addressLocality':cityName,'addressRegion':t.region,'addressCountry':'FR'},'geo':{'@type':'GeoCoordinates','latitude':Number(CENTER.lat),'longitude':Number(CENTER.lon)}},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':cityName,'item':canonical}]}]};const breadcrumb='<div class="crumb"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> › <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> › '+esc(cityName)+'</div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${esc(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t.title)}"><meta name="twitter:description" content="${esc(t.description)}"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><style>${style}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/">✳ EUROPE EXPLORER / DISCOVER</a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>${esc(cityName)}</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} ↗</a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" rel="license">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><article><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section><section>${discovery}</section></main><footer class="foot">EUROPE EXPLORER · <a href="/${lang}${REGION_PATH}">${esc(t.back)}</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
