import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/vizovice'
const CENTER = { lat: '49.2199086', lon: '17.8506533', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Vizovice_-_Z%C3%A1mek_Vizovice_-_Late_Baroque_Castle_Vizovice_1776_by_Franti%C5%A1ek_Anton%C3%ADn_Grimm_-_French_Style_Garden_-_View_ESE.jpg/1280px-Vizovice_-_Z%C3%A1mek_Vizovice_-_Late_Baroque_Castle_Vizovice_1776_by_Franti%C5%A1ek_Anton%C3%ADn_Grimm_-_French_Style_Garden_-_View_ESE.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Vizovice_-_Z%C3%A1mek_Vizovice_-_Late_Baroque_Castle_Vizovice_1776_by_Franti%C5%A1ek_Anton%C3%ADn_Grimm_-_French_Style_Garden_-_View_ESE.jpg",
  "author": "Txllxt TxllxT",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ["cs","de","en","es","fr","it","nl"]
const COUNTRY = {
  "cs": "Česká republika",
  "de": "Tschechien",
  "en": "Czechia",
  "es": "Chequia",
  "fr": "Tchéquie",
  "it": "Cechia",
  "nl": "Tsjechië"
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Vizovice – barokní zámek a valašská tradice slivovice | Europe Explorer",
    "description": "Objevte Vizovice: barokní zámek, historii pálení slivovice, švestkové sady a valašskou krajinu.",
    "kicker": "Barokní elegance a valašská tradice ovocných destilátů",
    "lead": "Vizovice spojují francouzsky laděný barokní zámek s příběhem slivovice, švestkových sadů a živé valašské kultury.",
    "support": "Na mapě Europe Exploreru objevujte vizovický zámek, historické centrum, kostel sv. Vavřince i další místa v okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Z klášterního Smilheimu do města zámku a slivovice",
    "story": "Vizovice se poprvé připomínají roku 1261 v listině související se založením cisterciáckého kláštera Smilheim Smilem ze Střílek. Klášter byl důležitým centrem okolí, ale po husitských válkách zanikl. Roku 1570 povýšil císař Maxmilián II. Vizovice na město a udělil jim právo pořádat výroční trhy. Na někdejším klášterním místě vznikl renesanční zámek Nový Smilheim. Dnešní podobu města určuje barokní zámek, který nechal hrabě Heřman Hannibal z Blümegenu vystavět v letech 1749–1770 podle návrhu brněnského architekta Františka Antonína Grimma. Francouzsky pojatá stavba ukrývá interiéry od baroka po biedermeier, vzácnou obrazárnu s nizozemskými mistry a kapli vyzdobenou sochařem Ondřejem Schweiglem. K areálu patří francouzská zahrada a anglický park.",
    "factLabel": "Věděli jste?",
    "fact": "První písemný doklad o pálení ve Vizovicích pochází z roku 1585. Tradice výroby ovocných destilátů tak sahá více než čtyři století do minulosti.",
    "imageAlt": "Barokní zámek Vizovice s francouzskou zahradou",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Vizovice – Barockschloss und Walachische Schnapstradition | Europe Explorer",
    "description": "Entdecken Sie Vizovice mit seinem Barockschloss, der Geschichte des Pflaumenschnapses und der Landschaft der Walachei.",
    "kicker": "Barocke Eleganz und die Obstbrandtradition der Walachei",
    "lead": "Vizovice verbindet ein französisch geprägtes Barockschloss mit der Geschichte des Pflaumenschnapses und der lebendigen Kultur der Walachei.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Schloss Vizovice, die Altstadt, die Laurentiuskirche und weitere Orte der Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom Kloster Smilheim zur Stadt des Schlosses und Pflaumenschnapses",
    "story": "Vizovice wird erstmals 1261 in einer Urkunde erwähnt, die mit der Gründung des Zisterzienserklosters Smilheim durch Smil von Střílky verbunden ist. Das Kloster war ein wichtiges Zentrum der Umgebung, verfiel jedoch nach den Hussitenkriegen. 1570 erhob Kaiser Maximilian II. Vizovice zur Stadt und verlieh ihr das Recht auf Jahrmärkte. Auf dem ehemaligen Klostergelände entstand das Renaissanceschloss Nový Smilheim. Das heutige Stadtbild prägt vor allem das Barockschloss, das Graf Hermann Hannibal von Blümegen 1749–1770 nach Plänen des Brünner Architekten Franz Anton Grimm errichten ließ. Der französisch inspirierte Bau birgt Räume vom Barock bis zum Biedermeier, eine bedeutende Gemäldesammlung mit niederländischen Meistern und eine von Ondřej Schweigl gestaltete Kapelle.",
    "factLabel": "Schon gewusst?",
    "fact": "Der erste schriftliche Beleg für das Brennen in Vizovice stammt aus dem Jahr 1585. Die Tradition der Obstbrände reicht somit mehr als vier Jahrhunderte zurück.",
    "imageAlt": "Barockschloss Vizovice mit französischem Garten",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Vizovice – a Baroque château and Wallachian plum-brandy heritage | Europe Explorer",
    "description": "Discover Vizovice, its Baroque château, centuries-old fruit distilling tradition and the landscapes of Moravian Wallachia.",
    "kicker": "Baroque elegance and a distinctive Wallachian tradition",
    "lead": "Vizovice pairs a French-inspired Baroque château with a long story of plum brandy, orchards and the living culture of Moravian Wallachia.",
    "support": "Explore Vizovice Château, the historic centre, St Lawrence Church and nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From the monastery of Smilheim to a town of château and plum brandy",
    "story": "Vizovice first appears in a document from 1261 connected with the Cistercian monastery of Smilheim, founded by Smil of Střílky. The monastery became an important local centre before declining after the Hussite conflicts. In 1570, Emperor Maximilian II granted Vizovice town status and the right to hold annual markets. A Renaissance residence, Nový Smilheim, later stood on the former monastic site. The town’s best-known landmark is the Baroque château commissioned by Count Hermann Hannibal of Blümegen and built from 1749 to 1770 to a design by Brno architect František Antonín Grimm. Its French-inspired rooms preserve Baroque, Rococo, Empire and Biedermeier furnishings, a notable collection of Dutch paintings and a chapel decorated by sculptor Ondřej Schweigl.",
    "factLabel": "Did you know?",
    "fact": "The first written record of distilling in Vizovice dates to 1585, giving the town’s fruit-spirit tradition a history of more than four centuries.",
    "imageAlt": "Baroque Vizovice Château and its formal French garden",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Vizovice – palacio barroco y tradición valaca de aguardiente | Europe Explorer",
    "description": "Descubre Vizovice, su palacio barroco, la tradición secular del aguardiente de ciruela y los paisajes de Moravia.",
    "kicker": "Elegancia barroca y tradición valaca de destilados",
    "lead": "Vizovice une un palacio barroco de inspiración francesa con la historia del aguardiente de ciruela y la cultura viva de Moravia valaca.",
    "support": "Explora en el mapa de Europe Explorer el palacio de Vizovice, el centro histórico, la iglesia de San Lorenzo y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Del monasterio de Smilheim a la ciudad del palacio y el aguardiente",
    "story": "Vizovice aparece por primera vez en un documento de 1261 relacionado con la fundación del monasterio cisterciense de Smilheim por Smil de Střílky. El monasterio fue un centro importante de la comarca, pero decayó tras las guerras husitas. En 1570, el emperador Maximiliano II concedió a Vizovice el rango de ciudad y el derecho a celebrar mercados anuales. En el antiguo recinto monástico se levantó después la residencia renacentista Nový Smilheim. El monumento más conocido hoy es el palacio barroco que el conde Hermann Hannibal de Blümegen mandó construir entre 1749 y 1770 según el proyecto del arquitecto de Brno František Antonín Grimm. La ciudad conserva además un centro histórico protegido desde 1995.",
    "factLabel": "¿Sabías que…?",
    "fact": "El primer documento escrito sobre la destilación en Vizovice data de 1585: una tradición de más de cuatro siglos.",
    "imageAlt": "Palacio barroco de Vizovice con su jardín francés",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Vizovice – château baroque et tradition valaques des eaux-de-vie | Europe Explorer",
    "description": "Découvrez Vizovice, son château baroque, sa tradition séculaire d’eau-de-vie de prune et les paysages de la Valachie morave.",
    "kicker": "Élégance baroque et tradition valaques des eaux-de-vie",
    "lead": "Vizovice associe un château baroque d’inspiration française à l’histoire de l’eau-de-vie de prune et à la culture vivante de la Valachie morave.",
    "support": "Explorez sur la carte Europe Explorer le château de Vizovice, le centre historique, l’église Saint-Laurent et les environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Du monastère de Smilheim à la ville du château et de l’eau-de-vie",
    "story": "Vizovice apparaît pour la première fois dans un document de 1261 lié à la fondation du monastère cistercien de Smilheim par Smil de Střílky. Ce monastère fut un centre important de la région avant son déclin après les guerres hussites. En 1570, l’empereur Maximilien II accorda à Vizovice le statut de ville et le droit d’organiser des foires annuelles. Le château Renaissance de Nový Smilheim fut ensuite construit sur l’ancien domaine monastique. Le monument le plus connu aujourd’hui est le château baroque commandé par le comte Hermann Hannibal de Blümegen et édifié de 1749 à 1770 selon les plans de l’architecte de Brno František Antonín Grimm. Le centre ancien bénéficie également d’une protection patrimoniale depuis 1995.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La première trace écrite de distillation à Vizovice date de 1585 : une tradition de plus de quatre siècles.",
    "imageAlt": "Château baroque de Vizovice et son jardin à la française",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Vizovice – castello barocco e tradizione valacca della slivovice | Europe Explorer",
    "description": "Scopri Vizovice, il suo castello barocco, la tradizione secolare dei distillati di prugne e i paesaggi della Valacchia morava.",
    "kicker": "Eleganza barocca e tradizione valacca dei distillati",
    "lead": "Vizovice unisce un castello barocco d’ispirazione francese alla storia della slivovice e alla cultura viva della Valacchia morava.",
    "support": "Esplora sulla mappa di Europe Explorer il castello di Vizovice, il centro storico, la chiesa di San Lorenzo e i dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dal monastero di Smilheim alla città del castello e della slivovice",
    "story": "Vizovice compare per la prima volta in un documento del 1261 legato alla fondazione del monastero cistercense di Smilheim da parte di Smil di Střílky. Il monastero fu un importante centro locale, ma decadde dopo le guerre hussite. Nel 1570 l’imperatore Massimiliano II elevò Vizovice al rango di città e concesse il diritto di organizzare mercati annuali. Sul terreno dell’antico monastero sorse poi la residenza rinascimentale Nový Smilheim. Il monumento più noto oggi è il castello barocco voluto dal conte Hermann Hannibal di Blümegen e costruito dal 1749 al 1770 su progetto dell’architetto brnese František Antonín Grimm. Il centro storico è inoltre tutelato come zona di conservazione dal 1995.",
    "factLabel": "Lo sapevi?",
    "fact": "La prima testimonianza scritta della distillazione a Vizovice risale al 1585: una tradizione lunga più di quattro secoli.",
    "imageAlt": "Castello barocco di Vizovice con il suo giardino alla francese",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Vizovice – barokkasteel en Walachijse traditie van pruimenbrandewijn | Europe Explorer",
    "description": "Ontdek Vizovice met zijn barokke kasteel, eeuwenoude fruitdistillaten en het landschap van Moravisch Walachije.",
    "kicker": "Barokke elegantie en een eigenzinnige Walachijse traditie",
    "lead": "Vizovice combineert een Frans geïnspireerd barok kasteel met de geschiedenis van pruimenbrandewijn en de levende cultuur van Moravisch Walachije.",
    "support": "Ontdek op de Europe Explorer-kaart het kasteel van Vizovice, het historische centrum, de Laurentiuskerk en de omgeving.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van het klooster Smilheim naar de stad van kasteel en pruimenbrandewijn",
    "story": "Vizovice wordt voor het eerst genoemd in een document uit 1261 over de stichting van het cisterciënzerklooster Smilheim door Smil van Střílky. Het klooster was een belangrijk centrum voor de streek, maar raakte na de Hussietenoorlogen in verval. In 1570 verleende keizer Maximiliaan II Vizovice stadsrechten en het recht om jaarmarkten te houden. Op het voormalige kloosterterrein verrees later het renaissancekasteel Nový Smilheim. De bekendste bezienswaardigheid is nu het barokke kasteel dat graaf Hermann Hannibal von Blümegen tussen 1749 en 1770 liet bouwen naar een ontwerp van de Brnoër architect František Antonín Grimm. Ook het historische centrum is sinds 1995 beschermd als monumentenzone.",
    "factLabel": "Wist je dat?",
    "fact": "Het eerste schriftelijke bewijs van distilleren in Vizovice dateert uit 1585. De traditie van fruitdistillaten is dus meer dan vier eeuwen oud.",
    "imageAlt": "Barok kasteel van Vizovice met Franse siertuin",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Vizovice</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Vizovice',
      alternateName: ['Wisowitz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.2199086, longitude: 17.8506533 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Vizovice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-vizovice')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Vizovice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3024" height="2016" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
