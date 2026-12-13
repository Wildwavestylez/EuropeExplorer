import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-strecno'
const SLUG = '/places/slovakia/hrad-strecno'
const CENTER = { lat: '49.1745631', lon: '18.8621633', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Stre%C4%8Dno_hrad.jpg/1280px-Stre%C4%8Dno_hrad.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Stre%C4%8Dno_hrad.jpg',
  author: 'RomanM82',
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
    "name": "Hrad Strečno",
    "title": "Hrad Strečno – strážce Váhu nad Strečnianským průlomem | Europe Explorer",
    "description": "Objevte Hrad Strečno nad Váhem: středověkou pevnost, příběh Žofie Bosniakové a výhledy do Strečnianského průlomu.",
    "kicker": "Pevnost na vápencovém bradle nad Váhem",
    "lead": "Nad řekou Váh se na strmém vápencovém bradle zvedají zdi hradu Strečno. Středověká pevnost střežila důležitý brod a cestu Povážím; dnes nabízí mimořádný pohled do Strečnianského průlomu.",
    "support": "Mapa Europe Exploreru vás zavede přímo k hradu a ukáže jeho polohu nad řekou Váh a v krajině Malé Fatry.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Pevnost, která střežila cestu údolím Váhu",
    "factLabel": "Věděli jste?",
    "fact": "Hrad Strečno se stal dějištěm natáčení filmů Dračí srdce (1994) a Siegfried (2005).",
    "imageAlt": "Zřícenina hradu Strečno na vápencovém bradle nad zeleným údolím Váhu",
    "back": "Zpět na Slovensko",
    "story": "Hrad Strečno stojí na vápencovém bradle nad Váhem, odkud mohl střežit brod i cestu údolím. Archeologické nálezy potvrzují starší osídlení kopce, kamenný hrad však vznikl na přelomu 13. a 14. století. První písemná zmínka pochází z roku 1384. Z původního malého jádra s obytnou stavbou, cisternou a obrannou věží postupně vyrostla rozsáhlá pevnost s paláci a několika pásmy opevnění. Mezi její majitele patřili Pongrácové, Kostkové i Vešeléniové. S Františkem Vešeléni, pozdějším uherským palatinem, a jeho manželkou Žofií Bosniakovou je spojena nejznámější kapitola hradních dějin. Na konci 17. století nařídil císař Leopold I. hrad zbořit. Poškozené paláce a hradby zůstaly zříceninou, kterou památková obnova připravila pro návštěvníky; veřejnosti se areál otevřel roku 1995."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Strečno",
    "title": "Burg Strečno – Wächterin des Waagtals in der Slowakei | Europe Explorer",
    "description": "Entdecken Sie Burg Strečno über der Waag: eine mittelalterliche Festung, die Geschichte von Žofia Bosniaková und den Blick ins Waagtal.",
    "kicker": "Eine Festung auf dem Kalksteinfelsen über der Waag",
    "lead": "Hoch über der Waag erheben sich auf einem steilen Kalksteinfelsen die Mauern der Burg Strečno. Die mittelalterliche Festung bewachte einst eine wichtige Furt und den Weg durch das Waagtal.",
    "support": "Die Europe-Explorer-Karte führt direkt zur Burg und zeigt ihre Lage über der Waag am Rand der Kleinen Fatra.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Eine Festung am alten Weg durch das Waagtal",
    "factLabel": "Schon gewusst?",
    "fact": "Auf Burg Strečno wurden Szenen der Filme Dragonheart (1994) und Siegfried (2005) gedreht.",
    "imageAlt": "Ruine der Burg Strečno auf einem Kalksteinfelsen über dem grünen Waagtal",
    "back": "Zurück zur Slowakei",
    "story": "Burg Strečno erhebt sich auf einem Kalksteinfelsen über der Waag. Archäologische Funde belegen eine ältere Besiedlung des Burgbergs; die steinerne Burg entstand um die Wende vom 13. zum 14. Jahrhundert. Schriftlich erwähnt wird sie erstmals 1384. Aus einem kleinen Kern mit Wohngebäude, Zisterne und Wehrturm entwickelte sich eine Anlage mit Palästen und mehreren Befestigungsringen. Zu den Besitzern gehörten die Familien Pongrác, Kostka und Vešeléni. Besonders eng ist die Burg mit František Vešeléni, dem späteren Palatin von Ungarn, und seiner Frau Žofia Bosniaková verbunden. Ende des 17. Jahrhunderts ließ Kaiser Leopold I. die Festung schleifen. Die Gebäude blieben als Ruine zurück. Nach denkmalpflegerischen Arbeiten wurde die Burg 1995 für Besucher geöffnet."
  },
  "en": {
    "locale": "en_GB",
    "name": "Strečno Castle",
    "title": "Strečno Castle – a medieval stronghold above the Váh | Europe Explorer",
    "description": "Discover Strečno Castle in Slovakia: a medieval fortress above the Váh, the story of Žofia Bosniaková and the Strečno Gorge.",
    "kicker": "A fortress on the limestone cliffs above the Váh",
    "lead": "The stone walls of Strečno Castle crown a steep limestone crag above the Váh. Once guarding a river crossing and the route through the valley, the restored ruin now commands a striking view of the Strečno Gorge.",
    "support": "The Europe Explorer map takes you straight to the castle and shows its setting above the Váh on the edge of the Little Fatra.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A fortress guarding the Váh valley route",
    "factLabel": "Did you know?",
    "fact": "Strečno Castle provided a filming location for Dragonheart (1994) and the German comedy Siegfried (2005).",
    "imageAlt": "The ruins of Strečno Castle on a limestone crag above the green Váh valley",
    "back": "Back to Slovakia",
    "story": "Strečno Castle stands on a limestone crag above the Váh, overlooking a river crossing in the valley. The stone stronghold took shape around the turn of the thirteenth and fourteenth centuries; its first written mention dates to 1384. A compact enclosure with a residence, cistern and defensive tower gradually grew into a fortress with palaces and successive lines of walls. The castle is closely associated with František Vešeléni, a later palatine of Hungary, and his wife Žofia Bosniaková, remembered for her care for the poor. At the end of the seventeenth century, Emperor Leopold I ordered the castle demolished. Its buildings remained in ruins until conservation work prepared the site for visitors; it reopened in 1995."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Strečno",
    "title": "Castillo de Strečno – fortaleza medieval sobre el Váh | Europe Explorer",
    "description": "Descubre el castillo de Strečno en Eslovaquia: una fortaleza medieval sobre el Váh y la historia de Žofia Bosniaková.",
    "kicker": "Una fortaleza sobre los acantilados del Váh",
    "lead": "Los muros de piedra del castillo de Strečno coronan un risco calizo sobre el río Váh. La fortaleza vigilaba un antiguo paso fluvial y el camino del valle; hoy domina el espectacular desfiladero de Strečno.",
    "support": "El mapa de Europe Explorer te lleva directamente al castillo y muestra su posición junto al Váh, al borde de la Pequeña Fatra.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una fortaleza que vigilaba la ruta del Váh",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Strečno sirvió como escenario de rodaje de Dragonheart (1994) y de la comedia alemana Siegfried (2005).",
    "imageAlt": "Ruinas del castillo de Strečno sobre un risco calizo y el valle verde del Váh",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Strečno se alza sobre un risco de caliza junto al Váh, junto a una antigua ruta del valle. Los hallazgos arqueológicos indican una ocupación anterior de la colina; la fortaleza de piedra se construyó entre finales del siglo XIII y comienzos del XIV. La primera mención escrita conservada data de 1384. El pequeño recinto inicial, con residencia, cisterna y torre defensiva, se amplió hasta formar una fortaleza con palacios y varias líneas de murallas. Su historia está ligada a František Vešeléni, futuro palatino de Hungría, y a su esposa Žofia Bosniaková, recordada por su ayuda a los pobres. A finales del siglo XVII, el emperador Leopoldo I ordenó demoler la fortaleza. Sus edificios quedaron en ruinas hasta que las obras permitieron abrir el recinto al público en 1995."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Strečno",
    "title": "Château de Strečno – forteresse médiévale au-dessus du Váh | Europe Explorer",
    "description": "Découvrez le château de Strečno en Slovaquie : forteresse médiévale, histoire de Žofia Bosniaková et panorama sur les gorges du Váh.",
    "kicker": "Une forteresse sur les falaises calcaires du Váh",
    "lead": "Les murs de pierre du château de Strečno couronnent un éperon calcaire au-dessus du Váh. La forteresse surveillait autrefois un passage sur la rivière et la route de la vallée ; ses ruines offrent aujourd’hui une vue remarquable sur les gorges de Strečno.",
    "support": "La carte Europe Explorer vous conduit directement au château et situe le site au-dessus du Váh, aux portes de la Petite Fatra.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une forteresse sur l’ancienne route du Váh",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Strečno a servi de décor aux films Dragonheart (1994) et à la comédie allemande Siegfried (2005).",
    "imageAlt": "Ruines du château de Strečno sur un éperon calcaire au-dessus de la vallée verdoyante du Váh",
    "back": "Retour en Slovaquie",
    "story": "Le château de Strečno se dresse sur un éperon calcaire au-dessus du Váh. Des découvertes archéologiques attestent une occupation plus ancienne ; la forteresse de pierre fut édifiée au tournant des XIIIe et XIVe siècles. Sa première mention écrite date de 1384. Le noyau initial, composé d’un logis, d’une citerne et d’une tour défensive, s’agrandit pour former un ensemble de palais et de remparts. Le château est associé à František Vešeléni, futur palatin de Hongrie, et à son épouse Žofia Bosniaková, dont la tradition retient la générosité envers les pauvres. À la fin du XVIIe siècle, l’empereur Léopold Ier ordonna le démantèlement de la forteresse. Les bâtiments restèrent en ruine jusqu’aux travaux de conservation qui permirent l’ouverture du site au public en 1995."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Strečno",
    "title": "Castello di Strečno – fortezza medievale sopra il Váh | Europe Explorer",
    "description": "Scopri il castello di Strečno in Slovacchia: una fortezza medievale sul Váh, la storia di Žofia Bosniaková e la gola di Strečno.",
    "kicker": "Una fortezza sulle rocce calcaree sopra il Váh",
    "lead": "Le mura del castello di Strečno dominano il Váh da uno sperone calcareo. La fortezza controllava un guado e la via della valle; oggi le sue rovine offrono una vista suggestiva sulla gola di Strečno.",
    "support": "La mappa di Europe Explorer conduce direttamente al castello e ne mostra la posizione sopra il Váh, ai margini della Piccola Fatra.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "La fortezza che controllava la via del Váh",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Strečno è stato usato come location per Dragonheart (1994) e per la commedia tedesca Siegfried (2005).",
    "imageAlt": "Rovine del castello di Strečno su uno sperone calcareo sopra la valle verde del Váh",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Strečno sorge su uno sperone calcareo sopra il Váh, da cui poteva controllare un guado e la via della valle. I reperti archeologici attestano una frequentazione più antica; la fortezza in pietra fu costruita tra la fine del XIII e l’inizio del XIV secolo. La prima menzione scritta risale al 1384. Il nucleo iniziale, con edificio residenziale, cisterna e torre difensiva, si ampliò con palazzi e più linee di fortificazione. La storia del castello è legata a František Vešeléni, futuro palatino d’Ungheria, e a sua moglie Žofia Bosniaková, ricordata per l’aiuto ai poveri. Alla fine del XVII secolo l’imperatore Leopoldo I ordinò la demolizione della fortezza. Gli edifici rimasero in rovina fino ai lavori di conservazione che permisero di aprire il complesso ai visitatori nel 1995."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Strečno",
    "title": "Kasteel Strečno – middeleeuwse vesting boven de Váh | Europe Explorer",
    "description": "Ontdek kasteel Strečno in Slowakije: een middeleeuwse vesting boven de Váh, het verhaal van Žofia Bosniaková en de Strečno-kloof.",
    "kicker": "Een vesting op de kalksteenrotsen boven de Váh",
    "lead": "De stenen muren van kasteel Strečno bekronen een steile kalksteenrots boven de Váh. De middeleeuwse vesting bewaakte ooit een rivieroversteek en de route door het dal; nu kijkt de ruïne uit over de indrukwekkende Strečno-kloof.",
    "support": "De Europe Explorer-kaart brengt je rechtstreeks naar het kasteel en toont de ligging boven de Váh aan de rand van de Kleine Fatra.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een vesting die de route door het Váh-dal bewaakte",
    "factLabel": "Wist je dat?",
    "fact": "Kasteel Strečno was een filmlocatie voor Dragonheart (1994) en de Duitse komedie Siegfried (2005).",
    "imageAlt": "De ruïnes van kasteel Strečno op een kalksteenrots boven het groene Váh-dal",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Strečno staat op een kalkstenen rots boven de Váh. Archeologische vondsten wijzen op oudere bewoning; het stenen kasteel ontstond rond de overgang van de dertiende naar de veertiende eeuw. De eerste schriftelijke vermelding dateert uit 1384. De kleine kern met woongebouw, waterreservoir en verdedigingstoren groeide uit tot een complex met paleizen en meerdere verdedigingsmuren. Vooral František Vešeléni, later paltsgraaf van Hongarije, en zijn vrouw Žofia Bosniaková zijn met de geschiedenis verbonden. Volgens de plaatselijke overlevering hielp zij arme bewoners. Aan het einde van de zeventiende eeuw liet keizer Leopold I het kasteel ontmantelen. De gebouwen bleven ruïnes tot restauratie en conservering het mogelijk maakten het terrein in 1995 voor bezoekers te openen."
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
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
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
      '@type': 'TouristAttraction',
      name: 'Hrad Strečno',
      alternateName: ['Strečniansky hrad', 'Strečno Castle', 'Burg Strečno', 'Château de Strečno'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Žilina Region, Slovakia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.1745631, longitude: 18.8621633 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
        { '@type': 'ListItem', position: 2, name: LANGS[lang].name, item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, ID)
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="961" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
