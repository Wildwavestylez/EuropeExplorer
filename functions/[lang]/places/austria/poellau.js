import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/poellau'
// Seven complete localized SSR variants; Pöllau is a standalone town page.
const DESTINATION_ID = 'at-poellau'
const CENTER = { lat: '47.301627', lon: '15.833877', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Ansicht_Poellau_.jpg/1280px-Ansicht_Poellau_.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Ansicht_Poellau_.jpg",
  "author": "Zeitblick",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1280,
  "height": 960
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Pöllau – barokní dědictví a přírodní park východního Štýrska | Europe Explorer",
    "description": "Objevte Pöllau, historické tržní městečko s barokním kostelem sv. Víta, někdejším klášterem a krajinou přírodního parku Pöllauer Tal.",
    "kicker": "Barokní srdce přírodního parku Pöllauer Tal",
    "lead": "Pöllau spojuje pravidelné historické náměstí s monumentálním barokním klášterním areálem. Kupole kostela sv. Víta připomíná římský svatopetrský chrám a nad městečkem se otevírá krajina východního Štýrska.",
    "support": "Prozkoumejte historické centrum, někdejší klášter i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Pöllau na mapě",
    "storyTitle": "Od středověkého trhu k baroknímu klášteru",
    "factLabel": "Věděli jste?",
    "fact": "Kostel sv. Víta se díky své kupoli a půdorysu inspirovanému římskou bazilikou sv. Petra přezdívá štýrský svatopetrský dóm.",
    "imageAlt": "Pohled na bývalý klášter Schloss Pöllau s výraznou kupolí kostela sv. Víta.",
    "back": "Zpět do Štýrska",
    "story": "Pöllau leží v kopcovité krajině východního Štýrska a jeho historické jádro se soustředí kolem pravidelného Hauptplatzu. Trh je doložen roku 1163; poloha na obchodních cestách podpořila řemesla i obchod. Na severním okraji náměstí stála vodní tvrz, kterou Hans von Neuberg roku 1482 odkázal pro založení augustiniánského kanonie. Klášter vznikl roku 1504 příchodem řeholníků z Vorau a v 17. a 18. století získal barokní podobu. Dominantou je kostel sv. Víta s mohutnou kupolí a freskami; jeho architektura připomíná římskou baziliku sv. Petra, proto se mu říká štýrský svatopetrský dóm. Klášter byl zrušen roku 1785 za reforem Josefa II. a někdejší budovy se začaly označovat jako Schloss Pöllau. Dnes hostí kulturní instituce, výstavy a muzeum echophysics."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Pöllau – barockes Erbe und Naturpark in der Oststeiermark | Europe Explorer",
    "description": "Entdecken Sie Pöllau mit dem barocken Stift, der Kirche St. Veit und der Landschaft des Naturparks Pöllauer Tal.",
    "kicker": "Barockes Herz des Naturparks Pöllauer Tal",
    "lead": "Pöllau verbindet einen historischen Marktplatz mit einer eindrucksvollen barocken Klosteranlage. Die Kuppel der Pfarrkirche St. Veit erinnert an den Petersdom in Rom; rundum öffnet sich die Hügellandschaft der Oststeiermark.",
    "support": "Entdecken Sie den historischen Ortskern, das ehemalige Stift und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Pöllau auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zum barocken Stift",
    "factLabel": "Schon gewusst?",
    "fact": "Wegen ihrer Kuppel und des an den Petersdom angelehnten Grundrisses wird die Kirche St. Veit auch „Steirischer Petersdom“ genannt.",
    "imageAlt": "Blick auf das ehemalige Stift Schloss Pöllau mit der markanten Kuppel der Kirche St. Veit.",
    "back": "Zurück in die Steiermark",
    "story": "Pöllau liegt in den Hügeln der Oststeiermark; der historische Ortskern gruppiert sich um den regelmäßig angelegten Hauptplatz. Der Markt ist seit 1163 belegt, seine Lage an Handelswegen förderte Handwerk und Austausch. Am Nordrand stand eine Wasserburg, die Hans von Neuberg 1482 testamentarisch für ein Augustiner-Chorherrenstift bestimmte. Die Gründung erfolgte 1504 mit Chorherren aus Vorau; im 17. und 18. Jahrhundert erhielt die Anlage ihre barocke Gestalt. Mittelpunkt ist die Pfarrkirche St. Veit mit großer Kuppel und Fresken. Ihre Architektur erinnert an den Petersdom in Rom, weshalb sie „Steirischer Petersdom“ heißt. 1785 wurde das Stift unter Joseph II. aufgehoben; die Gebäude werden seither Schloss Pöllau genannt."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Pöllau – Baroque heritage and the Pöllauer Tal Nature Park | Europe Explorer",
    "description": "Discover Pöllau in eastern Styria: its Baroque former monastery, the domed Church of St Vitus and the Pöllauer Tal Nature Park.",
    "kicker": "Baroque heritage in the Pöllauer Tal",
    "lead": "Pöllau brings together a historic market square and a striking Baroque monastery complex. The dome of the Church of St Vitus recalls St Peter’s Basilica in Rome, while the hills of eastern Styria begin just beyond the town.",
    "support": "Explore the historic centre, former monastery and surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Pöllau on the map",
    "storyTitle": "From medieval market to Baroque monastery",
    "factLabel": "Did you know?",
    "fact": "The Church of St Vitus is often called “Styrian St Peter’s” because its dome and design recall St Peter’s Basilica in Rome.",
    "imageAlt": "View of the former monastery of Pöllau with the prominent dome of the Church of St Vitus.",
    "back": "Back to Styria",
    "story": "Pöllau lies among the hills of eastern Styria, with its historic centre arranged around a planned market square. The market is documented in 1163, and its position on trade routes encouraged crafts and commerce. A moated castle once stood north of the square; in 1482 Hans von Neuberg left it for an Augustinian canonry. The monastery was founded in 1504 by canons from Vorau and took on its Baroque form during the seventeenth and eighteenth centuries. Its centrepiece is the Church of St Vitus, with a monumental dome and elaborate frescoes. Its architecture recalls St Peter’s Basilica in Rome, earning it the name “Styrian St Peter’s”. The monastery was dissolved in 1785 under Joseph II, and its former buildings became known as Pöllau Castle."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Pöllau – patrimonio barroco y parque natural Pöllauer Tal | Europe Explorer",
    "description": "Descubre Pöllau, en Estiria oriental: su antiguo monasterio barroco, la iglesia de San Vito y el parque natural Pöllauer Tal.",
    "kicker": "Herencia barroca en el valle de Pöllau",
    "lead": "Pöllau reúne una plaza histórica de mercado y un notable conjunto monástico barroco. La cúpula de la iglesia de San Vito recuerda a la basílica de San Pedro de Roma, mientras las colinas de Estiria oriental rodean la localidad.",
    "support": "Explora el centro histórico, el antiguo monasterio y el paisaje cercano en el mapa de Europe Explorer.",
    "cta": "Explorar Pöllau en el mapa",
    "storyTitle": "De mercado medieval a monasterio barroco",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de San Vito recibe el apodo de «San Pedro de Estiria» por su cúpula y su diseño inspirado en la basílica romana.",
    "imageAlt": "Vista del antiguo monasterio de Pöllau con la destacada cúpula de la iglesia de San Vito.",
    "back": "Volver a Estiria",
    "story": "Pöllau se encuentra entre las colinas de Estiria oriental y su centro histórico se organiza alrededor de una plaza regular. El mercado aparece documentado en 1163 y su posición junto a rutas comerciales favoreció los oficios. Al norte hubo un castillo con foso que Hans von Neuberg destinó en 1482 a un monasterio de canónigos agustinos. La fundación se hizo realidad en 1504 con religiosos de Vorau; en los siglos XVII y XVIII el conjunto adquirió su forma barroca. Destaca la iglesia de San Vito, con una gran cúpula y frescos. Su arquitectura recuerda a la basílica de San Pedro de Roma, de ahí el sobrenombre de «San Pedro de Estiria». El monasterio fue suprimido en 1785 durante las reformas de José II y los edificios pasaron a llamarse Schloss Pöllau."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Pöllau – patrimoine baroque et parc naturel du Pöllauer Tal | Europe Explorer",
    "description": "Découvrez Pöllau, en Styrie orientale : son ancien monastère baroque, l’église Saint-Vitus et le parc naturel du Pöllauer Tal.",
    "kicker": "Un héritage baroque au cœur du Pöllauer Tal",
    "lead": "Pöllau associe une place de marché historique à un remarquable ensemble monastique baroque. La coupole de l’église Saint-Vitus évoque la basilique Saint-Pierre de Rome, au pied des collines de la Styrie orientale.",
    "support": "Explorez le centre historique, l’ancien monastère et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Pöllau sur la carte",
    "storyTitle": "Du marché médiéval au monastère baroque",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église Saint-Vitus est surnommée le « Saint-Pierre de Styrie » en raison de sa coupole et de son plan inspirés de la basilique romaine.",
    "imageAlt": "Vue de l’ancien monastère de Pöllau et de la coupole remarquable de l’église Saint-Vitus.",
    "back": "Retour en Styrie",
    "story": "Pöllau se trouve dans les collines de la Styrie orientale. Son centre historique s’organise autour d’une place de marché au tracé régulier. Le marché est attesté dès 1163 et sa position sur les routes commerciales favorisa l’artisanat. Au nord de la place se dressait un château à douves que Hans von Neuberg destina en 1482 à une fondation de chanoines augustins. Le monastère fut fondé en 1504 avec des religieux venus de Vorau ; aux XVIIe et XVIIIe siècles, l’ensemble prit sa forme baroque. Son élément majeur est l’église Saint-Vitus, avec sa vaste coupole et ses fresques. Son architecture évoque la basilique Saint-Pierre de Rome, d’où son surnom de « Saint-Pierre de Styrie ». Le monastère fut supprimé en 1785 lors des réformes de Joseph II et les bâtiments prirent le nom de Schloss Pöllau."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Pöllau – patrimonio barocco e parco naturale Pöllauer Tal | Europe Explorer",
    "description": "Scopri Pöllau nella Stiria orientale: l’antico monastero barocco, la chiesa di San Vito e il parco naturale Pöllauer Tal.",
    "kicker": "Patrimonio barocco nel cuore del Pöllauer Tal",
    "lead": "Pöllau unisce una piazza storica a un imponente complesso monastico barocco. La cupola della chiesa di San Vito richiama la basilica di San Pietro a Roma, mentre tutt’intorno si distendono le colline della Stiria orientale.",
    "support": "Esplora il centro storico, l’antico monastero e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Pöllau sulla mappa",
    "storyTitle": "Dal mercato medievale al monastero barocco",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa di San Vito è chiamata anche «San Pietro della Stiria» per la cupola e la pianta ispirate alla basilica romana.",
    "imageAlt": "Veduta dell’antico monastero di Pöllau con la caratteristica cupola della chiesa di San Vito.",
    "back": "Torna in Stiria",
    "story": "Pöllau sorge tra le colline della Stiria orientale e il centro storico si sviluppa attorno a una piazza regolare. Il mercato è attestato dal 1163 e la posizione lungo le vie commerciali favorì l’artigianato. A nord della piazza sorgeva un castello con fossato che Hans von Neuberg destinò nel 1482 a una fondazione di canonici agostiniani. Il monastero fu fondato nel 1504 con religiosi provenienti da Vorau; nei secoli XVII e XVIII il complesso assunse l’aspetto barocco. Il fulcro è la chiesa parrocchiale di San Vito, con una grande cupola e affreschi. La sua architettura richiama la basilica di San Pietro a Roma, da cui il soprannome di «San Pietro della Stiria». Il monastero fu soppresso nel 1785 durante le riforme di Giuseppe II e gli edifici presero il nome di Schloss Pöllau."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Pöllau – barok erfgoed en natuurpark Pöllauer Tal | Europe Explorer",
    "description": "Ontdek Pöllau in Oost-Stiermarken: het voormalige barokke klooster, de kerk van Sint-Vitus en het natuurpark Pöllauer Tal.",
    "kicker": "Barok erfgoed in het Pöllauer Tal",
    "lead": "Pöllau verbindt een historisch marktplein met een indrukwekkend barok kloostercomplex. De koepel van de kerk van Sint-Vitus doet denken aan de Sint-Pietersbasiliek in Rome; rondom liggen de heuvels van Oost-Stiermarken.",
    "support": "Ontdek het historische centrum, het voormalige klooster en het omliggende landschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Pöllau op de kaart",
    "storyTitle": "Van middeleeuwse markt tot barok klooster",
    "factLabel": "Wist je dat?",
    "fact": "De kerk van Sint-Vitus wordt ook de ‘Stiermarkse Sint-Pieter’ genoemd vanwege de koepel en plattegrond die aan de Romeinse basiliek herinneren.",
    "imageAlt": "Uitzicht op het voormalige klooster van Pöllau met de opvallende koepel van de kerk van Sint-Vitus.",
    "back": "Terug naar Stiermarken",
    "story": "Pöllau ligt in de heuvels van Oost-Stiermarken. Het historische centrum is opgebouwd rond een regelmatig aangelegd marktplein. De markt wordt al in 1163 vermeld; de ligging bij handelsroutes stimuleerde ambacht en handel. Aan de noordkant stond een waterburcht die Hans von Neuberg in 1482 bestemde voor een augustijner koorherenstift. De stichting volgde in 1504, toen de eerste koorheren uit Vorau arriveerden. In de zeventiende en achttiende eeuw kreeg het complex zijn barokke vorm. Het middelpunt is de parochiekerk van Sint-Vitus, met een imposante koepel en fresco’s. De architectuur doet denken aan de Sint-Pietersbasiliek in Rome, vandaar de bijnaam ‘Stiermarkse Sint-Pieter’. Het landschap maakt Pöllau ook buiten het marktplein herkenbaar."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Pöllau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Pöllau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.301627, longitude: 15.833877 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Pöllau', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Pöllau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
