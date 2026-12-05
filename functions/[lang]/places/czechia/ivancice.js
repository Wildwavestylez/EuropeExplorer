import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/ivancice'
const CENTER = { lat: '49.1014447', lon: '16.3775183', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Ivan%C4%8Dice%2C_kostel_Nanebevzet%C3%AD_Panny_Marie_%2C_kosteln%C3%AD_v%C4%9B%C5%BE.jpg/1280px-Ivan%C4%8Dice%2C_kostel_Nanebevzet%C3%AD_Panny_Marie_%2C_kosteln%C3%AD_v%C4%9B%C5%BE.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ivan%C4%8Dice,_kostel_Nanebevzet%C3%AD_Panny_Marie_,_kosteln%C3%AD_v%C4%9B%C5%BE.jpg',
  author: 'Stanislav Dusík',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Ivančice – město Alfonse Muchy, Jana Blahoslava a chřestu | Europe Explorer',
    description: 'Objevte Ivančice: rodiště Alfonse Muchy, centrum Jednoty bratrské v 16. století, historické náměstí i slavnou chřestovou tradici.',
    kicker: 'Město, kde se potkává Muchovo umění s příběhem Bible kralické',
    lead: 'Na soutoku tří řek vyrostlo jedno z nejstarších moravských měst. Ivančice spojují renesanční náměstí, odkaz Jana Blahoslava a rodný příběh Alfonse Muchy.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Ivančic i zajímavá místa v okolí.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Od královského města k moravskému centru vzdělanosti',
    story: 'Ivančice patří k nejstarším městům Moravy. Na soutoku Jihlavy, Oslavy a Rokytné se ve 13. století rozvinulo sídlo na důležitých obchodních cestách; královská privilegia získalo roku 1288. Nejvýraznější kapitolu však město prožilo v 16. století, kdy se stalo jedním z center Jednoty bratrské. Biskup Jan Blahoslav zde působil, vedl tiskárnu a připravoval překlad Nového zákona, který se stal důležitým předstupněm Bible kralické. Její tisk byl později dokončen v nedalekých Kralicích nad Oslavou. Ivančice jsou také rodištěm malíře Alfonse Muchy a herce Vladimíra Menšíka; jejich příběhy připomínají stálé expozice v historické staré radnici. K místnímu dědictví patří i románský kostel sv. Petra a Pavla v Řeznovicích a vysoký železniční viadukt přes Jihlavu.',
    factLabel: 'Věděli jste?',
    fact: 'Ivančice každoročně připomínají svou chřestovou tradici Slavnostmi chřestu a vína, které se konají v druhé polovině května.',
    imageAlt: 'Gotický kostel Nanebevzetí Panny Marie s věží na Palackého náměstí v Ivančicích',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Ivančice – Heimat von Alfons Mucha und Zentrum der Brüderunität | Europe Explorer',
    description: 'Entdecken Sie Ivančice: Geburtsstadt von Alfons Mucha, Zentrum der Böhmischen Brüder im 16. Jahrhundert und historische Altstadt am Zusammenfluss dreier Flüsse.',
    kicker: 'Eine Stadt zwischen Jugendstilkunst und der Geschichte der Kralitzer Bibel',
    lead: 'Am Zusammenfluss dreier Flüsse liegt eine der ältesten Städte Mährens. Ivančice verbindet einen historischen Marktplatz mit dem Erbe von Jan Blahoslav und Alfons Mucha.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Ivančice und weitere interessante Orte in der Umgebung.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Von der Königsstadt zum mährischen Zentrum der Bildung',
    story: 'Ivančice zählt zu Mährens ältesten Städten. Am Zusammenfluss der drei Flüsse entstand im 13. Jahrhundert eine Siedlung; 1288 erhielt sie königliche Privilegien. Im 16. Jahrhundert wurde die Stadt zu einem Zentrum der Böhmischen Brüder. Bischof Jan Blahoslav wirkte hier, leitete eine Druckerei und begann seine tschechische Übersetzung des Neuen Testaments. Sie wurde zu einem wichtigen Vorläufer der Kralitzer Bibel, die später im nahen Kralice gedruckt wurde. Ivančice ist auch die Geburtsstadt des Jugendstilmalers Alfons Mucha und des Schauspielers Vladimír Menšík. An beide erinnern Ausstellungen im historischen Alten Rathaus. Zum Erbe der Gemeinde gehören außerdem die romanische Kirche St. Peter und Paul in Řeznovice und das markante Eisenbahnviadukt über die Jihlava.',
    factLabel: 'Schon gewusst?',
    fact: 'Mit dem Spargelfest und Weinfest in der zweiten Maihälfte feiert Ivančice jedes Jahr seine lange Spargeltradition.',
    imageAlt: 'Gotische Kirche Mariä Himmelfahrt mit ihrem Turm am Palacký-Platz in Ivančice',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Ivančice – birthplace of Alfons Mucha and Moravian heritage | Europe Explorer',
    description: 'Explore Ivančice, birthplace of Alfons Mucha, a 16th-century centre of the Unity of the Brethren, and a historic town at the meeting of three rivers.',
    kicker: 'A town where Mucha’s art meets the story of the Kralice Bible',
    lead: 'One of Moravia’s oldest towns grew where three rivers meet. Ivančice brings together a Renaissance square, the legacy of Jan Blahoslav and the birthplace story of Alfons Mucha.',
    support: 'Explore Ivančice’s historic centre and interesting places nearby on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'From a royal town to a Moravian centre of learning',
    story: 'Ivančice is among Moravia’s oldest towns. A settlement grew here in the 13th century where the Jihlava, Oslava and Rokytná meet, beside historic trade routes; royal privileges followed in 1288. In the 16th century, the town became a centre of the Unity of the Brethren. Bishop Jan Blahoslav worked here, ran a printing press and began his Czech translation of the New Testament, an important precursor to the Bible of Kralice, later printed nearby. Ivančice is also the birthplace of Art Nouveau artist Alfons Mucha and actor Vladimír Menšík. Their lives are remembered in exhibitions in the historic Old Town Hall. The wider municipality includes the Romanesque Church of Saints Peter and Paul in Řeznovice and a striking railway viaduct across the Jihlava River.',
    factLabel: 'Did you know?',
    fact: 'Ivančice celebrates its asparagus-growing heritage each year with the Asparagus and Wine Festival, held in the second half of May.',
    imageAlt: 'Gothic Church of the Assumption of the Virgin Mary and its tower on Palacký Square in Ivančice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Ivančice – ciudad natal de Alfons Mucha y legado moravo | Europe Explorer',
    description: 'Descubre Ivančice, ciudad natal de Alfons Mucha, centro de la Unidad de los Hermanos en el siglo XVI y casco histórico junto a tres ríos.',
    kicker: 'Una ciudad donde el arte de Mucha se une a la historia de la Biblia de Kralice',
    lead: 'Una de las ciudades más antiguas de Moravia nació donde confluyen tres ríos. Ivančice reúne una plaza renacentista, el legado de Jan Blahoslav y la memoria de Alfons Mucha.',
    support: 'Explora el centro histórico de Ivančice y otros lugares interesantes de los alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'De ciudad real a centro moravo del saber',
    story: 'Ivančice es una de las ciudades más antiguas de Moravia. En el siglo XIII creció aquí un asentamiento junto a la confluencia de los ríos Jihlava, Oslava y Rokytná, en una ruta comercial; en 1288 recibió privilegios reales. En el siglo XVI se convirtió en un centro de la Unidad de los Hermanos. El obispo Jan Blahoslav trabajó aquí, dirigió una imprenta y preparó su traducción checa del Nuevo Testamento, precursora de la Biblia de Kralice, impresa después en la cercana Kralice nad Oslavou. Ivančice es también la ciudad natal del artista modernista Alfons Mucha y del actor Vladimír Menšík. Sus vidas se recuerdan en exposiciones del antiguo ayuntamiento. El municipio conserva además la iglesia románica de San Pedro y San Pablo en Řeznovice y un viaducto ferroviario sobre el río Jihlava.',
    factLabel: '¿Sabías que…?',
    fact: 'Ivančice celebra su tradición del espárrago con el Festival del Espárrago y el Vino, que tiene lugar cada año en la segunda mitad de mayo.',
    imageAlt: 'Iglesia gótica de la Asunción de la Virgen María y su torre en la plaza Palacký de Ivančice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Ivančice – ville natale d’Alfons Mucha et patrimoine morave | Europe Explorer',
    description: 'Découvrez Ivančice, ville natale d’Alfons Mucha, centre de l’Union des Frères au XVIe siècle et cité historique au confluent de trois rivières.',
    kicker: 'Une ville entre l’art de Mucha et l’histoire de la Bible de Kralice',
    lead: 'L’une des plus anciennes villes de Moravie s’est développée au confluent de trois rivières. Ivančice associe place Renaissance, héritage de Jan Blahoslav et mémoire d’Alfons Mucha.',
    support: 'Explorez le centre historique d’Ivančice et les lieux intéressants des environs sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'De ville royale à centre du savoir morave',
    story: 'Ivančice compte parmi les plus anciennes villes de Moravie. Au XIIIe siècle, un bourg s’est développé au confluent de la Jihlava, de l’Oslava et de la Rokytná, sur une route commerciale ; la ville obtint des privilèges royaux en 1288. Au XVIe siècle, elle devint un centre de l’Union des Frères. L’évêque Jan Blahoslav y dirigea une imprimerie et prépara sa traduction tchèque du Nouveau Testament, étape importante vers la Bible de Kralice, imprimée plus tard à proximité. Ivančice est aussi la ville natale du peintre Art nouveau Alfons Mucha et de l’acteur Vladimír Menšík. Leurs parcours sont évoqués dans les expositions de l’ancien hôtel de ville. La commune abrite également l’église romane Saints-Pierre-et-Paul à Řeznovice et un remarquable viaduc ferroviaire au-dessus de la Jihlava.',
    factLabel: 'Le saviez-vous ?',
    fact: 'Ivančice célèbre sa tradition de l’asperge lors de la Fête de l’asperge et du vin, organisée chaque année dans la seconde moitié de mai.',
    imageAlt: 'Église gothique de l’Assomption de la Vierge Marie et sa tour sur la place Palacký à Ivančice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Ivančice – città natale di Alfons Mucha e storia morava | Europe Explorer',
    description: 'Scopri Ivančice, città natale di Alfons Mucha, centro dell’Unità dei Fratelli nel XVI secolo e borgo storico alla confluenza di tre fiumi.',
    kicker: 'Una città tra l’arte di Mucha e la storia della Bibbia di Kralice',
    lead: 'Una delle città più antiche della Moravia è sorta alla confluenza di tre fiumi. Ivančice unisce una piazza rinascimentale, l’eredità di Jan Blahoslav e la memoria di Alfons Mucha.',
    support: 'Esplora il centro storico di Ivančice e i luoghi interessanti nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Da città reale a centro moravo della cultura',
    story: 'Ivančice è una delle città più antiche della Moravia. Nel XIII secolo nacque un insediamento alla confluenza dei fiumi Jihlava, Oslava e Rokytná, lungo una via commerciale; nel 1288 ottenne privilegi reali. Nel XVI secolo divenne un centro dell’Unità dei Fratelli Boemi. Il vescovo Jan Blahoslav operò qui, guidò una tipografia e preparò la traduzione ceca del Nuovo Testamento, tappa importante verso la Bibbia di Kralice, stampata poi nella vicina Kralice nad Oslavou. Ivančice è anche la città natale del pittore Art Nouveau Alfons Mucha e dell’attore Vladimír Menšík. Le loro storie sono ricordate nelle esposizioni dell’antico municipio. Il territorio comunale custodisce inoltre la chiesa romanica dei Santi Pietro e Paolo a Řeznovice e il viadotto ferroviario sul fiume Jihlava.',
    factLabel: 'Lo sapevi?',
    fact: 'Ivančice celebra la sua tradizione dell’asparago con la Festa dell’asparago e del vino, organizzata ogni anno nella seconda metà di maggio.',
    imageAlt: 'Chiesa gotica dell’Assunzione della Vergine Maria e la sua torre in piazza Palacký a Ivančice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Ivančice – geboorteplaats van Alfons Mucha en Moravisch erfgoed | Europe Explorer',
    description: 'Ontdek Ivančice, geboorteplaats van Alfons Mucha, centrum van de Boheemse Broeders in de zestiende eeuw en historische stad aan drie rivieren.',
    kicker: 'Een stad waar Mucha’s kunst en de geschiedenis van de Kralicebijbel samenkomen',
    lead: 'Een van de oudste steden van Moravië ontstond waar drie rivieren samenkomen. Ivančice verbindt een renaissanceplein met het erfgoed van Jan Blahoslav en Alfons Mucha.',
    support: 'Ontdek het historische centrum van Ivančice en interessante plekken in de omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Van koninklijke stad tot Moravisch centrum van kennis',
    story: 'Ivančice behoort tot de oudste steden van Moravië. In de dertiende eeuw groeide hier een nederzetting bij de samenvloeiing van de Jihlava, Oslava en Rokytná, aan een belangrijke handelsroute; in 1288 kreeg de stad koninklijke privileges. In de zestiende eeuw werd Ivančice een centrum van de Boheemse Broeders. Bisschop Jan Blahoslav leidde hier een drukkerij en bereidde zijn Tsjechische vertaling van het Nieuwe Testament voor, een belangrijke stap richting de Bijbel van Kralice, later gedrukt in het nabijgelegen Kralice nad Oslavou. Ivančice is ook de geboorteplaats van art-nouveaukunstenaar Alfons Mucha en acteur Vladimír Menšík. Hun levens worden herdacht in het oude stadhuis. De gemeente bezit bovendien de romaanse Petrus-en-Pauluskerk in Řeznovice en het spoorwegviaduct over de Jihlava.',
    factLabel: 'Wist je dat?',
    fact: 'Ivančice viert zijn aspergetraditie elk jaar met het Asperge- en Wijnfestival, dat in de tweede helft van mei plaatsvindt.',
    imageAlt: 'Gotische Maria-Hemelvaartkerk met toren aan het Palackýplein in Ivančice',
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
    '<span aria-current="page">Ivančice</span></nav>'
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
      name: 'Ivančice',
      alternateName: ['Ivancice', 'Eibenschütz'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.1014447, longitude: 16.3775183 },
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
        { '@type': 'ListItem', position: 3, name: 'Ivančice', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-ivancice')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Ivančice</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="993" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
