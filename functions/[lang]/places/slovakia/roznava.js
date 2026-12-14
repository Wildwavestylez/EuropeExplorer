import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/roznava'
const CITY = { lat: '48.657222', lon: '20.531944' }
const CENTER = { lat: '48.662196', lon: '20.532624', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Ro%C5%BE%C5%88ava_Town_Tower.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Ro%C5%BE%C5%88ava_Town_Tower.jpg',
  author: 'Margoz',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia',
  es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije'
}
const LANGS = {
  cs: {
    locale: 'cs_SK',
    title: 'Rožňava – hornické srdce Horního Gemeru | Europe Explorer',
    description: 'Poznejte Rožňavu: historické hornické město, renesanční strážní věž, náměstí Baníkov a unikátní Rožňavskou Metercii z roku 1513.',
    kicker: 'Město, jehož příběh vyrostl z bohatství hor',
    lead: 'Rožňava spojuje dědictví středověkého hornictví s působivým historickým náměstím. Nad jeho střechami se zvedá renesanční strážní věž a v katedrále se uchovala vzácná malba, která zachycuje svět dávných dolů.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat historické centrum Rožňavy i další místa Horního Gemeru.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Hornické město s příběhem ukrytým v obraze',
    factLabel: 'Věděli jste?',
    fact: 'Rožňavská Metercia z roku 1513 zachycuje v pozadí také výjevy z dobové důlní práce.',
    imageAlt: 'Renesanční strážní věž na náměstí Baníkov v Rožňavě',
    back: 'Zpět na Slovensko',
    story: "Rožňava vyrostla v údolí Slané z hornické osady, kterou sem přivedlo bohatství okolních hor. První písemná zmínka z roku 1291 zachycuje území darované uherským králem Ondřejem III. ostřihomskému arcibiskupovi; městská privilegia získala osada roku 1382. Ve středověku se tu těžilo hlavně zlato a stříbro, později také měď a železná ruda. O někdejší prosperitě svědčí rozlehlé čtvercové náměstí s měšťanskými domy. Uprostřed stojí renesanční strážní věž budovaná v letech 1643–1654, dnes vyhlídka na město a kotlinu. Katedrála Nanebevzetí Panny Marie uchovává Rožňavskou Metercii z roku 1513. Její pozadí zachycuje práci v dolech, vzácné svědectví o průmyslu, který město utvářel. Roku 1776 se Rožňava stala sídlem biskupství a také centrem školství a řemesel Horního Gemeru."
  },
  de: {
    locale: 'de_SK',
    title: 'Rožňava – Bergbaustadt und historisches Herz des Oberen Gemer | Europe Explorer',
    description: 'Entdecken Sie Rožňava mit dem Renaissance-Wachturm, dem großen Marktplatz und der berühmten Tafelmalerei der Rožňavaer Meterzia von 1513.',
    kicker: 'Eine Stadt, geprägt vom Reichtum der Berge',
    lead: 'Rožňava verbindet das Erbe des mittelalterlichen Bergbaus mit einem eindrucksvollen historischen Marktplatz. Über den Dächern erhebt sich der Renaissance-Wachturm; die Kathedrale bewahrt ein seltenes Bild aus der Welt der alten Bergwerke.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt von Rožňava und weitere Orte im Oberen Gemer.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Eine Bergbaustadt mit einer Geschichte im Bild',
    factLabel: 'Schon gewusst?',
    fact: 'Die Rožňavaer Meterzia von 1513 zeigt im Hintergrund auch Szenen der damaligen Bergarbeit.',
    imageAlt: 'Der Renaissance-Wachturm am Platz der Bergleute in Rožňava',
    back: 'Zurück zur Slowakei',
    story: "Rožňava entstand im Tal der Slaná als Bergbausiedlung. Die erste schriftliche Erwähnung stammt aus dem Jahr 1291; Stadtrechte erhielt der Ort 1382. Im Mittelalter wurden vor allem Gold und Silber gewonnen, später auch Kupfer und Eisenerz. Vom einstigen Wohlstand erzählt der große, nahezu quadratische Marktplatz mit seinen Bürgerhäusern. In seiner Mitte steht der zwischen 1643 und 1654 errichtete Renaissance-Wachturm, heute ein Aussichtspunkt über Stadt und Becken. Die Kathedrale Mariä Himmelfahrt bewahrt die Rožňavaer Meterzia, eine Tafelmalerei von 1513. Im Hintergrund zeigt sie Szenen der Bergarbeit – ein seltenes Bildzeugnis jener Industrie, die den Ort prägte. 1776 wurde Rožňava Bischofssitz und zugleich ein Zentrum von Bildung und Handwerk im Oberen Gemer."
  },
  en: {
    locale: 'en_SK',
    title: 'Rožňava – a historic mining town in Upper Gemer | Europe Explorer',
    description: 'Explore Rožňava, with its Renaissance watchtower, spacious miners’ square and the remarkable 1513 Rožňava Metercia painting.',
    kicker: 'A town shaped by the wealth beneath its hills',
    lead: 'Rožňava brings together a medieval mining legacy and a striking historic square. A Renaissance watchtower rises above its rooftops, while the cathedral preserves a rare painting that opens a window onto the world of the old mines.',
    support: 'Explore Rožňava’s historic centre and other places in Upper Gemer on the Europe Explorer map.',
    cta: 'Explore on the map',
    storyTitle: 'A mining town with its story preserved in paint',
    factLabel: 'Did you know?',
    fact: 'The 1513 Rožňava Metercia painting includes scenes of contemporary mining work in its background.',
    imageAlt: 'The Renaissance watchtower in Rožňava’s Miners’ Square',
    back: 'Back to Slovakia',
    story: "Rožňava grew in the Slaná valley from a mining settlement drawn by the mineral wealth of nearby hills. Its first written record dates to 1291, and it received town privileges in 1382. Gold and silver were mined here in the Middle Ages, followed later by copper and iron ore. The town’s former prosperity is visible in its spacious, almost square main square, lined with burgher houses. At its centre rises the Renaissance watchtower, built between 1643 and 1654 and now open as a lookout over the town. The Cathedral of the Assumption preserves the Rožňava Metercia, a panel painting dated 1513. Its background shows mining work, a rare visual record of the industry that shaped the town. In 1776 Rožňava became a bishopric and a centre of education and crafts in Upper Gemer."
  },
  es: {
    locale: 'es_SK',
    title: 'Rožňava – ciudad minera histórica del Alto Gemer | Europe Explorer',
    description: 'Descubre Rožňava, su torre renacentista, la amplia plaza de los Mineros y la singular pintura Metercia de 1513.',
    kicker: 'Una ciudad marcada por la riqueza de sus montañas',
    lead: 'Rožňava reúne el legado de la minería medieval y una plaza histórica de gran amplitud. Su torre renacentista domina los tejados y la catedral conserva una pintura excepcional que permite asomarse al mundo de las antiguas minas.',
    support: 'Explora en el mapa de Europe Explorer el centro histórico de Rožňava y otros lugares del Alto Gemer.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Una ciudad minera con su historia pintada',
    factLabel: '¿Sabías que…?',
    fact: 'La Metercia de Rožňava de 1513 incluye escenas de la actividad minera de la época en el fondo.',
    imageAlt: 'La torre renacentista de la plaza de los Mineros en Rožňava',
    back: 'Volver a Eslovaquia',
    story: "Rožňava nació en el valle del río Slaná como asentamiento minero, atraído por los minerales de las montañas cercanas. Su primera mención escrita data de 1291 y recibió privilegios urbanos en 1382. En la Edad Media se extraían sobre todo oro y plata, y más tarde también cobre y hierro. La antigua prosperidad se reconoce en la amplia plaza casi cuadrada, rodeada de casas burguesas. En el centro se alza la torre renacentista, construida entre 1643 y 1654 y abierta hoy como mirador. La catedral de la Asunción conserva la Metercia de Rožňava, pintura fechada en 1513. Su fondo muestra escenas mineras de la época, testimonio visual de la actividad que dio forma a la ciudad. En 1776 Rožňava se convirtió en sede episcopal y centro educativo y artesanal del Alto Gemer."
  },
  fr: {
    locale: 'fr_SK',
    title: 'Rožňava – cité minière historique du Haut-Gemer | Europe Explorer',
    description: 'Découvrez Rožňava, sa tour Renaissance, sa grande place des Mineurs et la remarquable Metercia peinte en 1513.',
    kicker: 'Une ville façonnée par les richesses de ses montagnes',
    lead: 'Rožňava associe l’héritage minier médiéval à une vaste place historique. La tour Renaissance domine les toits et la cathédrale conserve une peinture rare qui ouvre une fenêtre sur le monde des anciennes mines.',
    support: 'Explorez sur la carte Europe Explorer le centre historique de Rožňava et d’autres lieux du Haut-Gemer.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Une cité minière dont l’histoire est peinte',
    factLabel: 'Le saviez-vous ?',
    fact: 'La Metercia de Rožňava, datée de 1513, montre aussi des scènes de travail minier dans son arrière-plan.',
    imageAlt: 'La tour Renaissance sur la place des Mineurs à Rožňava',
    back: 'Retour en Slovaquie',
    story: "Rožňava s’est développée dans la vallée de la Slaná comme village minier attiré par les richesses des montagnes voisines. Sa première mention écrite date de 1291 et le bourg reçut ses privilèges urbains en 1382. On y extrayait surtout de l’or et de l’argent au Moyen Âge, puis du cuivre et du minerai de fer. L’ancienne prospérité se lit dans la vaste place presque carrée, bordée de maisons bourgeoises. En son centre se dresse la tour Renaissance, construite entre 1643 et 1654 et aujourd’hui ouverte comme belvédère. La cathédrale de l’Assomption conserve la Metercia de Rožňava, peinture datée de 1513. Son arrière-plan montre le travail minier, témoignage rare de l’activité qui a façonné la ville. En 1776, Rožňava devint siège épiscopal et centre d’enseignement et d’artisanat du Haut-Gemer."
  },
  it: {
    locale: 'it_SK',
    title: 'Rožňava – città mineraria storica dell’Alto Gemer | Europe Explorer',
    description: 'Scopri Rožňava, la torre rinascimentale, la grande piazza dei Minatori e la preziosa Metercia dipinta nel 1513.',
    kicker: 'Una città segnata dalle ricchezze delle montagne',
    lead: 'Rožňava unisce l’eredità mineraria medievale a una piazza storica di grande fascino. La torre rinascimentale svetta sui tetti e la cattedrale custodisce un dipinto raro che racconta il mondo delle antiche miniere.',
    support: 'Esplora sulla mappa di Europe Explorer il centro storico di Rožňava e altri luoghi dell’Alto Gemer.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Una città mineraria con una storia dipinta',
    factLabel: 'Lo sapevi?',
    fact: 'La Metercia di Rožňava del 1513 mostra sullo sfondo anche scene del lavoro minerario dell’epoca.',
    imageAlt: 'La torre rinascimentale nella Piazza dei Minatori a Rožňava',
    back: 'Torna in Slovacchia',
    story: "Rožňava nacque nella valle della Slaná come insediamento minerario, attirato dalle risorse delle montagne vicine. La prima menzione scritta risale al 1291 e nel 1382 l’abitato ottenne i privilegi cittadini. Nel Medioevo si estraevano soprattutto oro e argento, in seguito anche rame e ferro. L’antica prosperità è leggibile nell’ampia piazza quasi quadrata, circondata da case borghesi. Al centro si innalza la torre rinascimentale, costruita tra il 1643 e il 1654 e oggi aperta come punto panoramico. La cattedrale dell’Assunzione conserva la Metercia di Rožňava, tavola del 1513. Sullo sfondo compaiono scene minerarie, rara testimonianza dell’attività che ha plasmato la città. Nel 1776 Rožňava divenne sede vescovile e centro di istruzione e artigianato dell’Alto Gemer."
  },
  nl: {
    locale: 'nl_SK',
    title: 'Rožňava – historische mijnstad in Opper-Gemer | Europe Explorer',
    description: 'Ontdek Rožňava met zijn renaissancistische wachttoren, ruime Mijnwerkersplein en de bijzondere Metercia-schildering uit 1513.',
    kicker: 'Een stad gevormd door de rijkdom van de bergen',
    lead: 'Rožňava verbindt een middeleeuws mijnverleden met een indrukwekkend historisch plein. De renaissancistische wachttoren steekt boven de daken uit en de kathedraal bewaart een bijzonder schilderij dat een blik biedt op het leven in de oude mijnen.',
    support: 'Ontdek het historische centrum van Rožňava en andere plekken in Opper-Gemer op de Europe Explorer-kaart.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Een mijnstad met haar geschiedenis in beeld',
    factLabel: 'Wist je dat?',
    fact: 'De Metercia van Rožňava uit 1513 toont op de achtergrond ook scènes uit het mijnwerk van die tijd.',
    imageAlt: 'De renaissancistische wachttoren op het Mijnwerkersplein in Rožňava',
    back: 'Terug naar Slowakije',
    story: "Rožňava ontstond in het dal van de Slaná als mijnwerkersnederzetting, aangetrokken door de ertsen in de omliggende bergen. De eerste schriftelijke vermelding dateert uit 1291; in 1382 kreeg de plaats stadsrechten. In de middeleeuwen werden vooral goud en zilver gewonnen, later ook koper en ijzererts. De vroegere welvaart is nog zichtbaar op het ruime, bijna vierkante plein met zijn burgerhuizen. Midden op het plein staat de renaissancistische wachttoren, gebouwd tussen 1643 en 1654 en nu toegankelijk als uitzichtpunt. In de kathedraal van Maria-Tenhemelopneming hangt de Metercia van Rožňava uit 1513. Op de achtergrond staan taferelen van mijnwerk, een zeldzame bron over de industrie die de stad vormde. In 1776 werd Rožňava bisschopszetel en onderwijscentrum van Opper-Gemer."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })

  const region = regionRegistry.regions.find(item => item.id === 'sk-kosice-region')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }
  const t = LANGS[lang]
  const regionName = region.localized_names?.[lang] || region.name
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Rožňava', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Rožňava', alternateName: ['Rozsnyó', 'Rosenau'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CITY.lat), longitude: Number(CITY.lon) }, containedInPlace: { '@type': 'AdministrativeArea', name: regionName } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}"><meta property="og:image" content="\${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="\${PHOTO.src}">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/slovakia">\${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/\${lang}\${region.route}">\${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Rožňava</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Rožňava</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="2339" height="2886" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}/places/slovakia">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
