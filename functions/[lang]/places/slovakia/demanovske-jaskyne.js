import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-demanovske-jaskyne'
const SLUG = '/places/slovakia/demanovske-jaskyne'
const CENTER = { lat: '49.00715065', lon: '19.58395005', zoom: '14' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Dem%C3%A4novsk%C3%A1_jasky%C5%88a_slobody_-_Slovakia.jpg/1280px-Dem%C3%A4novsk%C3%A1_jasky%C5%88a_slobody_-_Slovakia.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Dem%C3%A4novsk%C3%A1_jasky%C5%88a_slobody_-_Slovakia.jpg",
  "author": "Cezary Gąsiorowski (Cezargas)",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Demänovské jeskyně",
    "title": "Demänovské jeskyně – jeskyně svobody a ledová jeskyně | Europe Explorer",
    "description": "Objevte Demänovskou jeskyni svobody a Demänovskou ledovou jeskyni v Nízkých Tatrách. Dvě výjimečné části rozsáhlého krasového systému v Demänovské dolině.",
    "kicker": "Dvě podzemní tváře Nízkých Tater",
    "lead": "Barevné sintrové dómy a podzemní řeka na jedné straně, jeskyně s příběhem dávného ledu na druhé. Demänovské jeskyně spojují dvě mimořádná místa v jednom krasovém údolí.",
    "support": "Prohlédněte si polohu obou jeskyní a Demänovské doliny na mapě Europe Exploreru.",
    "cta": "Prozkoumat obě jeskyně na mapě",
    "storyTitle": "Dvě jeskyně, jeden příběh vody a času",
    "factLabel": "Důležitá aktualita",
    "fact": "Správa slovenských jeskyní uvádí, že po sérii teplých zim zmizely z Demänovské ledové jeskyně poslední zbytky ledu. Její historický název však zůstává.",
    "imageAlt": "Barevná sintrová výzdoba a podzemní chodba v Demänovské jeskyni svobody.",
    "back": "Zpět na Slovensko",
    "story": "Demänovské jeskyně představují dvě rozdílné tváře podzemí Nízkých Tater. Jeskyni svobody objevil Alojz Král s Adamem Mišurou roku 1921; už o tři roky později se její první části otevřely návštěvníkům. Proslula barevnou sintrovou výzdobou, jezírky a podzemním tokem Demänovky. Nedaleká ledová jeskyně má starší písemnou historii: roku 1672 ji popsal J. P. Hain, který kosti jeskynních medvědů považoval za dračí pozůstatky. Obě jeskyně patří do rozsáhlého krasového systému formovaného vodou v druhohorních vápencích. Jejich příběh spojuje geologii, speleologický výzkum i proměny turistického objevování. Název ledové jeskyně dnes připomíná její někdejší ledovou výplň; správa jeskyní uvádí, že po sérii teplých zim její poslední zbytky zmizely."
  },
  "de": {
    "locale": "de_SK",
    "name": "Demänová-Höhlen",
    "title": "Demänová-Höhlen – Freiheitshöhle und Eishöhle | Europe Explorer",
    "description": "Entdecken Sie die Demänová-Freiheitshöhle und die Demänová-Eishöhle in der Niederen Tatra – zwei außergewöhnliche Teile eines weitläufigen Karstsystems.",
    "kicker": "Zwei unterirdische Welten in der Niederen Tatra",
    "lead": "Farbenprächtige Sinterhallen und ein unterirdischer Fluss auf der einen, eine Höhle mit der Geschichte des Eises auf der anderen Seite. Die Demänová-Höhlen vereinen zwei besondere Orte in einem Tal.",
    "support": "Entdecken Sie die Lage beider Höhlen und des Demänová-Tals auf der Europe-Explorer-Karte.",
    "cta": "Beide Höhlen auf der Karte entdecken",
    "storyTitle": "Zwei Höhlen, eine Geschichte von Wasser und Zeit",
    "factLabel": "Wichtiger Hinweis",
    "fact": "Die slowakische Höhlenverwaltung berichtet, dass nach mehreren warmen Wintern die letzten Eisreste in der Demänová-Eishöhle verschwunden sind. Der historische Name bleibt bestehen.",
    "imageAlt": "Farbenreiche Sinterformationen und ein unterirdischer Gang in der Demänová-Freiheitshöhle.",
    "back": "Zurück zur Slowakei",
    "story": "Die Demänová-Höhlen zeigen zwei Gesichter der Unterwelt in der Niederen Tatra. Die Freiheitshöhle wurde 1921 von Alojz Král und Adam Mišura entdeckt; bereits drei Jahre später öffneten erste Teile für Besucher. Berühmt ist sie für farbige Sinterformationen, Seen und den unterirdischen Lauf der Demänovka. Die nahe Eishöhle besitzt eine ältere schriftliche Geschichte: 1672 beschrieb J. P. Hain die Höhle und hielt Knochen von Höhlenbären für Drachenreste. Beide gehören zu einem Karstsystem, das Wasser im Kalkstein des Erdmittelalters formte. Ihre Geschichte verbindet Geologie, Höhlenforschung und Tourismus. Der Name Eishöhle erinnert heute an ihre frühere Eisfüllung; laut Höhlenverwaltung sind nach warmen Wintern die letzten Eisreste verschwunden."
  },
  "en": {
    "locale": "en_SK",
    "name": "Demänová Caves",
    "title": "Demänová Caves – Cave of Liberty and Ice Cave | Europe Explorer",
    "description": "Discover the Demänová Cave of Liberty and Demänová Ice Cave in the Low Tatras, two remarkable parts of an extensive karst system.",
    "kicker": "Two underground worlds in the Low Tatras",
    "lead": "Colourful flowstone halls and an underground river on one side, a cave shaped by a history of ice on the other. The Demänová Caves bring two remarkable places together in one valley.",
    "support": "Explore the locations of both caves and the Demänová Valley on the Europe Explorer map.",
    "cta": "Explore both caves on the map",
    "storyTitle": "Two caves, one story of water and time",
    "factLabel": "Important update",
    "fact": "The Slovak Caves Administration reports that a succession of warm winters has removed the last traces of ice from Demänová Ice Cave. Its historic name remains.",
    "imageAlt": "Colourful flowstone formations and an underground passage in the Demänová Cave of Liberty.",
    "back": "Back to Slovakia",
    "story": "The Demänová Caves reveal two contrasting worlds beneath the Low Tatras. The Cave of Liberty was discovered by Alojz Král and Adam Mišura in 1921, and its first sections opened to visitors just three years later. It is known for colourful flowstone formations, underground pools and the course of the Demänovka River. The nearby Ice Cave has an older written history: in 1672, J. P. Hain described a cave whose bear bones were mistaken for the remains of dragons. Both belong to an extensive karst system shaped by water in Triassic limestone. Their story brings together geology, speleological exploration and the growth of tourism. The Ice Cave’s name now recalls its former frozen decoration; the cave administration reports that a succession of warm winters has removed the last traces of ice."
  },
  "es": {
    "locale": "es_SK",
    "name": "Cuevas de Demänová",
    "title": "Cuevas de Demänová – Cueva de la Libertad y Cueva de Hielo | Europe Explorer",
    "description": "Descubra la Cueva de la Libertad y la Cueva de Hielo de Demänová, en los Bajos Tatras, dos partes extraordinarias de un extenso sistema kárstico.",
    "kicker": "Dos mundos subterráneos en los Bajos Tatras",
    "lead": "Galerías de sinter de colores y un río subterráneo por un lado; una cueva marcada por la historia del hielo por otro. Las cuevas de Demänová reúnen dos lugares excepcionales en un mismo valle.",
    "support": "Explore la ubicación de ambas cuevas y del valle de Demänová en el mapa de Europe Explorer.",
    "cta": "Explorar ambas cuevas en el mapa",
    "storyTitle": "Dos cuevas, una historia de agua y tiempo",
    "factLabel": "Información importante",
    "fact": "La Administración de Cuevas de Eslovaquia informa de que varios inviernos cálidos han eliminado los últimos restos de hielo de la Cueva de Hielo de Demänová. Su nombre histórico se mantiene.",
    "imageAlt": "Formaciones de sinter de colores y una galería subterránea en la Cueva de la Libertad de Demänová.",
    "back": "Volver a Eslovaquia",
    "story": "Las cuevas de Demänová muestran dos mundos bajo los Bajos Tatras. La Cueva de la Libertad fue descubierta por Alojz Král y Adam Mišura en 1921; sus primeras galerías se abrieron al público tres años después. Es conocida por sus formaciones de sinter, lagos subterráneos y el río Demänovka. La cercana Cueva de Hielo cuenta con una historia escrita más antigua: en 1672, J. P. Hain describió una cueva cuyos huesos de osos cavernarios fueron confundidos con restos de dragones. Ambas forman parte de un sistema kárstico modelado por el agua en calizas triásicas. Su historia une geología, exploración y turismo. El nombre de la Cueva de Hielo recuerda su antigua decoración helada; la administración informa de que varios inviernos cálidos han eliminado los últimos restos de hielo."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Grottes de Demänová",
    "title": "Grottes de Demänová – grotte de la Liberté et grotte de Glace | Europe Explorer",
    "description": "Découvrez la grotte de la Liberté et la grotte de Glace de Demänová, dans les Basses Tatras, deux parties remarquables d’un vaste système karstique.",
    "kicker": "Deux univers souterrains dans les Basses Tatras",
    "lead": "Des salles aux concrétions colorées et une rivière souterraine d’un côté, une grotte marquée par l’histoire de la glace de l’autre. Les grottes de Demänová réunissent deux lieux remarquables dans une même vallée.",
    "support": "Explorez l’emplacement des deux grottes et de la vallée de Demänová sur la carte Europe Explorer.",
    "cta": "Explorer les deux grottes sur la carte",
    "storyTitle": "Deux grottes, une histoire d’eau et de temps",
    "factLabel": "Information importante",
    "fact": "L’administration slovaque des grottes indique qu’après plusieurs hivers doux, les traces de glace ont disparu de la grotte de Glace de Demänová. Son nom historique demeure.",
    "imageAlt": "Concrétions colorées et galerie souterraine dans la grotte de la Liberté de Demänová.",
    "back": "Retour en Slovaquie",
    "story": "Les grottes de Demänová révèlent deux univers sous les Basses Tatras. La grotte de la Liberté fut découverte par Alojz Král et Adam Mišura en 1921 ; ses premières parties accueillirent les visiteurs trois ans plus tard. Elle est réputée pour ses concrétions colorées, ses lacs et la rivière Demänovka. La grotte de Glace voisine possède une histoire écrite plus ancienne : en 1672, J. P. Hain décrivit une cavité dont les os d’ours des cavernes furent pris pour des restes de dragons. Les deux grottes appartiennent à un système karstique façonné par l’eau dans les calcaires du Trias. Leur histoire mêle géologie, spéléologie et tourisme. Le nom de la grotte de Glace rappelle son ancien décor gelé ; l’administration indique que les derniers vestiges de glace ont disparu après plusieurs hivers doux."
  },
  "it": {
    "locale": "it_SK",
    "name": "Grotte di Demänová",
    "title": "Grotte di Demänová – Grotta della Libertà e Grotta di Ghiaccio | Europe Explorer",
    "description": "Scopri la Grotta della Libertà e la Grotta di Ghiaccio di Demänová, nei Bassi Tatra, due parti straordinarie di un vasto sistema carsico.",
    "kicker": "Due mondi sotterranei nei Bassi Tatra",
    "lead": "Sale con concrezioni colorate e un fiume sotterraneo da una parte, una grotta segnata dalla storia del ghiaccio dall’altra. Le grotte di Demänová riuniscono due luoghi straordinari nella stessa valle.",
    "support": "Esplora la posizione di entrambe le grotte e della valle di Demänová sulla mappa di Europe Explorer.",
    "cta": "Esplora entrambe le grotte sulla mappa",
    "storyTitle": "Due grotte, una storia di acqua e tempo",
    "factLabel": "Informazione importante",
    "fact": "La gestione delle grotte slovacche riferisce che una serie di inverni miti ha cancellato le ultime tracce di ghiaccio dalla Grotta di Ghiaccio di Demänová. Il nome storico rimane.",
    "imageAlt": "Concrezioni colorate e una galleria sotterranea nella Grotta della Libertà di Demänová.",
    "back": "Torna in Slovacchia",
    "story": "Le grotte di Demänová mostrano due volti del mondo sotterraneo dei Bassi Tatra. La Grotta della Libertà fu scoperta da Alojz Král e Adam Mišura nel 1921; le prime parti furono aperte ai visitatori tre anni dopo. È nota per le concrezioni colorate, i laghetti sotterranei e il fiume Demänovka. La vicina Grotta di Ghiaccio ha una storia scritta più antica: nel 1672 J. P. Hain descrisse una cavità in cui le ossa degli orsi delle caverne furono scambiate per resti di draghi. Entrambe appartengono a un sistema carsico modellato dall’acqua nei calcari triassici. La loro storia unisce geologia, speleologia e turismo. Il nome della Grotta di Ghiaccio ricorda la sua antica decorazione glaciale; secondo la gestione, gli ultimi resti di ghiaccio sono scomparsi dopo inverni miti."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Grotten van Demänová",
    "title": "Grotten van Demänová – Vrijheidsgrot en IJsgrot | Europe Explorer",
    "description": "Ontdek de Vrijheidsgrot en de IJsgrot van Demänová in de Lage Tatra, twee bijzondere delen van een uitgestrekt karstsysteem.",
    "kicker": "Twee ondergrondse werelden in de Lage Tatra",
    "lead": "Kleurrijke druipsteenzalen en een ondergrondse rivier aan de ene kant, een grot met een geschiedenis van ijs aan de andere. De grotten van Demänová brengen twee bijzondere plekken in één vallei samen.",
    "support": "Ontdek de ligging van beide grotten en de vallei van Demänová op de kaart van Europe Explorer.",
    "cta": "Ontdek beide grotten op de kaart",
    "storyTitle": "Twee grotten, één verhaal van water en tijd",
    "factLabel": "Belangrijke update",
    "fact": "De Slowaakse Grottenadministratie meldt dat opeenvolgende zachte winters de laatste ijsresten uit de IJsgrot van Demänová hebben doen verdwijnen. De historische naam blijft bestaan.",
    "imageAlt": "Kleurrijke druipsteenformaties en een ondergrondse gang in de Vrijheidsgrot van Demänová.",
    "back": "Terug naar Slowakije",
    "story": "De grotten van Demänová tonen twee ondergrondse werelden in de Lage Tatra. De Vrijheidsgrot werd in 1921 ontdekt door Alojz Král en Adam Mišura; drie jaar later gingen de eerste delen open voor bezoekers. De grot staat bekend om kleurrijke druipsteenformaties, ondergrondse meertjes en de rivier Demänovka. De nabijgelegen IJsgrot heeft een oudere schriftelijke geschiedenis: in 1672 beschreef J. P. Hain een grot waar botten van holenberen werden aangezien voor drakenresten. Beide grotten behoren tot een karstsysteem dat door water in kalksteen uit het Trias is gevormd. Hun verhaal verbindt geologie, speleologisch onderzoek en toerisme. De naam IJsgrot herinnert aan de vroegere ijsvulling; volgens het grottenbeheer hebben zachte winters de laatste ijsresten doen verdwijnen."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Demänovská jaskyňa slobody', 'Demänovská ľadová jaskyňa', 'Demänová Caves'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Demänovská dolina, Liptovský Mikuláš District, Žilina Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.00715065, longitude: 19.58395005 }, description: t.description, url: canonical, image: PHOTO.src },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
