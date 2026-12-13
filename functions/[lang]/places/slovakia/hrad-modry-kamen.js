import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-modry-kamen'
const SLUG = '/places/slovakia/hrad-modry-kamen'
const CENTER = { lat: '48.243690', lon: '19.333280', zoom: '17' }
const COORDINATES = { lat: 48.24369, lon: 19.33328 }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Modr%C3%BD_Kame%C5%88_-_hrad.jpg/1280px-Modr%C3%BD_Kame%C5%88_-_hrad.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Modr%C3%BD_Kame%C5%88_-_hrad.jpg",
  "author": "Ladislav Luppa",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 702
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const T = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Modrý Kameň",
    "title": "Hrad Modrý Kameň – gotická pevnost a barokní kaštieľ | Europe Explorer",
    "description": "Poznejte Hrad Modrý Kameň: gotické zříceniny, barokní sídlo Balašovců a slovenské muzeum loutkářství a hraček.",
    "kicker": "Gotická pevnost, která dostala barokní druhý život",
    "lead": "Nad stejnojmenným městečkem se potkávají zříceniny středověkého hradu, barokní kaštieľ a neobvyklé muzeum věnované loutkám a hračkám.",
    "support": "Na mapě Europe Exploreru prozkoumáte hradní areál, jeho polohu i další historická místa jižního Slovenska.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Od pohraniční pevnosti k muzeu loutek",
    "factLabel": "Věděli jste?",
    "fact": "Muzeum loutkářských kultur a hraček v areálu je jedinou institucí svého druhu na Slovensku.",
    "imageAlt": "Zřícenina gotického hradu Modrý Kameň a přilehlé barokní sídlo na zalesněném návrší",
    "back": "Zpět na Slovensko",
    "story": "Hrad Modrý Kameň stojí na skalním bradle pod Kalvárskym vrchom, kde se setkává Novohrad s Krupinskou planinou. První písemná zmínka pochází z roku 1285 a s hradem je téměř šest století spojován rod Balašovců. Strategická poloha z něj učinila důležitý článek obrany proti Osmanům. Ti jej dobyli roku 1575; když ho císařská vojska roku 1593 získala zpět, ustupující oddíly pevnost těžce poškodily. Hrad byl později obnoven, jeho nejstarší horní část však zůstala v ruinách. Po požáru roku 1711 nechali Balašovci v předhradí vystavět barokní kaštieľ, jehož hlavní stavba vznikla kolem roku 1730. Roku 1759 přibyla kaple svaté Anny. Dnešní areál spojuje gotické zříceniny s barokním sídlem, v němž sídlí Slovenské národní muzeum – Muzeum loutkářských kultur a hraček, jediné svého druhu na Slovensku."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Modrý Kameň",
    "title": "Burg Modrý Kameň – gotische Ruinen und Barockschloss | Europe Explorer",
    "description": "Entdecken Sie Burg Modrý Kameň mit gotischen Ruinen, dem Barockschloss der Familie Balassa und dem slowakischen Puppen- und Spielzeugmuseum.",
    "kicker": "Eine mittelalterliche Festung mit barocker Fortsetzung",
    "lead": "Über der gleichnamigen Kleinstadt vereint Burg Modrý Kameň mittelalterliche Ruinen, ein barockes Schloss und ein ungewöhnliches Museum für Puppen und Spielzeug.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie die Burganlage, ihre Lage und weitere historische Orte im Süden der Slowakei.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Von der Grenzfestung zum Puppenmuseum",
    "factLabel": "Schon gewusst?",
    "fact": "Das Museum der Puppenkulturen und Spielzeuge ist das einzige seiner Art in der Slowakei.",
    "imageAlt": "Ruinen der gotischen Burg Modrý Kameň und das angrenzende Barockschloss auf einem bewaldeten Hügel",
    "back": "Zurück zur Slowakei",
    "story": "Burg Modrý Kameň erhebt sich auf einem Felsrücken am Fuß des Kalvarienbergs, zwischen Novohrad und der Krupina-Hochebene. Erstmals 1285 erwähnt, war sie fast sechs Jahrhunderte mit der Familie Balassa verbunden. Ihre Lage machte sie zu einem Teil der Verteidigung gegen die Osmanen. Diese eroberten die Burg 1575; als kaiserliche Truppen sie 1593 zurücknahmen, wurde sie beim Rückzug schwer beschädigt. Später wieder aufgebaut, blieb die obere Burg eine Ruine. Nach einem Brand 1711 ließen die Balassas im Vorhof ein Barockschloss errichten, dessen Hauptbau um 1730 entstand. 1759 kam die Kapelle der heiligen Anna hinzu. Heute bilden Ruinen und Schloss ein Ensemble. Es beherbergt das Slowakische Nationalmuseum – Museum der Puppenkulturen und Spielzeuge, das einzige seiner Art in der Slowakei."
  },
  "en": {
    "locale": "en_GB",
    "name": "Modrý Kameň Castle",
    "title": "Modrý Kameň Castle – Gothic ruins and a Baroque manor | Europe Explorer",
    "description": "Explore Modrý Kameň Castle in Slovakia: medieval ruins, a Baroque manor of the Balassa family and a unique puppet and toy museum.",
    "kicker": "A medieval stronghold with a Baroque afterlife",
    "lead": "Above the small town of the same name, Modrý Kameň brings together a ruined Gothic castle, a Baroque manor and an unusual museum devoted to puppets and toys.",
    "support": "Explore the castle grounds, their setting and other historic places in southern Slovakia on the Europe Explorer map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "From frontier fortress to a museum of puppets",
    "factLabel": "Did you know?",
    "fact": "The Museum of Puppet Cultures and Toys is the only institution of its kind in Slovakia.",
    "imageAlt": "Ruins of the Gothic Modrý Kameň Castle beside its Baroque manor on a wooded hill",
    "back": "Back to Slovakia",
    "story": "Modrý Kameň Castle stands on a rocky spur below Calvary Hill, where Novohrad meets the Krupina Plateau. First recorded in 1285, it was associated with the Balassa family for almost six centuries. Its position made it important in the defences against the Ottomans. They captured it in 1575; when imperial troops retook it in 1593, the retreating army left it badly damaged. Although later rebuilt, the upper castle remained in ruins. After a fire in 1711, the Balassas built a Baroque manor in the lower bailey, completed around 1730. A chapel dedicated to Saint Anne followed in 1759. Today, Gothic ruins and the manor form a distinctive ensemble. The building houses the Slovak National Museum’s Museum of Puppet Cultures and Toys, the only institution of its kind in Slovakia."
  },
  "es": {
    "locale": "es_SK",
    "name": "Castillo de Modrý Kameň",
    "title": "Castillo de Modrý Kameň – ruinas góticas y mansión barroca | Europe Explorer",
    "description": "Descubre el castillo de Modrý Kameň: ruinas medievales, residencia barroca de los Balassa y un museo único de marionetas y juguetes.",
    "kicker": "Una fortaleza medieval con una segunda vida barroca",
    "lead": "Sobre la pequeña ciudad del mismo nombre, Modrý Kameň reúne las ruinas de un castillo gótico, una mansión barroca y un museo dedicado a marionetas y juguetes.",
    "support": "Explora el recinto del castillo, su entorno y otros lugares históricos del sur de Eslovaquia en el mapa de Europe Explorer.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "De fortaleza fronteriza a museo de marionetas",
    "factLabel": "¿Sabías que…?",
    "fact": "El Museo de Culturas de Marionetas y Juguetes es el único de su tipo en Eslovaquia.",
    "imageAlt": "Ruinas del castillo gótico de Modrý Kameň junto a la mansión barroca en una colina boscosa",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Modrý Kameň se alza sobre un espolón rocoso al pie del monte Calvario, entre Novohrad y la meseta de Krupina. Su primera mención escrita data de 1285 y estuvo ligado a los Balassa durante casi seis siglos. Su posición lo convirtió en parte importante de la defensa frente a los otomanos. Estos lo conquistaron en 1575; al recuperarlo las tropas imperiales en 1593, quedó muy dañado. Aunque fue reconstruida, la parte alta terminó en ruinas. Tras un incendio en 1711, los Balassa levantaron una residencia barroca en el recinto inferior, terminada hacia 1730. En 1759 añadieron la capilla de Santa Ana. Hoy, ruinas y mansión forman un conjunto singular. El edificio alberga el Museo de Culturas de Marionetas y Juguetes del Museo Nacional Eslovaco, único en su género en el país."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Château de Modrý Kameň",
    "title": "Château de Modrý Kameň – ruines gothiques et manoir baroque | Europe Explorer",
    "description": "Découvrez le château de Modrý Kameň : ruines médiévales, manoir baroque des Balassa et musée slovaque des marionnettes et jouets.",
    "kicker": "Une forteresse médiévale prolongée par un domaine baroque",
    "lead": "Au-dessus de la petite ville du même nom, Modrý Kameň réunit les ruines d’un château gothique, un manoir baroque et un musée consacré aux marionnettes et aux jouets.",
    "support": "Explorez le domaine du château, son cadre et d’autres sites historiques du sud de la Slovaquie sur la carte Europe Explorer.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "De forteresse frontalière à musée des marionnettes",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Musée des cultures de marionnettes et des jouets est unique en son genre en Slovaquie.",
    "imageAlt": "Ruines du château gothique de Modrý Kameň et manoir baroque voisin sur une colline boisée",
    "back": "Retour en Slovaquie",
    "story": "Le château de Modrý Kameň se dresse sur un éperon rocheux au pied du mont du Calvaire, entre le Novohrad et le plateau de Krupina. Sa première mention date de 1285 et la famille Balassa a marqué son histoire durant six siècles. Sa position en fit un élément de défense contre les Ottomans. Ceux-ci prirent le château en 1575 ; repris par les troupes impériales en 1593, il fut gravement endommagé lors de leur retraite. Reconstruit ensuite, le château supérieur resta en ruines. Après un incendie en 1711, les Balassa firent bâtir un manoir baroque dans la basse-cour, achevé vers 1730. Une chapelle dédiée à sainte Anne fut ajoutée en 1759. Aujourd’hui, ruines et manoir forment un ensemble singulier. Il abrite le Musée des marionnettes et jouets du Musée national slovaque, unique dans le pays."
  },
  "it": {
    "locale": "it_SK",
    "name": "Castello di Modrý Kameň",
    "title": "Castello di Modrý Kameň – rovine gotiche e palazzo barocco | Europe Explorer",
    "description": "Scopri il castello di Modrý Kameň in Slovacchia: rovine medievali, palazzo barocco dei Balassa e museo delle marionette e dei giocattoli.",
    "kicker": "Una fortezza medievale con un’eredità barocca",
    "lead": "Sopra la cittadina omonima, Modrý Kameň unisce le rovine di un castello gotico, un palazzo barocco e un museo dedicato a marionette e giocattoli.",
    "support": "Esplora il complesso del castello, il paesaggio circostante e altri luoghi storici della Slovacchia meridionale sulla mappa Europe Explorer.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Da fortezza di confine a museo delle marionette",
    "factLabel": "Lo sapevi?",
    "fact": "Il Museo delle Culture delle Marionette e dei Giocattoli è l’unico del suo genere in Slovacchia.",
    "imageAlt": "Rovine del castello gotico di Modrý Kameň accanto al palazzo barocco su una collina boscosa",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Modrý Kameň sorge su uno sperone roccioso ai piedi del Monte Calvario, tra il Novohrad e l’altopiano di Krupina. La prima menzione scritta risale al 1285 e la famiglia Balassa ne segnò la storia per quasi sei secoli. La sua posizione fu importante nella difesa contro gli Ottomani. Questi lo conquistarono nel 1575; ripreso dalle truppe imperiali nel 1593, fu gravemente danneggiato durante la ritirata. Ricostruito, il castello superiore rimase in rovina. Dopo un incendio nel 1711, i Balassa fecero costruire un palazzo barocco nella parte bassa, completato intorno al 1730. Nel 1759 fu aggiunta la cappella di Sant’Anna. Oggi rovine e palazzo formano un insieme singolare. Qui ha sede il Museo delle Marionette e dei Giocattoli del Museo Nazionale Slovacco, unico in Slovacchia."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Kasteel Modrý Kameň",
    "title": "Kasteel Modrý Kameň – gotische ruïnes en een barok herenhuis | Europe Explorer",
    "description": "Ontdek kasteel Modrý Kameň: middeleeuwse ruïnes, het barokke herenhuis van de Balassa’s en een uniek museum voor poppen en speelgoed.",
    "kicker": "Een middeleeuwse vesting met een barok vervolg",
    "lead": "Boven het gelijknamige stadje brengt Modrý Kameň een verwoest gotisch kasteel, een barok herenhuis en een bijzonder museum over poppen en speelgoed samen.",
    "support": "Verken het kasteelterrein, de omgeving en andere historische plaatsen in Zuid-Slowakije op de kaart van Europe Explorer.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Van grensvesting tot poppenmuseum",
    "factLabel": "Wist je dat?",
    "fact": "Het Museum voor Poppenculturen en Speelgoed is het enige museum van dit type in Slowakije.",
    "imageAlt": "Ruïnes van het gotische kasteel Modrý Kameň naast het barokke herenhuis op een beboste heuvel",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Modrý Kameň staat op een rotsrichel aan de voet van de Calvarieberg, tussen Novohrad en het Krupina-plateau. De eerste vermelding dateert uit 1285; bijna zes eeuwen lang was het verbonden met de familie Balassa. Door zijn ligging speelde het een belangrijke rol in de verdediging tegen de Ottomanen. Die veroverden het in 1575. Toen keizerlijke troepen het in 1593 heroverden, raakte het zwaar beschadigd. Het werd later herbouwd, maar het bovenkasteel bleef een ruïne. Na een brand in 1711 lieten de Balassa’s een barok herenhuis bouwen, voltooid rond 1730. In 1759 volgde de kapel van Sint-Anna. Vandaag vormen ruïnes en herenhuis een geheel. Hier is het Museum voor Poppenculturen en Speelgoed van het Slowaaks Nationaal Museum gevestigd, het enige in zijn soort in Slowakije."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = T[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + COUNTRY[lang] + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: COORDINATES.lat, longitude: COORDINATES.lon }, isAccessibleForFree: false },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
      { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
    ]}
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:24px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:36px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="702" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${discovery}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/slovakia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
