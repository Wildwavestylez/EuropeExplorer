import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org', SLUG='/places/germany/storkow-mark', DESTINATION_ID='de-storkow-mark'
const CENTER={lat:'52.2544',lon:'13.9315',zoom:'16'}, SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/LOS_08-13_img09_Storkow.jpg?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:LOS_08-13_img09_Storkow.jpg","author":"A.Savin","license":"Free Art License (FAL)","licenseUrl":"https://artlibre.org/licence/lal/en/"}
const REGION_PATH='/places/germany/brandenburg', COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "title": "Storkow (Mark) – historická braniborská městečka mezi jezery a lesy | Europe Explorer",
    "description": "Objevte Storkow (Mark), starobylé město u Storkower See. Poznejte rekonstruovaný hrad, historické náměstí, dřevěný zvedací most i přírodu parku Dahme-Heideseen.",
    "eyebrow": "NĚMECKO · BRANIBORSKO",
    "kicker": "Storkow (Mark) – hradní příběh mezi jezery a lesy",
    "lead": "Více než osm století staré město spojuje středověký hrad, klidné historické uličky a krajinu jezer, kanálů i vnitrozemských dun.",
    "story": "Storkow (Mark) patří k nejstarším sídlům Braniborska a jeho dějiny se prolínají s příběhem zdejšího hradu, poprvé písemně doloženého roku 1209. Burg Storkow vznikla jako opevněné sídlo rodu von Strele a během staletí se proměňovala podle svých majitelů i potřeb města. Těžké období přinesla třicetiletá válka a novodobý požár v prosinci 1978, který rozsáhlou část areálu zničil. Od konce 90. let začala obnova a v roce 2009 se hrad znovu otevřel jako kulturní a turistické centrum. Dnes v jeho historických zdech sídlí turistické informace, knihovna, výstavy i návštěvnické centrum přírodního parku Dahme-Heideseen. Nedaleko leží tržiště s Friedenseiche a starými lípami, kostel Panny Marie s vysokou věží i dřevěný zvedací most přes Storkower Kanal. Město se rozkládá u Storkower See a jeho okolí nabízí zcela jinou kapitolu: borové lesy, mokřady, vodní cesty a neobvyklou vnitrozemskou dunu Waltersberge. Storkow tak není jen zastávkou za historií, ale místem, kde se maloměstský život přirozeně potkává s vodou a krajinou.",
    "support": "Na mapě Europe Exploreru prozkoumejte hrad, historické centrum, vodní cesty i přírodní zajímavosti v okolí.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Historický hrad Storkow mezi jezery a lesy Braniborska",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Storkow byl po ničivém požáru v roce 1978 rozsáhle obnoven a jeho rekonstrukce byla slavnostně dokončena v roce 2009."
  },
  "de": {
    "locale": "de_DE",
    "title": "Storkow (Mark) – historische Kleinstadt zwischen Seen und Wäldern | Europe Explorer",
    "description": "Entdecken Sie Storkow (Mark) am Storkower See: die rekonstruierte Burg, den historischen Markt, die hölzerne Zugbrücke und den Naturpark Dahme-Heideseen.",
    "eyebrow": "DEUTSCHLAND · BRANDENBURG",
    "kicker": "Storkow (Mark) – Burggeschichte zwischen Seen und Wäldern",
    "lead": "Die über 800 Jahre alte Kleinstadt verbindet eine mittelalterliche Burg, ruhige Altstadtgassen und eine Landschaft aus Seen, Kanälen und Binnendünen.",
    "story": "Storkow (Mark) zählt zu den ältesten Orten Brandenburgs. Seine Geschichte ist eng mit der Burg verbunden, die 1209 erstmals urkundlich erwähnt wurde. Die Burg Storkow entstand als befestigter Sitz der Herren von Strele und veränderte sich im Lauf der Jahrhunderte mit ihren Besitzern und den Bedürfnissen der Stadt. Schwierige Zeiten brachte der Dreißigjährige Krieg; in jüngerer Vergangenheit zerstörte ein Brand im Dezember 1978 große Teile der Anlage. Ende der 1990er-Jahre begann der Wiederaufbau, und 2009 wurde die Burg als Kultur- und Tourismuszentrum neu eröffnet. Heute beherbergt sie die Tourist-Information, die Stadtbibliothek, Ausstellungen und das Besucherzentrum des Naturparks Dahme-Heideseen. In der Nähe liegen der Markt mit Friedenseiche und alten Linden, die Marienkirche mit ihrem hohen Turm sowie die hölzerne Zugbrücke über den Storkower Kanal. Storkow liegt am Storkower See; seine Umgebung erzählt eine weitere Geschichte aus Kiefernwäldern, Feuchtgebieten, Wasserwegen und der ungewöhnlichen Binnendüne Waltersberge. So ist Storkow nicht nur ein Ziel für Geschichtsinteressierte, sondern ein Ort, an dem Kleinstadtleben und Natur unmittelbar zusammenfinden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Burg, die historische Altstadt, Wasserwege und Naturziele der Umgebung.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Historische Burg Storkow in der Seen- und Waldlandschaft Brandenburgs",
    "factLabel": "Schon gewusst?",
    "fact": "Nach einem verheerenden Brand 1978 wurde die Burg Storkow umfassend wiederaufgebaut; 2009 wurde die Rekonstruktion feierlich abgeschlossen."
  },
  "en": {
    "locale": "en_US",
    "title": "Storkow (Mark) – historic Brandenburg town among lakes and woods | Europe Explorer",
    "description": "Explore Storkow (Mark) beside Lake Storkow: its restored castle, historic market square, wooden drawbridge and the Dahme-Heideseen Nature Park.",
    "eyebrow": "GERMANY · BRANDENBURG",
    "kicker": "Storkow (Mark) – castle history between lakes and forests",
    "lead": "This town with more than eight centuries of history brings together a medieval castle, quiet old-town lanes and a landscape of lakes, canals and inland dunes.",
    "story": "Storkow (Mark) is among Brandenburg’s oldest settlements, with its story closely tied to the castle first recorded in 1209. Burg Storkow began as a fortified seat of the von Strele family and changed over the centuries as owners and the town’s needs evolved. The Thirty Years’ War brought hardship, while a modern fire in December 1978 destroyed much of the complex. Reconstruction began in the late 1990s, and in 2009 the castle reopened as a cultural and visitor centre. Its historic buildings now house the tourist information office, town library, exhibitions and the visitor centre for Dahme-Heideseen Nature Park. Nearby, the market square is shaded by the Peace Oak and old lime trees; the tall tower of St Mary’s Church rises above the town, and a wooden drawbridge crosses the Storkower Canal. Storkow sits beside Lake Storkow, while the surrounding countryside offers a different chapter: pine woods, wetlands, waterways and the remarkable Waltersberge inland dune. The town is therefore more than a heritage stop; it is a place where small-town history meets the quiet variety of lakeside nature.",
    "support": "Explore the castle, historic centre, waterways and natural highlights around town on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Historic Storkow Castle in Brandenburg’s lake and woodland landscape",
    "factLabel": "Did you know?",
    "fact": "After a devastating fire in 1978, Burg Storkow was extensively rebuilt; the reconstruction was officially completed in 2009."
  },
  "es": {
    "locale": "es_ES",
    "title": "Storkow (Mark) – histórica localidad de Brandeburgo entre lagos y bosques | Europe Explorer",
    "description": "Descubre Storkow (Mark), junto al lago Storkower: su castillo reconstruido, la plaza histórica, el puente levadizo de madera y el parque natural Dahme-Heideseen.",
    "eyebrow": "ALEMANIA · BRANDENBURGO",
    "kicker": "Storkow (Mark) – historia de un castillo entre lagos y bosques",
    "lead": "Esta pequeña ciudad con más de ocho siglos de historia reúne un castillo medieval, tranquilas calles antiguas y un paisaje de lagos, canales y dunas interiores.",
    "story": "Storkow (Mark) es uno de los asentamientos más antiguos de Brandeburgo y su historia está estrechamente ligada al castillo, documentado por primera vez en 1209. Burg Storkow nació como fortaleza de los señores de Strele y fue cambiando durante siglos según sus propietarios y las necesidades de la localidad. La guerra de los Treinta Años trajo tiempos difíciles y, en época reciente, un incendio en diciembre de 1978 destruyó gran parte del conjunto. La reconstrucción comenzó a finales de los años noventa y en 2009 el castillo volvió a abrir como centro cultural y turístico. Hoy alberga la oficina de turismo, la biblioteca municipal, exposiciones y el centro de visitantes del parque natural Dahme-Heideseen. Cerca se encuentran la plaza con el roble de la Paz y viejos tilos, la iglesia de Santa María con su alta torre y el puente levadizo de madera sobre el canal de Storkow. La ciudad se extiende junto al lago Storkower; sus alrededores ofrecen bosques de pinos, humedales, vías de agua y la singular duna interior de Waltersberge. Storkow no es solo una parada histórica, sino un lugar donde la vida de una pequeña ciudad se encuentra con la naturaleza lacustre.",
    "support": "Explora en el mapa de Europe Explorer el castillo, el centro histórico, los canales y los paisajes naturales cercanos.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTOS",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Castillo histórico de Storkow en el paisaje de lagos y bosques de Brandeburgo",
    "factLabel": "¿Sabías que…?",
    "fact": "Tras el devastador incendio de 1978, el castillo de Storkow fue reconstruido ampliamente; la restauración se completó oficialmente en 2009."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Storkow (Mark) – petite ville historique du Brandebourg entre lacs et forêts | Europe Explorer",
    "description": "Découvrez Storkow (Mark), au bord du lac Storkower : son château restauré, sa place historique, son pont-levis en bois et le parc naturel Dahme-Heideseen.",
    "eyebrow": "ALLEMAGNE · BRANDENBOURG",
    "kicker": "Storkow (Mark) – l’histoire d’un château entre lacs et forêts",
    "lead": "Cette petite ville de plus de huit siècles réunit un château médiéval, des ruelles paisibles et un paysage de lacs, de canaux et de dunes intérieures.",
    "story": "Storkow (Mark) compte parmi les plus anciennes localités du Brandebourg et son histoire est étroitement liée au château mentionné pour la première fois en 1209. Burg Storkow fut d’abord une place fortifiée des seigneurs de Strele, puis évolua au fil des siècles selon ses propriétaires et les besoins de la ville. La guerre de Trente Ans fut une période difficile ; plus récemment, un incendie en décembre 1978 détruisit une grande partie de l’ensemble. La reconstruction commença à la fin des années 1990 et le château rouvrit en 2009 comme centre culturel et touristique. Ses bâtiments historiques accueillent aujourd’hui l’office de tourisme, la bibliothèque municipale, des expositions et le centre des visiteurs du parc naturel Dahme-Heideseen. À proximité se trouvent la place bordée du Chêne de la Paix et de vieux tilleuls, l’église Sainte-Marie et sa haute tour, ainsi que le pont-levis en bois sur le canal de Storkow. La ville s’étend au bord du lac Storkower ; les alentours dévoilent des pinèdes, des zones humides, des voies d’eau et la remarquable dune intérieure de Waltersberge. Storkow est ainsi bien plus qu’une étape patrimoniale : c’est un lieu où la vie d’une petite ville rencontre la nature des lacs.",
    "support": "Explorez sur la carte Europe Explorer le château, le centre historique, les canaux et les sites naturels des environs.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DES DÉCOUVERTES",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Château historique de Storkow dans le paysage de lacs et de forêts du Brandebourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Après un incendie dévastateur en 1978, le château de Storkow fut largement reconstruit ; la restauration s’acheva officiellement en 2009."
  },
  "it": {
    "locale": "it_IT",
    "title": "Storkow (Mark) – cittadina storica del Brandeburgo tra laghi e boschi | Europe Explorer",
    "description": "Scopri Storkow (Mark), sulle rive del lago Storkower: il castello ricostruito, la piazza storica, il ponte levatoio in legno e il parco naturale Dahme-Heideseen.",
    "eyebrow": "GERMANIA · BRANDENBURGO",
    "kicker": "Storkow (Mark) – storia di un castello tra laghi e foreste",
    "lead": "Questa cittadina con oltre otto secoli di storia unisce un castello medievale, vicoli tranquilli e un paesaggio di laghi, canali e dune interne.",
    "story": "Storkow (Mark) è uno degli insediamenti più antichi del Brandeburgo e la sua storia è legata al castello, citato per la prima volta in un documento del 1209. Burg Storkow nacque come fortezza dei signori von Strele e cambiò nel corso dei secoli con i suoi proprietari e le esigenze della città. La guerra dei Trent’anni portò tempi difficili; in epoca moderna un incendio nel dicembre 1978 distrusse gran parte del complesso. La ricostruzione iniziò alla fine degli anni Novanta e nel 2009 il castello riaprì come centro culturale e turistico. Oggi ospita l’ufficio turistico, la biblioteca comunale, mostre e il centro visitatori del parco naturale Dahme-Heideseen. Nei dintorni si trovano la piazza con la Quercia della Pace e vecchi tigli, la chiesa di Santa Maria con la sua alta torre e il ponte levatoio in legno sul canale di Storkow. La città si affaccia sul lago Storkower; il paesaggio circostante offre pinete, zone umide, vie d’acqua e la singolare duna interna di Waltersberge. Storkow è quindi più di una tappa storica: è un luogo in cui la vita di una piccola città incontra la quiete della natura lacustre.",
    "support": "Esplora sulla mappa di Europe Explorer il castello, il centro storico, i canali e le attrazioni naturali vicine.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inaspettate",
    "imageAlt": "Castello storico di Storkow nel paesaggio di laghi e boschi del Brandeburgo",
    "factLabel": "Lo sapevi?",
    "fact": "Dopo il devastante incendio del 1978, il castello di Storkow fu ampiamente ricostruito; il restauro venne completato ufficialmente nel 2009."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Storkow (Mark) – historische Brandenburgse stad tussen meren en bossen | Europe Explorer",
    "description": "Ontdek Storkow (Mark) aan de Storkower See: het herbouwde kasteel, het historische marktplein, de houten ophaalbrug en natuurpark Dahme-Heideseen.",
    "eyebrow": "DUITSLAND · BRANDENBURG",
    "kicker": "Storkow (Mark) – kasteelgeschiedenis tussen meren en bossen",
    "lead": "Dit stadje met meer dan acht eeuwen geschiedenis combineert een middeleeuws kasteel, rustige oude straatjes en een landschap van meren, kanalen en binnenduinen.",
    "story": "Storkow (Mark) behoort tot de oudste plaatsen van Brandenburg en de geschiedenis is nauw verbonden met het kasteel dat in 1209 voor het eerst schriftelijk werd vermeld. Burg Storkow begon als versterkte zetel van de heren von Strele en veranderde door de eeuwen heen met zijn eigenaars en de behoeften van de stad. De Dertigjarige Oorlog bracht moeilijke tijden; in recentere geschiedenis verwoestte een brand in december 1978 grote delen van het complex. De herbouw begon aan het einde van de jaren negentig en in 2009 opende het kasteel opnieuw als cultureel en toeristisch centrum. Tegenwoordig zijn er het toeristenbureau, de stadsbibliotheek, tentoonstellingen en het bezoekerscentrum van natuurpark Dahme-Heideseen gevestigd. Vlakbij liggen het marktplein met de Vredeseik en oude lindebomen, de Mariakerk met haar hoge toren en de houten ophaalbrug over het Storkower kanaal. De stad ligt aan de Storkower See; de omgeving biedt dennenbossen, moerassen, waterwegen en de bijzondere binnenduin Waltersberge. Storkow is zo meer dan een historische tussenstop: hier ontmoeten het leven in een kleine stad en de rustige natuur van het merengebied elkaar.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel, de historische binnenstad, waterwegen en natuurplekken in de omgeving.",
    "cta": "Verken de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Historisch kasteel Storkow in het meren- en boslandschap van Brandenburg",
    "factLabel": "Wist je dat?",
    "fact": "Na een verwoestende brand in 1978 werd Burg Storkow uitgebreid herbouwd; de restauratie werd in 2009 officieel voltooid."
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(String(params.lang||'').toLowerCase())?String(params.lang).toLowerCase():null;if(!lang)return new Response('Not found',{status:404});const t=T[lang],canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(code=>'<link rel="alternate" hreflang="'+code+'" href="'+SITE+'/'+code+SLUG+'">').join('\\n');const languageLinks=SUPPORTED.map(code=>'<a href="/'+code+SLUG+'" hreflang="'+code+'" lang="'+code+'"'+(code===lang?' aria-current="page" class="active"':'')+'>'+code.toUpperCase()+'</a>').join('');const jsonLd=[{'@context':'https://schema.org','@type':'City',name:'Storkow (Mark)',alternateName:['Storkow','Storkow in der Mark'],containedInPlace:{'@type':'AdministrativeArea',name:'Brandenburg'},description:t.description,url:canonical},{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:t.eyebrow.split(' · ')[0],item:SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem',position:2,name:t.eyebrow.split(' · ')[1],item:SITE+'/'+lang+REGION_PATH},{'@type':'ListItem',position:3,name:'Storkow (Mark)',item:canonical}]}];const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero"><div class="crumb"><div class="eyebrow"><a href="/${lang}${COUNTRY_PATH}">${esc(t.eyebrow.split(' · ')[0])}</a><span>·</span><a href="/${lang}${REGION_PATH}">${esc(t.eyebrow.split(' · ')[1])}</a><span>·</span><span aria-current="page">Storkow (Mark)</span></div></div><div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Storkow (Mark)</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="4705" height="2892" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.kicker)}</h2><p>${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
