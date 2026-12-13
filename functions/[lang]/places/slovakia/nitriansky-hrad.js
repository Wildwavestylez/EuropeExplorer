const SITE = 'https://europe-explorer.org'
const ID = 'sk-nitriansky-hrad'
const SLUG = '/places/slovakia/nitriansky-hrad'
const CENTER = { lat: '48.31839', lon: '18.0871', zoom: '17' }
const COORDINATES = { lat: 48.318389, lon: 18.086816 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const REGION = {
  cs: 'Nitrianský kraj', de: 'Neutraer Region', en: 'Nitra Region',
  es: 'Región de Nitra', fr: 'Région de Nitra', it: 'Regione di Nitra', nl: 'Regio Nitra'
}
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Nitriansky_hrad_1.jpg/1280px-Nitriansky_hrad_1.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Nitriansky_hrad_1.jpg',
  author: 'Tomáš Bartovič',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 648
}
const OFFICIAL = 'https://nitrianskyhrad.sk/'
const CITY_INFO = 'https://www.nitra.eu/8956/nitriansky-hrad'
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]))
const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Nitriansky hrad',
    title: 'Nitriansky hrad – pevnost a sídlo biskupů | Europe Explorer',
    description: 'Poznejte Nitrianský hrad: starobylé slovanské hradiště, katedrálu sv. Emeráma, biskupský palác a opevnění nad Nitrou.',
    kicker: 'Na skalním návrší, kde se potkávají dějiny a víra',
    lead: 'Nad meandrem řeky Nitry se zvedá hradní areál, který po staletí spojoval obranu, správu kraje a duchovní život. Jeho dominantou je katedrála sv. Emeráma.',
    support: 'Najděte hradní návrší a jeho historické části přímo na mapě Europe Exploreru.',
    cta: 'Prozkoumat hrad na mapě',
    storyTitle: 'Od slovanského hradiště k biskupskému sídlu',
    story: 'Nitrianský hrad stojí na vápencovém návrší, které ze tří stran obtéká meandr řeky Nitry. Jeho předchůdcem bylo slovanské hradiště; písemné prameny připomínají Nitru roku 871 a od roku 880 zde sídlilo biskupství. Hrad se stal duchovním i správním centrem kraje. V letech 1241–1242 odolal tatarskému vpádu, roku 1273 však vyhořel a na počátku 14. století jej těžce poškodila vojska Matúše Čáka. V 16. a 17. století přibyly renesanční brány a mohutnější opevnění. Po přestavbách za biskupa Ladislava Adama Erdődyho na počátku 18. století získal areál dnešní podobu. Jeho srdcem je katedrála sv. Emeráma s dolním a horním kostelem. Celek doplňuje biskupský palác, bašty, brány a kasematy. Od roku 2007 zde působí Diecézní muzeum, jehož sbírky připomínají křesťanské a kulturní dějiny regionu.',
    factLabel: 'Věděli jste?',
    fact: 'Nitriansky hrad odolal tatarskému vpádu v letech 1241–1242; Nitra získala městská privilegia roku 1248.',
    imageAlt: 'Vstupní brána Nitrianského hradu s mariánským sloupem na nádvoří',
    visit: 'Aktuální návštěvní informace, vstupné a otevírací dobu ověřte na oficiálním webu hradu.',
    visitLabel: 'Oficiální web hradu',
    back: 'Zpět na průvodce Nitrou'
  },
  de: {
    locale: 'de_SK', name: 'Burg Nitra',
    title: 'Burg Nitra – Festung und Bischofssitz | Europe Explorer',
    description: 'Entdecken Sie die Burg Nitra mit slawischen Wurzeln, Emmeram-Kathedrale, Bischofspalast und historischen Befestigungen.',
    kicker: 'Auf dem Felsen, wo Geschichte und Glaube zusammenkommen',
    lead: 'Über einer Schleife der Nitra erhebt sich eine Burganlage, die über Jahrhunderte Verteidigung, Verwaltung und geistliches Leben verband. Ihr Mittelpunkt ist die Kathedrale des heiligen Emmeram.',
    support: 'Finden Sie den Burgberg und seine historischen Bauwerke direkt auf der Europe-Explorer-Karte.',
    cta: 'Burg auf der Karte entdecken',
    storyTitle: 'Von der slawischen Höhenburg zum Bischofssitz',
    story: 'Die Burg Nitra steht auf einem Kalksteinhügel über einer Flussschleife der Nitra. Hier lag ein slawisches Höhenfort; Nitra ist 871 schriftlich belegt, seit 880 bestand ein Bistum. Im Mittelalter war die Burg Zentrum der Region. Den Mongoleneinfall von 1241–1242 überstand sie, 1273 brannte sie nieder. Anfang des 14. Jahrhunderts zerstörten Truppen Matthäus Csáks große Teile. Später kamen Renaissance-Tore und neue Befestigungen hinzu. Unter Bischof Ladislaus Adam Erdődy erhielt die Anlage im frühen 18. Jahrhundert ihr heutiges Gepräge. Mittelpunkt ist die Kathedrale des heiligen Emmeram mit Ober- und Unterkirche. Bischofspalast, Bastionen und Kasematten ergänzen den Komplex. Seit 2007 erzählt das Diözesanmuseum von der christlichen und kulturellen Geschichte der Region.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Burg widerstand dem Mongoleneinfall von 1241–1242; Nitra erhielt 1248 Stadtrechte.',
    imageAlt: 'Das Eingangstor der Burg Nitra mit der Mariensäule im Burghof',
    visit: 'Aktuelle Besucherinformationen, Eintrittspreise und Öffnungszeiten finden Sie auf der offiziellen Burgwebsite.',
    visitLabel: 'Offizielle Burgwebsite',
    back: 'Zurück zum Stadtführer Nitra'
  },
  en: {
    locale: 'en_SK', name: 'Nitra Castle',
    title: 'Nitra Castle – a fortress and historic bishopric | Europe Explorer',
    description: 'Explore Nitra Castle, from its Slavic hillfort origins to St Emmeram’s Cathedral, the Bishop’s Palace and historic defences.',
    kicker: 'A hilltop where the stories of faith and power meet',
    lead: 'Above a bend in the Nitra River stands a castle complex that linked defence, regional government and religious life for centuries. Its defining landmark is the Cathedral of St Emmeram.',
    support: 'Locate the castle hill and explore its historic buildings on the Europe Explorer map.',
    cta: 'Explore the castle on the map',
    storyTitle: 'From a Slavic stronghold to a bishop’s seat',
    story: 'Nitra Castle stands on a limestone hill above a bend in the Nitra River. A Slavic hillfort occupied the site; Nitra appears in written sources in 871, and a bishopric was founded here in 880. In the Middle Ages the castle became a centre of regional power. It withstood the Mongol invasion of 1241–1242, but burned in 1273. Matthew Csák’s forces destroyed much of it in the early 14th century. Renaissance gates and stronger walls followed. Under Bishop Ladislaus Adam Erdődy, rebuilding in the early 18th century shaped the castle’s present appearance. Its centrepiece is the Cathedral of St Emmeram, with Upper and Lower Churches. The Bishop’s Palace, bastions and casemates complete the complex. Since 2007, the Diocese Museum has presented the region’s Christian and cultural heritage here.',
    factLabel: 'Did you know?',
    fact: 'The castle withstood the Mongol invasion of 1241–1242; Nitra received town privileges in 1248.',
    imageAlt: 'The main gate of Nitra Castle with the Marian column in the courtyard',
    visit: 'Check the castle’s official website for current visitor information, admission and opening times.',
    visitLabel: 'Official castle website',
    back: 'Back to the Nitra city guide'
  },
  es: {
    locale: 'es_SK', name: 'Castillo de Nitra',
    title: 'Castillo de Nitra – fortaleza y sede episcopal | Europe Explorer',
    description: 'Descubre el castillo de Nitra: orígenes eslavos, catedral de San Emmeram, palacio episcopal y antiguas fortificaciones.',
    kicker: 'En la colina donde se encuentran la historia y la fe',
    lead: 'Sobre un meandro del río Nitra se alza un conjunto fortificado que durante siglos unió defensa, administración y vida religiosa. Su gran referencia es la catedral de San Emmeram.',
    support: 'Localiza la colina del castillo y explora sus edificios históricos en el mapa de Europe Explorer.',
    cta: 'Explorar el castillo en el mapa',
    storyTitle: 'De fortaleza eslava a sede episcopal',
    story: 'El castillo de Nitra se alza sobre una colina caliza junto a un meandro del río Nitra. Aquí hubo un asentamiento fortificado eslavo; Nitra aparece en las fuentes en 871 y desde 880 fue sede de un obispado. En la Edad Media, el castillo fue un centro religioso y administrativo. Resistió la invasión mongola de 1241–1242, pero ardió en 1273. A comienzos del siglo XIV, las tropas de Matúš Čák la dañaron. Más tarde se añadieron puertas renacentistas y nuevas defensas. Las obras del obispo Ladislav Adam Erdődy, a principios del siglo XVIII, dieron al conjunto su aspecto actual. Su núcleo es la catedral de San Emmeram, con iglesia Alta y Baja. El palacio episcopal, los bastiones y las casamatas completan el recinto. Desde 2007, el Museo Diocesano presenta la historia de la región.',
    factLabel: '¿Sabías que…?',
    fact: 'El castillo resistió la invasión mongola de 1241–1242 y Nitra recibió privilegios urbanos en 1248.',
    imageAlt: 'La puerta principal del castillo de Nitra y la columna mariana del patio',
    visit: 'Consulta la web oficial del castillo para conocer la información de visita, las entradas y los horarios vigentes.',
    visitLabel: 'Web oficial del castillo',
    back: 'Volver a la guía de Nitra'
  },
  fr: {
    locale: 'fr_SK', name: 'Château de Nitra',
    title: 'Château de Nitra – forteresse et siège épiscopal | Europe Explorer',
    description: 'Découvrez le château de Nitra, ses origines slaves, la cathédrale Saint-Éméram, le palais épiscopal et ses remparts.',
    kicker: 'Sur la colline où se rencontrent histoire et spiritualité',
    lead: 'Au-dessus d’un méandre de la Nitra se dresse un ensemble fortifié qui a longtemps réuni défense, administration et vie religieuse. Son monument central est la cathédrale Saint-Éméram.',
    support: 'Repérez la colline du château et ses bâtiments historiques sur la carte Europe Explorer.',
    cta: 'Explorer le château sur la carte',
    storyTitle: 'De l’oppidum slave au siège de l’évêché',
    story: 'Le château de Nitra se dresse sur une colline calcaire, près d’un méandre de la rivière Nitra. Un oppidum slave occupait le site ; Nitra apparaît dans les sources en 871 et un évêché y est fondé en 880. Au Moyen Âge, le château devient un centre régional. Il résiste à l’invasion mongole de 1241–1242, mais brûle en 1273. Au début du XIVe siècle, les troupes de Matthieu Csák l’endommagent. Des portes Renaissance et des défenses sont ensuite ajoutées. Les travaux de l’évêque Ladislav Adam Erdődy, au début du XVIIIe siècle, donnent au complexe son apparence actuelle. Son cœur est la cathédrale Saint-Éméram, avec église supérieure et inférieure. Le palais épiscopal, les bastions et les casemates complètent l’ensemble. Depuis 2007, le musée diocésain présente le patrimoine de la région.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le château résista à l’invasion mongole de 1241–1242 ; Nitra reçut ses privilèges urbains en 1248.',
    imageAlt: 'La porte principale du château de Nitra et la colonne mariale dans la cour',
    visit: 'Consultez le site officiel du château pour les informations de visite, les billets et les horaires à jour.',
    visitLabel: 'Site officiel du château',
    back: 'Retour au guide de Nitra'
  },
  it: {
    locale: 'it_SK', name: 'Castello di Nitra',
    title: 'Castello di Nitra – fortezza e sede vescovile | Europe Explorer',
    description: 'Scopri il castello di Nitra: origini slave, cattedrale di Sant’Emmeram, palazzo vescovile e antiche fortificazioni.',
    kicker: 'Sulla collina dove si incontrano storia e fede',
    lead: 'Sopra un’ansa del fiume Nitra si trova un complesso fortificato che per secoli ha unito difesa, governo e vita religiosa. Il suo fulcro è la cattedrale di Sant’Emmeram.',
    support: 'Individua la collina del castello e scopri gli edifici storici sulla mappa di Europe Explorer.',
    cta: 'Esplora il castello sulla mappa',
    storyTitle: 'Da fortezza slava a sede vescovile',
    story: 'Il castello di Nitra sorge su una collina calcarea accanto a un’ansa del fiume Nitra. Qui esisteva un insediamento fortificato slavo; Nitra è citata nelle fonti nell’871 e dall’880 fu sede di una diocesi. Nel Medioevo il castello divenne un centro regionale. Resistette all’invasione mongola del 1241–1242, ma fu incendiato nel 1273. All’inizio del XIV secolo le truppe di Matteo Csák ne distrussero gran parte. In seguito furono aggiunte porte rinascimentali e nuove difese. I lavori all’inizio del Settecento diedero al complesso l’aspetto attuale. Al centro si trova la cattedrale di Sant’Emmeram, con chiesa superiore e inferiore. Il palazzo vescovile, i bastioni e le casematte completano l’insieme. Dal 2007 il Museo Diocesano racconta il patrimonio storico e religioso della regione.',
    factLabel: 'Lo sapevi?',
    fact: 'Il castello resistette all’invasione mongola del 1241–1242; Nitra ottenne i privilegi cittadini nel 1248.',
    imageAlt: 'Il portale principale del castello di Nitra con la colonna mariana nel cortile',
    visit: 'Consulta il sito ufficiale del castello per informazioni aggiornate su visite, biglietti e orari.',
    visitLabel: 'Sito ufficiale del castello',
    back: 'Torna alla guida di Nitra'
  },
  nl: {
    locale: 'nl_SK', name: 'Kasteel Nitra',
    title: 'Kasteel Nitra – vesting en bisschopszetel | Europe Explorer',
    description: 'Ontdek Kasteel Nitra: Slavische oorsprong, de Sint-Emmeramuskathedraal, het bisschoppelijk paleis en historische verdedigingswerken.',
    kicker: 'Op de heuvel waar geschiedenis en geloof samenkomen',
    lead: 'Boven een bocht van de rivier de Nitra ligt een burchtcomplex dat eeuwenlang verdediging, bestuur en religieus leven verenigde. Het herkenningspunt is de Sint-Emmeramuskathedraal.',
    support: 'Bekijk de kasteelheuvel en de historische gebouwen op de Europe Explorer-kaart.',
    cta: 'Ontdek het kasteel op de kaart',
    storyTitle: 'Van Slavische vesting tot bisschopszetel',
    story: 'Kasteel Nitra staat op een kalkstenen heuvel bij een bocht van de rivier de Nitra. Hier lag een Slavische versterkte nederzetting; bronnen noemen Nitra in 871 en vanaf 880 was er een bisdom gevestigd. In de middeleeuwen werd het kasteel een regionaal machtscentrum. Het doorstond de Mongoolse inval van 1241–1242, maar brandde af in 1273. Begin veertiende eeuw verwoestten de troepen van Matúš Čák een groot deel. Later kwamen er renaissancepoorten en sterkere verdedigingswerken. De verbouwingen aan het begin van de achttiende eeuw gaven het complex zijn huidige vorm. Centraal staat de Sint-Emmeramuskathedraal met een boven- en benedenkerk. Het bisschoppelijk paleis, bastions en kazematten maken het geheel compleet. Sinds 2007 toont het Diocesaan Museum hier het religieuze erfgoed van de regio.',
    factLabel: 'Wist je dat?',
    fact: 'Het kasteel weerstond de Mongoolse inval van 1241–1242; Nitra kreeg in 1248 stadsrechten.',
    imageAlt: 'De hoofdpoort van Kasteel Nitra met de Mariakolom op de binnenplaats',
    visit: 'Bekijk de officiële website van het kasteel voor actuele bezoekersinformatie, tickets en openingstijden.',
    visitLabel: 'Officiële kasteelwebsite',
    back: 'Terug naar de stadsgids Nitra'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang
  }).toString()
}

