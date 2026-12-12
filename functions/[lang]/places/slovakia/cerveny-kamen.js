import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-cerveny-kamen'
const SLUG = '/places/slovakia/cerveny-kamen'
const CENTER = { lat: '48.391944', lon: '17.335000', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/%C4%8Cerven%C3%BD_Kame%C5%88.JPG/1280px-%C4%8Cerven%C3%BD_Kame%C5%88.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:%C4%8Cerven%C3%BD_Kame%C5%88.JPG',
  author: 'Feťour',
  license: 'Public domain',
  licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-self'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const REGION = { cs: 'Bratislavský kraj', de: 'Region Bratislava', en: 'Bratislava Region', es: 'Región de Bratislava', fr: 'Région de Bratislava', it: 'Regione di Bratislava', nl: 'Regio Bratislava' }


const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Červený Kameň",
    "title": "Hrad Červený Kameň – renesanční pevnost a sídlo Pálffyů | Europe Explorer",
    "description": "Objevte Hrad Červený Kameň v Malých Karpatech: mohutnou renesanční pevnost Fuggerů, sídlo Pálffyů a jedinečnou sálu Sala terrena.",
    "kicker": "Renesanční pevnost ukrytá v Malých Karpatech",
    "lead": "Nad krajinou Malých Karpat se zvedá mohutný hrad, který spojuje středověké kořeny, vojenskou architekturu Fuggerů a bohatě zdobené šlechtické interiéry Pálffyů.",
    "support": "Prozkoumejte na mapě hradní areál, bastiony, nádvoří i okolní karpatskou krajinu.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Od královského hradu k rezidenci Fuggerů a Pálffyů",
    "factLabel": "Věděli jste?",
    "fact": "Sala terrena s výzdobou italského mistra J. Tencally vznikla roku 1656 a patří k nejvýznamnějším interiérům hradu.",
    "imageAlt": "Hrad Červený Kameň nad lesnatým svahem Malých Karpat, pohled od obce Píla",
    "back": "Zpět na Slovensko",
    "story": "Červený Kameň vznikl ve 13. století jako královský hrad střežící západní hranici Uherského království. Roku 1535 jej získali a přestavěli augsburští Fuggerové: středověké sídlo nahradila mohutná renesanční pevnost s bastiony a rozsáhlými sklepy, plánovanými pro skladování obchodního zboží. Na konci 16. století přešlo panství k Pálffyům, kteří pevnost postupně proměnili v reprezentativní rezidenci a zůstali jejími vlastníky až do roku 1945. K nejcennějším prostorům patří Sala terrena z roku 1656, jejíž štukovou a malířskou výzdobu vytvořil italský mistr J. Tencalla. Po válce se hrad stal muzeem Slovenského národního muzea. Jeho interiéry dnes přibližují šlechtické bydlení, umění i proměny vojenské techniky."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Červený Kameň",
    "title": "Burg Červený Kameň – Renaissancefestung und Pálffy-Residenz | Europe Explorer",
    "description": "Entdecken Sie Burg Červený Kameň in den Kleinen Karpaten: die Renaissancefestung der Fugger, den Adelssitz der Pálffy und die Sala terrena.",
    "kicker": "Eine Renaissancefestung in den Kleinen Karpaten",
    "lead": "Über der Landschaft der Kleinen Karpaten erhebt sich eine mächtige Burg, die mittelalterliche Ursprünge, die Wehrarchitektur der Fugger und prächtig ausgestattete Pálffy-Gemächer verbindet.",
    "support": "Entdecken Sie auf der Karte die Burganlage, Bastionen, Höfe und die umliegende Karpatenlandschaft.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Von der Königsburg zur Residenz der Fugger und Pálffy",
    "factLabel": "Schon gewusst?",
    "fact": "Die Sala terrena mit der Ausstattung des italienischen Meisters J. Tencalla entstand 1656 und zählt zu den bedeutendsten Innenräumen der Burg.",
    "imageAlt": "Burg Červený Kameň über einem bewaldeten Hang der Kleinen Karpaten, Blick von Píla",
    "back": "Zurück zur Slowakei",
    "story": "Červený Kameň entstand im 13. Jahrhundert als königliche Burg zur Sicherung der Westgrenze des Königreichs Ungarn. 1535 übernahmen die Augsburger Fugger die Anlage und bauten sie zu einer mächtigen Renaissancefestung mit Bastionen und weitläufigen Kellern für Handelswaren um. Ende des 16. Jahrhunderts ging sie an die Familie Pálffy über. Diese verwandelte die strenge Festung schrittweise in einen repräsentativen Adelssitz und blieb bis 1945 Eigentümerin. Zu den kostbarsten Räumen zählt die Sala terrena von 1656 mit Stuck und Malereien des italienischen Meisters J. Tencalla. Nach dem Zweiten Weltkrieg wurde die Burg zum Museum. Heute zeigt eine Außenstelle des Slowakischen Nationalmuseums die Wohnkultur des Adels, historische Sammlungen und die Entwicklung der Militärtechnik."
  },
  "en": {
    "locale": "en_GB",
    "name": "Červený Kameň Castle",
    "title": "Červený Kameň Castle – a Renaissance fortress and Pálffy residence | Europe Explorer",
    "description": "Discover Červený Kameň Castle in the Little Carpathians: a vast Renaissance fortress, the Pálffy family residence and its remarkable Sala terrena.",
    "kicker": "A Renaissance fortress in the Little Carpathians",
    "lead": "Rising above the Little Carpathians, this imposing castle brings together medieval origins, the military architecture of the Fugger family and richly decorated Pálffy interiors.",
    "support": "Explore the castle grounds, bastions, courtyards and surrounding Carpathian landscape on the map.",
    "cta": "Explore the castle on the map",
    "storyTitle": "From royal stronghold to the Fugger and Pálffy residence",
    "factLabel": "Did you know?",
    "fact": "The Sala terrena, decorated by the Italian master J. Tencalla, dates to 1656 and is one of the castle’s most remarkable interiors.",
    "imageAlt": "Červený Kameň Castle above the wooded slopes of the Little Carpathians, viewed from Píla",
    "back": "Back to Slovakia",
    "story": "Červený Kameň began in the 13th century as a royal castle guarding the western frontier of the Kingdom of Hungary. In 1535 the Augsburg Fugger family acquired it and rebuilt it as a Renaissance fortress, with bastions and vast cellars intended for storing trade goods. At the end of the 16th century the Pálffy family took ownership. Over generations they transformed the stronghold into a richly appointed residence and remained its owners until 1945. One of the castle’s most remarkable interiors is the Sala terrena, created in 1656 and decorated with stucco and paintings by the Italian master J. Tencalla. After the Second World War the castle became a museum. Today, as part of the Slovak National Museum, it presents aristocratic domestic life, historic collections and military technology."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Červený Kameň",
    "title": "Castillo de Červený Kameň – fortaleza renacentista y residencia Pálffy | Europe Explorer",
    "description": "Descubre el castillo de Červený Kameň, en los Pequeños Cárpatos: la fortaleza renacentista de los Fugger, la residencia Pálffy y la Sala terrena.",
    "kicker": "Una fortaleza renacentista en los Pequeños Cárpatos",
    "lead": "Sobre los Pequeños Cárpatos se alza un castillo imponente que une sus orígenes medievales, la arquitectura militar de los Fugger y los interiores señoriales de los Pálffy.",
    "support": "Explora en el mapa el recinto, los bastiones, los patios y el paisaje de los Cárpatos.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "De fortaleza real a residencia de los Fugger y los Pálffy",
    "factLabel": "¿Sabías que…?",
    "fact": "La Sala terrena, decorada por el maestro italiano J. Tencalla, data de 1656 y es uno de los interiores más destacados del castillo.",
    "imageAlt": "Castillo de Červený Kameň sobre una ladera boscosa de los Pequeños Cárpatos, visto desde Píla",
    "back": "Volver a Eslovaquia",
    "story": "Červený Kameň nació en el siglo XIII como castillo real que protegía la frontera occidental del Reino de Hungría. En 1535 pasó a manos de los Fugger de Augsburgo, que lo transformaron en una fortaleza renacentista con bastiones y grandes bodegas concebidas para almacenar mercancías. A fines del siglo XVI pasó a los Pálffy, que la transformaron en residencia señorial y la poseyeron hasta 1945. Entre sus espacios más valiosos destaca la Sala terrena, realizada en 1656 y decorada con estucos y pinturas del maestro italiano J. Tencalla. Tras la Segunda Guerra Mundial, el castillo se convirtió en museo. Hoy forma parte del Museo Nacional Eslovaco y muestra la vida aristocrática, sus colecciones y la historia militar."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Červený Kameň",
    "title": "Château de Červený Kameň – forteresse Renaissance et résidence des Pálffy | Europe Explorer",
    "description": "Découvrez le château de Červený Kameň dans les Petites Carpates : forteresse Renaissance des Fugger, demeure des Pálffy et remarquable Sala terrena.",
    "kicker": "Une forteresse Renaissance dans les Petites Carpates",
    "lead": "Dominant les Petites Carpates, ce puissant château associe des origines médiévales, l’architecture militaire des Fugger et les intérieurs raffinés des Pálffy.",
    "support": "Explorez sur la carte le domaine, les bastions, les cours et les paysages des Carpates.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Du château royal à la résidence des Fugger et des Pálffy",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Sala terrena, décorée par le maître italien J. Tencalla, date de 1656 et compte parmi les intérieurs les plus remarquables du château.",
    "imageAlt": "Château de Červený Kameň au-dessus des pentes boisées des Petites Carpates, vu depuis Píla",
    "back": "Retour en Slovaquie",
    "story": "Červený Kameň apparaît au XIIIe siècle comme un château royal chargé de défendre la frontière occidentale du royaume de Hongrie. En 1535, les Fugger d’Augsbourg acquièrent le domaine et le transforment en forteresse Renaissance, dotée de bastions et de vastes caves prévues pour les marchandises. À la fin du XVIe siècle, la famille Pálffy en devient propriétaire. Elle transforme la forteresse en résidence seigneuriale richement décorée et la conserve jusqu’en 1945. Parmi les espaces remarquables figure la Sala terrena de 1656, ornée de stucs et de peintures du maître italien J. Tencalla. Après la Seconde Guerre mondiale, le château devient un musée. Aujourd’hui intégré au Musée national slovaque, il présente la vie aristocratique, des collections et les techniques militaires."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Červený Kameň",
    "title": "Castello di Červený Kameň – fortezza rinascimentale e residenza dei Pálffy | Europe Explorer",
    "description": "Scopri il castello di Červený Kameň nei Piccoli Carpazi: la fortezza rinascimentale dei Fugger, la residenza dei Pálffy e la Sala terrena.",
    "kicker": "Una fortezza rinascimentale nei Piccoli Carpazi",
    "lead": "Sopra i Piccoli Carpazi si erge un castello imponente che unisce origini medievali, architettura militare dei Fugger e raffinati ambienti signorili dei Pálffy.",
    "support": "Esplora sulla mappa il complesso, i bastioni, i cortili e il paesaggio dei Carpazi.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Da fortezza reale a residenza dei Fugger e dei Pálffy",
    "factLabel": "Lo sapevi?",
    "fact": "La Sala terrena, decorata dal maestro italiano J. Tencalla, risale al 1656 ed è uno degli ambienti più importanti del castello.",
    "imageAlt": "Castello di Červený Kameň sopra i pendii boscosi dei Piccoli Carpazi, visto da Píla",
    "back": "Torna in Slovacchia",
    "story": "Červený Kameň nacque nel XIII secolo come castello reale destinato a difendere il confine occidentale del Regno d’Ungheria. Nel 1535 i Fugger di Augusta acquistarono la tenuta e la trasformarono in una fortezza rinascimentale, con bastioni e vasti sotterranei destinati alle merci commerciali. Alla fine del XVI secolo passò alla famiglia Pálffy, che gradualmente trasformò la fortezza in una residenza signorile riccamente decorata e ne mantenne la proprietà fino al 1945. Tra gli ambienti più preziosi spicca la Sala terrena del 1656, ornata da stucchi e dipinti del maestro italiano J. Tencalla. Dopo la Seconda guerra mondiale il castello divenne un museo. Oggi, come sede del Museo Nazionale Slovacco, racconta la vita aristocratica, le collezioni storiche e la tecnologia militare."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Červený Kameň",
    "title": "Kasteel Červený Kameň – renaissancevesting en residentie van de Pálffy’s | Europe Explorer",
    "description": "Ontdek kasteel Červený Kameň in de Kleine Karpaten: de renaissancevesting van de Fugger, het Pálffy-landgoed en de bijzondere Sala terrena.",
    "kicker": "Een renaissancevesting in de Kleine Karpaten",
    "lead": "Boven de Kleine Karpaten rijst een imposant kasteel op dat middeleeuwse wortels, de militaire bouwkunst van de Fugger en rijk versierde Pálffy-interieurs verenigt.",
    "support": "Ontdek op de kaart het kasteelterrein, de bastions, binnenplaatsen en het omliggende Karpatenlandschap.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Van koninklijke burcht tot residentie van Fugger en Pálffy",
    "factLabel": "Wist je dat?",
    "fact": "De Sala terrena, versierd door de Italiaanse meester J. Tencalla, dateert uit 1656 en is een van de bijzonderste vertrekken van het kasteel.",
    "imageAlt": "Kasteel Červený Kameň boven de beboste hellingen van de Kleine Karpaten, gezien vanaf Píla",
    "back": "Terug naar Slowakije",
    "story": "Červený Kameň ontstond in de dertiende eeuw als kasteel ter verdediging van de westgrens van het Koninkrijk Hongarije. In 1535 verwierven de Augsburgse Fugger het domein en bouwden het om tot een renaissancevesting met bastions en kelders voor handelswaren. Aan het einde van de zestiende eeuw kwam het in handen van de familie Pálffy. Generaties lang veranderden zij de vesting in een rijk versierde adellijke residentie; de familie bleef eigenaar tot 1945. Een bijzonder vertrek is de Sala terrena uit 1656, met stucwerk en schilderingen van de Italiaanse meester J. Tencalla. Na de Tweede Wereldoorlog werd het kasteel een museum. Tegenwoordig maakt het deel uit van het Slowaaks Nationaal Museum en toont het de adellijke wooncultuur, historische collecties en militaire techniek."
  }
};

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/slovakia/bratislava-region">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Hrad Červený Kameň',
      alternateName: ['Červený Kameň Castle', 'Burg Červený Kameň', 'Castillo de Červený Kameň', 'Bibersburg', 'Vöröskő vára'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Bratislava Region, Slovakia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.391944, longitude: 17.335 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/slovakia/bratislava-region' },
        { '@type': 'ListItem', position: 3, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="857" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
