import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ostrava'
const CENTER = { lat: '49.835894', lon: '18.292448', zoom: '15' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Ostrava%2C_d%C5%AFln%C3%AD_a_hutn%C3%AD_komplex_Doln%C3%AD_V%C3%ADtkovice.jpg/1280px-Ostrava%2C_d%C5%AFln%C3%AD_a_hutn%C3%AD_komplex_Doln%C3%AD_V%C3%ADtkovice.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ostrava,_důlní_a_hutní_komplex_Dolní_Vítkovice.jpg',
  author: 'Mickapr',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Ostrava – industriální dědictví, hornická historie a nové městské příběhy | Europe Explorer',
    description: 'Objevte Ostravu: město uhlí a železa, Dolní Vítkovice, Landek, historické centrum i živou kulturní scénu.',
    kicker: 'Město, které proměnilo průmyslovou minulost v novou energii',
    lead: 'Ostrava vyrostla na uhlí a železe. Dnes její siluetu stále určují vysoké pece a těžní věže, ale někdejší průmyslové areály se proměňují v místa kultury, poznání a setkávání.',
    support: 'Další zajímavosti z Ostravy i okolí postupně doplňujeme na mapu Europe Exploreru.',
    cta: 'Prozkoumat Ostravu na mapě',
    storyTitle: 'Od černého uhlí k městu nových možností',
    story: 'Ostrava leží na řece Ostravici, která město rozděluje na moravskou a slezskou část. Starší dějiny připomíná kostel sv. Václava, poprvé doložený roku 1297, a okolí dnešního Masarykova náměstí. Zlom přišel roku 1763, kdy bylo v údolí Burňa objeveno černé uhlí. Roku 1828 vznikly ve Vítkovicích železárny a železnice z roku 1847 pomohla proměnit Ostravu v hlavní průmyslové centrum monarchie. Doly, vysoké pece a dělnické kolonie utvářely její podobu po generace. Poslední uhlí vyjelo z ostravského dolu roku 1994 a vítkovické pece utichly v roce 1998. Průmyslová krajina ale nezmizela: Dolní Vítkovice a Landek získaly nové kulturní, vzdělávací a společenské využití. Ostrava svou minulost neskrývá – proměňuje ji v osobitou součást současného městského života.',
    factLabel: 'Věděli jste?',
    fact: 'Takzvaná Velká Ostrava vznikla 1. ledna 1924 spojením Moravské Ostravy a šesti okolních obcí.',
    imageAlt: 'Industriální areál Dolní Vítkovice s vysokými pecemi a Bolt Tower v Ostravě',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Ostrava – Industriekultur, Bergbaugeschichte und neue Stadtgeschichten | Europe Explorer',
    description: 'Entdecken Sie Ostrava: die Stadt von Kohle und Stahl mit Dolní Vítkovice, Landek, historischem Zentrum und lebendiger Kulturszene.',
    kicker: 'Eine Stadt, die ihr industrielles Erbe neu belebt',
    lead: 'Kohle und Eisen haben Ostrava geprägt. Hochöfen und Fördertürme bestimmen noch immer die Silhouette, doch ehemalige Industrieanlagen werden heute zu Orten für Kultur, Bildung und Begegnung.',
    support: 'Weitere Sehenswürdigkeiten in Ostrava und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.',
    cta: 'Ostrava auf der Karte entdecken',
    storyTitle: 'Von der Steinkohle zu neuen Möglichkeiten',
    story: 'Ostrava liegt an der Ostravice, die die Stadt in einen mährischen und einen schlesischen Teil gliedert. Die 1297 erwähnte St.-Wenzels-Kirche und der Masaryk-Platz erinnern an die ältere Geschichte. 1763 wurde im Tal Burňa Steinkohle entdeckt. 1828 entstand in Vítkovice ein Eisenwerk; der Eisenbahnanschluss von 1847 machte Ostrava zu einem bedeutenden Industriestandort der Habsburgermonarchie. Bergwerke und Hochöfen prägten die Stadt über Generationen. 1994 wurde die letzte Kohle aus einem Schacht gefördert, 1998 erloschen die Hochöfen von Vítkovice. Doch die Industrieanlagen verschwanden nicht: Dolní Vítkovice und Landek erhielten kulturelle, Bildungs- und soziale Funktionen. Heute versteckt Ostrava ihre Vergangenheit nicht, sondern macht sie zum Teil des Stadtlebens.',
    factLabel: 'Schon gewusst?',
    fact: '1830 hatte Mährisch-Ostrau rund 2.000 Einwohner; fünfzig Jahre später waren es bereits mehr als 13.000.',
    imageAlt: 'Das Industrieareal Dolní Vítkovice mit Hochöfen und dem Aussichtsbau Bolt Tower in Ostrava',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Ostrava – industrial heritage, mining history and a city reinventing itself | Europe Explorer',
    description: 'Explore Ostrava, from the blast furnaces of Dolní Vítkovice and Landek mining heritage to its historic centre and contemporary culture.',
    kicker: 'A city giving its industrial past a new purpose',
    lead: 'Coal and iron built Ostrava. Blast furnaces and mine towers still shape its skyline, while former industrial sites have become places for culture, learning and shared experiences.',
    support: 'We are gradually adding more places in Ostrava and its surroundings to the Europe Explorer map.',
    cta: 'Explore Ostrava on the map',
    storyTitle: 'From black coal to a city of new possibilities',
    story: 'Ostrava grew along the Ostravice River, which divides the city into Moravian and Silesian parts. The Church of St Wenceslas, recorded in 1297, and Masaryk Square recall its older history. Coal was discovered in the Burňa valley in 1763. An ironworks followed in Vítkovice in 1828; the railway connection of 1847 helped make Ostrava a major industrial centre of the Habsburg monarchy. Mines, blast furnaces and workers’ colonies shaped the city for generations. The last coal was brought up from a local mine in 1994, and the Vítkovice furnaces fell silent in 1998. Yet the industrial landscape endured. Dolní Vítkovice and Landek found new cultural, educational and social roles. Ostrava does not hide its industrial past: it gives that monumental heritage a new purpose in a diverse, living city.',
    factLabel: 'Did you know?',
    fact: 'The Landek Venus, a small prehistoric sculpture found in 1953, is one of Ostrava’s best-known archaeological discoveries.',
    imageAlt: 'The former Dolní Vítkovice ironworks with its blast furnaces and Bolt Tower in Ostrava',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Ostrava – patrimonio industrial, historia minera y una ciudad en transformación | Europe Explorer',
    description: 'Descubre Ostrava: los altos hornos de Dolní Vítkovice, el legado minero de Landek, el centro histórico y la cultura actual.',
    kicker: 'Una ciudad que ha dado nueva vida a su pasado industrial',
    lead: 'El carbón y el hierro hicieron crecer Ostrava. Los altos hornos y las torres mineras siguen definiendo su silueta, pero las antiguas fábricas son hoy espacios de cultura, aprendizaje y encuentro.',
    support: 'Estamos incorporando poco a poco más lugares de Ostrava y sus alrededores al mapa de Europe Explorer.',
    cta: 'Explorar Ostrava en el mapa',
    storyTitle: 'Del carbón a una ciudad de nuevas posibilidades',
    story: 'Ostrava creció junto al río Ostravice, que divide la ciudad en sus partes morava y silesiana. La iglesia de San Wenceslao, documentada en 1297, y la plaza Masaryk evocan su pasado. En 1763 se descubrió carbón en el valle de Burňa. En 1828 se fundó una ferrería en Vítkovice; el ferrocarril de 1847 impulsó el crecimiento de Ostrava como gran centro industrial de la monarquía de los Habsburgo. Minas, altos hornos y colonias obreras marcaron la ciudad durante generaciones. El último carbón salió de una mina local en 1994 y los altos hornos se apagaron en 1998. Sin embargo, el paisaje industrial permaneció: Dolní Vítkovice y Landek encontraron nuevas funciones culturales, educativas y sociales. Hoy Ostrava no oculta su pasado, sino que lo convierte en parte singular de su vida urbana.',
    factLabel: '¿Sabías que…?',
    fact: 'La llamada Gran Ostrava nació el 1 de enero de 1924, al unirse siete municipios de Moravia en una sola ciudad.',
    imageAlt: 'El antiguo complejo industrial de Dolní Vítkovice con sus altos hornos y la torre Bolt Tower',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Ostrava – patrimoine industriel, histoire minière et nouvelle vie urbaine | Europe Explorer',
    description: 'Découvrez Ostrava, des hauts-fourneaux de Dolní Vítkovice au patrimoine minier de Landek, en passant par son centre historique et sa culture.',
    kicker: 'Une ville qui donne un nouvel avenir à son passé industriel',
    lead: 'Le charbon et le fer ont façonné Ostrava. Les hauts-fourneaux et les chevalements marquent encore son horizon, tandis que les anciens sites industriels accueillent culture, savoir et rencontres.',
    support: 'Nous ajoutons progressivement d’autres lieux d’Ostrava et de ses environs à la carte Europe Explorer.',
    cta: 'Explorer Ostrava sur la carte',
    storyTitle: 'Du charbon à une ville pleine de nouvelles possibilités',
    story: 'Ostrava s’est développée le long de l’Ostravice, qui sépare ses parties morave et silésienne. L’église Saint-Venceslas, mentionnée dès 1297, et la place Masaryk évoquent son passé. En 1763, du charbon est découvert dans la vallée de Burňa. Une usine sidérurgique ouvre à Vítkovice en 1828 ; le chemin de fer, arrivé en 1847, fait d’Ostrava un grand centre industriel de la monarchie des Habsbourg. Mines et hauts-fourneaux façonnent la ville pendant des générations. Le dernier charbon remonte d’une mine locale en 1994 et les hauts-fourneaux s’éteignent en 1998. Pourtant, le paysage industriel demeure : Dolní Vítkovice et Landek accueillent des fonctions culturelles, éducatives et sociales. Ostrava ne cache pas son passé ; elle lui donne une nouvelle place dans la vie urbaine.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La Nouvelle mairie, inaugurée le 28 octobre 1930, est devenue l’un des symboles architecturaux de la ville.',
    imageAlt: 'L’ancien complexe industriel de Dolní Vítkovice avec ses hauts-fourneaux et la tour Bolt Tower',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Ostrava – patrimonio industriale, storia mineraria e una città che cambia | Europe Explorer',
    description: 'Scopri Ostrava: gli altiforni di Dolní Vítkovice, la storia mineraria di Landek, il centro storico e la cultura contemporanea.',
    kicker: 'Una città che ha dato nuova vita al proprio passato industriale',
    lead: 'Carbone e ferro hanno costruito Ostrava. Gli altiforni e le torri minerarie ne segnano ancora il profilo, ma gli ex stabilimenti sono oggi luoghi di cultura, conoscenza e incontro.',
    support: 'Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi di Ostrava e dei suoi dintorni.',
    cta: 'Esplora Ostrava sulla mappa',
    storyTitle: 'Dal carbone a una città dalle nuove possibilità',
    story: 'Ostrava si è sviluppata lungo l’Ostravice, che divide la città nella parte morava e in quella slesiana. La storia più antica è visibile nella chiesa di San Venceslao, citata nel 1297, e attorno a piazza Masaryk. Nel 1763 fu scoperto carbone nella valle di Burňa. Nel 1828 nacque una ferriera a Vítkovice; la ferrovia del 1847 contribuì a fare di Ostrava un importante centro industriale della monarchia asburgica. Miniere, altiforni e quartieri operai ne definirono il volto per generazioni. L’ultimo carbone risalì da una miniera locale nel 1994 e gli altiforni si spensero nel 1998. Il paesaggio industriale, però, rimase: Dolní Vítkovice e Landek hanno acquisito funzioni culturali, educative e sociali. Oggi Ostrava non nasconde il proprio passato, ma gli dà un nuovo ruolo nella vita urbana.',
    factLabel: 'Lo sapevi?',
    fact: 'La Cattedrale del Divin Salvatore, uno dei principali edifici religiosi della città, fu completata nel 1889.',
    imageAlt: 'L’ex complesso industriale di Dolní Vítkovice con gli altiforni e la torre panoramica Bolt Tower',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Ostrava – industrieel erfgoed, mijnbouwgeschiedenis en een stad in verandering | Europe Explorer',
    description: 'Ontdek Ostrava: de hoogovens van Dolní Vítkovice, het mijnverleden van Landek, het historische centrum en de hedendaagse cultuur.',
    kicker: 'Een stad die haar industriële verleden een nieuw leven geeft',
    lead: 'Steenkool en ijzer maakten Ostrava groot. Hoogovens en mijnschachten bepalen nog altijd de skyline, maar voormalige fabriekscomplexen zijn nu plekken voor cultuur, kennis en ontmoeting.',
    support: 'We voegen geleidelijk meer plekken in Ostrava en omgeving toe aan de kaart van Europe Explorer.',
    cta: 'Ontdek Ostrava op de kaart',
    storyTitle: 'Van steenkool naar een stad vol nieuwe mogelijkheden',
    story: 'Ostrava groeide langs de rivier de Ostravice, die de stad verdeelt in een Moravisch en een Silezisch deel. De Sint-Wenceslaskerk, vermeld in 1297, en het Masarykplein herinneren aan het verleden. In 1763 werd steenkool ontdekt in het dal van Burňa. In 1828 ontstond een ijzerfabriek in Vítkovice; de spoorverbinding van 1847 hielp Ostrava uitgroeien tot een belangrijk industriecentrum van de Habsburgse monarchie. Mijnen en hoogovens bepaalden generaties lang het stadsbeeld. De laatste steenkool kwam in 1994 uit een mijn naar boven en in 1998 doofden de hoogovens. Het industriële landschap bleef bestaan: Dolní Vítkovice en Landek kregen culturele, educatieve en maatschappelijke functies. Vandaag verbergt Ostrava haar verleden niet, maar geeft ze het een nieuwe rol in het stadsleven.',
    factLabel: 'Wist je dat?',
    fact: 'De geregelde steenkoolwinning in Ostrava begon in 1787, nadat de aanwezigheid van steenkool in 1763 was vastgesteld.',
    imageAlt: 'Het voormalige industriecomplex Dolní Vítkovice met hoogovens en de Bolt Tower in Ostrava',
    back: 'Terug naar Europe Explorer'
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
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Ostrava</span></nav>'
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
      name: 'Ostrava',
      alternateName: ['Ostrau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.835894, longitude: 18.292448 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Ostrava', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-ostrava')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Ostrava</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
