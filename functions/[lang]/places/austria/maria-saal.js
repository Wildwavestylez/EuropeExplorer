import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/maria-saal'
const DESTINATION_ID = 'at-maria-saal'
const CENTER = { lat: '46.681147', lon: '14.346264', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/%22Ein_bekanntes_Pilgerziel_und_ein_historisches_Wahrzeichen_der_Region%22._01.jpg/1280px-%22Ein_bekanntes_Pilgerziel_und_ein_historisches_Wahrzeichen_der_Region%22._01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:%22Ein_bekanntes_Pilgerziel_und_ein_historisches_Wahrzeichen_der_Region%22._01.jpg',
  author: 'Holger Uwe Schmitt',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 970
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
    locale: 'cs_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – poutní areál a pozdně gotický chrám | Europe Explorer',
    description: 'Objevte Maria Saal v Korutanech: raně středověké poutní místo, opevněný pozdně gotický kostel, hrob biskupa Modesta a zvon Maria Saalerin.',
    kicker: 'Poutní místo, kde se začaly psát křesťanské dějiny Korutan',
    lead: 'Nad rovinou Zollfeld se zvedá opevněný areál s mohutnými věžemi, pozdně gotickým kostelem a stopami dávné christianizace Korutan. Maria Saal spojuje živou poutní tradici s výjimečným souborem sakrálního umění.',
    support: 'Prozkoumejte poutní areál, jeho historické stavby i okolní krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Maria Saal na mapě',
    storyTitle: 'Od kostela biskupa Modesta k opevněnému poutnímu areálu',
    story: "Příběh poutního místa Maria Saal sahá do 8. století, kdy zde podle tradice biskup Modestus kolem roku 767 vysvětil mariánský kostel a položil základy christianizace Karantánie. Modestus, označovaný za apoštola Korutan, byl v kostele pohřben a jeho hrob je dodnes součástí areálu. Propstei je písemně doložena roku 1116. Dnešní kostel získal pozdně gotickou podobu v letech 1430–1459 a spolu s okolními budovami vytvořil opevněný církevní komplex. Po požáru roku 1669 následovala obnova, při níž vznikla i dnešní podoba interiéru. Severní věž nese zvon Maria Saalerin, odlitý roku 1687 a vysvěcený o rok později; patří k největším kostelním zvonům Korutan. V areálu se setkávají římské kamenné reliéfy, gotické malby a řezby, barokní hlavní oltář i současná křížová cesta z roku 2018.",
    factLabel: 'Věděli jste?',
    fact: 'Zvon Maria Saalerin v severní věži byl odlit roku 1687 a vysvěcen roku 1688.',
    imageAlt: 'Pohled do opevněného areálu poutního kostela Maria Saal s věžemi a historickými budovami.'
  },
  de: {
    locale: 'de_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – Wallfahrtskirche und spätgotische Kirchenburg | Europe Explorer',
    description: 'Entdecken Sie Maria Saal in Kärnten: einen Wallfahrtsort seit dem 8. Jahrhundert, die spätgotische Wehrkirche, das Grab des Modestus und die Glocke Maria Saalerin.',
    kicker: 'Ein Wallfahrtsort an den Wurzeln Kärntens',
    lead: 'Über dem Zollfeld erhebt sich eine befestigte Anlage mit mächtigen Türmen, spätgotischer Kirche und Spuren der frühen Christianisierung Kärntens. Maria Saal verbindet lebendige Wallfahrt mit bedeutender sakraler Kunst.',
    support: 'Entdecken Sie die Wallfahrtskirche, ihre historischen Bauten und die umliegende Landschaft auf der Europe-Explorer-Karte.',
    cta: 'Maria Saal auf der Karte entdecken',
    storyTitle: 'Von Modestus’ Marienkirche zur befestigten Wallfahrtsanlage',
    story: "Maria Saal ist seit dem 8. Jahrhundert ein Wallfahrtsort. Der Überlieferung nach weihte Bischof Modestus um 767 hier eine Marienkirche und förderte die Christianisierung Karantaniens. Als Apostel Kärntens verehrt, wurde er in der Kirche bestattet; sein Grab gehört bis heute zum Ensemble. Eine Propstei ist 1116 erstmals belegt. Zwischen 1430 und 1459 erhielt die Kirche ihre spätgotische Gestalt und wurde mit den umliegenden Gebäuden befestigt. Nach dem Brand von 1669 entstand ihr heutiges Erscheinungsbild. Im Nordturm hängt die 1687 gegossene und 1688 geweihte Maria Saalerin, eine der größten Kirchenglocken Kärntens. Römische Steinreliefs, gotische Malereien und Schnitzwerke, ein barocker Hochaltar und ein Kreuzweg von 2018 verbinden hier Jahrhunderte sakraler Kunst.",
    factLabel: 'Schon gewusst?',
    fact: 'Die Maria Saalerin im Nordturm wurde 1687 gegossen und 1688 geweiht.',
    imageAlt: 'Blick in die befestigte Wallfahrtsanlage von Maria Saal mit Kirche, Türmen und historischen Gebäuden.'
  },
  en: {
    locale: 'en_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – a fortified Gothic pilgrimage church | Europe Explorer',
    description: 'Discover Maria Saal in Carinthia: an eighth-century pilgrimage site, a fortified Late Gothic church, the tomb of Bishop Modestus and the Maria Saalerin bell.',
    kicker: 'A pilgrimage site at the roots of Carinthian Christianity',
    lead: 'Above the Zollfeld plain stands a fortified ensemble of towers, a Late Gothic church and traces of Carinthia’s early Christian history. Maria Saal brings a living pilgrimage tradition together with an exceptional collection of sacred art.',
    support: 'Explore the pilgrimage complex, its historic buildings and the surrounding landscape on the Europe Explorer map.',
    cta: 'Explore Maria Saal on the map',
    storyTitle: 'From Modestus’ Marian church to a fortified pilgrimage complex',
    story: "Maria Saal has been a pilgrimage site since the eighth century. Tradition says Bishop Modestus consecrated a Marian church here around 767, and helped Christianise Carantania. Revered as the Apostle of Carinthia, he was buried in the church; his tomb remains part of the complex. A provost’s residence is first documented in 1116. Between 1430 and 1459, the church took on its Late Gothic character and was fortified with the collegiate buildings. After the fire of 1669, restoration gave it its present appearance. The north tower holds the Maria Saalerin, cast in 1687 and consecrated a year later, one of Carinthia’s largest church bells. Roman reliefs, Gothic paintings and carved altars, a Baroque high altar and a Stations of the Cross from 2018 bring centuries of sacred art together.",
    factLabel: 'Did you know?',
    fact: 'The Maria Saalerin bell in the north tower was cast in 1687 and consecrated in 1688.',
    imageAlt: 'View into the fortified pilgrimage complex of Maria Saal, with its church towers and historic buildings.'
  },
  es: {
    locale: 'es_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – santuario y templo gótico fortificado | Europe Explorer',
    description: 'Descubre Maria Saal en Carintia: un santuario del siglo VIII, una iglesia gótica fortificada, la tumba del obispo Modesto y la campana Maria Saalerin.',
    kicker: 'Un santuario en los orígenes cristianos de Carintia',
    lead: 'Sobre la llanura de Zollfeld se alza un conjunto fortificado de torres, una iglesia gótica tardía y huellas de la primera cristianización de Carintia. Maria Saal une una tradición de peregrinación viva con un notable patrimonio de arte sacro.',
    support: 'Explora el santuario, sus edificios históricos y el paisaje circundante en el mapa de Europe Explorer.',
    cta: 'Explorar Maria Saal en el mapa',
    storyTitle: 'De la iglesia de Modesto al santuario fortificado',
    story: "Maria Saal es lugar de peregrinación desde el siglo VIII. Según la tradición, el obispo Modesto consagró aquí hacia 767 una iglesia dedicada a María y favoreció la cristianización de Carantania. Venerado como apóstol de Carintia, fue enterrado en el templo y su sepultura sigue en el conjunto. La provostía aparece documentada en 1116. Entre 1430 y 1459, la iglesia adquirió su carácter gótico tardío y fue fortificada con los edificios colegiales. Tras el incendio de 1669, la restauración definió su aspecto actual. En la torre norte se encuentra la Maria Saalerin, fundida en 1687 y consagrada un año después, una de las mayores campanas de Carintia. Relieves romanos, pinturas y tallas góticas, un altar mayor barroco y un vía crucis contemporáneo de 2018 reúnen aquí siglos de arte sacro.",
    factLabel: '¿Sabías que…?',
    fact: 'La campana Maria Saalerin de la torre norte se fundió en 1687 y fue consagrada en 1688.',
    imageAlt: 'Vista del recinto fortificado de peregrinación de Maria Saal, con sus torres y edificios históricos.'
  },
  fr: {
    locale: 'fr_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – sanctuaire et église fortifiée de style gothique tardif | Europe Explorer',
    description: 'Découvrez Maria Saal en Carinthie : un sanctuaire du VIIIe siècle, une église gothique fortifiée, le tombeau de Modestus et la cloche Maria Saalerin.',
    kicker: 'Un sanctuaire aux origines du christianisme carinthien',
    lead: 'Au-dessus de la plaine du Zollfeld se dresse un ensemble fortifié de tours et d’une église gothique tardive, témoin des débuts du christianisme en Carinthie. Maria Saal associe une tradition de pèlerinage vivante à un remarquable patrimoine d’art sacré.',
    support: 'Explorez le sanctuaire, ses bâtiments historiques et le paysage alentour sur la carte Europe Explorer.',
    cta: 'Explorer Maria Saal sur la carte',
    storyTitle: 'De l’église de Modestus au sanctuaire fortifié',
    story: "Maria Saal est un lieu de pèlerinage depuis le VIIIe siècle. Selon la tradition, l’évêque Modestus consacra ici vers 767 une église mariale et participa à christianiser la Carantanie. Vénéré comme apôtre de Carinthie, il fut inhumé dans l’église et son tombeau fait partie de l’ensemble. Une prévôté est attestée dès 1116. Entre 1430 et 1459, l’église prit son caractère gothique tardif et fut fortifiée avec les bâtiments collégiaux. Après l’incendie de 1669, sa restauration lui donna son apparence. La tour nord abrite la Maria Saalerin, cloche fondue en 1687 et consacrée l’année suivante, l’une des plus grandes de Carinthie. Reliefs romains, peintures et sculptures gothiques, maître-autel baroque et chemin de croix contemporain de 2018 réunissent ici plusieurs siècles d’art sacré.",
    factLabel: 'Le saviez-vous ?',
    fact: 'La cloche Maria Saalerin de la tour nord fut fondue en 1687 et consacrée en 1688.',
    imageAlt: 'Vue sur l’ensemble fortifié de pèlerinage de Maria Saal, ses tours et ses bâtiments historiques.'
  },
  it: {
    locale: 'it_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – santuario e chiesa fortificata tardogotica | Europe Explorer',
    description: 'Scopri Maria Saal in Carinzia: un santuario dell’VIII secolo, una chiesa fortificata tardogotica, la tomba del vescovo Modesto e la campana Maria Saalerin.',
    kicker: 'Un santuario alle origini del cristianesimo carinziano',
    lead: 'Sopra la pianura dello Zollfeld sorge un complesso fortificato con torri imponenti, una chiesa tardogotica e tracce della prima cristianizzazione della Carinzia. Maria Saal unisce una viva tradizione di pellegrinaggio a un notevole patrimonio di arte sacra.',
    support: 'Esplora il santuario, gli edifici storici e il paesaggio circostante sulla mappa di Europe Explorer.',
    cta: 'Esplora Maria Saal sulla mappa',
    storyTitle: 'Dalla chiesa di Modesto al santuario fortificato',
    story: "Maria Saal è meta di pellegrinaggio dall’VIII secolo. Secondo la tradizione, intorno al 767 il vescovo Modesto consacrò qui una chiesa dedicata a Maria e contribuì alla cristianizzazione della Carantania. Venerato come apostolo della Carinzia, fu sepolto nella chiesa e la sua tomba fa ancora parte del complesso. Una prepositura è documentata dal 1116. Tra il 1430 e il 1459 la chiesa assunse il carattere tardogotico e venne fortificata con gli edifici canonicali. Dopo l’incendio del 1669, il restauro le diede l’aspetto odierno. Nella torre nord si trova la Maria Saalerin, fusa nel 1687 e consacrata l’anno successivo, tra le maggiori campane della Carinzia. Rilievi romani, pitture e sculture gotiche, un altare maggiore barocco e una Via Crucis del 2018 riuniscono qui secoli di arte sacra.",
    factLabel: 'Lo sapevi?',
    fact: 'La campana Maria Saalerin della torre nord fu fusa nel 1687 e consacrata nel 1688.',
    imageAlt: 'Veduta del complesso fortificato di pellegrinaggio di Maria Saal, con torri ed edifici storici.'
  },
  nl: {
    locale: 'nl_AT',
    h1: 'Maria Saal',
    title: 'Maria Saal – bedevaartsoord en laatgotische vestingkerk | Europe Explorer',
    description: 'Ontdek Maria Saal in Karinthië: een bedevaartsoord uit de achtste eeuw, een laatgotische vestingkerk, het graf van bisschop Modestus en de klok Maria Saalerin.',
    kicker: 'Een bedevaartsoord aan de oorsprong van het christendom in Karinthië',
    lead: 'Boven de Zollfeldvlakte ligt een versterkt complex met machtige torens, een laatgotische kerk en sporen van de vroege kerstening van Karinthië. Maria Saal verbindt een levende bedevaartstraditie met bijzonder religieus erfgoed.',
    support: 'Ontdek het bedevaartsoord, de historische gebouwen en het omliggende landschap op de kaart van Europe Explorer.',
    cta: 'Ontdek Maria Saal op de kaart',
    storyTitle: 'Van de Mariakerk van Modestus tot een versterkt bedevaartsoord',
    story: "Maria Saal is al sinds de achtste eeuw een bedevaartsoord. Volgens de overlevering wijdde bisschop Modestus hier rond 767 een aan Maria gewijde kerk en bevorderde hij de kerstening van Karantanië. Modestus, vereerd als apostel van Karinthië, werd in de kerk begraven; zijn graf maakt nog deel uit van het complex. Een proosdij wordt vermeld in 1116. Tussen 1430 en 1459 kreeg de kerk haar laatgotische vorm en werd zij met de kapittelgebouwen versterkt. Na de brand van 1669 gaf de restauratie haar het huidige aanzien. In de noordtoren hangt de Maria Saalerin, gegoten in 1687 en gewijd een jaar later, een van de grootste kerkklokken van Karinthië. Romeinse reliëfs, gotische schilderingen en houtsnijwerken, een barok hoogaltaar en een kruisweg uit 2018 brengen hier eeuwen religieuze kunst samen.",
    factLabel: 'Wist je dat?',
    fact: 'De Maria Saalerin in de noordtoren werd in 1687 gegoten en in 1688 gewijd.',
    imageAlt: 'Uitzicht op het versterkte bedevaartcomplex van Maria Saal met kerktorens en historische gebouwen.'
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Maria Saal</span></nav>'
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
      '@type': 'Church',
      name: 'Propstei- und Wallfahrtskirche Mariae Himmelfahrt',
      alternateName: ['Dom zu Maria Saal', 'Maria Saaler Dom', 'Church of the Assumption of Mary, Maria Saal'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Maria Saal, Klagenfurt-Land, Carinthia, Austria' },
      address: { '@type': 'PostalAddress', addressLocality: 'Maria Saal', addressRegion: 'Carinthia', addressCountry: 'AT' },
      geo: { '@type': 'GeoCoordinates', latitude: 46.681147, longitude: 14.346264 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://maria-saal.gv.at/buergerservice/kunst-kultur',
        'https://www.kaernten.at/reiseziele/orte/maria-saal/',
        'https://www.kath-kirche-kaernten.at/pfarren/pfarre/C3060',
        'https://www.bda.gv.at/dam/jcr:86e95d36-2065-40f8-8fbb-04e718f88334/Maria_Saal_Wallfahrtskirche_Denkmalanlage.pdf',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.h1, item: canonical }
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
