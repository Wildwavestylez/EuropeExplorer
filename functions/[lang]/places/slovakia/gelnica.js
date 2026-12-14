import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/gelnica'
const CENTER = { lat: '48.851667', lon: '20.933889', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO =   {
    "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gelnica_Rathaus_Main_building-1.jpg",
    "filePage": "https://commons.wikimedia.org/wiki/File:Gelnica_Rathaus_Main_building-1.jpg",
    "author": "Investigatio",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  }
const COUNTRY = {
  "cs": "Slovensko",
  "de": "Slowakei",
  "en": "Slovakia",
  "es": "Eslovaquia",
  "fr": "Slovaquie",
  "it": "Slovacchia",
  "nl": "Slowakije"
}
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "title": "Gelnica – královské hornické město v údolí Hnilce | Europe Explorer",
    "description": "Objevte Gelnici, historické hornické město Spiše. Poznejte Banícke múzeum, gotický kostel, hradní Zámčisko i příběh měděných dolů.",
    "kicker": "Královské hornické město mezi lesnatými vrchy Spiše",
    "lead": "V údolí Hnilce se Gelnica zapsala do dějin jako významné hornické město. Její středověké doly, gotické památky a staré náměstí dodnes vyprávějí příběh práce, obchodu a života v horách.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat historické centrum Gelnice, její památky i místa v okolní Hnilecké dolině.",
    "cta": "Prozkoumat Gelnici na mapě",
    "storyTitle": "Město, které vyrostlo z rudného bohatství",
    "story": "Gelnica vyrostla v údolí Hnilce mezi zalesněnými svahy Volovských vrchů. První písemná zmínka pochází z roku 1246 a městská práva jí roku 1264 udělil král Béla IV. Středověký rozmach určovalo hornictví: v okolí se dobývala především měď, ale také zlato, stříbro, rtuť, olovo a železná ruda. Město mělo vlastní horní právo, které roku 1327 vystřídalo právo štiavnické. Jeho někdejší význam připomínají zříceniny hradu na kopci Zámčisko i gotický kostel Nanebevzetí Panny Marie. V 19. století se Gelnica proslavila výrobou hřebíků a řetězů, známých po celém Uhersku. Bývalá radnice z roku 1802 dnes hostí Banícke múzeum, kde se příběh práce v Hnilecké dolině proměňuje v konkrétní předměty, nástroje a řemeslnou paměť.",
    "factLabel": "Věděli jste?",
    "fact": "Bývalá gelnická radnice z roku 1802 se stala sídlem Baníckeho múzea, které bylo pro veřejnost otevřeno v roce 1963.",
    "imageAlt": "Bývalá radnice Gelnice s věží, dnes sídlo Baníckeho múzea",
    "back": "Zpět na Slovensko"
  },
  "de": {
    "locale": "de_SK",
    "title": "Gelnica – historische Bergbaustadt im Hnilec-Tal | Europe Explorer",
    "description": "Entdecken Sie Gelnica im Osten der Slowakei: Bergbaumuseum im alten Rathaus, gotische Kirche, Burgruine Zámčisko und die Geschichte des Erzbergbaus.",
    "kicker": "Eine königliche Bergbaustadt zwischen den Wäldern der Volovské Berge",
    "lead": "Im Tal des Hnilec wurde Gelnica zu einem bedeutenden Bergbauzentrum. Mittelalterliche Gruben, gotische Bauwerke und der alte Marktplatz erzählen noch heute von Arbeit, Handel und dem Leben in den Bergen.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die historische Mitte von Gelnica, ihre Sehenswürdigkeiten und Orte im Hnilec-Tal.",
    "cta": "Gelnica auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt vom Reichtum des Erzgebirges",
    "story": "Gelnica liegt im Tal des Hnilec, eingerahmt von den bewaldeten Höhen des Volovské-Gebirges. Erstmals schriftlich erwähnt wurde der Ort 1246; 1264 verlieh König Béla IV. ihm Stadtrechte. Den mittelalterlichen Aufstieg prägte der Bergbau: Vor allem Kupfer, daneben Gold, Silber, Quecksilber, Blei und Eisenerz wurden gewonnen. Gelnica besaß zunächst ein eigenes Bergrecht, das 1327 durch das Bergrecht von Schemnitz ersetzt wurde. An diese Zeit erinnern die Ruinen der Burg auf dem Hügel Zámčisko und die gotische Mariä-Himmelfahrtskirche. Im 19. Jahrhundert wurde die Stadt für ihre Nägel und Ketten bekannt, die im gesamten Königreich Ungarn Absatz fanden. Das ehemalige Rathaus von 1802 beherbergt heute das Bergbaumuseum. Werkzeuge und Exponate erzählen dort von der Arbeit unter Tage.",
    "factLabel": "Schon gewusst?",
    "fact": "Das ehemalige Rathaus von Gelnica stammt aus dem Jahr 1802; seit 1963 befindet sich darin das Bergbaumuseum.",
    "imageAlt": "Das ehemalige Rathaus von Gelnica mit Turm, heute Sitz des Bergbaumuseums",
    "back": "Zurück zur Slowakei"
  },
  "en": {
    "locale": "en_SK",
    "title": "Gelnica – a historic mining town in the Hnilec Valley | Europe Explorer",
    "description": "Explore Gelnica in eastern Slovakia: its Mining Museum, Gothic church, Zámčisko castle ruins and the story of a once-important mining centre.",
    "kicker": "A royal mining town among the wooded hills of Spiš",
    "lead": "In the Hnilec valley, Gelnica grew into one of the region’s historic mining centres. Its medieval mines, Gothic landmarks and old square still tell a story of work, trade and mountain life.",
    "support": "Explore Gelnica’s historic centre, landmarks and places across the Hnilec valley on the Europe Explorer map.",
    "cta": "Explore Gelnica on the map",
    "storyTitle": "A town shaped by the wealth beneath the hills",
    "story": "Gelnica grew in the Hnilec valley, among the wooded ridges of the Volovské Mountains. The town is first recorded in 1246, and King Béla IV granted it town rights in 1264. Mining shaped its medieval fortunes: copper was the principal ore, alongside gold, silver, mercury, lead and iron. Gelnica once had its own mining law, replaced by the mining code of Banská Štiavnica in 1327. The castle ruins on Zámčisko hill and the Gothic Church of the Assumption recall the town’s medieval importance. In the nineteenth century, Gelnica became known across the Kingdom of Hungary for its nails and chains. Its former town hall, built in 1802, now houses the Mining Museum, where tools and exhibits preserve the story of work beneath the hills and the industrial life of the Hnilec valley.",
    "factLabel": "Did you know?",
    "fact": "Gelnica’s former town hall dates from 1802 and has housed the Mining Museum since it opened to the public in 1963.",
    "imageAlt": "Gelnica’s former town hall and its tower, now home to the Mining Museum",
    "back": "Back to Slovakia"
  },
  "es": {
    "locale": "es_SK",
    "title": "Gelnica – histórica ciudad minera del valle del Hnilec | Europe Explorer",
    "description": "Descubre Gelnica, en el este de Eslovaquia: el Museo Minero, la iglesia gótica, las ruinas del castillo de Zámčisko y su pasado minero.",
    "kicker": "Una ciudad minera real entre los bosques de Spiš",
    "lead": "En el valle del Hnilec, Gelnica llegó a ser un importante centro minero de la región. Sus antiguas minas, monumentos góticos y plaza histórica conservan la memoria del trabajo y la vida en las montañas.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico de Gelnica, sus monumentos y otros lugares del valle del Hnilec.",
    "cta": "Explorar Gelnica en el mapa",
    "storyTitle": "Una ciudad marcada por la riqueza del subsuelo",
    "story": "Gelnica creció en el valle del Hnilec, entre las laderas boscosas de los montes Volovské. La primera mención escrita del lugar data de 1246 y el rey Bela IV le concedió derechos de ciudad en 1264. La minería impulsó su prosperidad medieval: se extraían sobre todo cobre, además de oro, plata, mercurio, plomo y hierro. Gelnica contó con un fuero minero propio, sustituido en 1327 por el de Banská Štiavnica. Las ruinas del castillo en la colina Zámčisko y la iglesia gótica de la Asunción recuerdan aquel pasado. En el siglo XIX, la ciudad ganó fama en todo el Reino de Hungría por sus clavos y cadenas. El antiguo ayuntamiento, construido en 1802, alberga hoy el Museo Minero, cuyas herramientas y piezas cuentan la historia del trabajo bajo tierra y de la vida industrial del valle.",
    "factLabel": "¿Sabías que…?",
    "fact": "El antiguo ayuntamiento de Gelnica, construido en 1802, alberga el Museo Minero desde su apertura al público en 1963.",
    "imageAlt": "Antiguo ayuntamiento de Gelnica con su torre, hoy sede del Museo Minero",
    "back": "Volver a Eslovaquia"
  },
  "fr": {
    "locale": "fr_SK",
    "title": "Gelnica – cité minière historique dans la vallée du Hnilec | Europe Explorer",
    "description": "Découvrez Gelnica, dans l’est de la Slovaquie : musée minier, église gothique, ruines du château de Zámčisko et héritage minier.",
    "kicker": "Une ancienne cité minière royale au cœur des collines du Spiš",
    "lead": "Dans la vallée du Hnilec, Gelnica est devenue un important centre minier régional. Ses anciennes mines, ses monuments gothiques et sa place historique racontent encore la vie et le travail dans les montagnes.",
    "support": "Explorez sur la carte Europe Explorer le centre historique de Gelnica, ses monuments et les lieux de la vallée du Hnilec.",
    "cta": "Explorer Gelnica sur la carte",
    "storyTitle": "Une ville façonnée par les richesses du sous-sol",
    "story": "Gelnica s’est développée dans la vallée du Hnilec, au milieu des versants boisés des monts Volovské. Mentionnée dès 1246, elle reçut ses droits urbains du roi Béla IV en 1264. L’exploitation minière a façonné sa prospérité médiévale : on extrayait surtout du cuivre, mais aussi de l’or, de l’argent, du mercure, du plomb et du fer. Son propre droit minier fut remplacé en 1327 par celui de Banská Štiavnica. Les ruines du château sur la colline de Zámčisko et l’église gothique de l’Assomption rappellent cette époque. Au XIXe siècle, Gelnica était réputée dans tout le royaume de Hongrie pour ses clous et ses chaînes. L’ancien hôtel de ville, construit en 1802, abrite aujourd’hui le musée minier, où outils et objets racontent le travail souterrain et la vie industrielle de la vallée.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’ancien hôtel de ville de Gelnica date de 1802 et abrite le musée minier depuis son ouverture au public en 1963.",
    "imageAlt": "Ancien hôtel de ville de Gelnica et sa tour, aujourd’hui musée minier",
    "back": "Retour en Slovaquie"
  },
  "it": {
    "locale": "it_SK",
    "title": "Gelnica – storica città mineraria nella valle dell’Hnilec | Europe Explorer",
    "description": "Scopri Gelnica, nella Slovacchia orientale: il Museo Minerario, la chiesa gotica, le rovine del castello Zámčisko e la sua storia mineraria.",
    "kicker": "Una città mineraria reale tra i boschi dello Spiš",
    "lead": "Nella valle del fiume Hnilec, Gelnica divenne un importante centro minerario della regione. Miniere medievali, monumenti gotici e la piazza storica raccontano ancora il lavoro e la vita in montagna.",
    "support": "Esplora sulla mappa di Europe Explorer il centro storico di Gelnica, i suoi monumenti e i luoghi della valle dell’Hnilec.",
    "cta": "Esplora Gelnica sulla mappa",
    "storyTitle": "Una città plasmata dalle ricchezze del sottosuolo",
    "story": "Gelnica si sviluppò nella valle del fiume Hnilec, tra i pendii boscosi dei monti Volovské. La prima attestazione scritta risale al 1246 e nel 1264 il re Béla IV le concesse i diritti di città. L’attività mineraria ne segnò la prosperità medievale: si estraevano soprattutto rame, ma anche oro, argento, mercurio, piombo e ferro. Gelnica ebbe un proprio diritto minerario, sostituito nel 1327 da quello di Banská Štiavnica. Le rovine del castello sulla collina Zámčisko e la chiesa gotica dell’Assunzione ricordano quel passato. Nell’Ottocento la città divenne famosa in tutto il Regno d’Ungheria per la produzione di chiodi e catene. L’antico municipio, costruito nel 1802, ospita oggi il Museo Minerario: strumenti e reperti raccontano il lavoro nelle miniere e la vita della valle dell’Hnilec.",
    "factLabel": "Lo sapevi?",
    "fact": "L’antico municipio di Gelnica risale al 1802 e ospita il Museo Minerario, aperto al pubblico nel 1963.",
    "imageAlt": "Antico municipio di Gelnica con la sua torre, oggi sede del Museo Minerario",
    "back": "Torna in Slovacchia"
  },
  "nl": {
    "locale": "nl_SK",
    "title": "Gelnica – historische mijnstad in het Hnilecdal | Europe Explorer",
    "description": "Ontdek Gelnica in Oost-Slowakije: het Mijnmuseum, de gotische kerk, de kasteelruïne Zámčisko en het rijke mijnverleden.",
    "kicker": "Een koninklijke mijnstad tussen de beboste heuvels van Spiš",
    "lead": "In het dal van de Hnilec groeide Gelnica uit tot een belangrijk mijnbouwcentrum. De middeleeuwse mijnen, gotische monumenten en het oude plein vertellen nog altijd over werk, handel en het leven in de bergen.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum van Gelnica, de bezienswaardigheden en plekken in het Hnilecdal.",
    "cta": "Ontdek Gelnica op de kaart",
    "storyTitle": "Een stad gevormd door rijkdom onder de heuvels",
    "story": "Gelnica ligt in het Hnilecdal, aan de rand van het Volovskégebergte. De plaats wordt voor het eerst schriftelijk vermeld in 1246; koning Béla IV verleende haar in 1264 stadsrechten. Mijnbouw bepaalde de middeleeuwse bloei: vooral koper werd gewonnen, maar ook goud, zilver, kwik, lood en ijzererts. Gelnica had een eigen mijnrecht, dat in 1327 werd vervangen door het mijnrecht van Banská Štiavnica. De kasteelruïnes op de heuvel Zámčisko en de gotische Maria-Tenhemelopnemingskerk herinneren aan die tijd. In de negentiende eeuw werden de spijkers en kettingen uit Gelnica in het hele Koninkrijk Hongarije bekend. Het voormalige stadhuis uit 1802 huisvest nu het Mijnmuseum, waar gereedschap en voorwerpen het verhaal vertellen van het werk onder de grond en het industriële leven in het Hnilecdal.",
    "factLabel": "Wist je dat?",
    "fact": "Het voormalige stadhuis van Gelnica dateert uit 1802 en huisvest sinds 1963 het Mijnmuseum.",
    "imageAlt": "Het voormalige stadhuis van Gelnica met toren, nu het Mijnmuseum",
    "back": "Terug naar Slowakije"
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
    { '@type': 'ListItem', position: 3, name: 'Gelnica', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Gelnica', alternateName: ['Göllnitz', 'Gylnychbanya'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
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
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/\${lang}/places/slovakia">\${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/\${lang}\${region.route}">\${escapeHtml(regionName)}</a><span aria-hidden="true">›</span><span aria-current="page">Gelnica</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Gelnica</h1><p class="lead">\${escapeHtml(t.lead)}</p><p class="map-support">\${escapeHtml(t.support)}</p><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="\${PHOTO.src}" width="2666" height="2046" alt="\${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: \${PHOTO.author} · <a href="\${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="\${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">\${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">\${escapeHtml(t.storyTitle)}</h2><p>\${escapeHtml(t.story)}</p><div class="fact"><strong>\${escapeHtml(t.factLabel)}</strong> \${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/\${lang}/places/slovakia">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
