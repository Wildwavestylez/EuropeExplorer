import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/jihlava'
const CENTER = { lat: '49.395736', lon: '15.590197', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Jihlava_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28srpen_2024%29.jpg/1280px-Jihlava_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28srpen_2024%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Jihlava_Masarykovo_n%C3%A1m%C4%9Bst%C3%AD_%28srpen_2024%29.jpg',
  author: 'Vojtasekd',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Jihlava – stříbrné město s tajemným podzemím | Europe Explorer",
    "description": "Objevte Jihlavu: historické Masarykovo náměstí, hornickou minulost, jihlavské podzemí, Bránu Matky Boží a kostely starého města.",
    "kicker": "Město, které vyrostlo na stříbře",
    "lead": "Jihlava zbohatla na stříbře a stala se jedním z nejmocnějších horních měst českého království. Její široké náměstí, dochovaná brána a tajemné podzemí dodnes odhalují vrstvy středověkého příběhu.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Jihlavy, jeho památky i další místa v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Pod městem, které zbohatlo na stříbře",
    "factLabel": "Věděli jste?",
    "fact": "Jihlavské podzemí měří přibližně 25 kilometrů, patří k nejrozsáhlejším v Česku a v některých místech sahá až 18 metrů pod povrch.",
    "imageAlt": "Masarykovo náměstí v Jihlavě s jezuitským kostelem sv. Ignáce a historickými měšťanskými domy.",
    "back": "Zpět na Europe Explorer",
    "story": "Jihlava se ve 13. století díky nálezu stříbra proměnila v jedno z nejvýznamnějších horních měst českého království. Hornictví přineslo městu bohatství i královská privilegia. Středověké bohatství připomíná Masarykovo náměstí, obklopené měšťanskými domy s gotickými základy a renesančními či barokními fasádami. Právě v Jihlavě se formovalo horní právo, které se stalo vzorem pro další hornická města střední Evropy. Pod centrem se skrývá síť chodeb vzniklá propojením středověkých sklepů. Proslula také světélkující chodba, kterou amatérští speleologové objevili roku 1978. Siluetu doplňuje kostel sv. Jakuba, jezuitský kostel sv. Ignáce a jediná dochovaná městská brána – Brána Matky Boží. Jihlava tak spojuje příběh stříbra, práva a města, jehož středověký půdorys zůstává čitelný dodnes."
  },
  "de": {
    "locale": "de_DE",
    "title": "Jihlava (Iglau) – Silberstadt mit geheimnisvollen Unterwelten | Europe Explorer",
    "description": "Entdecken Sie Jihlava: den Masaryk-Platz, die Silberbergbaugeschichte, das unterirdische Gangsystem und das Muttergottes-Tor.",
    "kicker": "Eine Stadt, die auf Silber gebaut wurde",
    "lead": "Jihlava verdankte ihren Aufstieg dem Silber und wurde zu einer der mächtigsten Bergstädte Böhmens. Der weite Platz, ein erhaltenes Stadttor und geheimnisvolle unterirdische Gänge erzählen noch heute davon.",
    "support": "Auf der Europe-Explorer-Karte können Sie die historische Altstadt, ihre Sehenswürdigkeiten und weitere Orte der Umgebung erkunden.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Unter einer Stadt aus Silber",
    "factLabel": "Schon gewusst?",
    "fact": "Das unterirdische Gangsystem von Jihlava ist rund 25 Kilometer lang und reicht an manchen Stellen bis zu 18 Meter unter die Erde.",
    "imageAlt": "Der Masaryk-Platz in Jihlava mit der Jesuitenkirche St. Ignatius und historischen Bürgerhäusern.",
    "back": "Zurück zu Europe Explorer",
    "story": "Im 13. Jahrhundert wurde Jihlava durch Silberfunde zu einer der bedeutendsten Bergstädte Böhmens. Der Bergbau brachte Wohlstand und königliche Privilegien. Davon zeugt der weite Masaryk-Platz mit Bürgerhäusern auf gotischen Fundamenten und Renaissance- oder Barockfassaden. In Jihlava entstand auch ein Bergrecht, das anderen Bergstädten Mitteleuropas als Vorbild diente. Unter der Altstadt liegt ein Gangsystem aus verbundenen mittelalterlichen Kellern. Berühmt ist ein leuchtender Gang, den Hobbyhöhlenforscher 1978 entdeckten. Das Stadtbild prägen außerdem die Jakobskirche, die Jesuitenkirche St. Ignatius und das einzige erhaltene Stadttor, das Muttergottes-Tor. Jihlava erzählt von Silber, Bergrecht und einer mittelalterlichen Stadtanlage, die bis heute sichtbar ist."
  },
  "en": {
    "locale": "en_US",
    "title": "Jihlava – the silver-mining town with a mysterious underground | Europe Explorer",
    "description": "Explore Jihlava: Masaryk Square, its silver-mining past, the historic underground passages and the Gate of the Mother of God.",
    "kicker": "A town shaped by silver",
    "lead": "Silver made Jihlava one of the most powerful mining towns in medieval Bohemia. Its broad square, surviving town gate and mysterious underground passages still reveal the layers of that story.",
    "support": "Explore Jihlava’s historic centre, landmarks and other nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A medieval town above a hidden world",
    "factLabel": "Did you know?",
    "fact": "Jihlava’s underground passage system is about 25 kilometres long and reaches depths of up to 18 metres in some places.",
    "imageAlt": "Masaryk Square in Jihlava with the Jesuit Church of St Ignatius and historic burgher houses.",
    "back": "Back to Europe Explorer",
    "story": "In the 13th century, silver discoveries made Jihlava a major mining town in Bohemia. Mining brought wealth and royal privileges. The town’s past is still reflected in Masaryk Square, lined with burgher houses built on Gothic foundations and dressed in Renaissance or Baroque façades. Jihlava also developed a mining code that became a model for other Central European mining towns. Beneath the historic centre lies a network of passages formed by connecting medieval cellars. It is famous for a glowing corridor discovered by amateur cavers in 1978. The skyline is marked by St James’s Church, the Jesuit Church of St Ignatius and the only surviving town gate, the Gate of the Mother of God. Jihlava brings together silver, mining law and a medieval town plan still visible today."
  },
  "es": {
    "locale": "es_ES",
    "title": "Jihlava – la ciudad de la plata y sus misteriosos pasadizos | Europe Explorer",
    "description": "Descubre Jihlava: la plaza Masaryk, su pasado minero, las galerías subterráneas y la Puerta de la Madre de Dios.",
    "kicker": "Una ciudad marcada por la plata",
    "lead": "La plata convirtió Jihlava en una de las ciudades mineras más poderosas de la Bohemia medieval. Su gran plaza, la puerta histórica y los pasadizos subterráneos conservan ese legado.",
    "support": "Explora el centro histórico de Jihlava, sus monumentos y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad medieval sobre un mundo oculto",
    "factLabel": "¿Sabías que…?",
    "fact": "Las galerías subterráneas de Jihlava tienen unos 25 kilómetros de longitud y alcanzan hasta 18 metros de profundidad en algunos puntos.",
    "imageAlt": "La plaza Masaryk de Jihlava con la iglesia jesuita de San Ignacio y casas históricas.",
    "back": "Volver a Europe Explorer",
    "story": "En el siglo XIII, el hallazgo de plata convirtió a Jihlava en una gran ciudad minera de Bohemia. La plata trajo riqueza. La plaza Masaryk conserva ese pasado, rodeada de casas burguesas con cimientos góticos y fachadas renacentistas o barrocas. Aquí se desarrolló un derecho minero que sirvió de modelo para otras ciudades de Europa central. Bajo el casco histórico se extiende una red de galerías creada al conectar bodegas medievales. Es famosa por un pasadizo luminiscente descubierto por espeleólogos aficionados en 1978. El perfil urbano lo completan la iglesia de Santiago, la iglesia jesuita de San Ignacio y la única puerta medieval conservada, la Puerta de la Madre de Dios. Jihlava reúne así la historia de la plata, las leyes mineras y un trazado medieval aún reconocible."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Jihlava – la ville de l’argent et ses galeries souterraines | Europe Explorer",
    "description": "Découvrez Jihlava : la place Masaryk, son passé minier, ses galeries souterraines et la porte de la Mère de Dieu.",
    "kicker": "Une ville façonnée par l’argent",
    "lead": "L’argent fit de Jihlava l’une des grandes villes minières de la Bohême médiévale. Sa vaste place, sa porte fortifiée et ses galeries souterraines racontent encore cette histoire.",
    "support": "Explorez le centre historique de Jihlava, ses monuments et les lieux voisins sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville médiévale au-dessus d’un monde caché",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les galeries souterraines de Jihlava s’étendent sur environ 25 kilomètres et atteignent par endroits 18 mètres de profondeur.",
    "imageAlt": "La place Masaryk à Jihlava, avec l’église jésuite Saint-Ignace et ses maisons historiques.",
    "back": "Retour à Europe Explorer",
    "story": "Au XIIIe siècle, la découverte de l’argent fit de Jihlava l’une des grandes villes minières de Bohême. L’exploitation minière lui apporta richesse et privilèges royaux. Cette richesse se lit sur la place Masaryk, bordée de maisons aux fondations gothiques et aux façades Renaissance ou baroques. Jihlava développa un droit minier qui servit de modèle à d’autres villes d’Europe centrale. Sous le centre historique s’étend un réseau de galeries formé par la réunion de caves médiévales. Il est célèbre pour un passage lumineux découvert par des spéléologues amateurs en 1978. Le paysage est marqué par l’église Saint-Jacques, l’église jésuite Saint-Ignace et la seule porte médiévale conservée, la porte de la Mère de Dieu. Jihlava raconte l’argent, le droit minier et un plan médiéval encore lisible."
  },
  "it": {
    "locale": "it_IT",
    "title": "Jihlava – la città dell’argento e i suoi misteriosi sotterranei | Europe Explorer",
    "description": "Scopri Jihlava: piazza Masaryk, il passato minerario, le gallerie sotterranee e la Porta della Madre di Dio.",
    "kicker": "Una città plasmata dall’argento",
    "lead": "L’argento rese Jihlava una delle più potenti città minerarie della Boemia medievale. La grande piazza, la porta storica e i misteriosi passaggi sotterranei ne conservano ancora la memoria.",
    "support": "Esplora il centro storico di Jihlava, i suoi monumenti e altri luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città medievale sopra un mondo nascosto",
    "factLabel": "Lo sapevi?",
    "fact": "Le gallerie sotterranee di Jihlava si estendono per circa 25 chilometri e in alcuni punti raggiungono 18 metri di profondità.",
    "imageAlt": "Piazza Masaryk a Jihlava con la chiesa gesuita di Sant’Ignazio e le case storiche.",
    "back": "Torna a Europe Explorer",
    "story": "Nel XIII secolo la scoperta dell’argento trasformò Jihlava in una città mineraria della Boemia. L’attività mineraria portò ricchezza e privilegi reali. La piazza Masaryk conserva questa eredità, circondata da case con fondamenta gotiche e facciate rinascimentali o barocche. Qui nacque un diritto minerario che divenne modello per altre città dell’Europa centrale. Sotto il centro storico si estende una rete di gallerie creata collegando cantine medievali. È famosa per un corridoio luminescente scoperto da speleologi dilettanti nel 1978. Il profilo urbano è segnato dalla chiesa di San Giacomo, dalla chiesa gesuita di Sant’Ignazio e dall’unica porta medievale conservata, la Porta della Madre di Dio. Jihlava racconta l’argento, il diritto minerario e un impianto medievale ancora leggibile."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Jihlava – zilverstad met een geheimzinnig ondergronds gangenstelsel | Europe Explorer",
    "description": "Ontdek Jihlava: het Masarykplein, de zilvermijnbouwgeschiedenis, de ondergrondse gangen en de Moeder-Godpoort.",
    "kicker": "Een stad gevormd door zilver",
    "lead": "Zilver maakte Jihlava tot een van de machtigste mijnsteden van middeleeuws Bohemen. Het ruime plein, de bewaard gebleven stadspoort en de mysterieuze ondergrond vertellen dat verhaal nog altijd.",
    "support": "Ontdek het historische centrum van Jihlava, de bezienswaardigheden en andere plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een middeleeuwse stad boven een verborgen wereld",
    "factLabel": "Wist je dat?",
    "fact": "Het ondergrondse gangenstelsel van Jihlava is ongeveer 25 kilometer lang en reikt op sommige plaatsen tot 18 meter onder de grond.",
    "imageAlt": "Het Masarykplein in Jihlava met de jezuïetenkerk van Sint-Ignatius en historische burgerhuizen.",
    "back": "Terug naar Europe Explorer",
    "story": "In de 13e eeuw maakte de vondst van zilver Jihlava tot een grote mijnstad van Bohemen. De mijnbouw bracht welvaart en koninklijke privileges. Het Masarykplein bewaart die geschiedenis, met burgerhuizen op gotische fundamenten en renaissance- of barokgevels. Jihlava ontwikkelde een mijnrecht dat model stond voor andere mijnsteden in Midden-Europa. Onder het historische centrum ligt een gangenstelsel dat ontstond door middeleeuwse kelders te verbinden. Het is bekend om een lichtgevende gang die amateur-speleologen in 1978 ontdekten. De skyline wordt bepaald door de Sint-Jacobskerk, de jezuïetenkerk van Sint-Ignatius en de enige bewaard gebleven stadspoort: de Moeder-Godpoort. Zo vertelt Jihlava over zilver, mijnrecht en een middeleeuwse stadsplattegrond die nog altijd herkenbaar is."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Jihlava', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Jihlava', alternateName: ['Budweis', 'Budějce'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 48.97456, longitude: 14.47428 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Jihlava</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Jihlava</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="727" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
