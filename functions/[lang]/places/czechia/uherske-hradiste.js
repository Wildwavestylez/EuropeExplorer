import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/uherske-hradiste'
const CENTER = { lat: '49.068600', lon: '17.460200', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Uhersk%C3%A9_Hradi%C5%A1t%C4%9B%2C_star%C3%A1_radnice.jpg/1280px-Uhersk%C3%A9_Hradi%C5%A1t%C4%9B%2C_star%C3%A1_radnice.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Uhersk%C3%A9_Hradi%C5%A1t%C4%9B,_star%C3%A1_radnice.jpg",
  "author": "Palickap",
  "license": "CC BY 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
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
    "title": "Uherské Hradiště – královské město a srdce Slovácka | Europe Explorer",
    "description": "Objevte Uherské Hradiště: historické náměstí, šikmou věž staré radnice, velkomoravské Sady a živou kulturu Slovácka.",
    "kicker": "Královské město na řece Moravě, kde ožívá Slovácko",
    "lead": "Uherské Hradiště spojuje středověké královské město s dědictvím Velké Moravy a živou kulturou Slovácka. Historické náměstí, stará radnice i barokní kostely vytvářejí osobitou atmosféru.",
    "support": "Na mapě Europe Exploreru objevujte historické centrum, velkomoravskou Výšinu svatého Metoděje, Mařatice i park Rochus.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od velkomoravského centra ke královskému městu",
    "story": "Krajina kolem dnešního Uherského Hradiště patřila k důležitým centrům Velké Moravy. V městské části Sady stojí Výšina svatého Metoděje, kde archeologové odkryli pozůstatky církevního areálu s kostelem z 9. století. Samotné královské město založil Přemysl Otakar II. roku 1257 na ostrově v řece Moravě, aby chránilo hranici i nedaleký velehradský klášter. Z původní pevnosti se postupně stalo obchodní a správní centrum, jehož kamenné hradby po staletí odolávaly válečným událostem. Dnes historické jádro připomínají dvě starobylá náměstí, barokní kostel svatého Františka Xaverského i věž staré radnice, která se kvůli nestabilnímu podloží naklonila. Město je zároveň přirozeným srdcem Slovácka, regionu krojů, cimbálové muziky, vinařských tradic a živých slavností.",
    "factLabel": "Věděli jste?",
    "fact": "Uherské Hradiště bylo založeno roku 1257 jako královská pevnost na ostrově v řece Moravě. Jeho historické jádro je městskou památkovou zónou od roku 1990.",
    "imageAlt": "Stará radnice s věží a nádvoří v historickém centru Uherského Hradiště",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Uherské Hradiště – Königsstadt und Herz der Mährischen Slowakei | Europe Explorer",
    "description": "Entdecken Sie Uherské Hradiště mit historischem Zentrum, schiefem Rathausturm, großmährischer Geschichte und lebendiger Volkskultur.",
    "kicker": "Eine Königsstadt an der March und das Herz der Mährischen Slowakei",
    "lead": "Uherské Hradiště verbindet eine mittelalterliche Königsstadt mit dem Erbe Großmährens und der lebendigen Kultur der Mährischen Slowakei. Historische Plätze, alte Rathäuser und barocke Kirchen prägen das Stadtbild.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, den großmährischen Hügel des heiligen Methodius, Mařatice und den Rochus-Park.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Vom großmährischen Zentrum zur Königsstadt",
    "story": "Die Landschaft rund um das heutige Uherské Hradiště gehörte zu den bedeutenden Zentren Großmährens. Im Stadtteil Sady liegt der Hügel des heiligen Methodius, wo Archäologen die Reste eines kirchlichen Komplexes mit einer Kirche aus dem 9. Jahrhundert freilegten. Die Königsstadt selbst gründete Přemysl Ottokar II. im Jahr 1257 auf einer Insel in der March, um die Grenze und das nahe Kloster Velehrad zu schützen. Die Festung wurde zu einem Handels- und Verwaltungszentrum, dessen steinerne Mauern lange Kriegen standhielten. Heute prägen zwei historische Plätze, die barocke Kirche des heiligen Franz Xaver und der geneigte Turm des Alten Rathauses das Stadtbild. Uherské Hradiště ist zugleich das Herz der Mährischen Slowakei, bekannt für Trachten, Zymbalmusik und Volksfeste.",
    "factLabel": "Schon gewusst?",
    "fact": "Uherské Hradiště wurde 1257 als königliche Festung auf einer Insel in der March gegründet. Die Altstadt steht seit 1990 unter Denkmalschutz.",
    "imageAlt": "Der Turm des Alten Rathauses im historischen Zentrum von Uherské Hradiště",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Uherské Hradiště – a royal town at the heart of Slovácko | Europe Explorer",
    "description": "Explore Uherské Hradiště, from its historic squares and leaning town-hall tower to Great Moravian heritage and Slovácko traditions.",
    "kicker": "A royal town on the Morava, at the heart of Slovácko",
    "lead": "Uherské Hradiště brings together a medieval royal town, the legacy of Great Moravia and the living traditions of Slovácko. Historic squares, an old town hall and Baroque churches give the centre its distinctive character.",
    "support": "Explore the historic centre, the Great Moravian site of St Methodius’ Hill, Mařatice and Rochus Park on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From a Great Moravian centre to a royal town",
    "story": "The landscape around present-day Uherské Hradiště was once part of an important centre of Great Moravia. In the district of Sady, St Methodius’ Hill preserves the remains of a religious complex that included a church built in the ninth century. The royal town itself was founded by King Ottokar II in 1257 on an island in the Morava River, protecting the frontier and the nearby monastery of Velehrad. The fortress gradually became a trading centre, defended for centuries by stone walls. Its historic core is now shaped by two old squares, the Baroque Church of St Francis Xavier and the tower of the Old Town Hall, which leans because of the unstable ground beneath the town. It is also the heart of Slovácko, known for folk costumes, cimbalom music, vineyards and lively festivals.",
    "factLabel": "Did you know?",
    "fact": "Uherské Hradiště was founded in 1257 as a royal fortress on an island in the Morava River. Its historic centre became an urban conservation zone in 1990.",
    "imageAlt": "The Old Town Hall tower and courtyard in historic Uherské Hradiště",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Uherské Hradiště – ciudad real y corazón de Slovácko | Europe Explorer",
    "description": "Descubre Uherské Hradiště: plazas históricas, la torre inclinada del antiguo ayuntamiento, el legado de Gran Moravia y las tradiciones de Slovácko.",
    "kicker": "Una ciudad real junto al río Morava, corazón de Slovácko",
    "lead": "Uherské Hradiště reúne una ciudad real medieval, la herencia de la Gran Moravia y la cultura viva de Slovácko. Sus plazas históricas, el antiguo ayuntamiento y las iglesias barrocas crean un ambiente singular.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la colina de San Metodio, el barrio de Mařatice y el parque Rochus.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De centro de la Gran Moravia a ciudad real",
    "story": "El territorio que rodea la actual Uherské Hradiště formó parte de centros importantes de la Gran Moravia. En el barrio de Sady se encuentra la colina de San Metodio, con restos de un complejo religioso y una iglesia del siglo IX. La ciudad real fue fundada por el rey Přemysl Otakar II en 1257, sobre una isla del río Morava, para proteger la frontera y el cercano monasterio de Velehrad. La fortaleza se convirtió en un centro comercial, protegido durante siglos por murallas. Hoy su núcleo histórico conserva dos plazas antiguas, la iglesia barroca de San Francisco Javier y la torre inclinada del antiguo ayuntamiento, asentada sobre un terreno inestable. La ciudad es también el corazón de Slovácko, región de trajes tradicionales, música de címbalo, viñedos y fiestas populares.",
    "factLabel": "¿Sabías que…?",
    "fact": "Uherské Hradiště nació en 1257 como fortaleza real en una isla del río Morava. Su centro histórico es zona de conservación urbana desde 1990.",
    "imageAlt": "La torre del antiguo ayuntamiento en el centro histórico de Uherské Hradiště",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Uherské Hradiště – cité royale au cœur de la Slovácko | Europe Explorer",
    "description": "Découvrez Uherské Hradiště, ses places historiques, la tour penchée de l’ancien hôtel de ville et l’héritage de la Grande-Moravie.",
    "kicker": "Une cité royale sur la Morava, au cœur de la Slovácko",
    "lead": "Uherské Hradiště associe une cité royale médiévale, l’héritage de la Grande-Moravie et la culture vivante de la Slovácko. Ses places anciennes, son hôtel de ville et ses églises baroques lui donnent une identité singulière.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le site grand-morave de la colline Saint-Méthode, Mařatice et le parc Rochus.",
    "cta": "Explorer sur la carte",
    "storyTitle": "D’un centre de la Grande-Moravie à une cité royale",
    "story": "Le territoire autour de l’actuelle Uherské Hradiště faisait autrefois partie d’un centre important de la Grande-Moravie. Dans le quartier de Sady, la colline Saint-Méthode conserve les vestiges d’un ensemble religieux comprenant une église du IXe siècle. La cité royale fut fondée en 1257 par le roi Přemysl Otakar II sur une île de la rivière Morava, afin de protéger la frontière et le monastère voisin de Velehrad. La forteresse devint un centre commercial, protégé pendant des siècles par des remparts. Aujourd’hui, le cœur historique réunit deux anciennes places, l’église baroque Saint-François-Xavier et la tour inclinée de l’ancien hôtel de ville, construite sur un sol instable. La ville est aussi le cœur de la Slovácko, région de costumes traditionnels, de musique et de fêtes populaires.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Uherské Hradiště fut fondée en 1257 comme forteresse royale sur une île de la Morava. Son centre historique est protégé depuis 1990.",
    "imageAlt": "La tour de l’ancien hôtel de ville dans le centre historique d’Uherské Hradiště",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Uherské Hradiště – città reale nel cuore della Slovácko | Europe Explorer",
    "description": "Scopri Uherské Hradiště, le sue piazze storiche, la torre pendente del municipio e l’eredità della Grande Moravia.",
    "kicker": "Una città reale sul fiume Morava, nel cuore della Slovácko",
    "lead": "Uherské Hradiště unisce una città reale medievale, l’eredità della Grande Moravia e le tradizioni vive della Slovácko. Le piazze storiche, il vecchio municipio e le chiese barocche ne definiscono il carattere.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico, il sito della Grande Moravia sulla collina di San Metodio, Mařatice e il parco Rochus.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Da centro della Grande Moravia a città reale",
    "story": "Il territorio intorno all’attuale Uherské Hradiště faceva parte di uno dei centri importanti della Grande Moravia. Nel quartiere di Sady si trova la collina di San Metodio, dove gli archeologi hanno portato alla luce i resti di un complesso religioso con una chiesa del IX secolo. La città reale fu fondata nel 1257 dal re Přemysl Otakar II su un’isola del fiume Morava, per proteggere il confine e il vicino monastero di Velehrad. La fortezza divenne un centro commerciale, protetto per secoli da mura di pietra. Oggi il nucleo storico conserva due antiche piazze, la chiesa barocca di San Francesco Saverio e la torre inclinata del vecchio municipio, costruita su un terreno instabile. È anche il cuore della Slovácko, nota per i costumi, la musica con cimbalom e le feste popolari.",
    "factLabel": "Lo sapevi?",
    "fact": "Uherské Hradiště fu fondata nel 1257 come fortezza reale su un’isola del fiume Morava. Il centro storico è zona di conservazione dal 1990.",
    "imageAlt": "La torre del vecchio municipio nel centro storico di Uherské Hradiště",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Uherské Hradiště – koningsstad in het hart van Slovácko | Europe Explorer",
    "description": "Ontdek Uherské Hradiště met historische pleinen, de scheve toren van het oude stadhuis en het erfgoed van Groot-Moravië.",
    "kicker": "Een koningsstad aan de Morava, in het hart van Slovácko",
    "lead": "Uherské Hradiště verbindt een middeleeuwse koningsstad met het erfgoed van Groot-Moravië en de levende cultuur van Slovácko. Historische pleinen, het oude stadhuis en barokke kerken geven de stad haar eigen karakter.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, de Groot-Moravische locatie op de Sint-Methodiusheuvel, Mařatice en park Rochus.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van Groot-Moravisch centrum tot koningsstad",
    "story": "Het gebied rond het huidige Uherské Hradiště maakte ooit deel uit van een belangrijk centrum van Groot-Moravië. In de wijk Sady ligt de Sint-Methodiusheuvel, waar archeologen de resten blootlegden van een religieus complex met een kerk uit de negende eeuw. De koningsstad zelf werd in 1257 gesticht door koning Přemysl Otakar II op een eiland in de rivier de Morava, om de grens en het nabijgelegen klooster van Velehrad te beschermen. De vesting werd een handelscentrum, eeuwenlang beschermd door stenen stadsmuren. Tegenwoordig bepalen twee oude pleinen, de barokke Sint-Franciscus-Xaveriuskerk en de scheefstaande toren van het oude stadhuis het historische stadsbeeld. De stad is ook het hart van Slovácko, bekend om klederdracht, cimbalomuziek en volksfeesten.",
    "factLabel": "Wist je dat?",
    "fact": "Uherské Hradiště werd in 1257 gesticht als koninklijke vesting op een eiland in de Morava. De historische binnenstad is sinds 1990 beschermd stadsgezicht.",
    "imageAlt": "De toren van het oude stadhuis in het historische centrum van Uherské Hradiště",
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
    '<span aria-current="page">Uherské Hradiště</span></nav>'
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
      name: 'Uherské Hradiště',
      alternateName: ['Ungarisch Hradisch'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín District, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.06975, longitude: 17.45969 },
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
        { '@type': 'ListItem', position: 3, name: 'Uherské Hradiště', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-uherske-hradiste')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Uherské Hradiště</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4000" height="3000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
