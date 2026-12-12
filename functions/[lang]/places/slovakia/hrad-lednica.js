import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-hrad-lednica'
const SLUG = '/places/slovakia/hrad-lednica'
const CENTER = { lat: '49.110556', lon: '18.211389', zoom: '16' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Lednick%C3%BD_hrad_nad_obcou_Lednica.jpg/1280px-Lednick%C3%BD_hrad_nad_obcou_Lednica.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File%3ALednick%C3%BD_hrad_nad_obcou_Lednica.jpg",
  "author": "Vladimír Ruček",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Hrad Lednica – zřícenina na vápencovém bradle | Europe Explorer",
    "description": "Poznejte hrad Lednica, středověkou pevnost v Bílých Karpatech s neobvyklým vstupem tunelem ve skále.",
    "kicker": "Středověká pevnost nad Bílými Karpaty",
    "lead": "Na strmém vápencovém bradle nad obcí Lednica se zachovala zřícenina hradu, který střežil obchodní cestu na Moravu.",
    "storyTitle": "Hrad ukrytý v ostrém skalním hřebeni",
    "factLabel": "Věděli jste?",
    "fact": "Do vnitřní části hradu vede téměř desetimetrový tunel vytesaný přímo do vápencové skály.",
    "imageAlt": "Zřícenina hradu Lednica na vápencovém bradle nad obcí Lednica v Bílých Karpatech",
    "back": "Zpět na Slovensko",
    "name": "Hrad Lednica",
    "support": "Mapa Europe Exploreru ukáže polohu hradu; otevírací dobu a sezónní přístup ověřte před cestou u správce.",
    "cta": "Prozkoumat hrad na mapě",
    "story": "Hrad Lednica stojí na úzkém vápencovém bradle nad stejnojmennou obcí v Bílých Karpatech. Střežil obchodní cestu z Pováží na Moravu a první písemná zmínka o hradu i obci pochází z roku 1259. Strmé skalní stěny tvořily přirozené opevnění; do vnitřní části se vstupuje tunelem vytesaným přímo do skály. V minulosti přístup chránily také padací mosty. Mezi majitele panství patřili Podmaničtí, Rákócziové a Maťašovští. Roku 1710 hrad po protihabsburském povstání vypálilo císařské vojsko. Maťašovští jej později opravili, ale v 19. století znovu chátral a proměnil se ve zříceninu. Dnes jeho záchranu postupně zajišťují dobrovolníci a místní sdružení. K hradu se váže pověst o Kateřině, která měla před vynuceným sňatkem raději skočit z hradní skály."
  },
  "de": {
    "locale": "de_SK",
    "title": "Burg Lednica – Ruine in den Weißen Karpaten | Europe Explorer",
    "description": "Entdecken Sie Burg Lednica, eine mittelalterliche Festung mit einem ungewöhnlichen Felsentunnel in den Weißen Karpaten.",
    "kicker": "Eine mittelalterliche Festung in den Weißen Karpaten",
    "lead": "Auf einem steilen Kalksteinfelsen über dem Dorf Lednica liegen die Reste einer Burg, die einst den Handelsweg nach Mähren bewachte.",
    "storyTitle": "Eine Burg im schroffen Felsgrat",
    "factLabel": "Schon gewusst?",
    "fact": "In den inneren Burgbereich führt ein fast zehn Meter langer, direkt in den Kalkstein gehauener Tunnel.",
    "imageAlt": "Ruine der Burg Lednica auf einem Kalksteinfelsen über dem Dorf Lednica in den Weißen Karpaten",
    "back": "Zurück in die Slowakei",
    "name": "Burg Lednica",
    "support": "Die Europe-Explorer-Karte zeigt die Lage der Burg. Öffnungszeiten und saisonalen Zugang bitte vor dem Besuch prüfen.",
    "cta": "Burg auf der Karte entdecken",
    "story": "Burg Lednica steht auf einem schmalen Kalksteinfelsen über dem gleichnamigen Dorf in den Weißen Karpaten. Sie bewachte den Handelsweg vom Waagtal nach Mähren; erstmals schriftlich erwähnt wurden Burg und Ort 1259. Steile Felswände bildeten eine natürliche Befestigung, ein in den Felsen gehauener Tunnel führt in den inneren Burgbereich. Zu den Besitzern gehörten die Familien Podmanický, Rákóczi und Maťašovský. 1710 brannten kaiserliche Truppen die Burg nach einem antihabsburgischen Aufstand nieder. Die Maťašovský ließen sie später instand setzen, doch im 19. Jahrhundert verfiel sie erneut. Heute kümmern sich Freiwillige und ein örtlicher Verein um die Rettung der Ruine. Eine Sage erzählt von Katharina, die lieber vom Burgfelsen gesprungen sein soll, als eine erzwungene Hochzeit einzugehen."
  },
  "en": {
    "locale": "en_GB",
    "title": "Lednica Castle – a cliff-top ruin in the White Carpathians | Europe Explorer",
    "description": "Discover Lednica Castle, a medieval stronghold with an unusual rock-cut entrance in Slovakia’s White Carpathians.",
    "kicker": "A medieval stronghold in the White Carpathians",
    "lead": "The remains of Lednica Castle crown a steep limestone crag above the village, once guarding a trade route towards Moravia.",
    "storyTitle": "A castle hidden in a dramatic limestone ridge",
    "factLabel": "Did you know?",
    "fact": "A tunnel almost ten metres long, carved directly into the limestone, leads into the inner castle.",
    "imageAlt": "Ruins of Lednica Castle on a limestone crag above the village of Lednica in the White Carpathians",
    "back": "Back to Slovakia",
    "name": "Lednica Castle",
    "support": "The Europe Explorer map shows the castle’s location. Check seasonal opening times and access with the site operator before visiting.",
    "cta": "Explore the castle on the map",
    "story": "Lednica Castle stands on a narrow limestone crag above the village of the same name in the White Carpathians. It guarded a trade route from the Váh valley towards Moravia; the first written record dates to 1259. Steep rock faces formed natural defences, while a tunnel cut through the limestone leads into the inner castle. Drawbridges once protected the entrance. Owners included the Podmanický, Rákóczi and Maťašovský families. In 1710, imperial troops burned the castle after an anti-Habsburg uprising. The Maťašovský later repaired it, but it fell into ruin again during the nineteenth century. Today, volunteers and a local association continue its rescue. A local legend tells of Katarína, who is said to have leapt from the castle rock rather than accept a forced marriage."
  },
  "es": {
    "locale": "es_SK",
    "title": "Castillo de Lednica – ruinas en los Cárpatos Blancos | Europe Explorer",
    "description": "Descubre el castillo de Lednica, fortaleza medieval con una entrada singular excavada en la roca.",
    "kicker": "Una fortaleza medieval en los Cárpatos Blancos",
    "lead": "Los restos del castillo de Lednica coronan un peñasco calizo sobre el pueblo y la antigua ruta hacia Moravia.",
    "storyTitle": "Un castillo entre abruptas paredes de caliza",
    "factLabel": "¿Sabías que…?",
    "fact": "Un túnel de casi diez metros, excavado directamente en la roca caliza, conduce al recinto interior.",
    "imageAlt": "Ruinas del castillo de Lednica sobre un peñasco calizo junto al pueblo de Lednica, en los Cárpatos Blancos",
    "back": "Volver a Eslovaquia",
    "name": "Castillo de Lednica",
    "support": "El mapa de Europe Explorer muestra la ubicación. Comprueba con el responsable los horarios y el acceso de temporada antes de ir.",
    "cta": "Explorar el castillo en el mapa",
    "story": "El castillo de Lednica se alza sobre un peñasco calizo junto al pueblo homónimo, en los Cárpatos Blancos. Vigilaba la ruta comercial entre el valle del Váh y Moravia; la primera mención escrita data de 1259. Los paredones ofrecían defensa natural y un túnel excavado en la roca daba acceso al recinto interior. Antiguamente, puentes levadizos protegían la entrada. Entre sus propietarios estuvieron las familias Podmanický, Rákóczi y Maťašovský. En 1710, tras una rebelión antihabsburgo, las tropas imperiales incendiaron la fortaleza. Los Maťašovský la repararon más tarde, pero volvió a deteriorarse en el siglo XIX. Hoy, voluntarios y una asociación local trabajan en su conservación. Una leyenda cuenta que Katarína prefirió saltar desde la roca antes que aceptar un matrimonio forzado."
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Château de Lednica – ruines dans les Carpates blanches | Europe Explorer",
    "description": "Découvrez le château de Lednica, une forteresse médiévale à l’entrée creusée dans la roche.",
    "kicker": "Une forteresse médiévale dans les Carpates blanches",
    "lead": "Les vestiges du château de Lednica dominent le village depuis un éperon calcaire qui surveillait autrefois la route vers la Moravie.",
    "storyTitle": "Un château accroché à une crête calcaire",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un tunnel de près de dix mètres, taillé directement dans le calcaire, mène à la partie intérieure du château.",
    "imageAlt": "Ruines du château de Lednica sur un éperon calcaire au-dessus du village, dans les Carpates blanches",
    "back": "Retour en Slovaquie",
    "name": "Château de Lednica",
    "support": "La carte Europe Explorer indique l’emplacement du château. Vérifiez les horaires saisonniers et l’accès auprès du gestionnaire avant la visite.",
    "cta": "Explorer le château sur la carte",
    "story": "Le château de Lednica se dresse sur un éperon calcaire au-dessus du village du même nom, dans les Carpates blanches. Il surveillait une route commerciale reliant la vallée du Váh à la Moravie ; sa première mention écrite date de 1259. Les parois abruptes formaient une défense naturelle et un tunnel creusé dans la roche menait à la partie intérieure. Parmi les propriétaires figuraient les familles Podmanický, Rákóczi et Maťašovský. En 1710, après une révolte anti-Habsbourg, les troupes impériales incendièrent la forteresse. Les Maťašovský la réparèrent, mais elle retomba en ruine au XIXe siècle. Aujourd’hui, des bénévoles et une association locale poursuivent sa sauvegarde. Selon une légende, Katarína aurait préféré sauter du rocher plutôt que d’accepter un mariage forcé."
  },
  "it": {
    "locale": "it_SK",
    "title": "Castello di Lednica – rovine nei Carpazi Bianchi | Europe Explorer",
    "description": "Scopri il castello di Lednica, fortezza medievale con un insolito ingresso scavato nella roccia.",
    "kicker": "Una fortezza medievale nei Carpazi Bianchi",
    "lead": "I resti del castello di Lednica dominano il villaggio da uno sperone calcareo che sorvegliava la via verso la Moravia.",
    "storyTitle": "Un castello arroccato sulla roccia calcarea",
    "factLabel": "Lo sapevi?",
    "fact": "Un tunnel lungo quasi dieci metri, scavato direttamente nel calcare, conduce alla parte interna del castello.",
    "imageAlt": "Rovine del castello di Lednica su uno sperone calcareo sopra il villaggio nei Carpazi Bianchi",
    "back": "Torna in Slovacchia",
    "name": "Castello di Lednica",
    "support": "La mappa di Europe Explorer mostra la posizione. Verifica con il gestore gli orari stagionali e l’accesso prima della visita.",
    "cta": "Esplora il castello sulla mappa",
    "story": "Il castello di Lednica sorge su uno sperone calcareo sopra l’omonimo villaggio, nei Carpazi Bianchi. Sorvegliava una via commerciale tra la valle del Váh e la Moravia; la prima menzione scritta risale al 1259. Le pareti rocciose offrivano una difesa naturale e un tunnel scavato nella roccia conduceva alla parte interna. In passato l’accesso era protetto da ponti levatoi. Tra i proprietari figuravano le famiglie Podmanický, Rákóczi e Maťašovský. Nel 1710 le truppe imperiali incendiarono il castello dopo una rivolta anti-asburgica. I Maťašovský lo ripararono, ma nel XIX secolo tornò in rovina. Oggi volontari e un’associazione locale ne curano il recupero. Una leggenda narra che Katarína preferì gettarsi dalla rupe pur di non accettare un matrimonio forzato."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kasteel Lednica – ruïne in de Witte Karpaten | Europe Explorer",
    "description": "Ontdek kasteel Lednica, een middeleeuwse vesting met een bijzondere ingang door een tunnel in de rots.",
    "kicker": "Een middeleeuwse vesting in de Witte Karpaten",
    "lead": "De ruïne van kasteel Lednica bekroont een steile kalkstenen rots boven het dorp en de oude handelsroute naar Moravië.",
    "storyTitle": "Een burcht op een steile kalksteenrug",
    "factLabel": "Wist je dat?",
    "fact": "Een tunnel van bijna tien meter, rechtstreeks uitgehouwen in de kalksteen, leidt naar het binnenste deel van het kasteel.",
    "imageAlt": "Ruïne van kasteel Lednica op een kalkstenen rots boven het dorp in de Witte Karpaten",
    "back": "Terug naar Slowakije",
    "name": "Kasteel Lednica",
    "support": "De Europe Explorer-kaart toont de ligging. Controleer vóór vertrek de seizoensopening en toegang bij de beheerder.",
    "cta": "Ontdek het kasteel op de kaart",
    "story": "Kasteel Lednica staat op een smalle kalkstenen rots boven het gelijknamige dorp in de Witte Karpaten. Het fort bewaakte een handelsroute vanuit het Váh-dal richting Moravië; de eerste schriftelijke vermelding dateert uit 1259. Steile rotswanden vormden een natuurlijke verdediging en een tunnel in de rots geeft toegang tot het binnenste deel. Tot de bezitters behoorden de families Podmanický, Rákóczi en Maťašovský. In 1710 staken keizerlijke troepen het kasteel in brand na een anti-Habsburgse opstand. De familie Maťašovský liet het herstellen, maar in de negentiende eeuw raakte het opnieuw in verval. Tegenwoordig werken vrijwilligers en een lokale vereniging aan het behoud. Volgens een legende sprong Katarína liever van de rots dan een gedwongen huwelijk te aanvaarden."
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
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: 'Hrad Lednica', alternateName: ['Lednický hrad', 'Lednica Castle', 'Burg Lednica', 'Castillo de Lednica', 'Château de Lednica', 'Castello di Lednica', 'Kasteel Lednica'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Trenčín Region, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.110556, longitude: 18.211389 }, description: t.description, url: canonical, image: PHOTO.src },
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
