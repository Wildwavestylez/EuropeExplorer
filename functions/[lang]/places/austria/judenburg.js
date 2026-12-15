import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/judenburg'
const DESTINATION_ID = 'at-judenburg'
const CENTER = { lat: '47.168233', lon: '14.661336', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/90/AT-78621_Stadtturm_Judenburg001.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:AT-78621_Stadtturm_Judenburg001.JPG',
  author: 'Hubertl',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 2736,
  height: 3648
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Judenburg – středověké obchodní město a věž Stadtturm | Europe Explorer",
    "description": "Objevte Judenburg ve Štýrsku: historické centrum na obchodní cestě mezi Benátkami a Vídní a mohutnou věž Stadtturm.",
    "kicker": "Štýrské město na někdejší obchodní cestě mezi Benátkami a Vídní",
    "lead": "Judenburg vyrostl na křižovatce alpských obchodních cest. Jeho historické centrum připomíná dobu, kdy město bohatlo z dálkového obchodu, železa a ražby zlatých mincí.",
    "support": "Na mapě Europe Exploreru si prohlédnete polohu historického centra i okolní krajinu údolí Mury.",
    "cta": "Prozkoumat Judenburg na mapě",
    "storyTitle": "Město, jehož zlatá mince znala celou habsburskou říši",
    "factLabel": "Věděli jste?",
    "fact": "Judenburský gulden patřil ve 14. století k nejvýznamnějším zlatým mincím habsburských zemí.",
    "imageAlt": "Mohutná historická věž Stadtturm v Judenburgu, fotografovaná z podhledu.",
    "story": "Judenburg vyrostl na skalnatém výběžku nad údolím Mury, kde se už v 11. století křížily obchodní cesty přes Alpy. Hrad je poprvé písemně doložen roku 1074 jako Judinburch, o necelá tři desetiletí později se připomíná kupecká osada mercatus Judenpurch. Kolem roku 1224 získala osada městská práva a ve 13. století ji obepnuly hradby. Díky poloze na trase mezi Benátkami a Vídní se Judenburg stal jedním z nejvýznamnějších obchodních center Štýrska. Výsady pro obchod se surovým železem a kořením speik i ražba judenburského guldenu přinesly městu bohatství; tato zlatá mince patřila ve 14. století k nejdůležitějším v habsburských zemích. Pozdně středověkou prosperitu dodnes připomíná mohutná městská věž Stadtturm, postavená kolem roku 1500, která dominuje hlavnímu náměstí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Judenburg – mittelalterliche Handelsstadt und Stadtturm | Europe Explorer",
    "description": "Entdecken Sie Judenburg in der Steiermark: eine historische Handelsstadt an der Route Venedig–Wien und den markanten Stadtturm.",
    "kicker": "Steirische Handelsstadt an der einstigen Route von Venedig nach Wien",
    "lead": "Judenburg entstand am Kreuzungspunkt alpiner Handelswege. Die Altstadt erinnert an eine Zeit, in der Fernhandel, Eisen und die Prägung eigener Goldmünzen den Wohlstand der Stadt begründeten.",
    "support": "Entdecken Sie die Lage der Altstadt und die Landschaft des Murtals auf der Europe-Explorer-Karte.",
    "cta": "Judenburg auf der Karte entdecken",
    "storyTitle": "Eine Handelsstadt, deren Goldmünze weit bekannt war",
    "factLabel": "Schon gewusst?",
    "fact": "Der Judenburger Gulden zählte im 14. Jahrhundert zu den bedeutendsten Goldmünzen der habsburgischen Länder.",
    "imageAlt": "Der mächtige historische Stadtturm von Judenburg, aus der Nähe von unten fotografiert.",
    "story": "Judenburg entstand auf einem Geländesporn über dem Murtal, an dem sich im Mittelalter Alpenhandelswege kreuzten. Die Burg wird 1074 erstmals als „Judinburch“ erwähnt; 1103 ist eine Kaufmannssiedlung als „mercatus Judenpurch“ belegt. Um 1224 erhielt der Ort Stadtrecht, im 13. Jahrhundert wurde die Stadtmauer errichtet. Seine Lage an der Route von Venedig nach Wien machte Judenburg zu einem wichtigen Handelsplatz der Steiermark. Privilegien für den Handel mit Roheisen und Speik sowie die Prägung des Judenburger Guldens stärkten den Wohlstand. Im 14. Jahrhundert zählte diese Goldmünze zu den wichtigsten Währungen der habsburgischen Länder. Der um 1500 errichtete Stadtturm erinnert an diese spätmittelalterliche Blüte und prägt bis heute den Hauptplatz."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Judenburg – medieval trading town and historic Stadtturm | Europe Explorer",
    "description": "Discover Judenburg in Styria, a medieval trading centre on the Venice–Vienna route, crowned by its landmark Stadtturm.",
    "kicker": "A Styrian town shaped by the medieval trade route between Venice and Vienna",
    "lead": "Judenburg grew where Alpine trade routes met. Its historic centre recalls an era when long-distance commerce, iron and the minting of gold coins brought prosperity to the town.",
    "support": "Explore the historic centre’s location and the surrounding Mur valley on the Europe Explorer map.",
    "cta": "Explore Judenburg on the map",
    "storyTitle": "A trading town whose gold coin travelled across the Habsburg lands",
    "factLabel": "Did you know?",
    "fact": "In the fourteenth century, the Judenburg gulden was among the most important gold coins in the Habsburg lands.",
    "imageAlt": "The imposing historic Stadtturm tower in Judenburg, photographed from below.",
    "story": "Judenburg grew on a rocky spur above the Mur valley, where Alpine trade routes met. Its castle is first recorded in 1074 as “Judinburch”; by 1103, documents mention a merchants’ settlement, “mercatus Judenpurch”. The settlement received town status around 1224, and walls enclosed it during the thirteenth century. Its position on the route from Venice to Vienna made Judenburg a leading trading centre in Styria. Privileges in the raw-iron and speik trade, together with the minting of the Judenburg gulden, brought wealth. In the fourteenth century this gold coin was among the most important currencies in the Habsburg lands. The Stadtturm, built around 1500, still recalls that late-medieval prosperity and dominates the main square."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Judenburg – ciudad comercial medieval y torre histórica Stadtturm | Europe Explorer",
    "description": "Descubre Judenburg, en Estiria: una ciudad comercial medieval en la ruta entre Venecia y Viena, presidida por la torre Stadtturm.",
    "kicker": "Una ciudad estiria marcada por la antigua ruta comercial entre Venecia y Viena",
    "lead": "Judenburg creció en un cruce de rutas alpinas. Su casco histórico recuerda la época en que el comercio a larga distancia, el hierro y la acuñación de monedas de oro impulsaron la prosperidad local.",
    "support": "Explora en el mapa de Europe Explorer la ubicación del casco histórico y el valle del Mur que lo rodea.",
    "cta": "Explorar Judenburg en el mapa",
    "storyTitle": "La ciudad comercial cuya moneda de oro circuló por los dominios Habsburgo",
    "factLabel": "¿Sabías que…?",
    "fact": "En el siglo XIV, el gulden de Judenburg fue una de las monedas de oro más importantes de los territorios de los Habsburgo.",
    "imageAlt": "La imponente torre histórica Stadtturm de Judenburg, fotografiada desde abajo.",
    "story": "Judenburg nació sobre un espolón rocoso que domina el valle del Mur, donde se cruzaban rutas comerciales alpinas. Su castillo aparece por primera vez en 1074 como «Judinburch»; en 1103 ya se menciona un asentamiento de mercaderes, «mercatus Judenpurch». Hacia 1224 obtuvo derechos de ciudad y en el siglo XIII quedó rodeada por murallas. Su posición en la ruta entre Venecia y Viena convirtió a Judenburg en un importante centro comercial de Estiria. Los privilegios para comerciar con hierro en bruto y speik, junto con la acuñación del gulden local, impulsaron su prosperidad. En el siglo XIV, esta moneda de oro fue una de las más importantes de los territorios de los Habsburgo. La torre Stadtturm, construida hacia 1500, recuerda aquel esplendor medieval y domina la plaza principal."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Judenburg – cité marchande médiévale et tour historique Stadtturm | Europe Explorer",
    "description": "Découvrez Judenburg en Styrie : une ville marchande médiévale sur la route de Venise à Vienne, dominée par la tour Stadtturm.",
    "kicker": "Une ville de Styrie façonnée par la route commerciale entre Venise et Vienne",
    "lead": "Judenburg s’est développée au croisement des routes alpines. Son centre historique rappelle l’époque où le commerce à longue distance, le fer et la frappe de monnaies d’or faisaient la richesse de la ville.",
    "support": "Explorez sur la carte Europe Explorer l’emplacement du centre historique et le paysage de la vallée de la Mur.",
    "cta": "Explorer Judenburg sur la carte",
    "storyTitle": "Une cité marchande dont la monnaie d’or circulait dans les terres des Habsbourg",
    "factLabel": "Le saviez-vous ?",
    "fact": "Au XIVe siècle, le gulden de Judenburg comptait parmi les pièces d’or les plus importantes des territoires des Habsbourg.",
    "imageAlt": "L’imposante tour historique Stadtturm de Judenburg, photographiée en contre-plongée.",
    "story": "Judenburg s’est développée sur un éperon rocheux dominant la vallée de la Mur, au croisement des routes commerciales alpines. Son château est mentionné en 1074 sous le nom de « Judinburch » ; en 1103, les textes attestent un marché de marchands, « mercatus Judenpurch ». La localité obtient le statut de ville vers 1224 et se dote de remparts au XIIIe siècle. Sa position sur l’axe reliant Venise à Vienne fait de Judenburg un centre commercial majeur de Styrie. Les privilèges du commerce du fer brut et du speik, ainsi que la frappe du gulden de Judenburg, contribuent à sa richesse. Au XIVe siècle, cette pièce d’or compte parmi les monnaies importantes des territoires des Habsbourg. Édifiée vers 1500, la tour Stadtturm rappelle cet essor médiéval et domine toujours la place principale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Judenburg – città commerciale medievale e storica torre Stadtturm | Europe Explorer",
    "description": "Scopri Judenburg in Stiria: una città commerciale medievale sulla rotta Venezia–Vienna, dominata dalla torre storica Stadtturm.",
    "kicker": "Una città stiriana segnata dall’antica rotta commerciale tra Venezia e Vienna",
    "lead": "Judenburg nacque all’incrocio delle vie commerciali alpine. Il suo centro storico ricorda un’epoca in cui il commercio a lunga distanza, il ferro e la coniazione di monete d’oro portarono ricchezza alla città.",
    "support": "Esplora sulla mappa di Europe Explorer la posizione del centro storico e il paesaggio della valle della Mur.",
    "cta": "Esplora Judenburg sulla mappa",
    "storyTitle": "La città commerciale che coniava una moneta d’oro celebre nei domini asburgici",
    "factLabel": "Lo sapevi?",
    "fact": "Nel XIV secolo il gulden di Judenburg era tra le monete d’oro più importanti dei territori asburgici.",
    "imageAlt": "L’imponente torre storica Stadtturm di Judenburg, fotografata dal basso.",
    "story": "Judenburg sorse su uno sperone roccioso sopra la valle della Mur, all’incrocio di importanti vie commerciali alpine. Il castello è documentato nel 1074 come «Judinburch»; nel 1103 compare un insediamento di mercanti, «mercatus Judenpurch». Intorno al 1224 il borgo ottenne i diritti cittadini e nel XIII secolo fu circondato da mura. La posizione lungo la rotta tra Venezia e Vienna rese Judenburg un centro commerciale di primo piano in Stiria. I privilegi sul commercio del ferro grezzo e dello speik, insieme alla coniazione del gulden locale, ne alimentarono la ricchezza. Nel XIV secolo questa moneta d’oro era tra le più importanti dei territori asburgici. L’imponente Stadtturm, costruita intorno al 1500, ricorda quella prosperità medievale e domina ancora la piazza principale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Judenburg – middeleeuwse handelsstad en historische Stadtturm | Europe Explorer",
    "description": "Ontdek Judenburg in Stiermarken: een middeleeuwse handelsstad op de route tussen Venetië en Wenen, met de markante Stadtturm.",
    "kicker": "Een Stiermarkse stad aan de vroegere handelsroute tussen Venetië en Wenen",
    "lead": "Judenburg groeide op een kruispunt van Alpenroutes. De historische binnenstad herinnert aan de tijd waarin verre handel, ijzer en het slaan van gouden munten de stad welvaart brachten.",
    "support": "Bekijk op de kaart van Europe Explorer de ligging van de historische binnenstad en het omliggende Murdal.",
    "cta": "Ontdek Judenburg op de kaart",
    "storyTitle": "Een handelsstad waarvan de gouden munt in het Habsburgse rijk bekend was",
    "factLabel": "Wist je dat?",
    "fact": "De Judenburger gulden behoorde in de veertiende eeuw tot de belangrijkste gouden munten van de Habsburgse landen.",
    "imageAlt": "De imposante historische Stadtturm van Judenburg, van onderaf gefotografeerd.",
    "story": "Judenburg ontstond op een rotsachtige uitloper boven het Murdal, waar Alpenhandelsroutes elkaar kruisten. Het kasteel wordt in 1074 vermeld als ‘Judinburch’; in 1103 verschijnt een nederzetting van kooplieden, ‘mercatus Judenpurch’. Rond 1224 kreeg de plaats stadsrechten en in de dertiende eeuw werd de stad ommuurd. Door zijn ligging aan de route tussen Venetië en Wenen groeide Judenburg uit tot een belangrijk handelscentrum van Stiermarken. Voorrechten op de handel in ruw ijzer en speik, samen met het slaan van de Judenburger gulden, brachten welvaart. Deze gouden munt behoorde in de veertiende eeuw tot de belangrijkste munten van de Habsburgse landen. De Stadtturm, gebouwd rond 1500, herinnert aan die bloeitijd en bepaalt nog altijd het aanzicht van het centrale plein."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Judenburg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Judenburg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.168233, longitude: 14.661336 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Judenburg', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Judenburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
