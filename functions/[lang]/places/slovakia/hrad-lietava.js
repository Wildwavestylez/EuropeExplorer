import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-lietava'
const SLUG = '/places/slovakia/hrad-lietava'
// Standalone landmark destination; no parent-town page is registered.
const CENTER = { lat: '49.16076', lon: '18.68481', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Lietava.jpg/1280px-Lietava.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lietava.jpg',
  author: 'Rudo Mlich',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}

const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Hrad Lietava",
    "title": "Hrad Lietava – rozsáhlá středověká pevnost nad Rajeckou kotlinou | Europe Explorer",
    "description": "Objevte Hrad Lietava: rozsáhlou středověkou pevnost, přestavby Matúše Čáka, Kinižiho a Thurzů i výhledy do Rajecké kotliny.",
    "kicker": "Rozsáhlá pevnost na skalnatém hřebeni",
    "lead": "Nad Rajeckou kotlinou se na skalnatém hřebeni rozkládá Hrad Lietava, jedna z nejrozsáhlejších hradních zřícenin na Slovensku. Jeho mohutné zdi připomínají pevnost, která po staletí ovládala široké okolí.",
    "support": "Mapa Europe Exploreru vás zavede přímo k hradu a ukáže jeho polohu nad údolím Rajčianky na okraji Súľovských vrchů.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Pevnost, kterou po staletí přestavovali mocní šlechtici",
    "factLabel": "Věděli jste?",
    "fact": "Stálá expozice věnovaná historii hradu a archeologickým nálezům se otevřela v roce 2017. O rok později přibyla hmatová expozice.",
    "imageAlt": "Rozsáhlá zřícenina hradu Lietava na skalnatém výběžku nad lesem",
    "back": "Zpět na Slovensko",
    "story": "Hrad Lietava stojí na skalnatém hřebeni nad Rajeckou kotlinou a patří k nejrozsáhlejším hradním zříceninám Slovenska. Jeho počátky se kladou do poslední čtvrtiny 13. století, kdy si místo pravděpodobně vybral rod Balašovců; přesné datum založení neznáme. Na počátku 14. století hrad ovládl Matúš Čák Trenčianský a roku 1318 je doložen kastelán Ondřej. Výraznou přestavbu zahájil po roce 1474 Pavol Kiniži. V 16. století rozšířili opevnění Kostkové a renesanční podobu vtiskl hradu František Thurzo se synem Jurajem, uherským palatinem. Po Jurajově smrti hrad postupně ztrácel význam a od poloviny 18. století je opuštěný. O záchranu dnes pečuje občanské sdružení, které stabilizuje zdivo a zpřístupňuje areál návštěvníkům."
  },
  "de": {
    "locale": "de_SK",
    "name": "Burg Lietava",
    "title": "Burg Lietava – mittelalterliche Festung über dem Rajčianka-Tal | Europe Explorer",
    "description": "Entdecken Sie Burg Lietava in der Slowakei: eine weitläufige mittelalterliche Festung mit Renaissancegeschichte und Blick ins Rajčianka-Tal.",
    "kicker": "Eine weitläufige Festung auf felsigem Höhenzug",
    "lead": "Über dem Rajčianka-Tal erstreckt sich auf einem felsigen Höhenzug Burg Lietava, eine der größten Burgruinen der Slowakei. Ihre mächtigen Mauern erinnern an eine Festung, die einst ein weites Gebiet beherrschte.",
    "support": "Die Europe-Explorer-Karte führt direkt zur Burg und zeigt ihre Lage am Rand des Súľov-Gebirges.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Eine Festung, geprägt von mächtigen Adelsfamilien",
    "factLabel": "Schon gewusst?",
    "fact": "Die Dauerausstellung zur Burggeschichte und zu archäologischen Funden wurde 2017 eröffnet. Ein Jahr später kam eine Tast-Ausstellung hinzu.",
    "imageAlt": "Weitläufige Ruine der Burg Lietava auf einem Felsvorsprung über dem Wald",
    "back": "Zurück zur Slowakei",
    "story": "Burg Lietava erhebt sich auf einem Höhenzug über dem Rajčianka-Tal und zählt zu den größten Burgruinen der Slowakei. Ihre Anfänge reichen vermutlich in das letzte Viertel des 13. Jahrhunderts zurück; als Bauherren gilt die Familie Balassa. Zu Beginn des 14. Jahrhunderts gelangte die Burg unter die Herrschaft von Matthäus Csák von Trenčín. Ein Kastellan namens Andreas ist 1318 belegt. Ab 1474 ließ Paul Kinizsi Wohnbereiche und Befestigungen ausbauen. Im 16. Jahrhundert erweiterten die Familien Kostka und Thurzo die Anlage. Franz Thurzo und sein Sohn Georg, Palatin von Ungarn, prägten den Renaissancecharakter. Nach Georgs Tod verlor die Burg an Bedeutung und ist seit der Mitte des 18. Jahrhunderts verlassen. Heute sichert ein Verein die Mauern und öffnet Teile der Anlage für Besucher."
  },
  "en": {
    "locale": "en_GB",
    "name": "Lietava Castle",
    "title": "Lietava Castle – a vast medieval fortress above the Rajčianka valley | Europe Explorer",
    "description": "Discover Lietava Castle in Slovakia: a vast medieval stronghold, its Renaissance past and sweeping views over the Rajčianka valley.",
    "kicker": "A vast fortress on a rocky ridge",
    "lead": "Lietava Castle spreads along a rocky ridge above the Rajčianka valley and is one of Slovakia’s most extensive castle ruins. Its imposing walls recall a stronghold that once controlled a wide surrounding estate.",
    "support": "The Europe Explorer map takes you directly to the castle and shows its setting on the edge of the Súľov Mountains.",
    "cta": "Explore the castle on the map",
    "storyTitle": "A fortress reshaped by powerful noble families",
    "factLabel": "Did you know?",
    "fact": "A permanent exhibition on the castle’s history and archaeological finds opened in 2017. A tactile exhibition followed in 2018.",
    "imageAlt": "The extensive ruins of Lietava Castle on a rocky ridge above the forest",
    "back": "Back to Slovakia",
    "story": "Lietava Castle rises on a rocky ridge above the Rajčianka valley and is one of Slovakia’s largest medieval castle ruins. Its origins probably date to the final quarter of the thirteenth century, when the Balassa family may have chosen the site. In the early fourteenth century it came under Matthew Csák of Trenčín, and a castellan named Andrew is recorded in 1318. From 1474, Paul Kinizsi expanded its quarters and defences. In the sixteenth century the Kostka and Thurzo families enlarged the complex. Francis Thurzo and his son George, Palatine of Hungary, gave it a Renaissance character. After George’s death it declined and has been abandoned since the mid-eighteenth century. Today, a local association stabilises the ruins and opens parts of the site to visitors."
  },
  "es": {
    "locale": "es_ES",
    "name": "Castillo de Lietava",
    "title": "Castillo de Lietava – gran fortaleza medieval de Eslovaquia | Europe Explorer",
    "description": "Descubre el castillo de Lietava: una gran fortaleza medieval, su pasado renacentista y las vistas del valle de Rajčianka.",
    "kicker": "Una gran fortaleza sobre una cresta rocosa",
    "lead": "El castillo de Lietava se extiende por una cresta rocosa sobre el valle de Rajčianka y es una de las mayores ruinas fortificadas de Eslovaquia. Sus imponentes muros recuerdan una fortaleza que dominó un amplio territorio.",
    "support": "El mapa de Europe Explorer te lleva directamente al castillo, en el límite de los montes Súľov.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Una fortaleza transformada por grandes familias nobles",
    "factLabel": "¿Sabías que…?",
    "fact": "La exposición permanente sobre la historia del castillo y sus hallazgos arqueológicos abrió en 2017. En 2018 se añadió una exposición táctil.",
    "imageAlt": "Las extensas ruinas del castillo de Lietava sobre una cresta rocosa y el bosque",
    "back": "Volver a Eslovaquia",
    "story": "El castillo de Lietava se alza sobre una cresta rocosa que domina el valle de Rajčianka y es una de las mayores ruinas fortificadas de Eslovaquia. Sus orígenes probablemente se remontan al último cuarto del siglo XIII, cuando la familia Balassa pudo elegir este emplazamiento. A comienzos del siglo XIV pasó bajo el control de Matúš Čák de Trenčín, y en 1318 consta un castellano llamado Andrés. Desde 1474, Pavol Kiniži amplió sus dependencias y defensas. En el siglo XVI, las familias Kostka y Thurzo ampliaron el conjunto. Francisco Thurzo y su hijo Jorge, palatino de Hungría, le dieron su carácter renacentista. Tras la muerte de Jorge perdió importancia y quedó abandonado a mediados del siglo XVIII. Hoy, una asociación local consolida las ruinas y abre algunas partes al público."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Château de Lietava",
    "title": "Château de Lietava – vaste forteresse médiévale en Slovaquie | Europe Explorer",
    "description": "Découvrez le château de Lietava : une vaste forteresse médiévale, son héritage Renaissance et les panoramas sur la vallée de la Rajčianka.",
    "kicker": "Une vaste forteresse sur une crête rocheuse",
    "lead": "Le château de Lietava s’étend sur une crête rocheuse au-dessus de la vallée de la Rajčianka. Il compte parmi les plus vastes ruines fortifiées de Slovaquie et ses imposants remparts rappellent la puissance de l’ancienne seigneurie.",
    "support": "La carte Europe Explorer vous conduit directement au château, aux portes des monts Súľov.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Une forteresse transformée par de grandes familles nobles",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’exposition permanente consacrée à l’histoire du château et aux découvertes archéologiques a ouvert en 2017. Une exposition tactile a suivi en 2018.",
    "imageAlt": "Les vastes ruines du château de Lietava sur une crête rocheuse au-dessus de la forêt",
    "back": "Retour en Slovaquie",
    "story": "Le château de Lietava se dresse sur une crête rocheuse dominant la vallée de la Rajčianka. Il compte parmi les plus vastes ruines de Slovaquie. Ses origines remontent probablement au dernier quart du XIIIe siècle, lorsque la famille Balassa aurait choisi ce site. Au début du XIVe siècle, la forteresse passa sous le contrôle de Matthieu Csák de Trenčín. Un châtelain nommé André est attesté en 1318. À partir de 1474, Paul Kinizsi agrandit les défenses. Au XVIe siècle, les familles Kostka et Thurzo poursuivirent les travaux. François Thurzo et son fils Georges, palatin de Hongrie, donnèrent au château son caractère Renaissance. Après la mort de Georges, il fut abandonné au milieu du XVIIIe siècle. Aujourd’hui, une association stabilise les ruines et ouvre certaines parties au public."
  },
  "it": {
    "locale": "it_IT",
    "name": "Castello di Lietava",
    "title": "Castello di Lietava – grande fortezza medievale in Slovacchia | Europe Explorer",
    "description": "Scopri il castello di Lietava: una vasta fortezza medievale, la sua storia rinascimentale e i panorami sulla valle della Rajčianka.",
    "kicker": "Una vasta fortezza su un crinale roccioso",
    "lead": "Il castello di Lietava si estende su un crinale roccioso sopra la valle della Rajčianka ed è tra le più grandi rovine fortificate della Slovacchia. Le sue imponenti mura ricordano una fortezza che un tempo dominava un vasto territorio.",
    "support": "La mappa di Europe Explorer conduce direttamente al castello, ai margini dei monti Súľov.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Una fortezza trasformata da potenti famiglie nobiliari",
    "factLabel": "Lo sapevi?",
    "fact": "La mostra permanente sulla storia del castello e sui reperti archeologici è stata inaugurata nel 2017. Nel 2018 è stata aggiunta una mostra tattile.",
    "imageAlt": "Le vaste rovine del castello di Lietava su un crinale roccioso sopra il bosco",
    "back": "Torna in Slovacchia",
    "story": "Il castello di Lietava sorge su un crinale roccioso sopra la valle della Rajčianka ed è tra le più grandi rovine fortificate della Slovacchia. Le sue origini risalgono probabilmente all’ultimo quarto del XIII secolo, quando la famiglia Balassa potrebbe aver scelto il sito. All’inizio del XIV secolo passò sotto Matteo Csák di Trenčín; nel 1318 è documentato un castellano di nome Andrea. Dal 1474 Paolo Kinizsi ampliò ambienti e difese. Nel XVI secolo le famiglie Kostka e Thurzo ampliarono il complesso. Francesco Thurzo e suo figlio Giorgio, palatino d’Ungheria, gli conferirono il carattere rinascimentale. Dopo la morte di Giorgio il castello perse importanza e fu abbandonato dalla metà del XVIII secolo. Oggi un’associazione locale consolida le rovine e apre alcune parti ai visitatori."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Kasteel Lietava",
    "title": "Kasteel Lietava – uitgestrekte middeleeuwse burcht in Slowakije | Europe Explorer",
    "description": "Ontdek kasteel Lietava: een uitgestrekte middeleeuwse vesting, haar renaissancegeschiedenis en het uitzicht over het Rajčianka-dal.",
    "kicker": "Een uitgestrekte vesting op een rotskam",
    "lead": "Kasteel Lietava strekt zich uit over een rotskam boven het dal van de Rajčianka en behoort tot de grootste kasteelruïnes van Slowakije. De machtige muren herinneren aan een vesting die ooit een groot gebied beheerste.",
    "support": "De Europe Explorer-kaart brengt je rechtstreeks naar het kasteel, aan de rand van het Súľov-gebergte.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Een vesting verbouwd door machtige adellijke families",
    "factLabel": "Wist je dat?",
    "fact": "De permanente tentoonstelling over de kasteelgeschiedenis en archeologische vondsten opende in 2017. Een jaar later volgde een tastbare tentoonstelling.",
    "imageAlt": "De uitgestrekte ruïnes van kasteel Lietava op een rotskam boven het bos",
    "back": "Terug naar Slowakije",
    "story": "Kasteel Lietava ligt op een rotskam boven het dal van de Rajčianka en behoort tot de grootste kasteelruïnes van Slowakije. De oorsprong gaat vermoedelijk terug tot het laatste kwart van de dertiende eeuw, toen de familie Balassa deze plek mogelijk koos. Begin veertiende eeuw kwam de burcht in handen van Mattheus Csák van Trenčín. In 1318 wordt kasteelvoogd Andreas vermeld. Vanaf 1474 breidde Paul Kinizsi de woonvertrekken en verdediging uit. In de zestiende eeuw vergrootten de families Kostka en Thurzo het complex. Frans Thurzo en zijn zoon George, paltsgraaf van Hongarije, gaven het een renaissancistisch karakter. Na Georges dood raakte de burcht in verval en vanaf het midden van de achttiende eeuw bleef zij verlaten. Een vereniging herstelt de muren en stelt delen open voor bezoekers."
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
      name: t.name,
      alternateName: ['Lietavský hrad', 'Lietava Castle', 'Burg Lietava', 'Château de Lietava'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Žilina Region, Slovakia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.16076, longitude: 18.68481 },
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
