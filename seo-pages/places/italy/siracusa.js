// Siracusa map focus: Ortigia cathedral and historic waterfront; seven locales with generated global Nearest 8.
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/siracusa'
const CENTER = { lat: '37.0606', lon: '15.2939', zoom: '16' }
const LANGS = {
  "cs": {
    "locale": "cs_IT",
    "title": "Siracusa – antické Syrakusy, Ortigia a sicilské baroko | Europe Explorer",
    "description": "Objevte Siracusu na Sicílii: ostrov Ortigia, antický archeologický park Neapolis, řecké divadlo i barokní katedrálu.",
    "eyebrow": "ITÁLIE · SICÍLIE",
    "kicker": "Siracusa – antické město, kde se řecké dědictví potkává s barokem",
    "lead": "Na jihovýchodním pobřeží Sicílie se Siracusa rozvíjí kolem ostrova Ortigia a archeologické Neapolis. Antické divadlo, mořské promenády i barokní náměstí vyprávějí příběh města, které po staletí spojovalo středomořské kultury.",
    "storyTitle": "Od řecké kolonie k městu vrstev středomořských dějin",
    "hook": "Siracusu založili řečtí osadníci z Korintu v 8. století př. n. l. na ostrově Ortigia, odkud se město rozšířilo do několika částí pevniny. Jeho někdejší moc připomíná archeologický park Neapolis: do skály vytesané řecké divadlo, římský amfiteátr, oltář Hieróna II. i rozlehlé kamenolomy zvané latomie. V jeskyni Orecchio di Dionisio se zvláštní akustika pojí s legendami o tyranovi Dionýsiovi. Na Ortigii stojí katedrála, která do barokní fasády začlenila sloupy starověkého chrámu Athény; jen pár kroků od ní se otevírají úzké uličky, paláce a náměstí s Dianinou fontánou. Siracusa je součástí UNESCO spolu se skalní nekropolí Pantalica. V jednom městě tak zůstávají čitelné řecké, římské, středověké i barokní vrstvy Sicílie.",
    "factLabel": "Věděli jste?",
    "fact": "Historické Syrakusy a skalní nekropole Pantalica tvoří společnou památku UNESCO zapsanou v roce 2005.",
    "support": "Na mapě Europe Exploreru prozkoumejte Ortigii, antický park Neapolis, památky i další místa v okolí Siracusy.",
    "cta": "Prozkoumat město na mapě",
    "back": "Zpět na Europe Explorer",
    "tag": "MAPA OBJEVŮ",
    "tagline": "Místa, příběhy a nečekané objevy",
    "imageAlt": "Barokní katedrála v Syrakusách na ostrově Ortigia"
  },
  "de": {
    "locale": "de_IT",
    "title": "Siracusa – antikes Syrakus, Ortigia und sizilianischer Barock | Europe Explorer",
    "description": "Entdecken Sie Siracusa auf Sizilien: die Insel Ortigia, den archäologischen Park Neapolis, das griechische Theater und den Barockdom.",
    "eyebrow": "ITALIEN · SIZILIEN",
    "kicker": "Siracusa – eine antike Stadt zwischen griechischem Erbe und Barock",
    "lead": "An Siziliens Südostküste entfaltet sich Siracusa rund um die Insel Ortigia und den archäologischen Bezirk Neapolis. Antike Theater, Uferpromenaden und barocke Plätze erzählen von einer Stadt, in der sich mediterrane Kulturen über Jahrhunderte begegneten.",
    "storyTitle": "Von der griechischen Kolonie zur Stadt mediterraner Geschichtsschichten",
    "hook": "Siracusa wurde im 8. Jahrhundert v. Chr. von griechischen Siedlern aus Korinth auf Ortigia gegründet und wuchs später weiter. Seine einstige Bedeutung zeigt der archäologische Park Neapolis: das in den Fels gehauene griechische Theater, ein römisches Amphitheater, der Altar Hierons II. und ausgedehnte Steinbrüche, die Latomien. In der Höhle Orecchio di Dionisio verbinden sich besondere Akustik und Legenden über den Tyrannen Dionysios. Auf Ortigia steht der Dom, dessen barocke Fassade Säulen des antiken Athena-Tempels einbezieht; ringsum liegen enge Gassen, Paläste und Plätze mit dem Diana-Brunnen. Siracusa gehört gemeinsam mit der Felsnekropole von Pantalica zum UNESCO-Welterbe. Griechische, römische, mittelalterliche und barocke Spuren bleiben hier im Stadtbild sichtbar.",
    "factLabel": "Schon gewusst?",
    "fact": "Das historische Syrakus und die Felsnekropole von Pantalica bilden gemeinsam eine UNESCO-Welterbestätte, die 2005 eingetragen wurde.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Ortigia, den archäologischen Park Neapolis, Sehenswürdigkeiten und weitere Orte rund um Siracusa.",
    "cta": "Stadt auf der Karte erkunden",
    "back": "Zurück zu Europe Explorer",
    "tag": "ENTDECKUNGSKARTE",
    "tagline": "Orte, Geschichten und unerwartete Entdeckungen",
    "imageAlt": "Barocke Kathedrale von Syrakus auf der Insel Ortigia"
  },
  "en": {
    "locale": "en_IT",
    "title": "Siracusa – ancient Syracuse, Ortigia and Sicilian Baroque | Europe Explorer",
    "description": "Explore Siracusa in Sicily: the island of Ortigia, Neapolis Archaeological Park, the Greek Theatre and its Baroque cathedral.",
    "eyebrow": "ITALY · SICILY",
    "kicker": "Siracusa – an ancient city where Greek heritage meets Baroque",
    "lead": "On Sicily’s southeastern coast, Siracusa unfolds around the island of Ortigia and the archaeological district of Neapolis. Ancient theatres, seafront walks and Baroque squares reveal a city shaped by centuries of Mediterranean exchange.",
    "storyTitle": "From Greek colony to a city layered with Mediterranean history",
    "hook": "Greek settlers from Corinth founded Siracusa on Ortigia in the 8th century BC, and the city later spread further inland. Its former power is still visible in Neapolis Archaeological Park: a Greek theatre carved into the hillside, a Roman amphitheatre, the altar of Hieron II and vast ancient quarries known as the Latomies. The cave called the Ear of Dionysius combines unusual acoustics with legends of the tyrant Dionysius. On Ortigia, the cathedral incorporates columns from the ancient Temple of Athena into its Baroque façade; nearby, narrow lanes open onto palaces and squares with the Fountain of Diana. Siracusa shares UNESCO World Heritage status with the rocky necropolis of Pantalica. Greek, Roman, medieval and Baroque layers remain remarkably legible in this Sicilian city.",
    "factLabel": "Did you know?",
    "fact": "Historic Syracuse and the rocky necropolis of Pantalica together form a UNESCO World Heritage site inscribed in 2005.",
    "support": "Explore Ortigia, Neapolis Archaeological Park, landmarks and nearby places around Siracusa on the Europe Explorer map.",
    "cta": "Explore the town on the map",
    "back": "Back to Europe Explorer",
    "tag": "DISCOVERY MAP",
    "tagline": "Places, stories and unexpected discoveries",
    "imageAlt": "Baroque cathedral of Syracuse on the island of Ortigia"
  },
  "es": {
    "locale": "es_IT",
    "title": "Siracusa – la antigua Siracusa griega, Ortigia y el barroco siciliano | Europe Explorer",
    "description": "Descubre Siracusa, en Sicilia: la isla de Ortigia, el parque arqueológico de Neápolis, el teatro griego y la catedral barroca.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Siracusa – una ciudad antigua entre el legado griego y el barroco",
    "lead": "En la costa sureste de Sicilia, Siracusa se despliega alrededor de la isla de Ortigia y el área arqueológica de Neápolis. Teatros antiguos, paseos junto al mar y plazas barrocas cuentan la historia de una ciudad marcada por siglos de encuentro mediterráneo.",
    "storyTitle": "De colonia griega a ciudad de capas históricas mediterráneas",
    "hook": "Siracusa fue fundada en el siglo VIII a. C. por colonos griegos de Corinto en Ortigia y más tarde se extendió hacia tierra firme. Su antiguo poder se reconoce en el parque arqueológico de Neápolis: un teatro griego excavado en la roca, un anfiteatro romano, el altar de Hierón II y grandes canteras conocidas como latomías. La cueva llamada Oreja de Dionisio combina una acústica singular con leyendas del tirano Dionisio. En Ortigia, la catedral integra columnas del antiguo templo de Atenea en su fachada barroca; alrededor se suceden callejuelas, palacios y plazas con la fuente de Diana. Siracusa comparte el Patrimonio Mundial de la UNESCO con la necrópolis rupestre de Pantalica. Las huellas griegas, romanas, medievales y barrocas siguen visibles en la ciudad.",
    "factLabel": "¿Sabías que…?",
    "fact": "La Siracusa histórica y la necrópolis rupestre de Pantalica forman conjuntamente un sitio UNESCO inscrito en 2005.",
    "support": "Explora en el mapa de Europe Explorer Ortigia, el parque arqueológico de Neápolis, los monumentos y otros lugares cercanos a Siracusa.",
    "cta": "Explorar la ciudad en el mapa",
    "back": "Volver a Europe Explorer",
    "tag": "MAPA DE DESCUBRIMIENTO",
    "tagline": "Lugares, historias y descubrimientos inesperados",
    "imageAlt": "Catedral barroca de Siracusa en la isla de Ortigia"
  },
  "fr": {
    "locale": "fr_IT",
    "title": "Siracusa – Syracuse antique, Ortigia et baroque sicilien | Europe Explorer",
    "description": "Découvrez Siracusa en Sicile : l’île d’Ortigia, le parc archéologique de Néapolis, le théâtre grec et la cathédrale baroque.",
    "eyebrow": "ITALIE · SICILE",
    "kicker": "Siracusa – une ville antique entre héritage grec et baroque",
    "lead": "Sur la côte sud-est de la Sicile, Siracusa s’organise autour de l’île d’Ortigia et du quartier archéologique de Néapolis. Théâtres antiques, promenades maritimes et places baroques racontent une ville façonnée par des siècles d’échanges méditerranéens.",
    "storyTitle": "De la colonie grecque à une ville aux strates méditerranéennes",
    "hook": "Siracusa fut fondée au VIIIe siècle av. J.-C. par des colons grecs de Corinthe sur Ortigia, puis s’étendit vers le continent. Sa puissance passée se lit dans le parc archéologique de Néapolis : un théâtre grec taillé dans la roche, un amphithéâtre romain, l’autel d’Hiéron II et de vastes carrières antiques appelées latomies. La grotte dite Oreille de Dionysios associe une acoustique étonnante aux légendes du tyran Dionysios. Sur Ortigia, la cathédrale intègre des colonnes de l’ancien temple d’Athéna à sa façade baroque ; autour, ruelles, palais et places se déploient près de la fontaine de Diane. Siracusa partage le patrimoine mondial de l’UNESCO avec la nécropole rupestre de Pantalica. Les traces grecques, romaines, médiévales et baroques restent lisibles dans la ville.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Syracuse historique et la nécropole rupestre de Pantalica forment ensemble un site UNESCO inscrit en 2005.",
    "support": "Explorez sur la carte Europe Explorer Ortigia, le parc archéologique de Néapolis, les monuments et les environs de Siracusa.",
    "cta": "Explorer la ville sur la carte",
    "back": "Retour à Europe Explorer",
    "tag": "CARTE DE DÉCOUVERTE",
    "tagline": "Lieux, histoires et découvertes inattendues",
    "imageAlt": "Cathédrale baroque de Syracuse sur l’île d’Ortigia"
  },
  "it": {
    "locale": "it_IT",
    "title": "Siracusa – l’antica città greca, Ortigia e il barocco siciliano | Europe Explorer",
    "description": "Scopri Siracusa in Sicilia: l’isola di Ortigia, il Parco archeologico della Neapolis, il Teatro Greco e il Duomo barocco.",
    "eyebrow": "ITALIA · SICILIA",
    "kicker": "Siracusa – una città antica tra eredità greca e barocco",
    "lead": "Sulla costa sud-orientale della Sicilia, Siracusa si sviluppa intorno all’isola di Ortigia e al quartiere archeologico della Neapolis. Teatri antichi, passeggiate sul mare e piazze barocche raccontano una città segnata da secoli di incontri mediterranei.",
    "storyTitle": "Dalla colonia greca a una città di stratificazioni mediterranee",
    "hook": "Siracusa fu fondata nell’VIII secolo a.C. da coloni greci di Corinto sull’isola di Ortigia, poi si estese sulla terraferma. La sua antica potenza si riconosce nel Parco archeologico della Neapolis: un teatro greco scavato nella roccia, un anfiteatro romano, l’altare di Ierone II e vaste cave antiche chiamate latomie. La grotta detta Orecchio di Dionisio unisce un’acustica sorprendente alle leggende del tiranno Dionisio. A Ortigia, il Duomo incorpora nella facciata barocca colonne dell’antico tempio di Atena; intorno si aprono vicoli, palazzi e piazze con la Fontana di Diana. Siracusa condivide il Patrimonio Mondiale UNESCO con la necropoli rupestre di Pantalica. Le tracce greche, romane, medievali e barocche restano leggibili nel tessuto urbano.",
    "factLabel": "Lo sapevi?",
    "fact": "La Siracusa storica e la necropoli rupestre di Pantalica formano insieme un sito UNESCO iscritto nel 2005.",
    "support": "Esplora sulla mappa Europe Explorer Ortigia, il Parco archeologico della Neapolis, i monumenti e altri luoghi intorno a Siracusa.",
    "cta": "Esplora la città sulla mappa",
    "back": "Torna a Europe Explorer",
    "tag": "MAPPA DELLE SCOPERTE",
    "tagline": "Luoghi, storie e scoperte inattese",
    "imageAlt": "Duomo barocco di Siracusa sull’isola di Ortigia"
  },
  "nl": {
    "locale": "nl_IT",
    "title": "Siracusa – het oude Syracuse, Ortigia en Siciliaanse barok | Europe Explorer",
    "description": "Ontdek Siracusa op Sicilië: het eiland Ortigia, het archeologische park Neapolis, het Griekse theater en de barokke kathedraal.",
    "eyebrow": "ITALIË · SICILIË",
    "kicker": "Siracusa – een oude stad waar Grieks erfgoed en barok samenkomen",
    "lead": "Aan de zuidoostkust van Sicilië ontvouwt Siracusa zich rond het eiland Ortigia en de archeologische wijk Neapolis. Oude theaters, promenades langs zee en barokke pleinen vertellen over eeuwenlange mediterrane uitwisseling.",
    "storyTitle": "Van Griekse kolonie tot stad met mediterrane geschiedenislagen",
    "hook": "Griekse kolonisten uit Korinthe stichtten Siracusa in de 8e eeuw v.Chr. op Ortigia; later breidde de stad zich uit naar het vasteland. De vroegere macht is nog zichtbaar in het archeologische park Neapolis: een in de rots uitgehouwen Grieks theater, een Romeins amfitheater, het altaar van Hieron II en uitgestrekte oude steengroeven, de latomieën. De grot die het Oor van Dionysius heet, verbindt bijzondere akoestiek met legendes over tiran Dionysius. Op Ortigia verwerkt de kathedraal zuilen van de oude tempel van Athena in haar barokke gevel; rondom liggen smalle straatjes, paleizen en pleinen met de Diana-fontein. Siracusa deelt UNESCO-werelderfgoedstatus met de rotsnecropolis van Pantalica. Griekse, Romeinse, middeleeuwse en barokke sporen blijven goed leesbaar in de stad.",
    "factLabel": "Wist je dat?",
    "fact": "Het historische Syracuse en de rotsnecropolis van Pantalica vormen samen een UNESCO-werelderfgoedsite die in 2005 werd ingeschreven.",
    "support": "Verken op de Europe Explorer-kaart Ortigia, het archeologische park Neapolis, bezienswaardigheden en andere plekken rond Siracusa.",
    "cta": "Ontdek de stad op de kaart",
    "back": "Terug naar Europe Explorer",
    "tag": "ONTDEKKINGSKAART",
    "tagline": "Plekken, verhalen en onverwachte ontdekkingen",
    "imageAlt": "Barokke kathedraal van Syracuse op het eiland Ortigia"
  }
}
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Cathedral%20of%20Syracuse.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Cathedral_of_Syracuse.jpg",
  "author": "Julian Lupyan",
  "license": "CC0 1.0",
  "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function SiracusaBreadcrumb(lang) {
  const region = lang === 'cs' ? 'Sicílie' : lang === 'de' ? 'Sizilien' : lang === 'en' ? 'Sicily' : lang === 'es' ? 'Sicilia' : lang === 'fr' ? 'Sicile' : lang === 'it' ? 'Sicilia' : 'Sicilië'
  return '<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + region + '</a> / <span aria-current="page">Siracusa</span>'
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
    { '@context': 'https://schema.org', '@type': 'City', name: 'Siracusa', alternateName: ['Syracuse', 'Siracusa, Sicily', 'Siracusa, Italy'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Sicily' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: eyebrowParts[0], item: SITE + '/' + lang + '/places/italy' },
        { '@type': 'ListItem', position: 2, name: eyebrowParts[1], item: SITE + '/' + lang + '/places/italy/sicilia' },
        { '@type': 'ListItem', position: 3, name: 'Siracusa', item: canonical }
      ]
    }
  ]
  const relatedHtml = await destinationDiscoveryHtml(lang, 'it-siracusa')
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
<section class="hero"><div class="crumb">${'<a href="/">Europe Explorer</a> / <a href="/places/italy/sicilia">' + (lang==='cs'?'Sicílie':lang==='de'?'Sizilien':lang==='en'?'Sicily':lang==='es'?'Sicilia':lang==='fr'?'Sicile':lang==='it'?'Sicilia':'Sicilië') + '</a> / <span aria-current="page">Siracusa</span>'}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Siracusa</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${relatedHtml}
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}