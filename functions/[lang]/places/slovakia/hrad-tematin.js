import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-tematin'
const SLUG = '/places/slovakia/hrad-tematin'
const CENTER = { lat: '48.67722', lon: '17.92944', zoom: '16' }
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Castle_Temat%C3%ADn_%288673%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File%3ACastle_Temat%C3%ADn_%288673%29.jpg",
  "author": "Tibor Kádek (Kandy Talbot)",
  "license": "CC BY 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by/2.5/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Hrad Tematín – středověká strážní pevnost nad Povážím | Europe Explorer",
    "description": "Poznejte hrad Tematín, středověkou pevnost v Považském Inovci s výhledy do údolí Váhu a historií sahající do 13. století.",
    "kicker": "Strážní hrad nad údolím Váhu",
    "lead": "Na odlehlém hřebeni Považského Inovce se nad lesy zvedají zdi středověké pevnosti, která kdysi hlídala západní hranici Uherského království.",
    "storyTitle": "Signalizační pevnost nad Povážím",
    "factLabel": "Věděli jste?",
    "fact": "Tematín měl vizuální spojení s hrady Beckov a Čachtice a sloužil jako důležitý signalizační bod.",
    "imageAlt": "Kamenný gotický portál v areálu zříceniny hradu Tematín v pohoří Považský Inovec",
    "back": "Zpět na Slovensko",
    "name": "Hrad Tematín",
    "support": "Mapa Europe Exploreru ukáže polohu hradu; k ruině vedou značené turistické trasy z Bezovce, Hrádku a Lúky.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Hrad Tematín stojí na vápencovo-dolomitickém hřebeni jihozápadního Považského Inovce nad údolím Váhu. Vznikl kolem poloviny 13. století; první písemná zmínka pochází z roku 1270. Střežil západní hranici Uherského království a spolu s Beckovem a Čachticemi tvořil síť hradů ve vzájemném vizuálním kontaktu. Nejstarší jádro tvořila hranolová věž a palác; později přibylo opevněné předhradí s baštami a příkopem vytesaným do skály. Hrad patřil Matúši Čákovi, Ujlakiům, Thurzům a Berčéniům. Po porážce Rákócziho povstání jej císařská vojska roku 1710 dobyla a zpustošila. Zřícenina zarůstala lesem. Občanské sdružení založené roku 2007 se pustilo do záchrany a v roce 2008 začalo s intenzivním čištěním areálu. Dnes je hrad přístupný po značených turistických trasách; vstup je na vlastní nebezpečí."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Tematín – mittelalterliche Grenzburg im Považský Inovec | Europe Explorer",
    "description": "Entdecken Sie Burg Tematín, eine mittelalterliche Grenzburg im Považský Inovec mit Blick ins Waagtal.",
    "kicker": "Eine Grenzburg über dem Waagtal",
    "lead": "Auf einem abgelegenen Bergrücken des Považský Inovec ragen die Mauern einer mittelalterlichen Burg über den Wäldern auf.",
    "storyTitle": "Ein Signalposten über dem Waagtal",
    "factLabel": "Schon gewusst?",
    "fact": "Tematín stand in Sichtverbindung mit den Burgen Beckov und Čachtice und diente als wichtiger Signalposten.",
    "imageAlt": "Steinernes gotisches Tor innerhalb der Ruine Burg Tematín im Považský Inovec",
    "back": "Zurück in die Slowakei",
    "name": "Burg Tematín",
    "support": "Die Europe-Explorer-Karte zeigt die Lage; markierte Wanderwege führen von Bezovec, Hrádok und Lúka zur Ruine.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Burg Tematín liegt auf einem Kalk-Dolomit-Kamm im Považský Inovec über dem Waagtal. Sie entstand wohl um die Mitte des 13. Jahrhunderts; erstmals erwähnt wurde sie 1270. Als Grenzburg bewachte sie den Westen des Königreichs Ungarn und hielt Sichtkontakt mit Beckov und Čachtice. Der Kern bestand aus einem quadratischen Turm und einem Palas; später kamen Bastionen und ein Felsgraben hinzu. Zu den Besitzern zählten Matthäus Csák, die Familien Ujlaky und Thurzo sowie die Berchényi. Nach der Niederlage des Rákóczi-Aufstands eroberten kaiserliche Truppen die Burg 1710. Danach überwucherte der Wald die Ruine. Ein 2007 gegründeter Bürgerverein begann 2008 mit der Rettung und Freilegung der Anlage. Heute ist sie über markierte Wanderwege erreichbar; der Zutritt erfolgt auf eigene Gefahr."
  },
  "en": {
    "locale": "en_GB",
    "title": "Tematín Castle – a medieval frontier stronghold in Slovakia | Europe Explorer",
    "description": "Discover Tematín Castle in the Považský Inovec Mountains, a medieval frontier fortress above the Váh valley.",
    "kicker": "A frontier castle above the Váh valley",
    "lead": "On a remote ridge in the Považský Inovec Mountains, the stone remains of a medieval fortress rise above the surrounding woodland.",
    "storyTitle": "A signalling fortress above the Váh",
    "factLabel": "Did you know?",
    "fact": "Tematín kept visual contact with Beckov and Čachtice castles and served as an important signalling point.",
    "imageAlt": "Medieval stone Gothic gateway within the ruins of Tematín Castle in the Považský Inovec Mountains",
    "back": "Back to Slovakia",
    "name": "Tematín Castle",
    "support": "The Europe Explorer map shows the castle’s location; marked hiking trails lead from Bezovec, Hrádok and Lúka.",
    "cta": "Explore the castle on the map",
    "story": "Tematín Castle stands on a limestone-and-dolomite ridge in the Považský Inovec above the Váh valley. Founded around the mid-13th century, it is first recorded in 1270. It guarded Hungary’s western frontier and kept visual contact with Beckov and Čachtice, acting as a signalling point. A square tower and palace formed the core; bastions and a rock-cut ditch later strengthened the outer ward. Owners included Matthew Csák of Trenčín and the Ujlaki, Thurzo and Berchényi families. Imperial troops captured the castle in 1710 after the Rákóczi uprising. Woodland gradually reclaimed the ruins. A civic association founded in 2007 began conservation the following year. Today the site is reached by marked hiking trails; entry is at visitors’ own risk."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Tematín – fortaleza medieval en los montes Považský Inovec | Europe Explorer",
    "description": "Descubre el castillo de Tematín, una fortaleza medieval en los montes Považský Inovec sobre el valle del Váh.",
    "kicker": "Una fortaleza fronteriza sobre el valle del Váh",
    "lead": "En una cresta apartada de los montes Považský Inovec se alzan las ruinas de una fortaleza medieval entre bosques.",
    "storyTitle": "Una fortaleza que transmitía señales",
    "factLabel": "¿Sabías que…?",
    "fact": "Tematín mantenía contacto visual con los castillos de Beckov y Čachtice y funcionaba como punto de señales.",
    "imageAlt": "Portal gótico de piedra dentro de las ruinas del castillo de Tematín en los montes Považský Inovec",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Tematín",
    "support": "El mapa de Europe Explorer muestra la ubicación; hay senderos señalizados desde Bezovec, Hrádok y Lúka.",
    "cta": "Explorar el castillo en el mapa",
    "story": "El castillo de Tematín se alza sobre una cresta de caliza y dolomía en el suroeste de los montes Považský Inovec. Se fundó probablemente a mediados del siglo XIII y aparece por escrito en 1270. Vigilaba la frontera occidental del Reino de Hungría y mantenía contacto visual con Beckov y Čachtice. Su núcleo tenía una torre cuadrada y un palacio; más tarde se añadieron bastiones y un foso excavado en la roca. Pasó por manos de Matúš Čák y de los linajes Ujlaki y Berčéni. En 1710, tras la derrota de la rebelión de Rákóczi, las tropas imperiales conquistaron el castillo. El bosque cubrió gradualmente las ruinas. Una asociación cívica fundada en 2007 comenzó a recuperar el lugar al año siguiente. Hoy se accede por senderos señalizados; la visita es bajo la propia responsabilidad."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château de Tematín – forteresse médiévale des monts Považský Inovec | Europe Explorer",
    "description": "Découvrez le château de Tematín, forteresse médiévale dominant la vallée du Váh dans les monts Považský Inovec.",
    "kicker": "Une forteresse au-dessus de la vallée du Váh",
    "lead": "Sur une crête isolée des monts Považský Inovec, les vestiges d’une forteresse médiévale émergent au-dessus des forêts.",
    "storyTitle": "Une forteresse de signalisation",
    "factLabel": "Le saviez-vous ?",
    "fact": "Tematín était en contact visuel avec les châteaux de Beckov et de Čachtice et servait de poste de signalisation.",
    "imageAlt": "Portail gothique en pierre dans les ruines du château de Tematín, dans les monts Považský Inovec",
    "back": "Retour en Slovaquie",
    "name": "Château de Tematín",
    "support": "La carte Europe Explorer indique l’emplacement ; des sentiers balisés partent de Bezovec, Hrádok et Lúka.",
    "cta": "Explorer le château sur la carte",
    "story": "Le château de Tematín domine la vallée du Váh depuis une crête des monts Považský Inovec. Fondé vers le milieu du XIIIe siècle, il est mentionné par écrit en 1270. Il surveillait la frontière occidentale du royaume de Hongrie et restait en contact visuel avec Beckov et Čachtice. Le noyau ancien comprenait une tour carrée et un palais ; plus tard, bastions et fossé rocheux renforcèrent l’avant-cour. Parmi ses propriétaires figurèrent Matúš Čák et les familles Ujlaki et Berchényi. En 1710, après la défaite de l’insurrection de Rákóczi, les troupes impériales prirent le château. La forêt recouvrit les ruines. Une association fondée en 2007 entreprit de sauver le site et les travaux commencèrent en 2008. Aujourd’hui, on rejoint les ruines par des sentiers balisés, aux risques du visiteur."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Tematín – fortezza medievale nei monti Považský Inovec | Europe Explorer",
    "description": "Scopri il castello di Tematín, fortezza medievale nei monti Považský Inovec sopra la valle del Váh.",
    "kicker": "Una fortezza di confine sopra la valle del Váh",
    "lead": "Su un crinale isolato dei monti Považský Inovec emergono dal bosco i resti di una fortezza medievale.",
    "storyTitle": "Una fortezza che trasmetteva segnali",
    "factLabel": "Lo sapevi?",
    "fact": "Tematín era in contatto visivo con i castelli di Beckov e Čachtice e fungeva da importante punto di segnalazione.",
    "imageAlt": "Portale gotico in pietra tra le rovine del castello di Tematín nei monti Považský Inovec",
    "back": "Torna in Slovacchia",
    "name": "Castello di Tematín",
    "support": "La mappa di Europe Explorer indica la posizione; sentieri segnalati conducono da Bezovec, Hrádok e Lúka.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Il castello di Tematín sorge su un crinale di calcare e dolomia nei monti Považský Inovec, sopra la valle del Váh. Fu probabilmente fondato verso la metà del XIII secolo; la prima menzione scritta risale al 1270. Sorvegliava il confine occidentale del Regno d’Ungheria e manteneva un collegamento visivo con Beckov e Čachtice. Il nucleo comprendeva una torre quadrata e un palazzo; in seguito bastioni e un fossato nella roccia rafforzarono il cortile esterno. Nel 1710, dopo la sconfitta della rivolta di Rákóczi, le truppe imperiali conquistarono il castello. Il bosco ricoprì gradualmente le rovine. Un’associazione civica fondata nel 2007 avviò il recupero l’anno seguente. Oggi le rovine sono raggiungibili tramite sentieri segnalati; l’accesso è a proprio rischio."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kasteel Tematín – middeleeuwse grensburcht in het Považský Inovec | Europe Explorer",
    "description": "Ontdek kasteel Tematín, een middeleeuwse grensburcht in het Považský Inovec boven de Váh-vallei.",
    "kicker": "Een grensburcht boven de Váh-vallei",
    "lead": "Op een afgelegen bergrug in het Považský Inovec steken de resten van een middeleeuwse burcht boven de bossen uit.",
    "storyTitle": "Een burcht die signalen doorgaf",
    "factLabel": "Wist je dat?",
    "fact": "Tematín had zichtcontact met de kastelen van Beckov en Čachtice en diende als belangrijke seinpost.",
    "imageAlt": "Gotische stenen poort binnen de ruïnes van kasteel Tematín in het Považský Inovec-gebergte",
    "back": "Terug naar Slowakije",
    "name": "Kasteel Tematín",
    "support": "De Europe Explorer-kaart toont de ligging; gemarkeerde wandelpaden leiden vanuit Bezovec, Hrádok en Lúka naar de ruïne.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Kasteel Tematín ligt op een kalksteen- en dolomietkam in het Považský Inovec-gebergte. Het werd vermoedelijk rond het midden van de dertiende eeuw gebouwd; de eerste vermelding dateert uit 1270. De burcht bewaakte de westgrens van het Koninkrijk Hongarije en had zichtcontact met Beckov en Čachtice, ook als seinpost. De oudste kern bestond uit een vierkante toren en een paleis; later kwamen bastions en een rotsgracht erbij. Tot de bezitters behoorden Matúš Čák en de families Ujlaki en Berchényi. Na de nederlaag van de opstand van Rákóczi veroverden keizerlijke troepen het kasteel in 1710. Het bos nam de ruïne geleidelijk weer in. Een burgervereniging uit 2007 begon een jaar later met de redding. Vandaag zijn de resten via gemarkeerde wandelpaden bereikbaar; bezoek is op eigen risico."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}
export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Hrad Tematín', alternateName: ['Tematínsky hrad', 'Temetvény vára', 'Tematín Castle', 'Burg Tematín', 'Castillo de Tematín', 'Château de Tematín', 'Castello di Tematín', 'Kasteel Tematín'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.67722, longitude: 17.92944 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="720" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
