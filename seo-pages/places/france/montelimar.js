import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE='https://europe-explorer.org'
const SLUG="/places/france/montelimar"
const DESTINATION_ID="fr-montelimar"
const CENTER={"lat":"44.5584","lon":"4.7504","zoom":"16"}
const SUPPORTED=["cs","de","en","es","fr","it","nl"]
// Wikimedia Commons attribution verified: Celeda, CC BY-SA 4.0.
const PHOTO={"src":"https://commons.wikimedia.org/wiki/Special:FilePath/Mont%C3%A9limar%2C_Ch%C3%A2teau_des_Adh%C3%A9mar.jpg?width=1600","filePage":"https://commons.wikimedia.org/wiki/File:Mont%C3%A9limar,_Ch%C3%A2teau_des_Adh%C3%A9mar.jpg","author":"Celeda","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","width":3937,"height":3671}
const REGION_PATH="/places/france/auvergne-rhone-alpes"
const COUNTRY_PATH="/places/france"
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function mapUrl(lang){return '/?view=map&lang='+lang+'&lat='+CENTER.lat+'&lon='+CENTER.lon+'&zoom='+CENTER.zoom}
const ALIASES=["Montélimar","Montelimar","Montélimar, France","Montélimar, Drôme","Montélimar, Auvergne-Rhône-Alpes"]
const T={
  "cs": {
    "locale": "cs_CZ",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Francie",
    "title": "Montélimar – město hradu Adhémarů a nugátu | Europe Explorer",
    "description": "Město Adhémarů, středověkého hradu a proslulého nugátu.",
    "kicker": "Město Adhémarů, středověkého hradu a proslulého nugátu",
    "lead": "Montélimar vyrostl pod hradem rodu Adhémarů na cestě údolím Rhôny. Dnes spojuje románský hradní palác, historické ulice, zahrady a tradici výroby nugátu.",
    "support": "Mapa vás zavede k hradu Adhémar, do starého centra, k náměstím a zahradám i k místům spojeným s místním nugátem.",
    "cta": "Prozkoumat Montélimar na mapě",
    "storyTitle": "Od hradu Adhémarů k hlavnímu městu nugátu",
    "factLabel": "Věděli jste?",
    "fact": "Jméno Montélimar vzniklo z názvu Monteil-Adhémar, který odkazuje na šlechtický rod spojený s místním hradem.",
    "imageAlt": "Hrad Adhémar nad historickým centrem Montélimaru",
    "back": "Zpět do Auvergne-Rhône-Alpes",
    "story": "Montélimar se rozvíjel na skalnatém návrší nad údolím Rhôny, kde se ve středověku usadil rod Adhémarů. Jejich palác dal městu jméno: původní označení Monteil-Adhémar se postupně proměnilo v dnešní Montélimar. Hradní areál vznikal od 11. století a ve 12. století získal podobu románského paláce s obytným traktem, kaplí a mohutnými obrannými prvky. Jeho věže a hradby dodnes dominují starému městu. Po období náboženských válek a proměnách moci sloužil hrad od roku 1791 až do roku 1926 jako vězení; později prošel obnovou a dnes hostí výstavy současného umění. Město samotné bylo roku 1449 začleněno do Dauphiné a jeho rozvoj později ovlivnila královská silnice, známá jako Nationale 7, i železnice, která sem dorazila roku 1854."
  },
  "de": {
    "locale": "de_DE",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankreich",
    "title": "Montélimar – Stadt der Burg Adhémar und des Nougats | Europe Explorer",
    "description": "Die Stadt der Adhémar, der mittelalterlichen Burg und des Nougats.",
    "kicker": "Die Stadt der Adhémar, der mittelalterlichen Burg und des Nougats",
    "lead": "Montélimar entstand unter der Burg der Familie Adhémar an einer wichtigen Rhône-Route. Heute verbindet die Stadt einen romanischen Schlossbau, historische Gassen, Gärten und die Tradition der Nougatherstellung.",
    "support": "Die Karte führt zum Château des Adhémar, durch die Altstadt und zu den Plätzen und Gärten, die mit der Nougattradition verbunden sind.",
    "cta": "Montélimar auf der Karte entdecken",
    "storyTitle": "Von der Burg der Adhémar zur Nougatstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Der Name Montélimar geht auf die Bezeichnung Monteil-Adhémar zurück und erinnert an die Adelsfamilie, die mit der Burg verbunden war.",
    "imageAlt": "Das Château des Adhémar über der historischen Altstadt von Montélimar",
    "back": "Zurück nach Auvergne-Rhône-Alpes",
    "story": "Montélimar entwickelte sich auf einem felsigen Vorsprung über dem Rhône-Tal, wo sich im Mittelalter die Familie Adhémar niederließ. Ihr Palast gab der Stadt den Namen: Aus der früheren Bezeichnung Monteil-Adhémar entstand allmählich das heutige Montélimar. Die Burganlage geht auf das 11. Jahrhundert zurück und erhielt im 12. Jahrhundert die Gestalt eines romanischen Palastes mit Wohntrakt, Kapelle und starken Befestigungen. Türme und Mauern prägen bis heute die Silhouette der Altstadt. Nach den Religionskriegen und mehreren politischen Veränderungen diente die Burg von 1791 bis 1926 als Gefängnis. Später wurde sie restauriert und beherbergt heute Ausstellungen zeitgenössischer Kunst. 1449 kam Montélimar zum Dauphiné; später prägten die königliche Straße, die als Nationale 7 bekannt wurde, und die Eisenbahn, die 1854 die Stadt erreichte, ihre Entwicklung. Berühmt wurde Montélimar auch für seinen Nougat, eine Süßigkeit aus Honig, Zucker, Mandeln und Eiweiß, deren Herstellung eng mit der lokalen Identität verbunden ist. Die Fußgängerzonen der Altstadt, der Jardin Public und die Allées Provençales zeigen, wie aus einer mittelalterlichen Burgstadt ein lebendiges provenzalisches Zentrum wurde."
  },
  "en": {
    "locale": "en_GB",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Montélimar – the town of the Adhémar castle and nougat | Europe Explorer",
    "description": "The town of the Adhémar family, medieval castle and nougat.",
    "kicker": "The town of the Adhémar family, medieval castle and nougat",
    "lead": "Montélimar grew beneath the castle of the Adhémar family on an important Rhône route. Today it combines a Romanesque palace, historic streets, gardens and a long-standing tradition of nougat making.",
    "support": "The map guides you to the Château des Adhémar, through the old town and towards the squares and gardens associated with local nougat heritage.",
    "cta": "Explore Montélimar on the map",
    "storyTitle": "From the Adhémar castle to the town of nougat",
    "factLabel": "Did you know?",
    "fact": "The name Montélimar developed from Monteil-Adhémar, recalling the noble family associated with the town’s castle.",
    "imageAlt": "The Château des Adhémar above the historic centre of Montélimar",
    "back": "Back to Auvergne-Rhône-Alpes",
    "story": "Montélimar grew on a rocky rise above the Rhône valley, where the Adhémar family established itself in the Middle Ages. Their palace gave the town its name: the earlier form Monteil-Adhémar gradually became Montélimar. The castle complex dates from the eleventh century and took on the form of a Romanesque palace in the twelfth, with a residential building, chapel and substantial defences. Its towers and walls still dominate the old town. After the Wars of Religion and later changes of rule, the castle served as a prison from 1791 until 1926. It was subsequently restored and now hosts exhibitions of contemporary art. Montélimar became part of the Dauphiné in 1449, while its later growth was shaped by the royal road known as the Nationale 7 and by the railway, which reached the town in 1854."
  },
  "es": {
    "locale": "es_ES",
    "region": "Auvernia-Ródano-Alpes",
    "country": "Francia",
    "title": "Montélimar – la ciudad del castillo de los Adhémar y el turrón | Europe Explorer",
    "description": "La ciudad de los Adhémar, el castillo medieval y el turrón.",
    "kicker": "La ciudad de los Adhémar, el castillo medieval y el turrón",
    "lead": "Montélimar creció bajo el castillo de la familia Adhémar, junto a una importante ruta del Ródano. Hoy reúne un palacio románico, calles históricas, jardines y una tradición muy arraigada de elaboración de turrón.",
    "support": "El mapa conduce al castillo de los Adhémar, atraviesa el casco antiguo y llega a las plazas y jardines vinculados a la tradición local del turrón.",
    "cta": "Explorar Montélimar en el mapa",
    "storyTitle": "Del castillo de los Adhémar a la ciudad del turrón",
    "factLabel": "¿Sabías que…?",
    "fact": "El nombre Montélimar procede de la antigua forma Monteil-Adhémar y recuerda a la familia noble vinculada al castillo.",
    "imageAlt": "El castillo de los Adhémar sobre el centro histórico de Montélimar",
    "back": "Volver a Auvernia-Ródano-Alpes",
    "story": "Montélimar se desarrolló sobre un promontorio rocoso que domina el valle del Ródano, donde la familia Adhémar se estableció durante la Edad Media. Su palacio dio nombre a la ciudad: la antigua forma Monteil-Adhémar evolucionó poco a poco hasta convertirse en Montélimar. El conjunto del castillo tiene orígenes en el siglo XI y adquirió en el XII la forma de un palacio románico, con residencia señorial, capilla y defensas sólidas. Sus torres y murallas siguen dominando el casco antiguo. Tras las guerras de religión y los cambios políticos, el castillo funcionó como prisión desde 1791 hasta 1926; más tarde fue restaurado y hoy acoge exposiciones de arte contemporáneo. En 1449 Montélimar pasó a formar parte del Delfinado, y su crecimiento posterior estuvo marcado por la carretera real, conocida como Nationale 7, y por el ferrocarril, que llegó en 1854. La ciudad también es célebre por el turrón, un dulce elaborado con miel, azúcar, almendras y clara de huevo cuya fabricación forma parte de su identidad local. Las calles peatonales del centro, el Jardin Public y las Allées Provençales muestran cómo una ciudad medieval fortificada se convirtió en un animado núcleo provenzal."
  },
  "fr": {
    "locale": "fr_FR",
    "region": "Auvergne-Rhône-Alpes",
    "country": "France",
    "title": "Montélimar – la ville du château des Adhémar et du nougat | Europe Explorer",
    "description": "La ville des Adhémar, du château médiéval et du nougat.",
    "kicker": "La ville des Adhémar, du château médiéval et du nougat",
    "lead": "Montélimar s’est développée sous le château de la famille Adhémar, sur un axe important de la vallée du Rhône. La ville associe aujourd’hui palais roman, rues anciennes, jardins et tradition du nougat.",
    "support": "La carte conduit au château des Adhémar, traverse le centre ancien et rejoint les places et jardins liés à l’histoire du nougat local.",
    "cta": "Explorer Montélimar sur la carte",
    "storyTitle": "Du château des Adhémar à la capitale du nougat",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le nom Montélimar vient de l’ancienne forme Monteil-Adhémar, qui rappelle la famille noble liée au château.",
    "imageAlt": "Le château des Adhémar dominant le centre historique de Montélimar",
    "back": "Retour en Auvergne-Rhône-Alpes",
    "story": "Montélimar s’est développée sur un promontoire rocheux dominant la vallée du Rhône, où la famille Adhémar s’est installée au Moyen Âge. Leur palais a donné son nom à la ville : l’ancienne forme Monteil-Adhémar a progressivement évolué en Montélimar. Le château remonte au XIe siècle et prend au XIIe siècle l’aspect d’un palais roman, avec logis seigneurial, chapelle et puissantes défenses. Ses tours et ses remparts dominent toujours le centre ancien. Après les guerres de Religion et les changements de pouvoir, le château sert de prison de 1791 à 1926. Restauré par la suite, il accueille aujourd’hui des expositions d’art contemporain. En 1449, Montélimar est rattachée au Dauphiné ; son développement ultérieur est marqué par la route royale devenue la Nationale 7 et par l’arrivée du chemin de fer en 1854. La ville est également célèbre pour son nougat, confiserie préparée avec du miel, du sucre, des amandes et du blanc d’œuf, dont la fabrication est devenue un élément fort de l’identité locale. Les rues piétonnes du centre, le Jardin Public et les Allées Provençales montrent comment une cité médiévale fortifiée est devenue une ville provençale animée."
  },
  "it": {
    "locale": "it_IT",
    "region": "Alvernia-Rodano-Alpi",
    "country": "Francia",
    "title": "Montélimar – la città del castello degli Adhémar e del torrone | Europe Explorer",
    "description": "La città degli Adhémar, del castello medievale e del torrone.",
    "kicker": "La città degli Adhémar, del castello medievale e del torrone",
    "lead": "Montélimar si sviluppò sotto il castello della famiglia Adhémar, lungo un’importante via della valle del Rodano. Oggi unisce un palazzo romanico, strade storiche, giardini e la tradizione del torrone.",
    "support": "La mappa conduce al castello degli Adhémar, attraversa il centro storico e raggiunge piazze e giardini legati alla tradizione locale del torrone.",
    "cta": "Esplora Montélimar sulla mappa",
    "storyTitle": "Dal castello degli Adhémar alla città del torrone",
    "factLabel": "Lo sapevi?",
    "fact": "Il nome Montélimar deriva dall’antica forma Monteil-Adhémar e ricorda la famiglia nobile legata al castello.",
    "imageAlt": "Il castello degli Adhémar sopra il centro storico di Montélimar",
    "back": "Torna in Alvernia-Rodano-Alpi",
    "story": "Montélimar si sviluppò su uno sperone roccioso che domina la valle del Rodano, dove la famiglia Adhémar si stabilì nel Medioevo. Il loro palazzo diede il nome alla città: l’antica forma Monteil-Adhémar si trasformò gradualmente nell’attuale Montélimar. Il complesso del castello risale all’XI secolo e nel XII assunse l’aspetto di un palazzo romanico, con residenza signorile, cappella e robuste difese. Torri e mura dominano ancora il centro antico. Dopo le guerre di religione e i successivi cambiamenti politici, il castello fu adibito a prigione dal 1791 al 1926; in seguito venne restaurato e oggi ospita mostre d’arte contemporanea. Nel 1449 Montélimar entrò a far parte del Delfinato; lo sviluppo successivo fu influenzato dalla strada reale, poi nota come Nationale 7, e dalla ferrovia, arrivata nel 1854. La città è famosa anche per il torrone, dolce preparato con miele, zucchero, mandorle e albume, la cui produzione è diventata parte dell’identità locale. Le vie pedonali del centro storico, il Jardin Public e le Allées Provençales mostrano come una città medievale fortificata si sia trasformata in un vivace centro provenzale."
  },
  "nl": {
    "locale": "nl_NL",
    "region": "Auvergne-Rhône-Alpes",
    "country": "Frankrijk",
    "title": "Montélimar – de stad van het kasteel van de Adhémar en nougat | Europe Explorer",
    "description": "De stad van de familie Adhémar, het middeleeuwse kasteel en nougat.",
    "kicker": "De stad van de familie Adhémar, het middeleeuwse kasteel en nougat",
    "lead": "Montélimar groeide onder het kasteel van de familie Adhémar, aan een belangrijke route door het Rhônedal. De stad combineert nu een romaans paleis, historische straten, tuinen en een lange traditie van nougat maken.",
    "support": "De kaart leidt naar het Château des Adhémar, door de oude stad en naar pleinen en tuinen die verbonden zijn met de lokale nougatgeschiedenis.",
    "cta": "Ontdek Montélimar op de kaart",
    "storyTitle": "Van het kasteel van de Adhémar tot de stad van nougat",
    "factLabel": "Wist je dat?",
    "fact": "De naam Montélimar is afgeleid van de oudere vorm Monteil-Adhémar en verwijst naar de adellijke familie die met het kasteel verbonden was.",
    "imageAlt": "Het Château des Adhémar boven het historische centrum van Montélimar",
    "back": "Terug naar Auvergne-Rhône-Alpes",
    "story": "Montélimar ontwikkelde zich op een rotsachtige hoogte boven het Rhônedal, waar de familie Adhémar zich in de middeleeuwen vestigde. Hun paleis gaf de stad haar naam: de oudere vorm Monteil-Adhémar veranderde geleidelijk in Montélimar. Het kasteelcomplex stamt uit de elfde eeuw en kreeg in de twaalfde eeuw de vorm van een romaans paleis met een woongebouw, kapel en stevige verdedigingswerken. De torens en muren bepalen nog altijd het beeld van de oude stad. Na de godsdienstoorlogen en latere machtswisselingen diende het kasteel van 1791 tot 1926 als gevangenis. Daarna werd het gerestaureerd en tegenwoordig worden er tentoonstellingen van hedendaagse kunst gehouden. In 1449 werd Montélimar onderdeel van de Dauphiné; later beïnvloedden de koninklijke weg, bekend als de Nationale 7, en de spoorlijn die in 1854 arriveerde de ontwikkeling van de stad. Montélimar is ook beroemd om zijn nougat, een lekkernij van honing, suiker, amandelen en eiwit, waarvan de productie deel werd van de plaatselijke identiteit. De autovrije straten, de Jardin Public en de Allées Provençales tonen hoe een middeleeuwse vestingstad uitgroeide tot een levendig Provençaals centrum."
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
