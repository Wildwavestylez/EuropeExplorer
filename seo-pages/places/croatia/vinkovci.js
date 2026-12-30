import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/croatia/vinkovci'
const DESTINATION_ID = 'hr-vinkovci'
const COUNTRY_PATH = '/places/croatia/slavonia'
const REGION_PATH = '/places/croatia/slavonia'
const CENTER = { lat: '45.29111', lon: '18.80111', zoom: '15' }
const LANGS = {
  "cs": {
    "locale": "cs_HR",
    "country": "Chorvatsko",
    "region": "Slavonie",
    "title": "Vinkovci – římské Cibalae a historické město Slavonie | Europe Explorer",
    "description": "Objevte Vinkovci, město s dědictvím římských Cibalae, raně křesťanskou historií, kostelem sv. Eusebia a Poliona a řekou Bosut.",
    "eyebrow": "CHORVATSKO · SLAVONIE",
    "kicker": "Vinkovci – živé město na místě starověkých Cibalae",
    "lead": "Vinkovci spojují každodenní život východní Slavonie s příběhem římského města Cibalae, jehož cesty, tržiště a kulturní vrstvy zanechaly stopu v dnešním centru.",
    "hook": "Pod dnešními ulicemi Vinkovců leží pozůstatky římských Cibalae, významného sídla v římské Panonii. Město stálo na křižovatce cest, které propojovaly různé části provincie, a jeho strategická poloha se znovu uplatnila v novověku, kdy se Vinkovci staly důležitým železničním uzlem. Archeologické nálezy připomínají antické řemeslo, obchod i každodenní život; v centru se někdejší Cibalae překrývá s dnešním hlavním náměstím a parkem. Další vrstvu historie představuje kostel svatých Eusebia a Poliona, spojený s raně křesťanskou tradicí města. Podél Bosutu se pak otevírá klidnější tvář Slavonie, zatímco kulturní festival Vinkovačke jeseni každoročně připomíná místní folklor a tradice. Vinkovci tak nejsou jen dopravním bodem na mapě, ale místem, kde se římská minulost, slavonská kultura a současný život přirozeně potkávají.",
    "factLabel": "Věděli jste?",
    "fact": "Centrum dnešních Vinkovců leží nad jádrem římských Cibalae; hlavní náměstí a městský park se nacházejí v prostoru někdejšího antického města.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické centrum Vinkovců, památky i další místa v okolí Bosutu.",
    "cta": "Prozkoumat město",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Historické centrum Vinkovců a městská krajina Slavonie"
  },
  "de": {
    "locale": "de_HR",
    "country": "Kroatien",
    "region": "Slawonien",
    "title": "Vinkovci – das römische Cibalae und historische Stadt Slawoniens | Europe Explorer",
    "description": "Entdecken Sie Vinkovci mit dem Erbe des römischen Cibalae, frühchristlicher Geschichte, der Kirche der heiligen Eusebius und Polion sowie dem Fluss Bosut.",
    "eyebrow": "KROATIEN · SLAWONIEN",
    "kicker": "Vinkovci – lebendige Stadt auf dem Boden des antiken Cibalae",
    "lead": "Vinkovci verbinden den Alltag Ostslawoniens mit der Geschichte der römischen Stadt Cibalae, deren Straßen, Handelsplätze und kulturelle Schichten das heutige Zentrum geprägt haben.",
    "hook": "Unter den heutigen Straßen von Vinkovci liegen Überreste des römischen Cibalae, einer bedeutenden Siedlung in der römischen Provinz Pannonien. Die Stadt befand sich an einer Kreuzung von Verkehrswegen, die verschiedene Teile der Provinz verbanden. Ihre strategische Lage gewann in neuerer Zeit erneut Bedeutung, als Vinkovci zu einem wichtigen Eisenbahnknoten wurde. Archäologische Funde erzählen von antikem Handwerk, Handel und Alltag; im Zentrum überlagert sich das einstige Cibalae mit dem heutigen Hauptplatz und Stadtpark. Eine weitere historische Schicht bildet die Kirche der heiligen Eusebius und Polion, die mit der frühchristlichen Tradition der Stadt verbunden ist. Am Bosut zeigt sich die ruhigere Landschaft Slawoniens, während das Kulturfestival Vinkovačke jeseni jedes Jahr die örtliche Folklore und Traditionen lebendig hält. Vinkovci ist damit nicht nur ein Verkehrspunkt auf der Karte, sondern ein Ort, an dem römische Vergangenheit, slawonische Kultur und modernes Leben zusammenfinden.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Das Zentrum des heutigen Vinkovci liegt über dem Kern des römischen Cibalae; Hauptplatz und Stadtpark befinden sich im Gebiet der antiken Stadt.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Vinkovci, ihre Denkmäler und weitere Orte am Bosut.",
    "cta": "Stadt erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Historisches Zentrum von Vinkovci und die Stadtlandschaft Slawoniens"
  },
  "en": {
    "locale": "en_HR",
    "country": "Croatia",
    "region": "Slavonia",
    "title": "Vinkovci – Roman Cibalae and a historic Slavonian city | Europe Explorer",
    "description": "Explore Vinkovci, shaped by Roman Cibalae, early Christian history, the Church of Saints Eusebius and Polion, and the Bosut River.",
    "eyebrow": "CROATIA · SLAVONIA",
    "kicker": "Vinkovci – a living city built over ancient Cibalae",
    "lead": "Vinkovci connects everyday life in eastern Slavonia with the story of Roman Cibalae, whose roads, trading places and cultural layers left their mark on the modern centre.",
    "hook": "Beneath the streets of today’s Vinkovci lie the remains of Roman Cibalae, an important settlement in the province of Pannonia. It stood at a crossroads linking different parts of the province, and its strategic position found a new role in modern times when Vinkovci became a major railway junction. Archaeological discoveries reveal ancient craft, trade and daily life; in the city centre, the former Cibalae overlaps with today’s main square and park. Another historical layer is the Church of Saints Eusebius and Polion, associated with the town’s early Christian heritage. Along the Bosut River, a quieter side of Slavonia unfolds, while the annual Vinkovačke jeseni festival celebrates local folklore and traditions. Vinkovci is therefore more than a transport point on a map: it is a place where Roman history, Slavonian culture and contemporary life meet.",
    "factLabel": "Did you know?",
    "fact": "The centre of modern Vinkovci lies over the core of Roman Cibalae; the main square and city park occupy part of the ancient settlement.",
    "support": "Explore Vinkovci’s historic centre, landmarks and places around the Bosut River on the Europe Explorer map.",
    "cta": "Explore the city",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Historic centre of Vinkovci and the Slavonian townscape"
  },
  "es": {
    "locale": "es_HR",
    "country": "Croacia",
    "region": "Eslavonia",
    "title": "Vinkovci – la Cibalae romana y una ciudad histórica de Eslavonia | Europe Explorer",
    "description": "Descubre Vinkovci, marcada por la Cibalae romana, la historia paleocristiana, la iglesia de San Eusebio y San Polión y el río Bosut.",
    "eyebrow": "CROACIA · ESLAVONIA",
    "kicker": "Vinkovci – una ciudad viva sobre la antigua Cibalae",
    "lead": "Vinkovci une la vida cotidiana del este de Eslavonia con la historia de la ciudad romana de Cibalae, cuyas vías, mercados y capas culturales dejaron huella en el centro actual.",
    "hook": "Bajo las calles actuales de Vinkovci se encuentran los restos de la Cibalae romana, un asentamiento importante de la provincia de Panonia. La ciudad estaba en un cruce de caminos que conectaban distintas partes de la provincia, y su posición estratégica volvió a cobrar importancia en época moderna, cuando Vinkovci se convirtió en un gran nudo ferroviario. Los hallazgos arqueológicos cuentan historias de artesanía, comercio y vida cotidiana; en el centro, la antigua Cibalae se superpone con la plaza principal y el parque de hoy. Otra capa histórica la aporta la iglesia de San Eusebio y San Polión, vinculada a la tradición paleocristiana local. A orillas del Bosut aparece una faceta más tranquila de Eslavonia, mientras que el festival anual Vinkovačke jeseni celebra el folclore y las tradiciones de la región. Vinkovci no es solo un punto de transporte en el mapa, sino un lugar donde se encuentran el pasado romano, la cultura eslava y la vida contemporánea.",
    "factLabel": "¿Sabías que…?",
    "fact": "El centro de Vinkovci se encuentra sobre el núcleo de la Cibalae romana; la plaza principal y el parque ocupan parte del antiguo asentamiento.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Vinkovci, sus monumentos y otros lugares junto al Bosut.",
    "cta": "Explorar la ciudad",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Centro histórico de Vinkovci y paisaje urbano de Eslavonia"
  },
  "fr": {
    "locale": "fr_HR",
    "country": "Croatie",
    "region": "Slavonie",
    "title": "Vinkovci – la Cibalae romaine et une ville historique de Slavonie | Europe Explorer",
    "description": "Découvrez Vinkovci, héritière de la Cibalae romaine, de l’histoire chrétienne ancienne, de l’église des saints Eusebius et Polion et de la rivière Bosut.",
    "eyebrow": "CROATIE · SLAVONIE",
    "kicker": "Vinkovci – une ville vivante bâtie sur l’ancienne Cibalae",
    "lead": "Vinkovci relie la vie quotidienne de l’est de la Slavonie à l’histoire de la ville romaine de Cibalae, dont les routes, les marchés et les strates culturelles ont marqué le centre actuel.",
    "hook": "Sous les rues actuelles de Vinkovci se trouvent les vestiges de la Cibalae romaine, un établissement important de la province de Pannonie. La ville se situait au croisement de voies reliant différentes parties de la province. Sa position stratégique a retrouvé une importance à l’époque moderne, lorsque Vinkovci est devenue un grand nœud ferroviaire. Les découvertes archéologiques évoquent l’artisanat, le commerce et la vie quotidienne antiques ; dans le centre, l’ancienne Cibalae se superpose à la place principale et au parc actuels. L’église des saints Eusebius et Polion constitue une autre couche historique, liée à la tradition chrétienne ancienne. Le long de la Bosut, la Slavonie révèle un visage plus paisible, tandis que le festival annuel Vinkovačke jeseni célèbre le folklore et les traditions locales. Vinkovci n’est donc pas seulement un point de transport sur la carte, mais un lieu où passé romain, culture slavonne et vie contemporaine se rencontrent.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le centre actuel de Vinkovci se trouve au-dessus du cœur de la Cibalae romaine ; la place principale et le parc occupent une partie de l’ancien site.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Vinkovci, ses monuments et les lieux autour de la Bosut.",
    "cta": "Explorer la ville",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Centre historique de Vinkovci et paysage urbain de Slavonie"
  },
  "it": {
    "locale": "it_HR",
    "country": "Croazia",
    "region": "Slavonia",
    "title": "Vinkovci – la Cibalae romana e una città storica della Slavonia | Europe Explorer",
    "description": "Scopri Vinkovci, città legata alla Cibalae romana, alla storia paleocristiana, alla chiesa dei santi Eusebio e Polione e al fiume Bosut.",
    "eyebrow": "CROAZIA · SLAVONIA",
    "kicker": "Vinkovci – una città viva sulle tracce dell’antica Cibalae",
    "lead": "Vinkovci unisce la vita quotidiana della Slavonia orientale alla storia della città romana di Cibalae, le cui strade, aree commerciali e stratificazioni culturali hanno lasciato un segno nel centro moderno.",
    "hook": "Sotto le strade odierne di Vinkovci si trovano i resti della Cibalae romana, un importante insediamento della provincia di Pannonia. La città sorgeva all’incrocio di vie che collegavano diverse parti della provincia; la sua posizione strategica tornò centrale in epoca moderna, quando Vinkovci divenne un importante nodo ferroviario. I ritrovamenti archeologici raccontano artigianato, commercio e vita quotidiana nell’antichità; nel centro, l’antica Cibalae si sovrappone all’attuale piazza principale e al parco. Un altro strato storico è la chiesa dei santi Eusebio e Polione, legata alla tradizione paleocristiana locale. Lungo il Bosut si apre il volto più tranquillo della Slavonia, mentre il festival annuale Vinkovačke jeseni celebra il folklore e le tradizioni del territorio. Vinkovci non è soltanto un nodo di trasporto sulla mappa, ma un luogo in cui passato romano, cultura slavona e vita contemporanea si incontrano.",
    "factLabel": "Lo sapevi?",
    "fact": "Il centro dell’odierna Vinkovci sorge sopra il nucleo della Cibalae romana; la piazza principale e il parco occupano parte dell’antico insediamento.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico di Vinkovci, i monumenti e altri luoghi lungo il Bosut.",
    "cta": "Esplora la città",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DI SCOPERTA",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Centro storico di Vinkovci e paesaggio urbano della Slavonia"
  },
  "nl": {
    "locale": "nl_HR",
    "country": "Kroatië",
    "region": "Slavonië",
    "title": "Vinkovci – het Romeinse Cibalae en een historische stad in Slavonië | Europe Explorer",
    "description": "Ontdek Vinkovci, met het erfgoed van Romeins Cibalae, vroegchristelijke geschiedenis, de kerk van de heiligen Eusebius en Polion en de rivier Bosut.",
    "eyebrow": "KROATIË · SLAVONIË",
    "kicker": "Vinkovci – een levendige stad boven het oude Cibalae",
    "lead": "Vinkovci verbindt het dagelijkse leven in Oost-Slavonië met het verhaal van de Romeinse stad Cibalae, waarvan wegen, handelsplaatsen en culturele lagen hun sporen nalieten in het huidige centrum.",
    "hook": "Onder de huidige straten van Vinkovci liggen de resten van het Romeinse Cibalae, een belangrijke nederzetting in de provincie Pannonië. De stad lag op een kruispunt van routes die verschillende delen van de provincie verbonden. Die strategische ligging kreeg in moderne tijden opnieuw betekenis toen Vinkovci uitgroeide tot een belangrijk spoorwegknooppunt. Archeologische vondsten vertellen over ambacht, handel en het dagelijks leven in de oudheid; in het centrum ligt het vroegere Cibalae onder het huidige hoofdplein en stadspark. Een andere historische laag is de kerk van de heiligen Eusebius en Polion, verbonden met de vroegchristelijke traditie van de stad. Langs de Bosut toont Slavonië een rustigere kant, terwijl het jaarlijkse festival Vinkovačke jeseni de lokale folklore en tradities viert. Vinkovci is daarmee meer dan een vervoerspunt op de kaart: het is een plek waar Romeinse geschiedenis, Slavonische cultuur en hedendaags leven samenkomen.",
    "factLabel": "Wist je dat?",
    "fact": "Het centrum van het huidige Vinkovci ligt boven de kern van het Romeinse Cibalae; het hoofdplein en stadspark bevinden zich op een deel van de oude nederzetting.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum van Vinkovci, monumenten en andere plekken langs de Bosut.",
    "cta": "Verken de stad",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Historisch centrum van Vinkovci en het stadslandschap van Slavonië"
  }
}
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vinkovci%20(1).jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Vinkovci_(1).jpg',
  author: 'Marko Jukić -Majkl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'HR', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Vinkovci', alternateName: ['Vinkovci', 'Cibalae'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Vukovar-Srijem County' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Vinkovci', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, DESTINATION_ID)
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
<section class="hero"><div class="crumb"><nav class="eyebrow" aria-label="Breadcrumb"><a href="/${lang}${REGION_PATH}">${escapeHtml(t.region)}</a><span aria-current="page">Vinkovci</span></nav></div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Vinkovci</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
