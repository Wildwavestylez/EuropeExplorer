import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/brno'
const CENTER = { lat: '49.1947', lon: '16.6059', zoom: '15' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Brno_Spilberk_vyhled_Petrov.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Brno_Spilberk_vyhled_Petrov.jpg',
  author: 'JiriMatejicek',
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
    title: 'Brno – památky, historie a zajímavá místa | Europe Explorer',
    description: 'Poznejte Brno: historické centrum, katedrálu na Petrově, hrad Špilberk i příběh města, které odolalo švédskému obléhání.',
    kicker: 'Moravská metropole s příběhem, který změnil její dějiny',
    lead: 'Brno spojuje středověké uličky, výraznou siluetu Petrova a Špilberku i živou současnost. Poznejte město, které si své místo v moravských dějinách uhájilo i během dlouhého obléhání.',
    support: 'Další zajímavosti z Brna i jeho okolí najdete na mapě Europe Exploreru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Město, které se nevzdalo',
    story: 'Brno se v písemných pramenech objevuje už roku 1091, ale podobu významného města získalo ve 13. století. Král Václav I. mu roku 1243 udělil městská práva a jeho postavení na Moravě dál rostlo: od roku 1349 zde sídlila moravská markrabata. Siluetu historického centra dodnes určují dvě návrší – Petrov s katedrálou sv. Petra a Pavla a Špilberk, původně královský hrad, později obávaná pevnost a věznice. Zásadní kapitolu napsalo Brno za třicetileté války. Roku 1645 odolalo dlouhému švédskému obléhání a obrana vedená Jeanem-Louisem Raduitem de Souches posílila jeho význam natolik, že se stalo správním centrem Moravy. Příběh města tak není jen o památkách: je také o sebevědomí, které se zrodilo v okamžiku zkoušky.',
    factLabel: 'Věděli jste?',
    fact: 'Na památku obrany města se na Petrově tradičně odbíjí poledne už v 11 hodin – připomíná to legendu o švédském obléhání roku 1645.',
    imageAlt: 'Pohled z věže hradu Špilberk na katedrálu svatého Petra a Pavla na Petrově v Brně',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Brünn – Sehenswürdigkeiten, Geschichte und Altstadt | Europe Explorer',
    description: 'Entdecken Sie Brünn: die Altstadt, den Dom auf dem Petrov, die Burg Špilberk und die Geschichte der Stadt, die der schwedischen Belagerung widerstand.',
    kicker: 'Mährische Metropole mit einer Geschichte voller Wendungen',
    lead: 'Brünn verbindet mittelalterliche Gassen, die markante Silhouette von Petrov und Špilberk mit einem lebendigen Stadtleben. Lernen Sie die Stadt kennen, die ihren Platz in der mährischen Geschichte auch während einer langen Belagerung behauptete.',
    support: 'Weitere Sehenswürdigkeiten in Brünn und Umgebung finden Sie auf der Europe-Explorer-Karte.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Stadt, die nicht kapitulierte',
    story: 'Brünn wird bereits 1091 schriftlich erwähnt, entwickelte sich aber im 13. Jahrhundert zu einer bedeutenden Stadt. König Wenzel I. verlieh ihm 1243 die Stadtrechte; ab 1349 residierten hier die mährischen Markgrafen. Zwei Hügel prägen bis heute die Altstadt: Petrov mit der Kathedrale St. Peter und Paul sowie der Špilberk, zunächst eine königliche Burg, später Festung und Gefängnis. Ein entscheidendes Kapitel schrieb Brünn im Dreißigjährigen Krieg. 1645 widerstand die Stadt einer langen schwedischen Belagerung. Die Verteidigung unter Jean-Louis Raduit de Souches stärkte ihre Stellung so sehr, dass Brünn zum Verwaltungszentrum Mährens wurde. Die Geschichte der Stadt handelt deshalb nicht nur von Bauwerken, sondern auch von einem Selbstbewusstsein, das in einer Zeit großer Gefahr entstand.',
    factLabel: 'Schon gewusst?',
    fact: 'Zur Erinnerung an die Verteidigung von 1645 läuten die Glocken auf dem Petrov traditionell schon um elf Uhr mittags.',
    imageAlt: 'Blick vom Turm der Burg Špilberk auf die Kathedrale St. Peter und Paul auf dem Petrov in Brünn',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Brno – things to see, history and historic centre | Europe Explorer',
    description: 'Explore Brno: its historic centre, Petrov Cathedral, Špilberk Castle and the story of the city that resisted a Swedish siege.',
    kicker: 'Moravia’s capital, shaped by a remarkable story',
    lead: 'Brno brings together medieval streets, the striking skyline of Petrov and Špilberk, and a lively modern city. Discover the place that defended its role in Moravian history through a long siege.',
    support: 'Discover more places in Brno and its surroundings on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'The city that refused to surrender',
    story: 'Brno appears in written records as early as 1091, but grew into a major town during the thirteenth century. King Wenceslas I granted it town privileges in 1243; from 1349, the Moravian margraves made it their seat. Two hills still define the historic skyline: Petrov, crowned by the Cathedral of St Peter and Paul, and Špilberk, first a royal castle, later a fortress and prison. Brno’s defining moment came during the Thirty Years’ War. In 1645, the city withstood a prolonged Swedish siege. The defence led by Jean-Louis Raduit de Souches strengthened Brno’s position so decisively that it became Moravia’s administrative centre. Its story is about more than monuments: it is also about the confidence a city gained when it held its ground in a moment of crisis.',
    factLabel: 'Did you know?',
    fact: 'To commemorate the city’s defence in 1645, the bells at Petrov traditionally strike noon at eleven o’clock.',
    imageAlt: 'View from Špilberk Castle tower towards the Cathedral of St Peter and Paul on Petrov in Brno',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Brno – qué ver, historia y centro histórico | Europe Explorer',
    description: 'Descubre Brno: su centro histórico, la catedral de Petrov, el castillo de Špilberk y la historia de la ciudad que resistió un asedio sueco.',
    kicker: 'La capital de Moravia y una historia que dejó huella',
    lead: 'Brno reúne calles medievales, la silueta de Petrov y Špilberk y una vida urbana llena de energía. Descubre la ciudad que defendió su lugar en la historia de Moravia durante un largo asedio.',
    support: 'Descubre más lugares de Brno y sus alrededores en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'La ciudad que no se rindió',
    story: 'Brno aparece en las fuentes escritas ya en 1091, aunque se convirtió en una ciudad importante durante el siglo XIII. El rey Wenceslao I le concedió derechos urbanos en 1243 y, desde 1349, fue residencia de los margraves de Moravia. Dos colinas definen el perfil del centro histórico: Petrov, con la catedral de San Pedro y San Pablo, y Špilberk, primero castillo real y después fortaleza y prisión. Brno vivió un momento decisivo durante la guerra de los Treinta Años. En 1645 resistió un largo asedio sueco. La defensa dirigida por Jean-Louis Raduit de Souches reforzó tanto su posición que la ciudad se convirtió en centro administrativo de Moravia. Su historia no habla solo de monumentos, sino también de la confianza que nació al superar una prueba extraordinaria.',
    factLabel: '¿Sabías que…?',
    fact: 'En recuerdo de la defensa de 1645, las campanas de Petrov anuncian tradicionalmente el mediodía a las once.',
    imageAlt: 'Vista desde la torre del castillo de Špilberk hacia la catedral de San Pedro y San Pablo en Petrov, Brno',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Brno – visites, histoire et centre historique | Europe Explorer',
    description: 'Découvrez Brno : son centre historique, la cathédrale de Petrov, le château du Špilberk et l’histoire de la ville qui résista au siège suédois.',
    kicker: 'La métropole morave au destin remarquable',
    lead: 'Brno associe ruelles médiévales, silhouette emblématique de Petrov et du Špilberk et vie urbaine animée. Découvrez la ville qui a défendu sa place dans l’histoire de la Moravie pendant un long siège.',
    support: 'Découvrez d’autres lieux de Brno et de ses environs sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'La ville qui n’a pas capitulé',
    story: 'Brno apparaît dans les sources dès 1091, mais devient une ville importante au XIIIe siècle. Le roi Venceslas Ier lui accorde les privilèges urbains en 1243 ; à partir de 1349, les margraves de Moravie y résident. Deux collines dessinent encore le profil du centre historique : Petrov et sa cathédrale Saint-Pierre-et-Saint-Paul, ainsi que le Špilberk, d’abord château royal, puis forteresse et prison. Brno connaît un moment décisif pendant la guerre de Trente Ans. En 1645, la ville résiste à un long siège suédois. La défense menée par Jean-Louis Raduit de Souches renforce tellement son importance que Brno devient le centre administratif de la Moravie. Son histoire ne se résume donc pas à ses monuments : elle raconte aussi la confiance acquise en traversant une épreuve majeure.',
    factLabel: 'Le saviez-vous ?',
    fact: 'En mémoire de la défense de 1645, les cloches de Petrov sonnent traditionnellement midi à onze heures.',
    imageAlt: 'Vue depuis la tour du château du Špilberk vers la cathédrale Saint-Pierre-et-Saint-Paul de Petrov à Brno',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Brno – cosa vedere, storia e centro storico | Europe Explorer',
    description: 'Scopri Brno: il centro storico, la cattedrale di Petrov, il castello dello Špilberk e la storia della città che resistette all’assedio svedese.',
    kicker: 'La capitale della Moravia e una storia fuori dal comune',
    lead: 'Brno unisce vicoli medievali, il profilo inconfondibile di Petrov e Špilberk e una vivace vita contemporanea. Scopri la città che difese il proprio ruolo nella storia morava durante un lungo assedio.',
    support: 'Scopri altri luoghi di Brno e dei suoi dintorni sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'La città che non si arrese',
    story: 'Brno compare nelle fonti scritte già nel 1091, ma diventa una città importante nel XIII secolo. Nel 1243 il re Venceslao I le concede i diritti urbani; dal 1349 vi risiedono i margravi moravi. Due colline definiscono ancora il profilo del centro storico: Petrov, con la cattedrale dei Santi Pietro e Paolo, e Špilberk, nato come castello reale e poi trasformato in fortezza e prigione. Brno vive un momento decisivo durante la guerra dei Trent’anni. Nel 1645 resiste a un lungo assedio svedese. La difesa guidata da Jean-Louis Raduit de Souches rafforza tanto il prestigio della città da farne il centro amministrativo della Moravia. La sua storia non parla soltanto di monumenti, ma anche della fiducia conquistata superando una prova difficile.',
    factLabel: 'Lo sapevi?',
    fact: 'In ricordo della difesa del 1645, le campane di Petrov annunciano tradizionalmente mezzogiorno alle undici.',
    imageAlt: 'Veduta dalla torre del castello dello Špilberk verso la cattedrale dei Santi Pietro e Paolo a Petrov, Brno',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Brno – bezienswaardigheden, geschiedenis en binnenstad | Europe Explorer',
    description: 'Ontdek Brno: de historische binnenstad, de kathedraal op Petrov, kasteel Špilberk en het verhaal van de stad die een Zweeds beleg weerstond.',
    kicker: 'De Moravische hoofdstad met een opmerkelijk verleden',
    lead: 'Brno combineert middeleeuwse straatjes, de markante skyline van Petrov en Špilberk en een levendige moderne stad. Ontdek de plaats die haar positie in de Moravische geschiedenis tijdens een lang beleg verdedigde.',
    support: 'Ontdek meer plekken in Brno en omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'De stad die niet capituleerde',
    story: 'Brno wordt al in 1091 in geschreven bronnen genoemd, maar groeide in de dertiende eeuw uit tot een belangrijke stad. Koning Wenceslas I verleende in 1243 stadsrechten; vanaf 1349 verbleven de Moravische markgraven hier. Twee heuvels bepalen de skyline: Petrov met de kathedraal van Sint-Petrus en Sint-Paulus, en Špilberk, eerst een koninklijk kasteel en later vesting en gevangenis. Een beslissend hoofdstuk speelde zich af tijdens de Dertigjarige Oorlog. In 1645 doorstond Brno een langdurig Zweeds beleg. De verdediging onder Jean-Louis Raduit de Souches versterkte de positie van de stad zo sterk dat Brno het bestuurlijke centrum van Moravië werd. Het verhaal gaat niet alleen over monumenten, maar ook over het zelfvertrouwen dat ontstond toen de stad standhield in een zware crisis.',
    factLabel: 'Wist je dat?',
    fact: 'Ter herinnering aan de verdediging van 1645 slaan de klokken op Petrov traditioneel al om elf uur het middaguur.',
    imageAlt: 'Uitzicht vanaf de toren van kasteel Špilberk op de kathedraal van Sint-Petrus en Sint-Paulus op Petrov in Brno',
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
  return '<nav class="breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Brno</span></nav>'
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
      '@type': 'City',
      name: 'Brno',
      alternateName: ['Brünn', 'Brno'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.1947, longitude: 16.6059 },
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
        { '@type': 'ListItem', position: 3, name: 'Brno', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-brno')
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
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(340px,.92fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{min-width:0}.kicker{margin:0 0 17px;color:#e5a45f;font:11px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:700 clamp(46px,6vw,78px)/1.04 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{max-width:720px;color:#c3cdd3;font-size:clamp(16px,1.55vw,19px);line-height:1.75;margin:0}.map-support{max-width:650px;color:#aab8c2;font-size:14px;line-height:1.7;margin:17px 0 0}.hero-action{margin-top:22px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:4px;min-width:220px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}',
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
    '<section class="hero"><div class="hero-inner"><nav class="breadcrumb" aria-label="Breadcrumb">' + breadcrumbHtml(lang).replace('<nav class="breadcrumb" aria-label="Breadcrumb">', '').replace('</nav>', '') + '</nav><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Brno</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3264" height="2448" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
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
