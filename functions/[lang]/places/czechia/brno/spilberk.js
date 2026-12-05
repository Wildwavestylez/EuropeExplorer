import { destinationDiscoveryHtml } from '../../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/brno/spilberk'
const CENTER = { lat: '49.1945', lon: '16.5997', zoom: '17' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Brno_%C5%A0pilberk_Castle_%2855569238082%29.jpg/960px-Brno_%C5%A0pilberk_Castle_%2855569238082%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Brno_%C5%A0pilberk_Castle_(55569238082).jpg',
  author: 'Jorge Franganillo',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie-du-Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    h1: 'Hrad Špilberk',
    title: 'Hrad Špilberk – královský hrad a pevnost v Brně | Europe Explorer',
    description: 'Poznejte Špilberk, královský hrad Přemysla Otakara II., mohutnou barokní pevnost i někdejší žalář národů nad historickým Brnem.',
    kicker: 'Od královského sídla k pevnosti, které se bála Evropa',
    lead: 'Na kopci nad Brnem stojí Špilberk – někdejší královský hrad, který se proměnil v jednu z nejmohutnějších barokních pevností na Moravě. Jeho příběh spojuje moc moravských markrabat s temnou pověstí vězení habsburské monarchie.',
    support: 'Zobrazte si polohu hradu a prozkoumejte jeho okolí přímo v mapě Europe Exploreru.',
    cta: 'Prozkoumat Špilberk na mapě',
    storyTitle: 'Hrad, pevnost a žalář národů',
    story: 'Špilberk vznikl kolem poloviny 13. století z vůle Přemysla Otakara II. jako královský hrad, který měl střežit Brno i panovnickou moc na Moravě. Ve 14. století se stal sídlem moravských markrabat Jana Jindřicha a Jošta; jeho význam tak dávno přesáhl roli obyčejného obranného bodu. V 17. a 18. století se středověké sídlo proměnilo v mohutnou barokní pevnost. Roku 1783 začala jeho temná kapitola: část areálu sloužila jako vězení pro těžké zločince i politické odpůrce habsburské monarchie. Mezi vězni byl italský vlastenec a básník Silvio Pellico, jehož vzpomínky přiblížily pověst Špilberku celé Evropě. Věznice skončila roku 1855, pevnostní areál pak sloužil armádě. Dnes tu sídlí Muzeum města Brna a někdejší kasematy, nádvoří i hradby vyprávějí příběh místa, které několikrát změnilo svou tvář.',
    factLabel: 'Věděli jste?',
    fact: 'Špilberské kasematy byly veřejnosti zpřístupněny už v roce 1880 – dávno předtím, než se hrad stal dnešním muzeem.',
    imageAlt: 'Renesančně a barokně přestavěné nádvoří hradu Špilberk v Brně, pohled na hlavní hradní budovu',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    h1: 'Burg Špilberk',
    title: 'Burg Špilberk – königliche Burg und Festung in Brünn | Europe Explorer',
    description: 'Entdecken Sie Špilberk: die Königsburg Přemysl Ottokars II., die mächtige Barockfestung und das einstige berüchtigte Gefängnis über Brünn.',
    kicker: 'Von der Königsresidenz zur gefürchteten Festung',
    lead: 'Auf einem Hügel über Brünn erhebt sich Špilberk: eine ehemalige Königsburg, die sich zu einer der mächtigsten Barockfestungen Mährens entwickelte. Ihre Geschichte verbindet die Herrschaft der mährischen Markgrafen mit dem düsteren Ruf eines habsburgischen Gefängnisses.',
    support: 'Sehen Sie die Lage der Burg und erkunden Sie ihre Umgebung direkt auf der Europe-Explorer-Karte.',
    cta: 'Špilberk auf der Karte entdecken',
    storyTitle: 'Burg, Festung und Gefängnis der Nationen',
    story: 'Špilberk entstand um die Mitte des 13. Jahrhunderts auf Veranlassung Přemysl Ottokars II. als königliche Burg zum Schutz Brünns. Im 14. Jahrhundert residierten hier die Markgrafen Johann Heinrich und Jobst. Im 17. und 18. Jahrhundert wurde die Burg zur mächtigen Barockfestung. 1783 begann ein dunkles Kapitel: Teile dienten als Gefängnis für schwere Straftäter und politische Gegner der Habsburgermonarchie. Zu den Gefangenen gehörte der italienische Patriot und Dichter Silvio Pellico, dessen Erinnerungen den düsteren Ruf Špilberks in Europa verbreiteten. Das Gefängnis wurde 1855 aufgehoben, danach nutzte das Militär die Festung als Kaserne. Heute befindet sich hier das Museum der Stadt Brünn. Kasematten, Höfe und Mauern erzählen von einem Ort, dessen Aufgabe sich mit der Zeit wandelte.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Kasematten von Špilberk wurden bereits 1880 für Besucher geöffnet – lange bevor die Burg zum heutigen Museum wurde.',
    imageAlt: 'Innenhof der Burg Špilberk in Brünn mit dem Hauptgebäude der Burg',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    h1: 'Špilberk Castle',
    title: 'Špilberk Castle – royal stronghold and fortress in Brno | Europe Explorer',
    description: 'Discover Špilberk, the royal castle of Přemysl Otakar II, its mighty Baroque fortress and the notorious former prison above Brno.',
    kicker: 'From royal residence to a fortress feared across Europe',
    lead: 'Rising above Brno, Špilberk began as a royal castle and grew into one of Moravia’s most formidable Baroque fortresses. Its story brings together the power of the Moravian margraves and the grim reputation of a Habsburg prison.',
    support: 'Find the castle on the map and explore the surrounding area with Europe Explorer.',
    cta: 'Explore Špilberk on the map',
    storyTitle: 'Castle, fortress and Jail of Nations',
    story: 'Špilberk was founded around the middle of the 13th century by Přemysl Otakar II as a royal castle to protect Brno. In the 14th century it became a residence of the Moravian margraves John Henry and Jobst. During the 17th and 18th centuries, the castle became a formidable Baroque fortress. A darker chapter began in 1783, when parts of the complex became a prison for serious criminals and political opponents of the Habsburg monarchy. Among its prisoners was the Italian patriot and poet Silvio Pellico, whose memoirs spread Špilberk’s grim reputation across Europe. The prison closed in 1855 and the fortress later served as military barracks. Today it houses the Brno City Museum. Its casemates, courtyards and ramparts preserve the story of a place whose purpose changed over the centuries.',
    factLabel: 'Did you know?',
    fact: 'Špilberk’s casemates opened to the public in 1880, long before the castle became the museum visitors know today.',
    imageAlt: 'Castle courtyard at Špilberk in Brno, showing the main historic castle building',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    h1: 'Castillo de Špilberk',
    title: 'Castillo de Špilberk – fortaleza histórica de Brno | Europe Explorer',
    description: 'Descubre Špilberk: el castillo real de Přemysl Otakar II, su poderosa fortaleza barroca y la antigua prisión que dominaba Brno.',
    kicker: 'De residencia real a fortaleza temida en toda Europa',
    lead: 'En lo alto de una colina sobre Brno se alza Špilberk. Nació como castillo real y terminó convertido en una de las fortalezas barrocas más imponentes de Moravia. Su historia une el poder de los margraves moravos con la sombría fama de una prisión de los Habsburgo.',
    support: 'Localiza el castillo y explora sus alrededores directamente en el mapa de Europe Explorer.',
    cta: 'Explorar Špilberk en el mapa',
    storyTitle: 'Castillo, fortaleza y cárcel de las naciones',
    story: 'Špilberk nació a mediados del siglo XIII por iniciativa de Přemysl Otakar II como castillo real para proteger Brno. En el siglo XIV fue residencia de los margraves Juan Enrique y Jobst. Durante los siglos XVII y XVIII, el castillo medieval se transformó en una poderosa fortaleza barroca. En 1783 comenzó su etapa más sombría: parte del recinto se convirtió en prisión para delincuentes graves y opositores políticos de los Habsburgo. Entre sus presos estuvo el patriota y poeta italiano Silvio Pellico, cuyas memorias difundieron por Europa la terrible fama de Špilberk. La prisión cerró en 1855 y después el recinto sirvió como cuartel militar. Hoy alberga el Museo de la Ciudad de Brno. Sus casamatas, patios y murallas conservan la memoria de un lugar cuya función cambió con el tiempo.',
    factLabel: '¿Sabías que…?',
    fact: 'Las casamatas de Špilberk se abrieron al público en 1880, mucho antes de que el castillo se convirtiera en el museo actual.',
    imageAlt: 'Patio del castillo de Špilberk en Brno y su edificio histórico principal',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    h1: 'Château du Špilberk',
    title: 'Château du Špilberk – forteresse historique de Brno | Europe Explorer',
    description: 'Découvrez le Špilberk, château royal de Přemysl Otakar II, devenu une puissante forteresse baroque puis une célèbre prison au-dessus de Brno.',
    kicker: 'D’une résidence royale à une forteresse redoutée en Europe',
    lead: 'Sur la colline qui domine Brno se dresse le Špilberk. D’abord château royal, il devint l’une des plus puissantes forteresses baroques de Moravie. Son histoire mêle le pouvoir des margraves moraves à la sombre réputation d’une prison des Habsbourg.',
    support: 'Repérez le château et explorez ses environs directement sur la carte Europe Explorer.',
    cta: 'Explorer le Špilberk sur la carte',
    storyTitle: 'Château, forteresse et prison des nations',
    story: 'Le Špilberk fut fondé vers le milieu du XIIIe siècle par Přemysl Otakar II comme château royal destiné à protéger Brno. Au XIVe siècle, il devint la résidence des margraves moraves Jean-Henri et Jobst. Aux XVIIe et XVIIIe siècles, le château médiéval fut transformé en une puissante forteresse baroque. Un chapitre sombre commença en 1783, lorsque certaines parties servirent de prison aux criminels les plus graves et aux opposants politiques des Habsbourg. Le patriote et poète italien Silvio Pellico compta parmi les détenus ; ses mémoires firent connaître la sinistre réputation du Špilberk en Europe. La prison ferma en 1855 et le site devint une caserne. Il abrite aujourd’hui le Musée de la ville de Brno. Ses casemates, ses cours et ses remparts racontent les multiples vies de ce lieu.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Les casemates du Špilberk furent ouvertes au public dès 1880, bien avant que le château n’abrite le musée actuel.',
    imageAlt: 'Cour intérieure du château du Špilberk à Brno et son bâtiment historique principal',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    h1: 'Castello dello Špilberk',
    title: 'Castello dello Špilberk – la fortezza storica di Brno | Europe Explorer',
    description: 'Scopri lo Špilberk, il castello reale di Přemysl Otakar II, la sua fortezza barocca e il celebre carcere che dominava Brno.',
    kicker: 'Da residenza reale a fortezza temuta in tutta Europa',
    lead: 'Sulla collina che domina Brno sorge lo Špilberk. Nato come castello reale, divenne una delle più imponenti fortezze barocche della Moravia. La sua storia intreccia il potere dei margravi moravi con la cupa fama di una prigione asburgica.',
    support: 'Individua il castello ed esplora i dintorni direttamente sulla mappa di Europe Explorer.',
    cta: 'Esplora lo Špilberk sulla mappa',
    storyTitle: 'Castello, fortezza e prigione delle nazioni',
    story: 'Lo Špilberk fu fondato verso la metà del XIII secolo per volontà di Přemysl Otakar II come castello reale a difesa di Brno. Nel XIV secolo divenne residenza dei margravi moravi Giovanni Enrico e Jobst. Tra il XVII e il XVIII secolo il castello medievale fu trasformato in una possente fortezza barocca. Nel 1783 iniziò la fase più cupa: parte del complesso divenne una prigione per criminali gravi e oppositori politici degli Asburgo. Tra i detenuti vi fu il patriota e poeta italiano Silvio Pellico, le cui memorie diffusero in Europa la sinistra fama dello Špilberk. Il carcere chiuse nel 1855 e in seguito la fortezza ospitò una caserma militare. Oggi il complesso accoglie il Museo della città di Brno. Le antiche casematte, i cortili e i bastioni raccontano le molte vite di questo luogo.',
    factLabel: 'Lo sapevi?',
    fact: 'Le casematte dello Špilberk furono aperte al pubblico già nel 1880, molto prima che il castello diventasse l’attuale museo.',
    imageAlt: 'Cortile del castello dello Špilberk a Brno con il principale edificio storico',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    h1: 'Kasteel Špilberk',
    title: 'Kasteel Špilberk – koninklijke burcht en vesting in Brno | Europe Explorer',
    description: 'Ontdek Špilberk: het koninklijke kasteel van Přemysl Otakar II, de machtige barokke vesting en de beruchte voormalige gevangenis boven Brno.',
    kicker: 'Van koninklijke residentie tot gevreesde vesting',
    lead: 'Hoog boven Brno ligt Špilberk. Het begon als koninklijk kasteel en groeide uit tot een van de machtigste barokke vestingen van Moravië. De geschiedenis verbindt de macht van de Moravische markgraven met de duistere reputatie van een Habsburgse gevangenis.',
    support: 'Bekijk waar het kasteel ligt en verken de omgeving rechtstreeks op de Europe Explorer-kaart.',
    cta: 'Ontdek Špilberk op de kaart',
    storyTitle: 'Kasteel, vesting en gevangenis der naties',
    story: 'Špilberk werd midden dertiende eeuw gesticht door Přemysl Otakar II als koninklijk kasteel ter bescherming van Brno. In de veertiende eeuw verbleven hier de Moravische markgraven Jan Hendrik en Jobst. In de zeventiende en achttiende eeuw veranderde het kasteel in een machtige barokke vesting. In 1783 begon een duister hoofdstuk: delen werden een gevangenis voor zware misdadigers en politieke tegenstanders van de Habsburgers. De Italiaanse patriot en dichter Silvio Pellico was een van de gevangenen. Zijn memoires verspreidden de beruchte reputatie van Špilberk door Europa. De gevangenis sloot in 1855; daarna werd de vesting een militaire kazerne. Tegenwoordig is hier het Museum van de stad Brno gevestigd. De kazematten en wallen vertellen hoe de functie van deze plek mettertijd veranderde.',
    factLabel: 'Wist je dat?',
    fact: 'De kazematten van Špilberk werden al in 1880 voor bezoekers geopend, lang voordat het kasteel het huidige museum werd.',
    imageAlt: 'Binnenplaats van kasteel Špilberk in Brno met het historische hoofdgebouw',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({
    view: 'map',
    country: 'CZ',
    lat: CENTER.lat,
    lon: CENTER.lon,
    zoom: CENTER.zoom,
    lang
  })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  const current = LANGS[lang].h1
  return '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/brno">Brno</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(current) + '</span>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED
    .map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">')
    .join('\n')
  const languageLinks = SUPPORTED
    .map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
      (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>')
    .join('')

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Špilberk',
      alternateName: ['Hrad Špilberk', 'Špilberk Castle'],
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: 49.1945, longitude: 16.5997 },
      containedInPlace: { '@type': 'City', name: 'Brno' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Špilberk 210/1',
        addressLocality: 'Brno',
        postalCode: '662 24',
        addressCountry: 'CZ'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Brno', item: SITE + '/' + lang + '/places/czechia/brno' },
        { '@type': 'ListItem', position: 4, name: t.h1, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-spilberk')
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
    '.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(42px,5.6vw,72px)/1.04 Manrope,sans-serif;letter-spacing:-2.7px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}',
    '.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{padding:54px clamp(23px,7vw,100px) 58px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.fact{margin-top:25px;padding:17px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.fact strong{color:#f2b36e;margin-right:5px}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}',
    '@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 42px}.story p{font-size:15px;line-height:1.8}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">' + breadcrumbHtml(lang) + '</nav><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5348" height="3564" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
