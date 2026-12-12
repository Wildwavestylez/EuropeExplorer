import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-cachtice'
const SLUG = '/places/slovakia/hrad-cachtice'
const CENTER = { lat: '48.724167', lon: '17.761389', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/%C4%8Cachtice%2C_hrad%2C_Slovensko.jpg/1280px-%C4%8Cachtice%2C_hrad%2C_Slovensko.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File%3A%C4%8Cachtice%2C_hrad%2C_Slovensko.jpg',
  author: 'LMih',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Hrad Čachtice – středověká pevnost v Malých Karpatech | Europe Explorer",
    "description": "Poznejte hrad Čachtice, někdejší pohraniční pevnost spojenou s rodem Nádašdyů a příběhem Alžběty Báthoryové.",
    "kicker": "Pohraniční pevnost nad Čachtickým krasem",
    "lead": "Na vápencovo-dolomitovém vrchu mezi Čachticemi a Višňovým se zvedají zdi hradu, který kdysi střežil západní hranici Uherského království.",
    "storyTitle": "Od pohraniční pevnosti k pověstem o Báthoryové",
    "factLabel": "Věděli jste?",
    "fact": "Nejstarší hradní jádro vzniklo přibližně v letech 1263–1276; areál se poté rozrůstal o další nádvoří a obytné části.",
    "imageAlt": "Čachtický hrad na vyvýšeném vápencovo-dolomitovém vrchu nad okolní krajinou",
    "back": "Zpět na Slovensko",
    "name": "Hrad Čachtice",
    "support": "Mapa Europe Exploreru ukáže polohu hradu; před cestou ověřte aktuální přístupnost na oficiálním webu, protože probíhají rekonstrukční práce.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Čachtický hrad vznikl v první polovině 13. století jako pohraniční pevnost, která střežila západní přístup do Uherského království. Jeho nejstarší jádro se obvykle klade do let 1263–1276 a v dalších staletích se areál rozrůstal o nádvoří, obytné budovy i kapli. Roku 1392 získal hrad Ctibor ze Ctiboríc a jeho rod se podílel na výrazné přestavbě. Později přešel k Nádašdyovcům; právě s jejich rodinou je spojena Alžběta Báthoryová, jejíž skutečný život obrostl pověstmi a pozdějšími legendami. V roce 1708 hrad dobyla vojska Františka II. Rákócziho a zpustošila jej. Další požár roku 1799 už postihl opuštěnou zříceninu. Záchranné práce v letech 2012–2014 stabilizovaly nejohroženější části a hrad se znovu otevřel návštěvníkům."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Čachtice – mittelalterliche Grenzfestung in der Slowakei | Europe Explorer",
    "description": "Entdecken Sie Burg Čachtice, eine mittelalterliche Grenzfestung, die mit der Familie Nádasdy und Elisabeth Báthory verbunden ist.",
    "kicker": "Eine Grenzburg über der Landschaft des Čachtice-Karsts",
    "lead": "Auf einem Kalk-Dolomit-Hügel zwischen Čachtice und Višňové erheben sich die Mauern einer Burg, die einst die Westgrenze des Königreichs Ungarn bewachte.",
    "storyTitle": "Von der Grenzfestung zu den Legenden um Báthory",
    "factLabel": "Schon gewusst?",
    "fact": "Der älteste Burgkern entstand etwa zwischen 1263 und 1276; später wurde die Anlage um weitere Höfe und Wohnbereiche erweitert.",
    "imageAlt": "Burg Čachtice auf einem erhöhten Kalk-Dolomit-Hügel über der umliegenden Landschaft",
    "back": "Zurück in die Slowakei",
    "name": "Burg Čachtice",
    "support": "Die Europe-Explorer-Karte zeigt die Lage der Burg. Bitte prüfen Sie vor dem Besuch die aktuellen Hinweise, da Restaurierungsarbeiten stattfinden.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Burg Čachtice entstand in der ersten Hälfte des 13. Jahrhunderts als Grenzfestung zum Schutz des westlichen Zugangs ins Königreich Ungarn. Der älteste Kern wird meist auf 1263 bis 1276 datiert; später kamen Höfe, Wohngebäude und eine Kapelle hinzu. 1392 erhielt Ctibor von Stiboritz die Burg, dessen Familie den Ausbau prägte. Später ging sie an die Nádasdy über. Mit ihnen ist Elisabeth Báthory verbunden, deren tatsächliches Leben im Laufe der Zeit von Gerüchten und Legenden überlagert wurde. 1708 eroberten Truppen von Franz II. Rákóczi die Burg und verwüsteten sie. Ein Brand im Jahr 1799 traf bereits eine verlassene Ruine. Sicherungsarbeiten von 2012 bis 2014 stabilisierten gefährdete Teile; danach wurde die Burg wieder für Besucher geöffnet."
  },
  "en": {
    "locale": "en_GB",
    "title": "Čachtice Castle – a medieval frontier stronghold | Europe Explorer",
    "description": "Discover Čachtice Castle, a medieval frontier fortress later associated with the Nádasdy family and Elizabeth Báthory.",
    "kicker": "A frontier castle above the Čachtice Karst",
    "lead": "On a limestone-and-dolomite hill between Čachtice and Višňové stand the remains of a castle that once guarded the western frontier of the Kingdom of Hungary.",
    "storyTitle": "From border fortress to the Báthory legends",
    "factLabel": "Did you know?",
    "fact": "The oldest core of the castle dates to around 1263–1276; later builders added further courtyards and residential quarters.",
    "imageAlt": "Čachtice Castle on an elevated limestone and dolomite hill above the surrounding countryside",
    "back": "Back to Slovakia",
    "name": "Čachtice Castle",
    "support": "The Europe Explorer map shows the castle’s location. Check the official visitor updates before travelling, as restoration work may affect access.",
    "cta": "Explore the castle on the map",
    "story": "Čachtice Castle was founded in the first half of the 13th century as a frontier stronghold guarding the western approaches to the Kingdom of Hungary. Its oldest core is generally dated to 1263–1276; later the complex grew to include courtyards, residences and a chapel. In 1392 it passed to Ctibor of Stiboricz, whose family oversaw a major expansion. It later became associated with the Nádasdy family and Elizabeth Báthory, whose life became entangled with rumours and legends. In 1708, troops loyal to Francis II Rákóczi captured and damaged the castle. A fire in 1799 struck an abandoned ruin. Conservation works between 2012 and 2014 stabilised vulnerable sections, and the castle reopened to visitors. Its surviving walls reveal the history of a medieval frontier stronghold."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Čachtice – fortaleza medieval fronteriza | Europe Explorer",
    "description": "Descubre el castillo de Čachtice, antigua fortaleza fronteriza vinculada a la familia Nádasdy y a Isabel Báthory.",
    "kicker": "Una fortaleza sobre el karst de Čachtice",
    "lead": "En una colina de caliza y dolomía, entre Čachtice y Višňové, se alzan los restos de un castillo que protegía la frontera occidental del Reino de Hungría.",
    "storyTitle": "De fortaleza fronteriza a las leyendas de Báthory",
    "factLabel": "¿Sabías que…?",
    "fact": "El núcleo más antiguo del castillo data aproximadamente de 1263–1276; después se añadieron patios y dependencias residenciales.",
    "imageAlt": "Castillo de Čachtice sobre una colina elevada de caliza y dolomía, sobre el paisaje circundante",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Čachtice",
    "support": "El mapa de Europe Explorer muestra la ubicación del castillo. Consulta los avisos oficiales antes de viajar, ya que las obras pueden afectar al acceso.",
    "cta": "Explorar el castillo en el mapa",
    "story": "El castillo de Čachtice se levantó en la primera mitad del siglo XIII como fortaleza fronteriza para proteger el acceso occidental al Reino de Hungría. Su núcleo más antiguo suele fecharse entre 1263 y 1276; más tarde se añadieron patios, residencias y una capilla. En 1392 pasó a Ctibor de Stiboricz, cuya familia impulsó una importante ampliación. Después quedó vinculado a los Nádasdy y a Isabel Báthory, cuya vida se mezcló con rumores y leyendas. En 1708 las tropas de Francisco II Rákóczi conquistaron y dañaron el castillo. Otro incendio, en 1799, afectó a una ruina abandonada. Las obras de conservación de 2012 a 2014 estabilizaron las partes más amenazadas y permitieron reabrir el recinto al público. Sus muros muestran las etapas de esta antigua fortaleza."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château de Čachtice – forteresse médiévale frontalière | Europe Explorer",
    "description": "Découvrez le château de Čachtice, ancienne forteresse frontalière liée à la famille Nádasdy et à Élisabeth Báthory.",
    "kicker": "Une forteresse au-dessus du karst de Čachtice",
    "lead": "Sur une colline de calcaire et de dolomie, entre Čachtice et Višňové, se dressent les vestiges d’un château qui gardait autrefois la frontière occidentale du royaume de Hongrie.",
    "storyTitle": "De la forteresse frontalière aux légendes de Báthory",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le noyau le plus ancien du château date d’environ 1263 à 1276 ; des cours et des bâtiments résidentiels furent ajoutés ensuite.",
    "imageAlt": "Château de Čachtice sur une colline élevée de calcaire et de dolomie dominant la campagne",
    "back": "Retour en Slovaquie",
    "name": "Château de Čachtice",
    "support": "La carte Europe Explorer indique l’emplacement du château. Consultez les informations officielles avant votre visite, car les travaux peuvent modifier l’accès.",
    "cta": "Explorer le château sur la carte",
    "story": "Le château de Čachtice fut édifié dans la première moitié du XIIIe siècle comme forteresse frontalière protégeant l’accès occidental au royaume de Hongrie. Son noyau ancien est daté de 1263 à 1276 ; l’ensemble s’enrichit ensuite de cours, de résidences et d’une chapelle. En 1392, il passa à Ctibor de Stiboritz, dont la famille entreprit d’importants agrandissements. Il fut ensuite lié aux Nádasdy et à Élisabeth Báthory, dont la vie s’est mêlée aux rumeurs et aux légendes. En 1708, les troupes de François II Rákóczi prirent et endommagèrent le château. Un incendie en 1799 toucha une ruine abandonnée. Les travaux de 2012 à 2014 consolidèrent les parties fragiles et permirent la réouverture au public. Les vestiges racontent l’histoire de cette forteresse médiévale."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Čachtice – fortezza medievale di confine | Europe Explorer",
    "description": "Scopri il castello di Čachtice, antica fortezza di confine legata alla famiglia Nádasdy e a Elisabetta Báthory.",
    "kicker": "Una fortezza sopra il carsismo di Čachtice",
    "lead": "Su una collina di calcare e dolomia tra Čachtice e Višňové sorgono i resti di un castello che un tempo difendeva il confine occidentale del Regno d’Ungheria.",
    "storyTitle": "Da fortezza di confine alle leggende di Báthory",
    "factLabel": "Lo sapevi?",
    "fact": "Il nucleo più antico del castello risale circa al 1263–1276; in seguito furono aggiunti altri cortili e ambienti residenziali.",
    "imageAlt": "Castello di Čachtice su un’altura di calcare e dolomia sopra la campagna circostante",
    "back": "Torna in Slovacchia",
    "name": "Castello di Čachtice",
    "support": "La mappa di Europe Explorer mostra la posizione del castello. Prima della visita, controlla gli avvisi ufficiali: i lavori possono modificare l’accesso.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Il castello di Čachtice fu fondato nella prima metà del XIII secolo come fortezza di confine a difesa dell’accesso occidentale al Regno d’Ungheria. Il nucleo più antico è datato tra il 1263 e il 1276; in seguito il complesso si ampliò con cortili, residenze e una cappella. Nel 1392 passò a Ctibor di Stiborice, la cui famiglia ne promosse una significativa ricostruzione. In seguito fu legato ai Nádasdy e a Elisabetta Báthory, la cui vicenda si intrecciò con voci e leggende. Nel 1708 le truppe di Francesco II Rákóczi conquistarono e danneggiarono il castello. Un incendio nel 1799 colpì una rovina abbandonata. I lavori del 2012–2014 misero in sicurezza le parti fragili e permisero la riapertura ai visitatori. Le mura raccontano la storia della fortezza medievale."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kasteel Čachtice – middeleeuwse grensvesting | Europe Explorer",
    "description": "Ontdek kasteel Čachtice, een middeleeuwse grensvesting die later verbonden raakte met de familie Nádasdy en Elisabeth Báthory.",
    "kicker": "Een grensburcht boven het karstlandschap van Čachtice",
    "lead": "Op een heuvel van kalksteen en dolomiet tussen Čachtice en Višňové staan de resten van een kasteel dat ooit de westgrens van het Koninkrijk Hongarije bewaakte.",
    "storyTitle": "Van grensvesting tot de legendes rond Báthory",
    "factLabel": "Wist je dat?",
    "fact": "De oudste kern van het kasteel dateert van ongeveer 1263–1276; later kwamen er extra binnenplaatsen en woonvertrekken bij.",
    "imageAlt": "Kasteel Čachtice op een verhoogde heuvel van kalksteen en dolomiet boven het omliggende landschap",
    "back": "Terug naar Slowakije",
    "name": "Kasteel Čachtice",
    "support": "De kaart van Europe Explorer toont de ligging van het kasteel. Controleer vóór vertrek de officiële bezoekersinformatie, want restauratiewerk kan de toegang beïnvloeden.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Kasteel Čachtice werd in de eerste helft van de dertiende eeuw gebouwd als grensvesting die de westelijke toegang tot het Koninkrijk Hongarije bewaakte. De oudste kern dateert doorgaans uit 1263–1276; later kwamen er binnenplaatsen, woongebouwen en een kapel bij. In 1392 kwam het kasteel in handen van Ctibor van Stiboritz, wiens familie de uitbreiding vormgaf. Later werd het verbonden met de Nádasdy en Elisabeth Báthory, wier levensverhaal verweven raakte met geruchten en legendes. In 1708 veroverden troepen van Frans II Rákóczi het kasteel. Een brand in 1799 trof een verlaten ruïne. Restauratiewerken tussen 2012 en 2014 stabiliseerden kwetsbare delen, waarna het kasteel opnieuw openging. De muren tonen nog altijd de geschiedenis van deze middeleeuwse grensvesting."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Hrad Čachtice', alternateName: ['Čachtice Castle', 'Burg Čachtice', 'Castillo de Čachtice', 'Château de Čachtice', 'Castello di Čachtice', 'Kasteel Čachtice'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 48.7904, longitude: 17.8985 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="850" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