function breadcrumbHtml(lang, currentName) {
  const links = [
    '<a href="/' + lang + '/places/slovakia">' + COUNTRY[lang] + '</a>',
    '<a href="/' + lang + '/places/slovakia/nitra-region">' + REGION[lang] + '</a>',
    '<a href="/' + lang + '/places/slovakia/nitra">' + (lang === 'cs' ? 'Nitra' : 'Nitra') + '</a>'
  ]
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' + links.join('<span aria-hidden="true">›</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(currentName) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!Object.hasOwn(LANGS, lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' class="active" aria-current="page"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: t.name,
      alternateName: ['Nitriansky hrad', 'Nitra Castle', 'Burg Nitra'],
      containedInPlace: { '@type': 'City', name: 'Nitra' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Námestie Jána Pavla II. 7',
        addressLocality: 'Nitra',
        postalCode: '949 01',
        addressCountry: 'SK'
      },
      geo: { '@type': 'GeoCoordinates', latitude: COORDINATES.lat, longitude: COORDINATES.lon },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [OFFICIAL, CITY_INFO]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/slovakia/nitra-region' },
        { '@type': 'ListItem', position: 3, name: 'Nitra', item: SITE + '/' + lang + '/places/slovakia/nitra' },
        { '@type': 'ListItem', position: 4, name: t.name, item: canonical }
      ]
    }
  ]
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
    '<script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:34px clamp(23px,7vw,100px) 48px;background:radial-gradient(ellipse at 78% 30%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.hero-inner{max-width:1320px;margin:0 auto}.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 30px;color:#91a2ae;font:11px DM Mono,monospace;letter-spacing:.3px}.breadcrumb a{color:#d7a36d;text-decoration:none}.breadcrumb a:hover,.breadcrumb a:focus-visible{text-decoration:underline}.breadcrumb [aria-current=page]{color:#e9edf0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{margin:0;min-width:0;padding:0;background:#142437;border:1px solid #34495b;border-radius:10px;overflow:hidden}.hero-photo{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}.photo-credit{padding:11px 14px;color:#aab8c2;font-size:11px;line-height:1.6;border-top:1px solid #34495b}.photo-credit a{color:#e5a45f;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{padding:54px clamp(23px,7vw,100px) 42px;background:#101c2b}.story article{max-width:920px;margin:0 auto}.story h2{font:700 clamp(24px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 18px}.story p{font-size:16px;line-height:1.9;color:#c3cdd3;margin:0}.visit{max-width:920px;margin:0 auto 54px;padding:18px 20px;border-left:2px solid #e5a45f;background:#142437;color:#c3cdd3;line-height:1.7}.visit a{color:#f2b36e;text-decoration:none}.visit a:hover{text-decoration:underline}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:25px}.hero{padding-top:28px}.photo-wrap{max-width:760px}.story{padding-top:40px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:24px 20px 34px}.breadcrumb{font-size:10px;gap:7px;margin-bottom:24px}.hero-grid{gap:22px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 20px 30px}.story p{font-size:15px;line-height:1.8}.visit{margin:0 20px 40px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="hero-inner">' + breadcrumbHtml(lang, t.name) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p></article></section>',
    '<aside class="visit"><p>' + escapeHtml(t.visit) + ' <a href="' + OFFICIAL + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.visitLabel) + ' ↗</a></p></aside>',
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia/nitra">' + escapeHtml(t.back) + ' ↗</a></footer>',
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
