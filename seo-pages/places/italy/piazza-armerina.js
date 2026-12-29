import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/piazza-armerina'
const CENTER = { lat: '37.3659', lon: '14.2794', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Piazza Armerina – římská vila Casale UNESCO a mozaiky Sicílie | Europe Explorer",
    "description": "Objevte Piazza Armerina na Sicílii: římskou vilu Casale s mozaikami UNESCO, středověké uličky, barokní katedrálu i Palio dei Normanni.",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "kicker": "Piazza Armerina – sicilské město, kde antika vypráví v mozaikách",
    "lead": "Ve vnitrozemí Sicílie se Piazza Armerina zvedá nad zelenými kopci a středověkými uličkami. Nedaleko města ukrývá římská vila Casale jedinečný obraz života pozdní antiky v tisících barevných mozaik.",
    "hook": "Piazza Armerina leží v kopcovitém srdci Sicílie, kde se středověké město s úzkými ulicemi a paláci dívá do krajiny Monti Erei. Jeho největší poklad se nachází kousek za historickým centrem: Villa Romana del Casale, luxusní venkovské sídlo ze 4. století, které UNESCO zapsalo na seznam světového dědictví v roce 1997. Vila se přizpůsobuje svahu ve více úrovních a její místnosti propojuje rozsáhlý soubor barevných podlahových mozaik. Obrazy lovu, mytologie, rostlin, zvířat a každodenního života zachycují svět římské elity s neobyčejnou živostí. Slavný Koridor Velkého lovu připomíná výpravy za exotickými zvířaty, zatímco další místnosti ukazují odpočinek, sport i rodinné prostředí. Ve městě vede cesta k barokní katedrále na nejvyšším bodě a k Palazzo Trigona. Piazza Armerina spojuje antickou vilu, středověké uličky a sicilskou barokní eleganci.",
    "factLabel": "Věděli jste?",
    "fact": "Mozaiky vily Casale pokrývají přibližně 3 500 m²; areál UNESCO byl zapsán v roce 1997.",
    "support": "Na mapě Europe Exploreru prozkoumejte římskou vilu, historické centrum, katedrálu i další místa v okolí Piazza Armerina.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Barevné antické podlahové mozaiky ve Villa Romana del Casale u Piazza Armerina"
  },
  "de": {
    "locale": "de_IT",
    "title": "Piazza Armerina – UNESCO-Römervilla Casale und antike Mosaike | Europe Explorer",
    "description": "Entdecken Sie Piazza Armerina auf Sizilien: die UNESCO-Villa Romana del Casale mit Mosaiken, mittelalterliche Gassen, Barockdom und Palio dei Normanni.",
    "eyebrow": "ITALIEN · SIZILIEN",
    "kicker": "Piazza Armerina – Siziliens Stadt, in der die Antike in Mosaiken erzählt",
    "lead": "Im sizilianischen Inselinneren erhebt sich Piazza Armerina über grünen Hügeln und mittelalterlichen Gassen. Gleich außerhalb bewahrt die römische Villa Casale in farbenprächtigen Mosaiken ein außergewöhnliches Bild des spätantiken Lebens.",
    "hook": "Piazza Armerina liegt im hügeligen Herzen Siziliens. Die mittelalterliche Stadt mit ihren engen Gassen und Palästen blickt auf die Landschaft der Monti Erei. Ihr größter Schatz befindet sich etwas außerhalb des historischen Zentrums: die Villa Romana del Casale, ein luxuriöser Landsitz aus dem 4. Jahrhundert, der 1997 in die UNESCO-Welterbeliste aufgenommen wurde. Die Anlage passt sich dem Hang in mehreren Ebenen an; ihre Räume verbindet ein außergewöhnlicher Bestand farbiger Bodenmosaike. Jagd, Mythologie, Pflanzen, Tiere und Szenen des Alltags zeichnen ein lebendiges Bild der römischen Elite. Der berühmte Korridor der Großen Jagd erzählt von Expeditionen und exotischen Tieren, andere Räume zeigen Freizeit, Sport und häusliches Leben. Im Stadtzentrum führt der Weg zur barocken Kathedrale auf dem höchsten Punkt und zum Palazzo Trigona. Piazza Armerina verbindet antike Villa, mittelalterliche Gassen und sizilianische Barockkunst.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Mosaike der Villa Casale bedecken rund 3.500 m²; die UNESCO nahm die Anlage 1997 in die Welterbeliste auf.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die römische Villa, Altstadt, Kathedrale und weitere Orte rund um Piazza Armerina.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Farbenprächtige antike Bodenmosaike in der Villa Romana del Casale bei Piazza Armerina"
  },
  "en": {
    "locale": "en_IT",
    "title": "Piazza Armerina – UNESCO Villa Romana del Casale and Roman mosaics | Europe Explorer",
    "description": "Explore Piazza Armerina in Sicily: the UNESCO-listed Villa Romana del Casale and its mosaics, medieval lanes, Baroque cathedral and Palio dei Normanni.",
    "eyebrow": "ITALY · SICILY",
    "kicker": "Piazza Armerina – a Sicilian town where mosaics bring antiquity to life",
    "lead": "In Sicily’s inland hills, Piazza Armerina rises above green slopes and medieval lanes. Just beyond town, the Roman Villa del Casale preserves an extraordinary portrait of late-antique life in vivid floor mosaics.",
    "hook": "Piazza Armerina sits in the hilly heart of Sicily, where a medieval town of narrow streets and palaces looks out across the Monti Erei. Its greatest treasure lies just beyond the historic centre: Villa Romana del Casale, a luxurious country residence from the fourth century, inscribed on the UNESCO World Heritage List in 1997. The complex follows the natural slope across several levels, with rooms connected by an extraordinary collection of colourful floor mosaics. Hunting, mythology, plants, animals and everyday scenes reveal the world of the Roman elite with remarkable vitality. The celebrated Corridor of the Great Hunt evokes expeditions for exotic wildlife, while other rooms portray leisure, sport and domestic life. Back in town, the route climbs to the Baroque cathedral at the highest point and the nearby Palazzo Trigona. Piazza Armerina brings together a lavish Roman villa, medieval streets and Sicilian Baroque elegance.",
    "factLabel": "Did you know?",
    "fact": "The Villa del Casale mosaics cover about 3,500 square metres; the site joined the UNESCO World Heritage List in 1997.",
    "support": "Explore the Roman villa, historic centre, cathedral and other nearby places on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Colourful ancient floor mosaics inside the Villa Romana del Casale near Piazza Armerina"
  },
  "es": {
    "locale": "es_IT",
    "title": "Piazza Armerina – Villa Romana del Casale UNESCO y mosaicos antiguos | Europe Explorer",
    "description": "Descubre Piazza Armerina, en Sicilia: la villa romana del Casale y sus mosaicos UNESCO, callejuelas medievales, catedral barroca y Palio dei Normanni.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Piazza Armerina – una ciudad siciliana donde los mosaicos cuentan la Antigüedad",
    "lead": "En las colinas del interior de Sicilia, Piazza Armerina se alza entre laderas verdes y calles medievales. A las afueras, la villa romana del Casale conserva en sus mosaicos una imagen excepcional de la vida antigua.",
    "hook": "Piazza Armerina se encuentra en el corazón montañoso de Sicilia, donde una ciudad medieval de callejuelas y palacios mira hacia los paisajes de los Monti Erei. Su mayor tesoro está a poca distancia del centro histórico: la Villa Romana del Casale, una lujosa residencia rural del siglo IV inscrita en la Lista del Patrimonio Mundial de la UNESCO en 1997. El conjunto se adapta a la pendiente en varios niveles y sus estancias están unidas por mosaicos policromos excepcionales. La caza, la mitología, las plantas, los animales y la vida cotidiana retratan con viveza el mundo de la élite romana. El célebre Corredor de la Gran Caza evoca expediciones en busca de animales exóticos, mientras otras salas muestran ocio, deporte y vida doméstica. En la ciudad, el recorrido sube hasta la catedral barroca en el punto más alto y el cercano Palazzo Trigona. Piazza Armerina reúne una villa romana suntuosa, calles medievales y elegancia barroca siciliana.",
    "factLabel": "¿Sabías que…?",
    "fact": "Los mosaicos de la Villa del Casale cubren unos 3.500 m²; el sitio entró en la lista UNESCO en 1997.",
    "support": "Explora en el mapa de Europe Explorer la villa romana, el centro histórico, la catedral y otros lugares cercanos.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Mosaicos antiguos de suelo con vivos colores en la Villa Romana del Casale, cerca de Piazza Armerina"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Piazza Armerina – Villa romaine du Casale UNESCO et mosaïques antiques | Europe Explorer",
    "description": "Découvrez Piazza Armerina en Sicile : la villa romaine du Casale et ses mosaïques UNESCO, les ruelles médiévales, la cathédrale baroque et le Palio dei Normanni.",
    "eyebrow": "ITALIE · SICILE",
    "kicker": "Piazza Armerina – une ville sicilienne où les mosaïques racontent l’Antiquité",
    "lead": "Dans les collines de l’intérieur sicilien, Piazza Armerina domine les pentes verdoyantes et les ruelles médiévales. À proximité, la villa romaine du Casale conserve dans ses mosaïques un portrait remarquable de la vie antique.",
    "hook": "Piazza Armerina se trouve au cœur vallonné de la Sicile, où une ville médiévale aux ruelles étroites et aux palais regarde vers les paysages des Monti Erei. Son trésor majeur se situe juste à l’extérieur du centre historique : la Villa Romana del Casale, luxueuse résidence rurale du IVe siècle inscrite au patrimoine mondial de l’UNESCO en 1997. Le complexe épouse la pente naturelle sur plusieurs niveaux et ses pièces sont reliées par un ensemble exceptionnel de mosaïques polychromes. Chasse, mythologie, plantes, animaux et scènes quotidiennes racontent avec vivacité le monde de l’élite romaine. Le célèbre Corridor de la Grande Chasse évoque les expéditions consacrées aux animaux exotiques, tandis que d’autres salles montrent loisirs, sport et vie domestique. En ville, le parcours monte vers la cathédrale baroque au point culminant et le Palazzo Trigona voisin. Piazza Armerina associe villa romaine somptueuse, rues médiévales et élégance baroque sicilienne.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les mosaïques de la Villa del Casale couvrent environ 3 500 m² ; le site a rejoint la liste UNESCO en 1997.",
    "support": "Explorez sur la carte Europe Explorer la villa romaine, le centre historique, la cathédrale et les environs.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Mosaïques antiques colorées dans la Villa Romana del Casale près de Piazza Armerina"
  },
  "it": {
    "locale": "it_IT",
    "title": "Piazza Armerina – Villa Romana del Casale UNESCO e mosaici antichi | Europe Explorer",
    "description": "Scopri Piazza Armerina in Sicilia: la Villa Romana del Casale con i mosaici UNESCO, vicoli medievali, cattedrale barocca e Palio dei Normanni.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Piazza Armerina – la città siciliana dove i mosaici raccontano l’antichità",
    "lead": "Nelle colline dell’entroterra siciliano, Piazza Armerina si affaccia su pendii verdi e vicoli medievali. Poco fuori dal centro, la Villa Romana del Casale conserva nei suoi mosaici un ritratto straordinario della vita tardoantica.",
    "hook": "Piazza Armerina sorge nel cuore collinare della Sicilia, dove una città medievale di vicoli stretti e palazzi guarda verso i paesaggi dei Monti Erei. Il suo tesoro più importante si trova appena fuori dal centro storico: la Villa Romana del Casale, lussuosa residenza rurale del IV secolo iscritta nella Lista del Patrimonio Mondiale UNESCO nel 1997. Il complesso segue il pendio naturale su più livelli e le stanze sono collegate da una straordinaria raccolta di mosaici policromi. Caccia, mitologia, piante, animali e scene quotidiane raccontano con vivacità il mondo dell’élite romana. Il celebre Corridoio della Grande Caccia richiama spedizioni alla ricerca di animali esotici, mentre altre sale mostrano svago, sport e vita domestica. In città, il percorso sale alla cattedrale barocca nel punto più alto e al vicino Palazzo Trigona. Piazza Armerina unisce una sontuosa villa romana, strade medievali ed eleganza barocca siciliana.",
    "factLabel": "Lo sapevi?",
    "fact": "I mosaici della Villa del Casale coprono circa 3.500 m²; il sito è entrato nella lista UNESCO nel 1997.",
    "support": "Esplora sulla mappa Europe Explorer la villa romana, il centro storico, la cattedrale e i luoghi vicini.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Mosaici pavimentali antichi e colorati nella Villa Romana del Casale vicino a Piazza Armerina"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Piazza Armerina – UNESCO-Romeinse villa Casale en antieke mozaïeken | Europe Explorer",
    "description": "Ontdek Piazza Armerina op Sicilië: de UNESCO-villa Romana del Casale met mozaïeken, middeleeuwse straatjes, barokke kathedraal en Palio dei Normanni.",
    "eyebrow": "ITALIË · SICILIË",
    "kicker": "Piazza Armerina – de Siciliaanse stad waar mozaïeken de oudheid vertellen",
    "lead": "In het heuvelachtige binnenland van Sicilië ligt Piazza Armerina boven groene hellingen en middeleeuwse straatjes. Vlak buiten de stad bewaart de Romeinse villa Casale in kleurrijke mozaïeken een uitzonderlijk beeld van het laat-antieke leven.",
    "hook": "Piazza Armerina ligt in het heuvelachtige hart van Sicilië, waar een middeleeuwse stad met smalle straatjes en paleizen uitkijkt over de Monti Erei. De grootste schat bevindt zich net buiten het historische centrum: de Villa Romana del Casale, een luxueuze landelijke residentie uit de vierde eeuw die in 1997 op de UNESCO-Werelderfgoedlijst werd geplaatst. Het complex volgt de natuurlijke helling over verschillende niveaus; de vertrekken zijn verbonden door een uitzonderlijke verzameling kleurrijke vloermozaïeken. Jacht, mythologie, planten, dieren en dagelijkse taferelen tonen de wereld van de Romeinse elite levendig. De beroemde Corridor van de Grote Jacht roept expedities naar exotische dieren op, terwijl andere kamers ontspanning, sport en huiselijk leven verbeelden. In de stad voert de route omhoog naar de barokke kathedraal op het hoogste punt en het nabijgelegen Palazzo Trigona. Piazza Armerina brengt een rijke Romeinse villa, middeleeuwse straten en Siciliaanse barok samen.",
    "factLabel": "Wist je dat?",
    "fact": "De mozaïeken van Villa del Casale beslaan ongeveer 3.500 m²; de site werd in 1997 UNESCO-werelderfgoed.",
    "support": "Ontdek op de Europe Explorer-kaart de Romeinse villa, het historische centrum, de kathedraal en andere plekken in de omgeving.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Kleurrijke antieke vloermozaïeken in de Villa Romana del Casale bij Piazza Armerina"
  }
}

const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Villa%20Romana%20del%20Casale%20-%2054106684052.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Villa_Romana_del_Casale_-_54106684052.jpg",
  "author": "bradhosteteler",
  "license": "CC BY 2.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function piazzaArmerinaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Piazza Armerina</span>'
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Piazza Armerina', alternateName: ['Piazza Armerina, Sicily', 'Piazza Armerina, Enna'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Piazza Armerina', item: canonical }
      ]
    }
  ]
  const relatedHtml = destinationDiscoveryHtml('it-piazza-armerina', lang)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.hook{color:#b9c6cf;font-size:15px;line-height:1.85;margin:0}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px}.cta span{font-size:19px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story-grid{display:block}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.explore{padding:0 0 12px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Piazza Armerina</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Piazza Armerina</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}