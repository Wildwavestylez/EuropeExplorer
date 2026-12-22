import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG='/places/germany/wangen-im-allgaeu'
const DESTINATION_ID='de-wangen-im-allgaeu'
const CENTER={lat:'47.6862',lon:'9.8340',zoom:'17'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Wangen_im_Allg%C3%A4u%2C_the_town_square.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Wangen_im_Allg%C3%A4u,_the_town_square.jpg","author":"Dguendel","license":"CC BY 3.0","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Wangen im Allgäu – historické město věží, bran a barevných fasád | Europe Explorer",
    "description": "Objevte Wangen im Allgäu, bývalé svobodné říšské město s malebným historickým centrem, radnicí, branami a kašnami.",
    "kicker": "Bádensko-Württembersko · Westallgäu",
    "lead": "Wangen im Allgäu si uchovalo osobité staré město, kde barevné fasády, městské brány a kašny vyprávějí příběh někdejší svobodné říšské obce.",
    "support": "Prozkoumejte historické náměstí, radnici, městské brány i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Objevit Wangen na mapě",
    "storyTitle": "Město, které si uchovalo tvář dávných staletí",
    "factLabel": "Věděli jste?",
    "fact": "Wangen je v listině kláštera St. Gallen poprvé zmíněn roku 815 jako Wangun a roku 1286 se stal svobodným říšským městem.",
    "imageAlt": "Historické tržiště ve Wangen im Allgäu s radnicí a měšťanskými domy",
    "back": "Zpět na Německo",
    "story": "Wangen se v písemných pramenech objevuje už roku 815 pod jménem Wangun, kdy je zmíněn v listině kláštera St. Gallen. Z původní alemanské osady se postupně stal významný tržní bod a za Rudolfa I. Habsburského získal roku 1286 postavení svobodného říšského města. Jeho prosperitu po dlouhá staletí podporovalo řemeslo a obchod, zejména výroba lněného plátna; později se hospodářský život spojil také s mlékárenstvím a sýrařstvím. Přesto město prošlo válkami, požáry i napoleonským obdobím a roku 1802 ztratilo svou samostatnost. Dnešní historické centrum si zachovalo soudržný celek uliček, náměstí, věží a bran. Barokní průčelí radnice na tržišti kontrastuje s její starší gotickou částí, zatímco městská hradba, Marientor a množství kašen připomínají dlouhý vývoj města. Wangen tak spojuje středověké městské dědictví s klidnou krajinou Westallgäu."
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Wangen im Allgäu – historische Altstadt mit Toren, Brunnen und bunten Fassaden | Europe Explorer",
    "description": "Entdecke Wangen im Allgäu, die ehemalige Freie Reichsstadt mit Rathaus, Stadttoren, Brunnen und einer bemerkenswert erhaltenen Altstadt.",
    "kicker": "Baden-Württemberg · Westallgäu",
    "lead": "Wangen im Allgäu bewahrt eine unverwechselbare Altstadt, in der farbige Fassaden, Stadttore und Brunnen von der Geschichte der einstigen Reichsstadt erzählen.",
    "support": "Entdecke Marktplatz, Rathaus, Stadttore und die Landschaft rund um Wangen auf der Europe-Explorer-Karte.",
    "cta": "Wangen auf der Karte entdecken",
    "storyTitle": "Eine Altstadt, die ihre Geschichte sichtbar bewahrt",
    "factLabel": "Schon gewusst?",
    "fact": "Wangen wurde 815 als „Wangun“ erstmals in einer Urkunde des Klosters St. Gallen erwähnt und 1286 zur Freien Reichsstadt erhoben.",
    "imageAlt": "Historischer Marktplatz in Wangen im Allgäu mit Rathaus und Bürgerhäusern",
    "back": "Zurück zu Deutschland",
    "story": "Wangen erscheint bereits 815 unter dem Namen „Wangun“ in einer Urkunde des Klosters St. Gallen. Aus der alemannischen Siedlung entwickelte sich im Mittelalter ein bedeutender Marktort; 1286 wurde Wangen unter König Rudolf I. von Habsburg zur Freien Reichsstadt. Handel und Handwerk prägten den Wohlstand, besonders die Leinenweberei, später auch die Milch- und Käsewirtschaft des Allgäus. Die Stadt musste Kriege, schwere Brände und Plünderungen überstehen. Während der napoleonischen Zeit verlor sie 1802 ihre Selbstständigkeit und kam 1810 zum Königreich Württemberg. Dennoch blieb das historische Stadtbild bemerkenswert geschlossen erhalten. Enge Gassen, farbige Bürgerhäuser, Tore und Türme rahmen Plätze und Brunnen ein. Das Rathaus zeigt die wechselvolle Baugeschichte besonders anschaulich: Seine Marktplatzfassade wurde 1721 barock gestaltet, während die zur Unterstadt gerichtete Seite spätgotische Formen und restaurierte Malereien bewahrt. Wangen verbindet so ein reiches städtisches Erbe mit der sanften Hügellandschaft des Westallgäus."
  },
  "en": {
    "locale": "en_US",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Wangen im Allgäu – a historic town of gates, fountains and colourful façades | Europe Explorer",
    "description": "Explore Wangen im Allgäu, a former Free Imperial City with a preserved old town, historic town hall, gates and fountains.",
    "kicker": "Baden-Württemberg · West Allgäu",
    "lead": "Wangen im Allgäu preserves a distinctive old town where colourful façades, medieval gates and fountains reveal the story of a former imperial city.",
    "support": "Explore the historic market square, town hall, town gates and surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Wangen on the map",
    "storyTitle": "A town whose historic character has endured",
    "factLabel": "Did you know?",
    "fact": "Wangen is first recorded as Wangun in 815 in a document of St Gall Abbey and became a Free Imperial City in 1286.",
    "imageAlt": "Historic market square in Wangen im Allgäu with the town hall and traditional houses",
    "back": "Back to Germany",
    "story": "Wangen appears in written records as early as 815 under the name Wangun, in a document associated with the Abbey of St Gall. The Alemannic settlement gradually grew into an important market town and, under Rudolf I of Habsburg, became a Free Imperial City in 1286. Trade and crafts supported its prosperity for centuries, especially linen weaving; later, dairy farming and cheese production became important to the wider Allgäu economy. The town endured wars, destructive fires and periods of looting, and lost its independence in 1802 during the Napoleonic era. Despite these upheavals, its historic centre has retained a remarkably coherent character. Narrow lanes, colourful merchant houses, gates and towers lead between small squares and fountains. The town hall offers a striking record of this layered past: its market-square façade was remodelled in Baroque style in 1721, while the side facing the lower town keeps late Gothic features and restored painted decoration. Today Wangen’s architectural heritage sits within the gentle hills and green meadows of West Allgäu, making the town feel both historically rich and closely connected to its landscape."
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Wangen im Allgäu – ciudad histórica de puertas, fuentes y fachadas coloridas | Europe Explorer",
    "description": "Descubre Wangen im Allgäu, antigua ciudad imperial con un casco histórico bien conservado, ayuntamiento, puertas y fuentes.",
    "kicker": "Baden-Wurtemberg · Westallgäu",
    "lead": "Wangen im Allgäu conserva un casco antiguo singular, donde las fachadas de colores, las puertas medievales y las fuentes narran la historia de una antigua ciudad imperial.",
    "support": "Explora la plaza histórica, el ayuntamiento, las puertas y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Wangen en el mapa",
    "storyTitle": "Una ciudad que conserva visible su pasado",
    "factLabel": "¿Sabías que…?",
    "fact": "Wangen aparece por primera vez como Wangun en un documento de la abadía de San Galo en 815 y obtuvo el rango de ciudad imperial libre en 1286.",
    "imageAlt": "Plaza histórica de Wangen im Allgäu con el ayuntamiento y casas tradicionales",
    "back": "Volver a Alemania",
    "story": "Wangen aparece en documentos desde el año 815 con el nombre de Wangun, en una escritura vinculada a la abadía de San Galo. El asentamiento alamán se convirtió poco a poco en un importante mercado medieval y, bajo Rodolfo I de Habsburgo, obtuvo en 1286 el rango de ciudad imperial libre. El comercio y los oficios sostuvieron su prosperidad durante siglos, especialmente el tejido de lino; más tarde, la producción de leche y queso también marcó la economía de la región del Allgäu. La ciudad sufrió guerras, incendios devastadores y saqueos, y perdió su independencia en 1802 durante la época napoleónica. A pesar de estas dificultades, el centro histórico conserva un conjunto urbano sorprendentemente armonioso. Callejuelas, casas burguesas de colores, puertas y torres rodean pequeñas plazas y fuentes. El ayuntamiento refleja especialmente esta evolución: su fachada hacia la plaza fue transformada en estilo barroco en 1721, mientras que el lado de la ciudad baja conserva elementos góticos tardíos y pinturas restauradas. Hoy, el patrimonio de Wangen se integra en las suaves colinas y praderas verdes de Westallgäu."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Wangen im Allgäu – ville historique aux portes, fontaines et façades colorées | Europe Explorer",
    "description": "Découvrez Wangen im Allgäu, ancienne ville libre d’Empire au centre ancien préservé, avec son hôtel de ville, ses portes et ses fontaines.",
    "kicker": "Bade-Wurtemberg · Westallgäu",
    "lead": "Wangen im Allgäu conserve un centre ancien singulier où façades colorées, portes médiévales et fontaines racontent l’histoire d’une ancienne ville impériale.",
    "support": "Explorez la place historique, l’hôtel de ville, les portes et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Wangen sur la carte",
    "storyTitle": "Une ville qui garde son histoire au cœur de ses rues",
    "factLabel": "Le saviez-vous ?",
    "fact": "Wangen est mentionnée pour la première fois sous le nom de Wangun en 815 dans un document de l’abbaye de Saint-Gall et devient ville libre d’Empire en 1286.",
    "imageAlt": "Place historique de Wangen im Allgäu avec l’hôtel de ville et les maisons anciennes",
    "back": "Retour en Allemagne",
    "story": "Wangen apparaît dans les sources écrites dès 815 sous le nom de Wangun, dans un document lié à l’abbaye de Saint-Gall. Le village alémanique devient progressivement un marché important et, sous Rodolphe Ier de Habsbourg, une ville libre d’Empire en 1286. Le commerce et l’artisanat assurent sa prospérité pendant des siècles, notamment le tissage du lin ; plus tard, l’économie régionale se développe aussi autour du lait et du fromage. La ville traverse des guerres, de graves incendies et des pillages, puis perd son indépendance en 1802 pendant la période napoléonienne. Malgré ces épreuves, son centre historique conserve une remarquable unité. Ruelles étroites, maisons bourgeoises colorées, portes et tours encadrent places et fontaines. L’hôtel de ville illustre cette histoire architecturale : sa façade donnant sur la place reçoit un décor baroque en 1721, tandis que le côté de la ville basse garde des éléments gothiques tardifs et des peintures restaurées. Aujourd’hui, ce patrimoine s’inscrit dans les collines douces et les prairies verdoyantes du Westallgäu."
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Wangen im Allgäu – città storica di porte, fontane e facciate colorate | Europe Explorer",
    "description": "Scopri Wangen im Allgäu, antica città imperiale con un centro storico conservato, municipio, porte cittadine e fontane.",
    "kicker": "Baden-Württemberg · Westallgäu",
    "lead": "Wangen im Allgäu conserva un centro storico caratteristico, dove facciate colorate, porte medievali e fontane raccontano la storia di un’antica città imperiale.",
    "support": "Esplora la piazza storica, il municipio, le porte e il paesaggio circostante sulla mappa Europe Explorer.",
    "cta": "Scopri Wangen sulla mappa",
    "storyTitle": "Una città che custodisce la memoria del suo passato",
    "factLabel": "Lo sapevi?",
    "fact": "Wangen è citata per la prima volta come Wangun in un documento dell’abbazia di San Gallo del 815 e divenne città libera dell’Impero nel 1286.",
    "imageAlt": "Piazza storica di Wangen im Allgäu con il municipio e le case tradizionali",
    "back": "Torna in Germania",
    "story": "Wangen compare nelle fonti scritte già nell’815 con il nome di Wangun, in un documento legato all’abbazia di San Gallo. L’insediamento alemanno crebbe gradualmente fino a diventare un importante mercato medievale e, sotto Rodolfo I d’Asburgo, nel 1286 ottenne lo status di città libera dell’Impero. Commercio e artigianato ne sostennero la prosperità per secoli, soprattutto la tessitura del lino; in seguito anche la produzione di latte e formaggio divenne importante nell’economia dell’Allgäu. La città affrontò guerre, incendi devastanti e saccheggi, perdendo l’indipendenza nel 1802 durante l’epoca napoleonica. Nonostante le vicissitudini, il centro storico conserva un insieme urbano sorprendentemente armonioso. Vicoli stretti, case borghesi colorate, porte e torri si alternano a piazze e fontane. Il municipio racconta bene questa stratificazione: la facciata sulla piazza fu rinnovata in stile barocco nel 1721, mentre il lato verso la città bassa conserva elementi tardogotici e pitture restaurate. Oggi il patrimonio di Wangen si inserisce tra le dolci colline e i prati verdi del Westallgäu."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Wangen im Allgäu – historische stad met poorten, fonteinen en kleurrijke gevels | Europe Explorer",
    "description": "Ontdek Wangen im Allgäu, de voormalige Vrije Rijksstad met een goed bewaarde oude binnenstad, stadhuis, stadspoorten en fonteinen.",
    "kicker": "Baden-Württemberg · Westallgäu",
    "lead": "Wangen im Allgäu heeft een karakteristieke historische binnenstad waar kleurrijke gevels, middeleeuwse poorten en fonteinen het verhaal van een voormalige rijksstad vertellen.",
    "support": "Verken het historische marktplein, stadhuis, stadspoorten en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Wangen op de kaart",
    "storyTitle": "Een stad die haar verleden zichtbaar heeft behouden",
    "factLabel": "Wist je dat?",
    "fact": "Wangen wordt in 815 voor het eerst als Wangun genoemd in een document van de abdij Sankt Gallen en werd in 1286 een Vrije Rijksstad.",
    "imageAlt": "Historisch marktplein in Wangen im Allgäu met het stadhuis en traditionele huizen",
    "back": "Terug naar Duitsland",
    "story": "Wangen wordt al in 815 genoemd als Wangun in een document dat verbonden is met de abdij van Sankt Gallen. De Alemannische nederzetting groeide geleidelijk uit tot een belangrijke middeleeuwse markt en werd onder Rudolf I van Habsburg in 1286 een Vrije Rijksstad. Handel en ambachten zorgden eeuwenlang voor welvaart, vooral de linnenweverij; later werden ook melk- en kaasproductie belangrijk voor de economie van de Allgäu. De stad doorstond oorlogen, zware branden en plunderingen en verloor in 1802 tijdens de Napoleontische periode haar zelfstandigheid. Toch bleef de historische binnenstad opvallend samenhangend bewaard. Smalle straatjes, kleurrijke burgerhuizen, poorten en torens vormen het decor voor pleinen en fonteinen. Het stadhuis laat de verschillende bouwfasen goed zien: de gevel aan het marktplein kreeg in 1721 een barok uiterlijk, terwijl de zijde naar de benedenstad laatgotische kenmerken en gerestaureerde schilderingen behield. Tegenwoordig ligt het historische erfgoed van Wangen tussen de glooiende heuvels en groene weiden van Westallgäu."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params?.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Wangen im Allgäu','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Wangen im Allgäu','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Wangen im Allgäu</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.hero h1{letter-spacing:-1.7px}.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.story{padding-top:42px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style></head><body><main class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✦</span><span>EUROPE EXPLORER<span class="brand-light">/ PLACES</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${esc(t.kicker)}</p><h1>Wangen im Allgäu</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${esc(t.imageAlt)}" width="1600" height="1200" fetchpriority="high"><figcaption class="photo-credit">Foto: <a href="${PHOTO.filePage}" rel="noopener noreferrer">Wikimedia Commons</a> · ${esc(PHOTO.author)} · <a href="${PHOTO.licenseUrl}" rel="noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story"><h2>${esc(t.storyTitle)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></section>${discovery}<footer class="foot"><span>EUROPE EXPLORER · DESTINATION GUIDE</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)}</a></footer></main></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=3600'}})}
