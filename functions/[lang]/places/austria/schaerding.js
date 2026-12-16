import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schaerding'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-schaerding'
const CENTER = { lat: '48.45698', lon: '13.43198', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Sch%C3%A4rding_-_Obere_Stadtplatz_bzw._die_Silberzeile.JPG/960px-Sch%C3%A4rding_-_Obere_Stadtplatz_bzw._die_Silberzeile.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Sch%C3%A4rding_-_Obere_Stadtplatz_bzw._die_Silberzeile.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 507
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Schärding – barokní město na břehu Innu | Europe Explorer",
    "description": "Poznejte Schärding: barevnou Silberzeile, historické brány, staré město a příběh někdejšího bavorského pohraničí.",
    "kicker": "Barevná barokní fasáda na staré obchodní cestě po Innu",
    "lead": "Na břehu Innu stojí Schärding, město s pastelovou řadou štítových domů, které připomínají dobu, kdy řeka spojovala Bavorsko s Podunajím a obchod přinášel bohatství i proměnlivé hranice.",
    "support": "Prozkoumejte Silberzeile, historické brány i nábřeží Innu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Schärding na mapě",
    "storyTitle": "Město, jehož dějiny psala řeka a proměnlivá hranice",
    "factLabel": "Věděli jste?",
    "fact": "Schärding a celý Innviertel patřily téměř pět století k Bavorsku; Rakousku připadly až roku 1779.",
    "imageAlt": "Pastelové barokní štítové domy Silberzeile na Horním náměstí v Schärdingu",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Schärding vyrostl na břehu Innu, který po staletí přivážel zboží i nové vlivy. Osada Scardinga je v pasovské listině doložena už v letech 804–806. Ve středověku přinesla lodní doprava a obchod se solí, obilím, vínem, rudami, sklem, dobytkem i textilem městu prosperitu. Jeho nejznámější obraz vytváří Silberzeile: řada sedmnácti barevných štítových domů na Horním náměstí, jejichž pastelové odstíny připomínají někdejší cechovní barvy. Strategickou polohu dokládají staré brány a věže i střídání bavorských a rakouských vládců. Od míru ze Schärdingu roku 1369 až do míru v Těšíně roku 1779 patřilo město s Innviertelem Bavorsku. Války a požáry, zvláště ničivé události roku 1809, poškodily historické jádro. Jeho ochrana začala postupně v roce 1966."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Schärding – Barockstadt am Ufer des Inns | Europe Explorer",
    "description": "Entdecken Sie Schärding mit der farbenfrohen Silberzeile, historischen Stadttoren und seiner bewegten Geschichte zwischen Bayern und Österreich.",
    "kicker": "Barocke Farbenpracht an einer alten Handelsstraße",
    "lead": "Am Inn liegt Schärding mit einer pastellfarbenen Reihe barocker Giebelhäuser. Sie erinnert an die Zeit, als der Fluss Bayern mit dem Donauraum verband und Handel Reichtum und wechselnde Grenzen brachte.",
    "support": "Entdecken Sie Silberzeile, Stadttore und die Innpromenade auf der Europe-Explorer-Karte.",
    "cta": "Schärding auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt vom Fluss und einer bewegten Grenze",
    "factLabel": "Schon gewusst?",
    "fact": "Schärding und das Innviertel gehörten fast fünf Jahrhunderte zu Bayern und kamen erst 1779 zu Österreich.",
    "imageAlt": "Pastellfarbene barocke Giebelhäuser der Silberzeile am Oberen Stadtplatz in Schärding",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Schärding entstand am Inn. Die Siedlung Scardinga ist in einer Passauer Urkunde für 804–806 belegt. Im Mittelalter machten Schifffahrt und Handel mit Salz, Getreide, Wein, Erzen, Glas, Vieh und Textilien den Ort wohlhabend. Bekannt ist die Silberzeile: siebzehn farbige Giebelhäuser am Oberen Stadtplatz, deren Pastelltöne an die Farben der einstigen Zünfte erinnern. Tore und Türme zeugen von der strategischen Lage. Der Fluss blieb Lebensader. Vom Frieden von Schärding 1369 bis zum Frieden von Teschen 1779 gehörten Stadt und Innviertel zu Bayern. Kriege und Brände, besonders die Zerstörungen von 1809, beschädigten die Altstadt schwer. Seit 1966 werden ihre historischen Häuser schrittweise unter Denkmalschutz gestellt."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Schärding – a Baroque town on the River Inn | Europe Explorer",
    "description": "Discover Schärding, its colourful Silberzeile, historic town gates and layered past on the former Bavarian-Austrian frontier.",
    "kicker": "Baroque colour on an old river trading route",
    "lead": "On the banks of the Inn, Schärding is known for a pastel row of ornate gabled houses. They recall when the river linked Bavaria with the Danube region and trade brought prosperity to a changing frontier.",
    "support": "Explore the Silberzeile, historic gates and the Inn riverfront on the Europe Explorer map.",
    "cta": "Explore Schärding on the map",
    "storyTitle": "A town shaped by its river and a changing frontier",
    "factLabel": "Did you know?",
    "fact": "Schärding and the Innviertel belonged to Bavaria for almost five centuries, becoming Austrian only in 1779.",
    "imageAlt": "Pastel Baroque gabled houses of the Silberzeile on Schärding’s Upper Town Square",
    "back": "Back to the Upper Austria guide",
    "story": "Schärding grew beside the Inn. The settlement of Scardinga is recorded in a Passau document as early as 804–806. In the Middle Ages, shipping and trade in salt, grain, wine, ore, glass, livestock and textiles made it prosperous. Its best-known sight is the Silberzeile: seventeen colourful gabled houses on the Upper Town Square, whose pastel façades echo old guild colours. Former gates and towers recall the town’s strategic position. From the Peace of Schärding in 1369 until the Treaty of Teschen in 1779, the town and the Innviertel belonged to Bavaria. Wars and fires, especially the destruction of 1809, badly damaged the old town. Since 1966, its historic buildings have been placed under heritage protection in stages."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schärding – ciudad barroca a orillas del río Eno | Europe Explorer",
    "description": "Descubre Schärding, la colorida Silberzeile, sus antiguas puertas y su historia fronteriza entre Baviera y Austria.",
    "kicker": "Color barroco junto a una antigua ruta fluvial",
    "lead": "A orillas del río Eno se encuentra Schärding, conocido por sus casas barrocas de fachadas pastel. Recuerdan cuando el río unía Baviera con el Danubio y el comercio aportaba riqueza a una frontera cambiante.",
    "support": "Explora la Silberzeile, las antiguas puertas y el paseo junto al Eno en el mapa de Europe Explorer.",
    "cta": "Explorar Schärding en el mapa",
    "storyTitle": "Una ciudad marcada por el río y una frontera cambiante",
    "factLabel": "¿Sabías que…?",
    "fact": "Schärding y el Innviertel pertenecieron a Baviera durante casi cinco siglos y pasaron a Austria en 1779.",
    "imageAlt": "Casas barrocas de colores pastel de la Silberzeile en la plaza alta de Schärding",
    "back": "Volver a la guía de Alta Austria",
    "story": "Schärding creció junto al río Eno, que durante siglos llevó mercancías e influencias hasta la ciudad. Scardinga aparece en una escritura de Passau de los años 804–806. En la Edad Media, la navegación y el comercio de sal, cereales, vino, minerales, vidrio, ganado y tejidos dieron prosperidad al lugar. Su imagen más conocida es la Silberzeile: diecisiete casas con frontones de colores en la plaza alta, cuyas fachadas pastel recuerdan los tonos de los antiguos gremios. Desde la Paz de Schärding de 1369 hasta el Tratado de Teschen de 1779, la ciudad y el Innviertel pertenecieron a Baviera. Las guerras y los incendios, especialmente la destrucción de 1809, dañaron el casco antiguo. Desde 1966, sus edificios históricos reciben protección patrimonial por etapas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Schärding – ville baroque au bord de l’Inn | Europe Explorer",
    "description": "Découvrez Schärding, sa Silberzeile aux façades colorées, ses anciennes portes et son histoire entre Bavière et Autriche.",
    "kicker": "Les couleurs du baroque sur une ancienne route fluviale",
    "lead": "Au bord de l’Inn, Schärding se distingue par ses maisons baroques aux façades pastel. Elles rappellent l’époque où le fleuve reliait la Bavière au Danube et où le commerce enrichissait une région aux frontières mouvantes.",
    "support": "Explorez la Silberzeile, les anciennes portes et les quais de l’Inn sur la carte Europe Explorer.",
    "cta": "Explorer Schärding sur la carte",
    "storyTitle": "Une ville façonnée par le fleuve et une frontière mouvante",
    "factLabel": "Le saviez-vous ?",
    "fact": "Schärding et l’Innviertel appartinrent à la Bavière pendant près de cinq siècles, jusqu’à leur rattachement à l’Autriche en 1779.",
    "imageAlt": "Maisons baroques aux façades pastel de la Silberzeile sur la place haute de Schärding",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Schärding s’est développée au bord de l’Inn, qui a transporté marchandises et influences pendant des siècles. L’habitat de Scardinga est attesté dans un document de Passau daté de 804–806. Au Moyen Âge, la navigation et le commerce du sel, des céréales, du vin, des minerais, du verre, du bétail et des textiles ont fait la prospérité de la ville. Son image la plus célèbre est la Silberzeile : dix-sept maisons à pignons colorés sur la place haute, dont les tons pastel évoquent les anciennes corporations. De la paix de Schärding en 1369 au traité de Teschen en 1779, la ville et l’Innviertel appartinrent à la Bavière. Les guerres et les incendies, surtout les destructions de 1809, endommagèrent la vieille ville. Depuis 1966, ses maisons sont protégées au titre du patrimoine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Schärding – città barocca sulle rive dell’Inn | Europe Explorer",
    "description": "Scopri Schärding, la colorata Silberzeile, le antiche porte cittadine e la sua storia di confine tra Baviera e Austria.",
    "kicker": "Colori barocchi lungo un’antica via fluviale",
    "lead": "Sulle rive dell’Inn sorge Schärding, famosa per le case barocche dai frontoni color pastello. Ricordano il tempo in cui il fiume collegava la Baviera al Danubio e il commercio portava ricchezza e confini mutevoli.",
    "support": "Esplora la Silberzeile, le porte storiche e il lungofiume dell’Inn sulla mappa di Europe Explorer.",
    "cta": "Esplora Schärding sulla mappa",
    "storyTitle": "Una città plasmata dal fiume e da una frontiera mutevole",
    "factLabel": "Lo sapevi?",
    "fact": "Schärding e l’Innviertel appartennero alla Baviera per quasi cinque secoli, fino al passaggio all’Austria nel 1779.",
    "imageAlt": "Case barocche dai frontoni pastello della Silberzeile nella piazza alta di Schärding",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Schärding crebbe sulle rive dell’Inn, che per secoli portò merci e influenze nella città. L’insediamento di Scardinga è attestato in un documento di Passau negli anni 804–806. Nel Medioevo la navigazione e il commercio di sale, cereali, vino, minerali, vetro, bestiame e tessuti resero prospero il centro. La sua immagine più nota è la Silberzeile: diciassette case dai frontoni colorati sulla piazza alta, con facciate pastello che richiamano i colori delle antiche corporazioni. Dalla Pace di Schärding del 1369 al Trattato di Teschen del 1779, la città e l’Innviertel appartennero alla Baviera. Guerre e incendi, soprattutto le distruzioni del 1809, danneggiarono il centro storico. Dal 1966 le sue case storiche sono state progressivamente tutelate."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Schärding – barokstad aan de rivier de Inn | Europe Explorer",
    "description": "Ontdek Schärding met de kleurrijke Silberzeile, historische stadspoorten en een bewogen verleden tussen Beieren en Oostenrijk.",
    "kicker": "Barokke kleuren langs een oude handelsrivier",
    "lead": "Aan de Inn ligt Schärding, bekend om een rij barokke gevelhuizen in pasteltinten. Ze herinneren aan de tijd waarin de rivier Beieren met het Donaugebied verbond en handel welvaart bracht in een streek met wisselende grenzen.",
    "support": "Verken de Silberzeile, historische stadspoorten en de promenade langs de Inn op de kaart van Europe Explorer.",
    "cta": "Ontdek Schärding op de kaart",
    "storyTitle": "Een stad gevormd door de rivier en een veranderende grens",
    "factLabel": "Wist je dat?",
    "fact": "Schärding en het Innviertel hoorden bijna vijf eeuwen bij Beieren en werden pas in 1779 Oostenrijks.",
    "imageAlt": "Pastelkleurige barokke gevelhuizen van de Silberzeile aan het Oberer Stadtplatz in Schärding",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Schärding groeide aan de Inn, die eeuwenlang goederen en invloeden naar de stad bracht. De nederzetting Scardinga wordt al in een oorkonde uit Passau uit 804–806 genoemd. In de middeleeuwen maakten scheepvaart en handel in zout, graan, wijn, ertsen, glas, vee en textiel de plaats welvarend. Het bekendste stadsbeeld is de Silberzeile: zeventien kleurrijke gevelhuizen aan het Oberer Stadtplatz, met pasteltinten die verwijzen naar oude gildekleuren. Van de Vrede van Schärding in 1369 tot het Verdrag van Teschen in 1779 behoorden de stad en het Innviertel tot Beieren. Oorlogen en branden, vooral de verwoestingen van 1809, beschadigden de oude binnenstad zwaar. Sinds 1966 worden de historische huizen stapsgewijs beschermd als erfgoed."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
    zoom: CENTER.zoom, lang
  }).toString()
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
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Schärding</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Schärding',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.45698, longitude: 13.43198 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Schärding', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schärding</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="507" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
