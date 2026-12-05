import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/boskovice'
const CENTER = { lat: '49.4875', lon: '16.6599', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Synagoga%20maior%2C%20Boskovice%2C%20okres%20Blansko.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Synagoga_maior,_Boskovice,_okres_Blansko.jpg',
  author: 'Jiří Komárek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Boskovice – židovské město, hrad a empírový zámek | Europe Explorer',
    description: 'Objevte Boskovice: zachovalou židovskou čtvrť se synagogou Maior, středověký hrad i empírový zámek na severu jižní Moravy.',
    kicker: 'Město, kde se potkává židovské dědictví a šlechtická architektura',
    lead: 'Boskovice vyprávějí několik pozoruhodných příběhů na malém prostoru: úzké uličky někdejšího židovského města, hrad nad historickým centrem a elegantní empírový zámek.',
    support: 'Prozkoumejte historické Boskovice, jejich památky i zajímavá místa v okolní krajině na mapě Europe Exploreru.',
    cta: 'Prozkoumat Boskovice na mapě',
    storyTitle: 'Město s mimořádně zachovalou židovskou čtvrtí',
    story: 'Boskovice leží na severu jižní Moravy, na rozhraní Drahanské vrchoviny a Boskovické brázdy. Jejich nejvýraznější příběh se odehrává v někdejším židovském městě pod Hradským kopcem. Židovská obec je zde doložena už v raném novověku a samostatná čtvrť se postupně proměnila v pozoruhodný soubor ulic, domů a veřejných staveb. Její srdce tvoří synagoga Maior, postavená roku 1639 italským stavitelem Sylvestrem Fiotou; interiér zdobí historické malby a hebrejské nápisy. Nedaleko se dochovala také mikve a rozsáhlý židovský hřbitov s tisíci náhrobků. Nad městem stojí zřícenina goticko-renesančního hradu, zatímco empírový zámek připomíná pozdější šlechtickou kapitolu spojenou s rodem Mensdorff-Pouilly. Boskovice tak nabízejí neobvykle vrstevnatý pohled na moravské dějiny.',
    factLabel: 'Věděli jste?',
    fact: 'Synagoga Maior byla postavena roku 1639. Její výzdoba patří k cenným dokladům židovského umění 17. a 18. století.',
    imageAlt: 'Synagoga Maior v historické židovské čtvrti Boskovic',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Boskovice – jüdisches Viertel, Burg und Empire-Schloss | Europe Explorer',
    description: 'Entdecken Sie Boskovice in Südmähren: das gut erhaltene jüdische Viertel mit der Synagoge Maior, die Burgruine und das Empire-Schloss.',
    kicker: 'Eine Stadt zwischen jüdischem Erbe und adeliger Architektur',
    lead: 'Boskovice vereint auf engem Raum mehrere eindrucksvolle Geschichten: die Gassen der ehemaligen Judenstadt, eine Burg über der Altstadt und ein elegantes Empire-Schloss.',
    support: 'Entdecken Sie die historische Stadt, ihre Sehenswürdigkeiten und die Umgebung auf der Europe-Explorer-Karte.',
    cta: 'Boskovice auf der Karte entdecken',
    storyTitle: 'Eine Stadt mit einem außergewöhnlich gut erhaltenen jüdischen Viertel',
    story: 'Boskovice liegt im Norden Südmährens am Übergang zur Drahanská vrchovina. Eine besonders eindrucksvolle Seite seiner Geschichte zeigt sich in der ehemaligen Judenstadt unterhalb des Burgbergs. Eine jüdische Gemeinde ist hier bereits in der frühen Neuzeit belegt; im Laufe der Zeit entstand ein bemerkenswert geschlossenes Ensemble aus Gassen, Wohnhäusern und öffentlichen Gebäuden. Sein Mittelpunkt ist die Synagoge Maior, die 1639 vom italienischen Baumeister Sylvester Fiota errichtet wurde. Im Inneren sind historische Malereien und hebräische Inschriften erhalten. In der Nähe befinden sich auch eine Mikwe und ein großer jüdischer Friedhof mit Tausenden Grabsteinen. Über der Stadt erhebt sich die Ruine einer gotisch-renaissancezeitlichen Burg. Das Empire-Schloss erzählt dagegen von der späteren Adelsgeschichte der Familie Mensdorff-Pouilly. So begegnen sich in Boskovice auf engem Raum unterschiedliche Kapitel mährischer Geschichte.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Synagoge Maior wurde 1639 erbaut. Ihre Ausstattung bewahrt wertvolle Zeugnisse jüdischer Kunst des 17. und 18. Jahrhunderts.',
    imageAlt: 'Die Synagoge Maior im historischen jüdischen Viertel von Boskovice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Boskovice – Jewish Quarter, medieval castle and Empire chateau | Europe Explorer',
    description: 'Explore Boskovice in South Moravia, from its remarkably preserved Jewish Quarter and Synagogue Maior to the hilltop castle ruins and Empire chateau.',
    kicker: 'A town shaped by Jewish heritage and aristocratic architecture',
    lead: 'Boskovice brings several remarkable stories together in a compact historic setting: the lanes of its former Jewish town, a castle above the centre and an elegant Empire-style chateau.',
    support: 'Explore historic Boskovice, its landmarks and interesting places in the surrounding countryside on the Europe Explorer map.',
    cta: 'Explore Boskovice on the map',
    storyTitle: 'A town with an exceptionally preserved Jewish Quarter',
    story: 'Boskovice lies in the north of South Moravia, where the Drahanská vrchovina meets the Boskovice Furrow. One of its most distinctive chapters survives in the former Jewish Quarter below Castle Hill. A Jewish community is documented here from the early modern period, and over time its neighbourhood developed into a remarkable ensemble of lanes, houses and communal buildings. At its heart stands Synagogue Maior, built in 1639 by the Italian master builder Silvestr Fiota. Its interior preserves historic painted decoration and Hebrew inscriptions. Nearby are a ritual bath, or mikveh, and an extensive Jewish cemetery containing thousands of gravestones. Above the town are the ruins of a Gothic-Renaissance castle, while the elegant Empire chateau recalls the later aristocratic history of the Mensdorff-Pouilly family. Together, these places reveal the many layers of Moravian history.',
    factLabel: 'Did you know?',
    fact: 'Synagogue Maior was built in 1639. Its decoration preserves valuable evidence of Jewish art from the seventeenth and eighteenth centuries.',
    imageAlt: 'Synagogue Maior in the historic Jewish Quarter of Boskovice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Boskovice – barrio judío, castillo medieval y palacio Imperio | Europe Explorer',
    description: 'Descubre Boskovice, en Moravia del Sur: su barrio judío excepcionalmente conservado, la sinagoga Maior, las ruinas del castillo y el palacio Imperio.',
    kicker: 'Una ciudad entre el legado judío y la arquitectura nobiliaria',
    lead: 'Boskovice reúne varias historias extraordinarias en un centro histórico compacto: las callejuelas de la antigua ciudad judía, un castillo sobre el casco antiguo y un elegante palacio de estilo Imperio.',
    support: 'Explora la ciudad histórica, sus monumentos y los lugares interesantes de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar Boskovice en el mapa',
    storyTitle: 'Una ciudad con un barrio judío excepcionalmente conservado',
    story: 'Boskovice se encuentra al norte de Moravia del Sur, en el límite de las tierras altas de Drahanská. Uno de sus capítulos más singulares permanece en la antigua ciudad judía, bajo la colina del castillo. La presencia de una comunidad judía está documentada desde la Edad Moderna temprana y, con el tiempo, el barrio formó un conjunto notable de callejuelas, viviendas y edificios comunitarios. Su corazón es la sinagoga Maior, construida en 1639 por el maestro italiano Silvestr Fiota. En su interior se conservan pinturas históricas e inscripciones hebreas. Muy cerca se encuentran también un baño ritual, o mikve, y un extenso cementerio judío con miles de lápidas. Sobre la ciudad se alzan las ruinas de un castillo gótico-renacentista, mientras que el elegante palacio Imperio recuerda la historia posterior de la familia aristocrática Mensdorff-Pouilly. Boskovice reúne así distintas capas de la historia de Moravia.',
    factLabel: '¿Sabías que…?',
    fact: 'La sinagoga Maior se construyó en 1639. Su decoración conserva valiosos testimonios del arte judío de los siglos XVII y XVIII.',
    imageAlt: 'La sinagoga Maior en el histórico barrio judío de Boskovice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Boskovice – quartier juif, château médiéval et château Empire | Europe Explorer',
    description: 'Découvrez Boskovice en Moravie du Sud : son quartier juif remarquablement préservé, la synagogue Maior, les ruines du château et le château Empire.',
    kicker: 'Une ville entre héritage juif et architecture aristocratique',
    lead: 'Boskovice rassemble plusieurs histoires remarquables dans un centre historique compact : les ruelles de l’ancienne ville juive, un château sur la colline et un élégant château de style Empire.',
    support: 'Explorez le centre historique de Boskovice, ses monuments et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta: 'Explorer Boskovice sur la carte',
    storyTitle: 'Une ville au quartier juif exceptionnellement préservé',
    story: 'Boskovice se trouve au nord de la Moravie du Sud, à la limite des hauteurs de Drahanská. L’un de ses chapitres les plus singuliers subsiste dans l’ancienne ville juive, au pied de la colline du château. La présence d’une communauté juive y est attestée dès l’époque moderne ; le quartier a progressivement formé un ensemble remarquable de ruelles, de maisons et de bâtiments communautaires. En son cœur se trouve la synagogue Maior, construite en 1639 par le maître d’œuvre italien Silvestr Fiota. Son intérieur conserve des peintures anciennes et des inscriptions hébraïques. À proximité se trouvent également un bain rituel, ou mikvé, et un vaste cimetière juif comptant des milliers de pierres tombales. Au-dessus de la ville se dressent les ruines d’un château gothique-Renaissance, tandis que le château de style Empire rappelle l’histoire plus récente de la famille Mensdorff-Pouilly. Boskovice révèle ainsi plusieurs strates de l’histoire morave.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La synagogue Maior a été construite en 1639. Son décor conserve de précieux témoignages de l’art juif des XVIIe et XVIIIe siècles.',
    imageAlt: 'La synagogue Maior dans le quartier juif historique de Boskovice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Boskovice – quartiere ebraico, castello medievale e palazzo Impero | Europe Explorer',
    description: 'Scopri Boskovice, in Moravia meridionale: il quartiere ebraico ben conservato con la sinagoga Maior, le rovine del castello e il palazzo in stile Impero.',
    kicker: 'Una città tra eredità ebraica e architettura nobiliare',
    lead: 'Boskovice riunisce diverse storie straordinarie in un centro storico raccolto: i vicoli dell’antica città ebraica, un castello sulla collina e un elegante palazzo in stile Impero.',
    support: 'Esplora il centro storico di Boskovice, i suoi monumenti e i luoghi interessanti nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora Boskovice sulla mappa',
    storyTitle: 'Una città con un quartiere ebraico eccezionalmente conservato',
    story: 'Boskovice si trova nel nord della Moravia meridionale, al margine degli altopiani di Drahanská. Uno dei capitoli più distintivi della sua storia sopravvive nell’antica città ebraica, sotto la collina del castello. La presenza di una comunità ebraica è documentata già in età moderna e, nel tempo, il quartiere si è trasformato in un notevole insieme di vicoli, abitazioni ed edifici comunitari. Al suo centro sorge la sinagoga Maior, costruita nel 1639 dal maestro italiano Silvestr Fiota. All’interno si conservano decorazioni pittoriche storiche e iscrizioni ebraiche. Nelle vicinanze si trovano anche un bagno rituale, la mikveh, e un vasto cimitero ebraico con migliaia di lapidi. Sopra la città emergono le rovine di un castello gotico-rinascimentale, mentre l’elegante palazzo in stile Impero ricorda la successiva storia della famiglia Mensdorff-Pouilly. Boskovice racconta così le diverse stratificazioni della storia morava.',
    factLabel: 'Lo sapevi?',
    fact: 'La sinagoga Maior fu costruita nel 1639. Le sue decorazioni conservano preziose testimonianze dell’arte ebraica dei secoli XVII e XVIII.',
    imageAlt: 'La sinagoga Maior nel quartiere ebraico storico di Boskovice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Boskovice – Joodse wijk, middeleeuws kasteel en Empirekasteel | Europe Explorer',
    description: 'Ontdek Boskovice in Zuid-Moravië: de bijzonder goed bewaarde Joodse wijk met de Maior-synagoge, kasteelruïnes en een Empirekasteel.',
    kicker: 'Een stad tussen Joods erfgoed en adellijke architectuur',
    lead: 'Boskovice brengt verschillende bijzondere verhalen samen in een compact historisch centrum: de steegjes van de voormalige Joodse stad, een kasteel boven de binnenstad en een elegant Empirekasteel.',
    support: 'Ontdek het historische Boskovice, zijn monumenten en interessante plekken in het omliggende landschap op de Europe Explorer-kaart.',
    cta: 'Ontdek Boskovice op de kaart',
    storyTitle: 'Een stad met een uitzonderlijk goed bewaarde Joodse wijk',
    story: 'Boskovice ligt in het noorden van Zuid-Moravië, aan de rand van de Drahanská-hoogvlakte. Een bijzonder hoofdstuk uit de geschiedenis is bewaard gebleven in de voormalige Joodse stad onder de Burchtheuvel. Een Joodse gemeenschap is hier al in de vroegmoderne tijd gedocumenteerd; de wijk groeide uit tot een bijzonder geheel van steegjes, huizen en gemeenschapsgebouwen. Het middelpunt is de Maior-synagoge, in 1639 gebouwd door de Italiaanse bouwmeester Silvestr Fiota. Binnen zijn historische schilderingen en Hebreeuwse inscripties bewaard gebleven. Vlakbij liggen ook een ritueel bad, de mikwe, en een grote Joodse begraafplaats met duizenden grafstenen. Boven de stad staan de ruïnes van een gotisch-renaissancistisch kasteel. Het elegante Empirekasteel herinnert aan de latere adellijke geschiedenis van de familie Mensdorff-Pouilly. Zo komen in Boskovice verschillende lagen van de Moravische geschiedenis samen.',
    factLabel: 'Wist je dat?',
    fact: 'De Maior-synagoge werd in 1639 gebouwd. De versieringen bewaren waardevolle getuigenissen van Joodse kunst uit de zeventiende en achttiende eeuw.',
    imageAlt: 'De Maior-synagoge in de historische Joodse wijk van Boskovice',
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
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Boskovice</span></nav>'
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
      name: 'Boskovice',
      alternateName: ['Boskowitz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.4875, longitude: 16.6599 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Boskovice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-boskovice')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Boskovice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="2772" height="2025" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
