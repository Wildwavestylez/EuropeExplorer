import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ferlach'
const DESTINATION_ID = 'at-ferlach'
const CENTER = { lat: '46.525544', lon: '14.299842', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Ferlach_Sponheimer_Platz_1_Schloss_17052011_333.jpg/1280px-Ferlach_Sponheimer_Platz_1_Schloss_17052011_333.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ferlach_Sponheimer_Platz_1_Schloss_17052011_333.jpg',
  author: 'Johann Jaritz',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 1280,
  height: 653
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
const LANGS = {
  cs: {
    locale: 'cs_AT', h1: 'Ferlach',
    title: 'Ferlach – město puškařů v údolí Rosental | Europe Explorer',
    description: 'Poznejte Ferlach v Korutanech: město s tradicí puškařského řemesla, zámkem a muzeem, jehož historie sahá do 16. století.',
    kicker: 'Město, kde se po staletí setkává železo, řemeslo a alpská krajina',
    lead: 'Pod vrcholky Karavanek leží Ferlach, nejjižnější město Rakouska a místo, jehož jméno proslavilo mimořádné puškařské umění. Jeho příběh spojuje železářskou tradici, historický zámek a údolí Rosental.',
    support: 'Prozkoumejte zámek, historické centrum a další místa v okolí na mapě Europe Exploreru.',
    cta: 'Prozkoumat Ferlach na mapě',
    storyTitle: 'Od železářských dílen k městu proslulých puškařů',
    story: 'Ferlach se v pramenech objevuje už roku 1246 pod jménem Vörelach, jeho dnešní podobu však po staletí utvářelo především železo a řemeslo. V 15. století zde pracovaly drátovny a hřebíkárny, o století později se rozvíjelo puškařství, které městu přineslo mezinárodní věhlas. První cechovní pečeť ferlašských puškařů pochází z roku 1620. Zatímco se původně vyráběly hlavně vojenské zbraně, ve druhé polovině 19. století se řemeslníci zaměřili na lovecké pušky. Tradici dnes představuje Puškařské a lovecké muzeum na zámku Ferlach, jehož kořeny sahají do 16. století a které bylo po korutanské zemské výstavě znovu otevřeno v roce 1998. V roce 2010 bylo puškařské řemeslo oceněno jako nehmotné kulturní dědictví UNESCO. Město, povýšené na město roku 1930, leží pod Karavankami v údolí Rosental.',
    factLabel: 'Věděli jste?', fact: 'První cechovní pečeť ferlašských puškařů byla vytvořena už v roce 1620.',
    imageAlt: 'Zámek Ferlach na náměstí Sponheimer Platz, sídlo Puškařského a loveckého muzea.'
  },
  de: {
    locale: 'de_AT', h1: 'Ferlach',
    title: 'Ferlach – die Büchsenmacherstadt im Rosental | Europe Explorer',
    description: 'Entdecke Ferlach in Kärnten: die südlichste Stadt Österreichs, geprägt von traditionsreicher Büchsenmacherei und dem Schlossmuseum.',
    kicker: 'Eine Stadt, in der Eisenhandwerk und alpine Landschaft zusammenfinden',
    lead: 'Am Fuß der Karawanken liegt Ferlach, Österreichs südlichste Stadt und ein Ort, dessen Name durch die Kunst der Büchsenmacher bekannt wurde. Seine Geschichte verbindet jahrhundertealte Metallverarbeitung, ein historisches Schloss und das Rosental.',
    support: 'Entdecke das Schloss, den Ortskern und weitere Ziele in der Umgebung auf der Europe-Explorer-Karte.',
    cta: 'Ferlach auf der Karte entdecken',
    storyTitle: 'Vom Eisenhandwerk zur Stadt der Büchsenmacher',
    story: 'Ferlach wurde 1246 als Vörelach erwähnt. Seine Entwicklung prägten Eisenverarbeitung und Handwerk: Im 15. Jahrhundert entstanden Draht- und Nagelschmieden, im 16. Jahrhundert gewann das Büchsenmacherhandwerk an Bedeutung. Das erste Zunftsiegel der Ferlacher Büchsenmacher stammt von 1620. Zunächst fertigten sie Kriegswaffen, ehe sich die Werkstätten in der zweiten Hälfte des 19. Jahrhunderts auf Jagdgewehre spezialisierten. Das Büchsenmacher- und Jagdmuseum im Schloss Ferlach bewahrt diese Geschichte. Das Schloss stammt aus dem 16. Jahrhundert; das Museum wurde 1998 nach der Kärntner Landesausstellung neu eröffnet. 2010 wurde das Handwerk als immaterielles Kulturerbe anerkannt. Seit 1930 besitzt Ferlach Stadtrecht. Die südlichste Stadt Österreichs liegt am Fuß der Karawanken im Rosental.',
    factLabel: 'Schon gewusst?', fact: 'Das erste Zunftsiegel der Ferlacher Büchsenmacher stammt aus dem Jahr 1620.',
    imageAlt: 'Schloss Ferlach am Sponheimer Platz, heute Sitz des Büchsenmacher- und Jagdmuseums.'
  },
  en: {
    locale: 'en_AT', h1: 'Ferlach',
    title: 'Ferlach – Austria’s historic gunsmith town in the Rosental | Europe Explorer',
    description: 'Discover Ferlach in Carinthia, Austria’s southernmost town, known for its centuries-old gunsmithing tradition and castle museum.',
    kicker: 'A town shaped by metalworking, craftsmanship and the Alps',
    lead: 'Beneath the Karawanks lies Ferlach, Austria’s southernmost town and a place whose name became renowned for the skill of its gunsmiths. Its story brings together a long metalworking tradition, a historic castle and the Rosental valley.',
    support: 'Explore the castle, the town centre and other nearby places on the Europe Explorer map.',
    cta: 'Explore Ferlach on the map',
    storyTitle: 'From iron forges to a town of renowned gunsmiths',
    story: 'Ferlach was first mentioned in 1246 as Vörelach. Its identity grew from ironworking: wire and nail forges appeared in the 15th century, followed by gunsmithing in the 16th. The first guild seal of Ferlach’s gunsmiths dates from 1620. They initially made military firearms, but in the second half of the 19th century workshops increasingly specialised in hunting rifles. The Gunsmith and Hunting Museum at Ferlach Castle preserves this craft history. The castle dates from the 16th century; after Carinthia’s provincial exhibition, the museum reopened in 1998. In 2010, Ferlach gunsmithing was recognised as intangible cultural heritage. Ferlach received town status in 1930 and is Austria’s southernmost town, set beneath the Karawanks in the Rosental valley.',
    factLabel: 'Did you know?', fact: 'The first guild seal of Ferlach’s gunsmiths dates back to 1620.',
    imageAlt: 'Ferlach Castle on Sponheimer Square, home to the Gunsmith and Hunting Museum.'
  },
  es: {
    locale: 'es_AT', h1: 'Ferlach',
    title: 'Ferlach – la ciudad de los armeros en el valle del Rosental | Europe Explorer',
    description: 'Descubre Ferlach, en Carintia: la ciudad más meridional de Austria, famosa por su tradición armera y el museo del castillo.',
    kicker: 'Una ciudad forjada por el hierro, la artesanía y los Alpes',
    lead: 'Al pie de los Karawanken se encuentra Ferlach, la ciudad más meridional de Austria y un lugar cuyo nombre alcanzó fama gracias al arte de sus armeros. Su historia reúne siglos de trabajo del metal, un castillo histórico y el valle del Rosental.',
    support: 'Explora el castillo, el centro urbano y otros lugares cercanos en el mapa de Europe Explorer.',
    cta: 'Explorar Ferlach en el mapa',
    storyTitle: 'De los talleres del hierro a la ciudad de los armeros',
    story: 'Ferlach fue mencionada por primera vez en 1246 como Vörelach. Su identidad nació del trabajo del hierro: en el siglo XV aparecieron talleres de alambre y clavos, y en el XVI se desarrolló la armería. El primer sello del gremio de armeros data de 1620. Al principio se fabricaban armas militares; en la segunda mitad del siglo XIX, los talleres se especializaron cada vez más en rifles de caza. El Museo de Armería y Caza del castillo de Ferlach conserva esta tradición. El castillo se remonta al siglo XVI y el museo reabrió en 1998 tras la exposición regional de Carintia. En 2010, la armería de Ferlach fue reconocida como patrimonio cultural inmaterial. Ferlach obtuvo el título de ciudad en 1930 y, situada al pie de los Karawanken, es la ciudad más meridional de Austria.',
    factLabel: '¿Sabías que…?', fact: 'El primer sello del gremio de armeros de Ferlach data de 1620.',
    imageAlt: 'Castillo de Ferlach en la plaza Sponheimer, sede del Museo de Armería y Caza.'
  },
  fr: {
    locale: 'fr_AT', h1: 'Ferlach',
    title: 'Ferlach – la ville des armuriers dans la vallée du Rosental | Europe Explorer',
    description: 'Découvrez Ferlach en Carinthie, la ville la plus méridionale d’Autriche, connue pour son artisanat armurier et son musée au château.',
    kicker: 'Une ville façonnée par le travail du fer et les paysages alpins',
    lead: 'Au pied des Karavanke se trouve Ferlach, la ville la plus méridionale d’Autriche, dont le nom est associé au savoir-faire de ses armuriers. Son histoire unit une longue tradition métallurgique, un château historique et la vallée du Rosental.',
    support: 'Explorez le château, le centre-ville et les lieux des environs sur la carte Europe Explorer.',
    cta: 'Explorer Ferlach sur la carte',
    storyTitle: 'Des ateliers du fer à la ville des armuriers',
    story: 'Ferlach est mentionnée pour la première fois en 1246 sous le nom de Vörelach. Son identité s’est forgée autour du fer : des ateliers de fil de fer et de clouterie apparurent au XVe siècle, puis l’armurerie se développa au XVIe. Le premier sceau de la corporation des armuriers date de 1620. D’abord tournés vers les armes militaires, les ateliers se spécialisèrent dans les fusils de chasse au XIXe siècle. Le musée des armuriers et de la chasse, installé au château de Ferlach, conserve cet héritage. Le château remonte au XVIe siècle et le musée rouvrit en 1998 après l’exposition régionale de Carinthie. En 2010, le savoir-faire armurier fut reconnu comme patrimoine culturel immatériel. Devenue ville en 1930, Ferlach se situe au pied des Karavanke, dans la vallée du Rosental.',
    factLabel: 'Le saviez-vous ?', fact: 'Le premier sceau de la corporation des armuriers de Ferlach date de 1620.',
    imageAlt: 'Le château de Ferlach, sur la place Sponheimer, qui abrite le musée des armuriers et de la chasse.'
  },
  it: {
    locale: 'it_AT', h1: 'Ferlach',
    title: 'Ferlach – la città degli armaioli nella valle del Rosental | Europe Explorer',
    description: 'Scopri Ferlach in Carinzia, la città più meridionale dell’Austria, celebre per la tradizione degli armaioli e il museo nel castello.',
    kicker: 'Una città plasmata dal ferro, dall’artigianato e dalle Alpi',
    lead: 'Ai piedi delle Caravanche sorge Ferlach, la città più meridionale dell’Austria, nota per la straordinaria abilità dei suoi armaioli. La sua storia intreccia secoli di lavorazione dei metalli, un castello storico e la valle del Rosental.',
    support: 'Esplora il castello, il centro cittadino e altri luoghi nei dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora Ferlach sulla mappa',
    storyTitle: 'Dalle officine del ferro alla città degli armaioli',
    story: 'Ferlach è citata per la prima volta nel 1246 come Vörelach. La sua identità si è formata attorno alla lavorazione del ferro: nel XV secolo nacquero officine per fili metallici e chiodi, mentre nel XVI si sviluppò l’arte degli armaioli. Il primo sigillo della corporazione risale al 1620. Inizialmente si producevano armi militari; nella seconda metà dell’Ottocento le botteghe si specializzarono nei fucili da caccia. Il Museo degli armaioli e della caccia, nel castello di Ferlach, conserva questa tradizione. Il castello risale al XVI secolo e il museo riaprì nel 1998 dopo l’esposizione regionale della Carinzia. Nel 2010 l’arte armaiola fu riconosciuta come patrimonio culturale immateriale. Città dal 1930, Ferlach sorge ai piedi delle Caravanche, nella valle del Rosental.',
    factLabel: 'Lo sapevi?', fact: 'Il primo sigillo della corporazione degli armaioli di Ferlach risale al 1620.',
    imageAlt: 'Il castello di Ferlach in piazza Sponheimer, sede del Museo degli armaioli e della caccia.'
  },
  nl: {
    locale: 'nl_AT', h1: 'Ferlach',
    title: 'Ferlach – de wapensmedenstad in het Rosental | Europe Explorer',
    description: 'Ontdek Ferlach in Karinthië: de zuidelijkste stad van Oostenrijk, bekend om eeuwenoud wapensmedenvakmanschap en het kasteelmuseum.',
    kicker: 'Een stad gevormd door ijzerbewerking, vakmanschap en de Alpen',
    lead: 'Aan de voet van de Karawanken ligt Ferlach, de zuidelijkste stad van Oostenrijk en een plaats die bekend werd door het vakmanschap van haar wapensmeden. De geschiedenis verbindt eeuwen metaalbewerking, een historisch kasteel en het Rosental.',
    support: 'Ontdek het kasteel, het centrum en andere plekken in de omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek Ferlach op de kaart',
    storyTitle: 'Van ijzersmederijen tot de stad van de wapensmeden',
    story: 'Ferlach werd in 1246 voor het eerst vermeld als Vörelach. Het karakter van de plaats groeide uit de ijzerbewerking: in de 15e eeuw ontstonden draad- en spijkersmederijen, gevolgd door de wapensmederij in de 16e eeuw. Het eerste gildezegel van de Ferlacher wapensmeden dateert uit 1620. Eerst maakten zij vooral militaire wapens; in de tweede helft van de 19e eeuw specialiseerden de werkplaatsen zich steeds meer in jachtgeweren. Het Wapensmeden- en Jachtmuseum in Schloss Ferlach bewaart deze traditie. Het kasteel stamt uit de 16e eeuw en het museum heropende in 1998 na de provinciale tentoonstelling van Karinthië. In 2010 werd het wapensmedenambacht van Ferlach erkend als immaterieel cultureel erfgoed. Ferlach kreeg in 1930 stadsrechten en ligt aan de voet van de Karawanken in het Rosental.',
    factLabel: 'Wist je dat?', fact: 'Het eerste gildezegel van de Ferlacher wapensmeden dateert uit 1620.',
    imageAlt: 'Schloss Ferlach aan het Sponheimer Platz, waar het Wapensmeden- en Jachtmuseum is gevestigd.'
  }
}
function mapUrl(lang) {
  return '/?view=map&country=AT&lat=' + CENTER.lat + '&lon=' + CENTER.lon + '&zoom=' + CENTER.zoom + '&lang=' + lang
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Ferlach</span></nav>'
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
      name: 'Ferlach',
      alternateName: ['Borovlje', 'Vörelach'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Klagenfurt-Land, Carinthia, Austria' },
      address: { '@type': 'PostalAddress', addressLocality: 'Ferlach', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.525544, longitude: 14.299842 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.ferlach.at/system/web/zusatzseite.aspx?detailonr=225035592&menuonr=225032216&sprache=1',
        'https://www.kaernten.at/reiseziele/orte/ferlach/',
        'https://www.jagdmuseum-ferlach.at/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Ferlach', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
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
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer') + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
