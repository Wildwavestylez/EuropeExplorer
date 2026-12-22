import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE='https://europe-explorer.org'
const SLUG='/places/germany/waldshut-tiengen'
const DESTINATION_ID='de-waldshut-tiengen'
const CENTER={lat:'47.6231',lon:'8.2172',zoom:'16'}
const SUPPORTED=['cs','de','en','es','fr','it','nl']
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Waldshut_WT_Altstadt.JPG?width=1800","filePage":"https://commons.wikimedia.org/wiki/File:Waldshut_WT_Altstadt.JPG","author":"Badener (Lutz Fischer-Lamprecht)","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}
const REGION_PATH='/places/germany/baden-wuerttemberg'
const COUNTRY_PATH='/places/germany'
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&country=DE&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Bádensko-Württembersko",
    "country": "Německo",
    "title": "Waldshut-Tiengen – dvojměstí na Rýně s historickými branami | Europe Explorer",
    "description": "Objevte Waldshut-Tiengen na Hochrheinu: historickou Kaiserstraße, městské brány, staré Tiengen, zámek, barokní kostel a promenádu u Rýna.",
    "kicker": "Bádensko-Württembersko · dvě historická centra u švýcarské hranice",
    "lead": "Na Hochrheinu, mezi jižním Černým lesem a Švýcarskem, se setkávají dvě osobitá historická města: Waldshut s měšťanskou Kaiserstraße a Tiengen s malebnými uličkami, zámkem a starými hradbami.",
    "support": "Prozkoumejte obě historická centra, městské brány, kostely i promenádu na Rýně na interaktivní mapě Europe Exploreru.",
    "cta": "Objevit Waldshut-Tiengen na mapě",
    "storyTitle": "Dvě stará města, jeden příběh na Hochrheinu",
    "story": "Waldshut-Tiengen leží na horním Rýně přímo u švýcarské hranice, v krajině, kde se jižní Černý les přibližuje řece a starým obchodním cestám. Dnešní dvojměstí spojuje dvě historická jádra, která si dodnes uchovávají vlastní atmosféru. Waldshut založil ve 13. století Rudolf Habsburský a písemná zmínka z roku 1256 dokládá jeho raný význam. Kaiserstraße tvoří elegantní osu centra mezi Horní a Dolní branou; fasády, měšťanské domy a úzké uličky připomínají dobu, kdy město chránilo své postavení na říční cestě. Tiengen nabízí jiný rytmus: středověké „Städtle“, zbytky hradeb, Storchenturm a zámek s kořeny v někdejší hradní stavbě. Barokní kostel Maria Himmelfahrt patří k výrazným dominantám této části. Mezi oběma centry se rozprostírá současné město s promenádou u Rýna a přírodou Wutachu i jižního Schwarzwaldu na dosah. Waldshut-Tiengen tak není jediným sjednoceným starým městem, ale dvojicí historických světů, které společně vyprávějí příběh pohraničí.",
    "factLabel": "Věděli jste?",
    "fact": "Waldshut je doložen v písemných pramenech už roku 1256; Tiengen si dodnes zachovává samostatné historické jádro s městskou věží Storchenturm.",
    "imageAlt": "Historické centrum Waldshutu s malebnými starými domy",
    "back": "Zpět na Německo"
  },
  "de": {
    "locale": "de_DE",
    "region": "Baden-Württemberg",
    "country": "Deutschland",
    "title": "Waldshut-Tiengen – Doppelstadt am Hochrhein mit historischen Toren | Europe Explorer",
    "description": "Entdecke Waldshut-Tiengen am Hochrhein: die Kaiserstraße, historische Stadttore, die Altstadt von Tiengen, Schloss, Barockkirche und Rheinpromenade.",
    "kicker": "Baden-Württemberg · zwei historische Zentren an der Schweizer Grenze",
    "lead": "Am Hochrhein zwischen Südschwarzwald und Schweiz liegen zwei eigenständige historische Stadtkerne: Waldshut mit der eleganten Kaiserstraße und Tiengen mit verwinkelten Gassen, Schloss und alten Befestigungen.",
    "support": "Entdecke beide Altstädte, Stadttore, Kirchen und die Rheinpromenade auf der interaktiven Europe-Explorer-Karte.",
    "cta": "Waldshut-Tiengen auf der Karte entdecken",
    "storyTitle": "Zwei alte Städte, eine Geschichte am Hochrhein",
    "story": "Waldshut-Tiengen liegt am Hochrhein unmittelbar an der Schweizer Grenze, in einer Landschaft, in der der Südschwarzwald bis an den Fluss und die alten Handelswege heranreicht. Die heutige Doppelstadt vereint zwei historische Kerne, die bis heute ihren eigenen Charakter bewahren. Waldshut wurde im 13. Jahrhundert von Rudolf von Habsburg gegründet; eine Urkunde von 1256 belegt die Stadt früh. Die Kaiserstraße bildet das elegante Rückgrat der Altstadt zwischen Oberem und Unterem Tor. Bürgerhäuser, Fassaden und enge Gassen erinnern an die Zeit, in der die Stadt ihre Stellung am Rhein behauptete. Tiengen besitzt eine andere Atmosphäre: das mittelalterliche Städtle, Reste der Stadtmauer, der Storchenturm und ein Schloss, dessen Wurzeln bis zu einer Burganlage zurückreichen. Die barocke Kirche Maria Himmelfahrt prägt diesen Stadtteil als markantes Bauwerk. Zwischen den beiden Zentren liegt das moderne Stadtgebiet mit Rheinpromenade und der nahen Natur von Wutach und Südschwarzwald. Waldshut-Tiengen ist somit keine einheitliche Altstadt, sondern ein Paar historischer Orte, die gemeinsam die Geschichte einer Grenzregion erzählen.",
    "factLabel": "Schon gewusst?",
    "fact": "Waldshut ist bereits 1256 schriftlich belegt. Tiengen bewahrt bis heute einen eigenen historischen Stadtkern mit dem markanten Storchenturm.",
    "imageAlt": "Historische Altstadt von Waldshut mit alten Häusern",
    "back": "Zurück nach Deutschland"
  },
  "en": {
    "locale": "en_GB",
    "region": "Baden-Württemberg",
    "country": "Germany",
    "title": "Waldshut-Tiengen – twin historic towns on the High Rhine | Europe Explorer",
    "description": "Explore Waldshut-Tiengen on the High Rhine: Kaiserstraße, medieval town gates, Tiengen’s old town, its castle, Baroque church and Rhine promenade.",
    "kicker": "Baden-Württemberg · two historic centres beside the Swiss border",
    "lead": "On the High Rhine between the southern Black Forest and Switzerland, two distinctive historic centres meet: Waldshut’s elegant Kaiserstraße and Tiengen’s winding lanes, castle and old fortifications.",
    "support": "Explore both old towns, their gates and churches, and the Rhine promenade on the interactive Europe Explorer map.",
    "cta": "Discover Waldshut-Tiengen on the map",
    "storyTitle": "Two old towns, one story on the High Rhine",
    "story": "Waldshut-Tiengen stands on the High Rhine directly beside the Swiss border, where the southern Black Forest approaches the river and historic trading routes. Today’s twin town brings together two old centres, each retaining its own character. Waldshut was founded in the thirteenth century by Rudolf of Habsburg, and a document from 1256 records the town at an early date. Kaiserstraße forms the elegant spine of its centre between the Upper and Lower Gates. Town houses, façades and narrow streets recall the era when Waldshut guarded its position along the river route. Tiengen has a different atmosphere: its medieval Städtle, surviving sections of the walls, the Storchenturm and a castle rooted in an earlier fortified site. The Baroque church of Maria Himmelfahrt is one of its defining landmarks. Between the two historic cores lies the modern town, with a Rhine promenade and the natural landscapes of the Wutach and southern Black Forest close at hand. Waldshut-Tiengen is not one uniform old town, but a pair of historic places whose shared story belongs to a distinctive borderland.",
    "factLabel": "Did you know?",
    "fact": "Waldshut is documented in writing as early as 1256, while Tiengen still preserves its own historic centre and landmark Storchenturm tower.",
    "imageAlt": "Historic old town of Waldshut with traditional town houses",
    "back": "Back to Germany"
  },
  "es": {
    "locale": "es_ES",
    "region": "Baden-Wurtemberg",
    "country": "Alemania",
    "title": "Waldshut-Tiengen – dos ciudades históricas junto al Alto Rin | Europe Explorer",
    "description": "Descubre Waldshut-Tiengen en el Alto Rin: Kaiserstraße, puertas medievales, el casco antiguo de Tiengen, su castillo, iglesia barroca y paseo fluvial.",
    "kicker": "Baden-Wurtemberg · dos centros históricos junto a la frontera suiza",
    "lead": "En el Alto Rin, entre la Selva Negra meridional y Suiza, se encuentran dos centros históricos con personalidad propia: la elegante Kaiserstraße de Waldshut y las callejuelas, el castillo y las antiguas fortificaciones de Tiengen.",
    "support": "Explora ambos cascos antiguos, sus puertas, iglesias y el paseo del Rin en el mapa interactivo de Europe Explorer.",
    "cta": "Descubrir Waldshut-Tiengen en el mapa",
    "storyTitle": "Dos ciudades antiguas, una historia en el Alto Rin",
    "story": "Waldshut-Tiengen se encuentra en el Alto Rin, junto a la frontera suiza, en un paisaje donde la Selva Negra meridional se acerca al río y a las antiguas rutas comerciales. La ciudad doble actual reúne dos núcleos históricos que conservan su propio carácter. Waldshut fue fundada en el siglo XIII por Rodolfo de Habsburgo y un documento de 1256 ya menciona la ciudad. Kaiserstraße forma el elegante eje del centro entre la Puerta Alta y la Puerta Baja. Las casas burguesas, las fachadas y las callejuelas recuerdan la época en que la ciudad defendía su posición en la ruta fluvial. Tiengen tiene otro ambiente: su pequeño casco medieval, restos de murallas, la torre Storchenturm y un castillo con raíces en una antigua fortaleza. La iglesia barroca de Maria Himmelfahrt destaca como uno de sus edificios emblemáticos. Entre ambos centros se extiende la ciudad moderna, con paseo junto al Rin y paisajes naturales de Wutach y la Selva Negra a poca distancia. Waldshut-Tiengen no es un único casco antiguo homogéneo, sino dos lugares históricos que narran juntos la vida de una región fronteriza.",
    "factLabel": "¿Sabías que…?",
    "fact": "Waldshut aparece documentada por escrito ya en 1256; Tiengen conserva su propio casco histórico y la emblemática torre Storchenturm.",
    "imageAlt": "Casco antiguo histórico de Waldshut con casas tradicionales",
    "back": "Volver a Alemania"
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Bade-Wurtemberg",
    "country": "Allemagne",
    "title": "Waldshut-Tiengen – deux villes historiques sur le Haut-Rhin | Europe Explorer",
    "description": "Découvrez Waldshut-Tiengen sur le Haut-Rhin : Kaiserstraße, portes médiévales, vieille ville de Tiengen, château, église baroque et promenade du Rhin.",
    "kicker": "Bade-Wurtemberg · deux centres historiques près de la frontière suisse",
    "lead": "Sur le Haut-Rhin, entre le sud de la Forêt-Noire et la Suisse, deux centres historiques distincts se rencontrent : la Kaiserstraße élégante de Waldshut et les ruelles, le château et les anciennes fortifications de Tiengen.",
    "support": "Explorez les deux vieilles villes, leurs portes, leurs églises et la promenade du Rhin sur la carte interactive Europe Explorer.",
    "cta": "Découvrir Waldshut-Tiengen sur la carte",
    "storyTitle": "Deux vieilles villes, une histoire sur le Haut-Rhin",
    "story": "Waldshut-Tiengen se situe sur le Haut-Rhin, juste à la frontière suisse, dans un paysage où le sud de la Forêt-Noire rejoint le fleuve et les anciennes routes commerciales. La ville double actuelle réunit deux centres historiques qui gardent chacun leur caractère. Waldshut fut fondée au XIIIe siècle par Rodolphe de Habsbourg et un document de 1256 mentionne déjà la ville. La Kaiserstraße forme l’axe élégant du centre entre la porte supérieure et la porte inférieure. Maisons bourgeoises, façades et ruelles rappellent l’époque où la ville défendait sa position sur la route du Rhin. Tiengen possède une atmosphère différente : son Städtle médiéval, des vestiges de remparts, la tour Storchenturm et un château issu d’un ancien site fortifié. L’église baroque Maria Himmelfahrt en est l’un des monuments marquants. Entre les deux noyaux s’étend la ville moderne, avec une promenade sur le Rhin et les paysages naturels de la Wutach et du sud de la Forêt-Noire tout proches. Waldshut-Tiengen n’est donc pas une seule vieille ville uniforme, mais deux lieux historiques qui racontent ensemble l’histoire d’une région frontalière.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Waldshut est attestée par écrit dès 1256, tandis que Tiengen conserve son propre centre historique et la tour emblématique Storchenturm.",
    "imageAlt": "Centre historique de Waldshut avec ses maisons anciennes",
    "back": "Retour en Allemagne"
  },
  "it": {
    "locale": "it_IT",
    "region": "Baden-Württemberg",
    "country": "Germania",
    "title": "Waldshut-Tiengen – due città storiche sull’Alto Reno | Europe Explorer",
    "description": "Scopri Waldshut-Tiengen sull’Alto Reno: Kaiserstraße, porte medievali, centro storico di Tiengen, castello, chiesa barocca e passeggiata sul fiume.",
    "kicker": "Baden-Württemberg · due centri storici vicino al confine svizzero",
    "lead": "Sull’Alto Reno, tra la Foresta Nera meridionale e la Svizzera, si incontrano due centri storici distinti: l’elegante Kaiserstraße di Waldshut e i vicoli, il castello e le antiche fortificazioni di Tiengen.",
    "support": "Esplora entrambi i centri storici, le porte, le chiese e la passeggiata sul Reno sulla mappa interattiva Europe Explorer.",
    "cta": "Scopri Waldshut-Tiengen sulla mappa",
    "storyTitle": "Due città antiche, una storia sull’Alto Reno",
    "story": "Waldshut-Tiengen sorge sull’Alto Reno, proprio accanto al confine svizzero, in un paesaggio dove la Foresta Nera meridionale si avvicina al fiume e alle antiche vie commerciali. L’attuale città doppia riunisce due nuclei storici che conservano ancora una propria identità. Waldshut fu fondata nel XIII secolo da Rodolfo d’Asburgo e un documento del 1256 ne attesta già l’esistenza. Kaiserstraße costituisce l’elegante asse del centro tra la Porta Superiore e quella Inferiore. Case borghesi, facciate e vicoli ricordano il periodo in cui la città difendeva la propria posizione lungo la via fluviale. Tiengen ha un’atmosfera diversa: il suo Städtle medievale, tratti delle mura, la torre Storchenturm e un castello con radici in un’antica fortificazione. La chiesa barocca di Maria Himmelfahrt è uno dei suoi monumenti più riconoscibili. Tra i due centri si estende la città moderna, con una passeggiata sul Reno e i paesaggi naturali della Wutach e della Foresta Nera meridionale a poca distanza. Waldshut-Tiengen è quindi una coppia di luoghi storici, non un’unica città vecchia uniforme.",
    "factLabel": "Lo sapevi?",
    "fact": "Waldshut è attestata nei documenti già nel 1256; Tiengen conserva un centro storico autonomo e la torre simbolo Storchenturm.",
    "imageAlt": "Centro storico di Waldshut con edifici tradizionali",
    "back": "Torna in Germania"
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Baden-Württemberg",
    "country": "Duitsland",
    "title": "Waldshut-Tiengen – twee historische stadskernen aan de Bovenrijn | Europe Explorer",
    "description": "Ontdek Waldshut-Tiengen aan de Bovenrijn: Kaiserstraße, middeleeuwse stadspoorten, de oude kern van Tiengen, kasteel, barokkerk en Rijnpromenade.",
    "kicker": "Baden-Württemberg · twee historische centra bij de Zwitserse grens",
    "lead": "Aan de Bovenrijn, tussen het zuidelijke Zwarte Woud en Zwitserland, liggen twee eigenzinnige historische centra: de elegante Kaiserstraße van Waldshut en de kronkelstraatjes, het kasteel en de oude verdedigingswerken van Tiengen.",
    "support": "Verken beide oude stadskernen, stadspoorten, kerken en de Rijnpromenade op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Waldshut-Tiengen op de kaart",
    "storyTitle": "Twee oude steden, één verhaal aan de Bovenrijn",
    "story": "Waldshut-Tiengen ligt aan de Bovenrijn, direct bij de Zwitserse grens, in een landschap waar het zuidelijke Zwarte Woud de rivier en oude handelsroutes nadert. De huidige dubbelstad verenigt twee historische kernen die elk hun eigen karakter behouden. Waldshut werd in de dertiende eeuw gesticht door Rudolf van Habsburg; een oorkonde uit 1256 noemt de stad al vroeg. Kaiserstraße vormt de elegante hoofdader van het centrum tussen de Bovenpoort en de Benedenpoort. Burgerhuizen, gevels en smalle straatjes herinneren aan de tijd waarin de stad haar positie langs de rivierroute verdedigde. Tiengen heeft een andere sfeer: het middeleeuwse Städtle, resten van de stadsmuur, de Storchenturm en een kasteel dat teruggaat op een oudere burcht. De barokke kerk Maria Himmelfahrt is een opvallende blikvanger. Tussen beide centra ligt de moderne stad, met een Rijnpromenade en de natuur van de Wutach en het zuidelijke Zwarte Woud vlakbij. Waldshut-Tiengen is dus niet één uniforme oude stad, maar een paar historische plekken die samen het verhaal van een grensstreek vertellen.",
    "factLabel": "Wist je dat?",
    "fact": "Waldshut wordt al in 1256 schriftelijk vermeld; Tiengen behoudt een eigen historisch centrum met de markante toren Storchenturm.",
    "imageAlt": "Historische binnenstad van Waldshut met traditionele huizen",
    "back": "Terug naar Duitsland"
  }
}
export async function onRequestGet({params}){const lang=SUPPORTED.includes(params.lang)?params.lang:'en';const t=T[lang];const canonical=SITE+'/'+lang+SLUG;const alternates=SUPPORTED.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+SITE+'/'+l+SLUG+'">').join('');const languageLinks=SUPPORTED.map(l=>'<a class="'+(l===lang?'active':'')+'" href="/'+l+SLUG+'" lang="'+l+'">'+l.toUpperCase()+'</a>').join('');const jsonLd={'@context':'https://schema.org','@graph':[{'@type':'City','name':'Waldshut-Tiengen','url':canonical,'containedInPlace':{'@type':'AdministrativeArea','name':'Baden-Württemberg, Germany'},'geo':{'@type':'GeoCoordinates','latitude':CENTER.lat,'longitude':CENTER.lon},'image':PHOTO.src},{'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':t.country,'item':SITE+'/'+lang+COUNTRY_PATH},{'@type':'ListItem','position':2,'name':t.region,'item':SITE+'/'+lang+REGION_PATH},{'@type':'ListItem','position':3,'name':'Waldshut-Tiengen','item':canonical}]}]};const breadcrumb='<div class="crumb"><div class="eyebrow"><a href="/'+lang+COUNTRY_PATH+'">'+esc(t.country)+'</a> · <a href="/'+lang+REGION_PATH+'">'+esc(t.region)+'</a> · <span aria-current="page">Waldshut-Tiengen</span></div></div>';const discovery=await destinationDiscoveryHtml(lang,DESTINATION_ID);const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t.title)}</title><meta name="description" content="${esc(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\u003c')}</script><style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${esc(t.kicker)}</div><h1>Waldshut-Tiengen</h1><p class="lead">${esc(t.lead)}</p><p class="map-support">${esc(t.support)}</p><a class="cta" href="${esc(mapUrl(lang))}">${esc(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3264" height="2448" alt="${esc(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${esc(PHOTO.license)}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${esc(t.storyTitle)}</h2><p class="story-text">${esc(t.story)}</p><div class="fact"><strong>${esc(t.factLabel)}</strong> ${esc(t.fact)}</div></article></section>${discovery}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${esc(t.back)} ↗</a></footer></div></body></html>`;return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})}
export default {fetch(request){const url=new URL(request.url);const lang=url.searchParams.get('lang')||url.pathname.split('/')[1]||'en';return onRequestGet({params:{lang}})}}
