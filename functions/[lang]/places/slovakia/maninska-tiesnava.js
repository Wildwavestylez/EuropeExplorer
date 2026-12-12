import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/maninska-tiesnava'
const ID = 'sk-maninska-tiesnava'
const CENTER = { lat: '49.13972', lon: '18.50750', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/PR_Man%C3%ADnska_ties%C5%88ava_%282%29.jpg?width=1600',
  filePage: 'https://commons.wikimedia.org/wiki/File:PR_Man%C3%ADnska_ties%C5%88ava_(2).jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  cs: {
    locale: 'cs_SK', name: 'Manínska tiesňava',
    title: 'Manínska tiesňava – nejužší soutěska Slovenska | Europe Explorer',
    description: 'Objevte Manínskou tiesňavu u Považské Bystrice: úzký vápencový kaňon, vysoké skalní stěny, naučnou stezku a chráněnou přírodu.',
    kicker: 'Vápencová soutěska sevřená mezi dvěma Maníny',
    lead: 'Mezi Veľkým a Malým Manínem se Manínský potok zařízl do vápence a vytvořil úzkou soutěsku s kolmými skalními stěnami a mimořádně pestrou přírodou.',
    support: 'Mapa Europe Exploreru ukáže soutěsku, její přístupovou cestu i okolní krajinu Súľovských vrchů.',
    cta: 'Prozkoumat soutěsku na mapě',
    storyTitle: 'Kaňon, který rozdělil Manínske bradlo',
    factLabel: 'Věděli jste?',
    fact: 'V nejužším místě má soutěska jen asi 3,7 metru; právě tudy vede silnice sevřená skalními stěnami.',
    imageAlt: 'Vápencové skalní stěny národní přírodní rezervace Manínska tiesňava',
    back: 'Zpět na průvodce Slovenskem',
    story: 'Manínska tiesňava leží v Súľovských vrších nedaleko Považské Bystrice. Manínský potok se zde postupně prořezal druhohorními horninami až k odolnému vápencovému podloží a vytvořil epigenetickou soutěsku mezi Veľkým a Malým Manínem. Skalní stěny se zvedají až do výšky přibližně 400 metrů, zatímco nejužší průchod měří jen 3,7 metru. Území bylo roku 1967 vyhlášeno národní přírodní rezervací o rozloze 117,63 hektaru. Jeho vlhké a chladnější mikroklima umožňuje přežívat horským druhům rostlin a živočichů v nezvykle nízké nadmořské výšce; na osluněných skalách se naopak daří teplomilné vápnomilné vegetaci. V korytě potoka vznikaly obrušováním kamenů také oblé skalní prohlubně známé jako obří hrnce. Soutěskou vede naučná stezka a proti proudu lze pokračovat ke Kostolecké tiesňavě s výrazným skalním převisem.'
  },
  de: {
    locale: 'de_SK', name: 'Manínska tiesňava',
    title: 'Manínska tiesňava – Slowakeis enge Kalksteinschlucht | Europe Explorer',
    description: 'Entdecken Sie die Manínska tiesňava bei Považská Bystrica: eine enge Kalksteinschlucht mit hohen Felswänden und geschützter Natur.',
    kicker: 'Eine Schlucht zwischen Veľký und Malý Manín',
    lead: 'Der Bach Manínsky potok hat sich tief in den Kalkstein eingeschnitten und zwischen zwei markanten Gipfeln eine außergewöhnlich enge Schlucht geschaffen.',
    support: 'Die Europe-Explorer-Karte zeigt die Schlucht, ihre Zufahrt und die Landschaft der Súľovské vrchy.',
    cta: 'Schlucht auf der Karte entdecken',
    storyTitle: 'Ein Bach teilt den Manín-Kamm',
    factLabel: 'Schon gewusst?',
    fact: 'An der engsten Stelle ist die Schlucht nur etwa 3,7 Meter breit; dort verläuft eine Straße zwischen den Felswänden.',
    imageAlt: 'Kalksteinwände im nationalen Naturreservat Manínska tiesňava',
    back: 'Zurück zum Slowakei-Reiseführer',
    story: 'Die Manínska tiesňava liegt in den Súľovské vrchy unweit von Považská Bystrica. Der Bach Manínsky potok schnitt sich durch mesozoische Gesteinsschichten bis in den widerstandsfähigen Kalkstein und formte so eine epigenetische Schlucht zwischen Veľký und Malý Manín. Die Felswände erreichen etwa 400 Meter Höhe, während die engste Passage nur 3,7 Meter misst. 1967 wurde das Gebiet mit 117,63 Hektar als nationales Naturreservat ausgewiesen. Das feuchte, kühlere Mikroklima ermöglicht Bergpflanzen und -tieren das Leben in ungewöhnlich geringer Höhe; an sonnigen Felswänden gedeihen dagegen wärmeliebende kalkliebende Arten. Im Bachbett entstanden durch das Wirbeln von Steinen rundliche Auskolkungen, die als Riesentöpfe bekannt sind. Ein Naturlehrpfad führt durch die Schlucht und weiter bachaufwärts zur Kostolecká tiesňava mit ihrem markanten Felsüberhang.'
  },
  en: {
    locale: 'en_SK', name: 'Manínska Gorge',
    title: 'Manínska Gorge – Slovakia’s remarkable limestone passage | Europe Explorer',
    description: 'Explore Manínska Gorge near Považská Bystrica, a narrow limestone canyon with towering cliffs, a nature trail and protected habitats.',
    kicker: 'A limestone gorge between two Manín peaks',
    lead: 'The Manínsky potok stream has cut through the limestone between Veľký and Malý Manín, creating a remarkably narrow passage beneath steep rock walls.',
    support: 'The Europe Explorer map shows the gorge, its access road and the surrounding Súľovské vrchy landscape.',
    cta: 'Explore the gorge on the map',
    storyTitle: 'The stream that split the Manín ridge',
    factLabel: 'Did you know?',
    fact: 'At its narrowest point, the gorge is only about 3.7 metres wide, with a road squeezed between the rock walls.',
    imageAlt: 'Limestone cliffs in the Manínska tiesňava national nature reserve',
    back: 'Back to the Slovakia guide',
    story: 'Manínska Gorge lies in the Súľovské vrchy hills, close to Považská Bystrica. The Manínsky potok stream cut through softer Mesozoic rocks until it reached resistant limestone, carving an epigenetic gorge between Veľký Manín and Malý Manín. Its cliffs rise to around 400 metres, while the narrowest passage measures just 3.7 metres. The area was declared a national nature reserve in 1967, covering 117.63 hectares. Its cool, humid microclimate allows mountain plants and animals to thrive at an unusually low altitude, while sunlit rock faces support warmth-loving limestone flora. Stones swirling in the stream have also worn smooth, rounded hollows into the rock, known as giant’s kettles. A nature trail follows the gorge and continues upstream towards Kostolecká Gorge, known for its striking rock overhang. The narrow road and towering walls make this short valley feel especially enclosed.'
  },
  es: {
    locale: 'es_SK', name: 'Garganta de Manín',
    title: 'Garganta de Manín – un estrecho cañón de Eslovaquia | Europe Explorer',
    description: 'Descubre la garganta de Manín, cerca de Považská Bystrica: un estrecho cañón calizo con altas paredes rocosas y naturaleza protegida.',
    kicker: 'Un desfiladero entre Veľký y Malý Manín',
    lead: 'El arroyo Manínsky potok excavó la roca caliza entre dos cumbres y abrió un paso angosto rodeado de paredes escarpadas.',
    support: 'El mapa de Europe Explorer muestra la garganta, su carretera de acceso y el paisaje de Súľovské vrchy.',
    cta: 'Explorar la garganta en el mapa',
    storyTitle: 'El arroyo que abrió el macizo de Manín',
    factLabel: '¿Sabías que…?',
    fact: 'En su punto más estrecho, la garganta mide apenas unos 3,7 metros y una carretera pasa encajada entre las paredes.',
    imageAlt: 'Paredes de caliza en la reserva natural nacional de Manínska tiesňava',
    back: 'Volver a la guía de Eslovaquia',
    story: 'La garganta de Manín se encuentra en las montañas Súľovské vrchy, cerca de Považská Bystrica. El arroyo Manínsky potok atravesó las rocas mesozoicas más blandas hasta alcanzar una base de caliza resistente y excavó un desfiladero epigénico entre Veľký Manín y Malý Manín. Las paredes rocosas alcanzan unos 400 metros de altura y el paso más estrecho mide solo 3,7 metros. En 1967, el lugar fue declarado reserva natural nacional con una superficie de 117,63 hectáreas. Su microclima húmedo y fresco permite que especies propias de montaña vivan a una altitud inusualmente baja, mientras que las paredes soleadas albergan plantas amantes del calor y de la caliza. El movimiento de piedras en el arroyo ha pulido cavidades redondeadas conocidas como marmitas de gigante. Un sendero educativo atraviesa la garganta y continúa río arriba hacia la garganta de Kostolec, famosa por su gran voladizo rocoso.'
  },
  fr: {
    locale: 'fr_SK', name: 'Gorges de Manín',
    title: 'Gorges de Manín – un passage calcaire spectaculaire en Slovaquie | Europe Explorer',
    description: 'Découvrez les gorges de Manín près de Považská Bystrica, un canyon calcaire étroit aux hautes parois et à la nature protégée.',
    kicker: 'Une gorge entre Veľký et Malý Manín',
    lead: 'Le ruisseau Manínsky potok a creusé le calcaire entre deux sommets et formé un passage étroit dominé par de hautes parois rocheuses.',
    support: 'La carte Europe Explorer situe les gorges, leur route d’accès et le paysage des Súľovské vrchy.',
    cta: 'Explorer les gorges sur la carte',
    storyTitle: 'Le ruisseau qui a ouvert le massif de Manín',
    factLabel: 'Le saviez-vous ?',
    fact: 'Au point le plus étroit, les gorges ne mesurent qu’environ 3,7 mètres et la route se faufile entre les rochers.',
    imageAlt: 'Parois calcaires de la réserve naturelle nationale de Manínska tiesňava',
    back: 'Retour au guide de la Slovaquie',
    story: 'Les gorges de Manín se trouvent dans les Súľovské vrchy, près de Považská Bystrica. Le ruisseau Manínsky potok a traversé les couches rocheuses mésozoïques les plus tendres avant d’atteindre le calcaire résistant, creusant ainsi une gorge épigénétique entre Veľký Manín et Malý Manín. Les falaises s’élèvent jusqu’à environ 400 mètres et le passage le plus étroit ne mesure que 3,7 mètres. Le site a été classé réserve naturelle nationale en 1967, sur 117,63 hectares. Son microclimat humide et frais permet à des espèces montagnardes de vivre à une altitude inhabituellement basse, tandis que les parois ensoleillées abritent une flore thermophile et calcicole. Le mouvement des pierres dans le ruisseau a poli des cavités arrondies appelées marmites de géant. Un sentier pédagogique traverse les gorges et se poursuit vers les gorges de Kostolec, connues pour leur grand surplomb rocheux.'
  },
  it: {
    locale: 'it_SK', name: 'Gola di Manín',
    title: 'Gola di Manín – uno stretto canyon calcareo in Slovacchia | Europe Explorer',
    description: 'Scopri la gola di Manín vicino a Považská Bystrica, uno stretto canyon calcareo con alte pareti rocciose e natura protetta.',
    kicker: 'Una gola tra Veľký e Malý Manín',
    lead: 'Il torrente Manínsky potok ha inciso il calcare tra due cime, creando uno stretto passaggio racchiuso da ripide pareti rocciose.',
    support: 'La mappa di Europe Explorer mostra la gola, la strada di accesso e il paesaggio dei Súľovské vrchy.',
    cta: 'Esplora la gola sulla mappa',
    storyTitle: 'Il torrente che ha diviso il crinale di Manín',
    factLabel: 'Lo sapevi?',
    fact: 'Nel punto più stretto la gola misura appena 3,7 metri e la strada passa tra le pareti rocciose.',
    imageAlt: 'Pareti calcaree nella riserva naturale nazionale di Manínska tiesňava',
    back: 'Torna alla guida della Slovacchia',
    story: 'La gola di Manín si trova nei Súľovské vrchy, non lontano da Považská Bystrica. Il torrente Manínsky potok ha attraversato gli strati rocciosi mesozoici più teneri fino a raggiungere il calcare resistente, scavando una gola epigenetica tra Veľký Manín e Malý Manín. Le pareti rocciose raggiungono circa 400 metri e il passaggio più stretto misura soltanto 3,7 metri. Nel 1967 l’area è stata dichiarata riserva naturale nazionale, con una superficie di 117,63 ettari. Il microclima umido e fresco permette a specie montane di vivere a un’altitudine insolitamente bassa, mentre sulle pareti soleggiate cresce una flora termofila e calcicola. Il movimento dei sassi nel torrente ha levigato cavità arrotondate note come marmitte dei giganti. Un sentiero didattico attraversa la gola e prosegue verso la gola di Kostolec, famosa per il suo grande strapiombo roccioso.'
  },
  nl: {
    locale: 'nl_SK', name: 'Manín-kloof',
    title: 'Manín-kloof – een smalle kalksteenkloof in Slowakije | Europe Explorer',
    description: 'Ontdek de Manín-kloof bij Považská Bystrica: een smalle kalkstenen kloof met hoge rotswanden, een natuurpad en beschermde natuur.',
    kicker: 'Een kloof tussen Veľký en Malý Manín',
    lead: 'De beek Manínsky potok sneed zich door de kalksteen tussen twee bergtoppen en vormde een smalle doorgang onder steile rotswanden.',
    support: 'De Europe Explorer-kaart toont de kloof, de toegangsweg en het landschap van de Súľovské vrchy.',
    cta: 'Ontdek de kloof op de kaart',
    storyTitle: 'De beek die de Manín-rug doorsneed',
    factLabel: 'Wist je dat?',
    fact: 'Op het smalste punt is de kloof slechts ongeveer 3,7 meter breed; de weg loopt er tussen de rotswanden door.',
    imageAlt: 'Kalkstenen rotswanden in het nationale natuurreservaat Manínska tiesňava',
    back: 'Terug naar de Slowakijegids',
    story: 'De Manín-kloof ligt in de Súľovské vrchy, vlak bij Považská Bystrica. De beek Manínsky potok sneed door zachtere gesteentelagen uit het Mesozoïcum tot hij het harde kalksteen bereikte. Zo ontstond een epigenetische kloof tussen Veľký Manín en Malý Manín. De rotswanden reiken tot ongeveer 400 meter hoog; op het smalste punt is de doorgang slechts 3,7 meter breed. In 1967 werd het gebied uitgeroepen tot nationaal natuurreservaat van 117,63 hectare. Het vochtige, koelere microklimaat biedt bergplanten en -dieren op ongewoon lage hoogte een leefgebied, terwijl zonnige rotshellingen warmteminnende kalkplanten herbergen. Rondwervelende stenen hebben in de beekbedding gladde, ronde kommen uitgesleten, ook wel reuzenketels genoemd. Een natuurleerpad voert door de kloof en loopt stroomopwaarts verder naar de Kostolecká-kloof, bekend om zijn indrukwekkende rotsachtige overhang.'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404 })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Manínska tiesňava', alternateName: ['Manín Gorge', 'Manínská tiesňava', 'Manínska úžina', 'Manin Gorge'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.13972, longitude: 18.5075 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="960" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
