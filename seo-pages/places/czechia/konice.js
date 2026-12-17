const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/konice'
const CENTER = { lat: '49.5903', lon: '16.8897', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Konice%2C_z%C3%A1mek_a_v%C4%9B%C5%BE_kostela.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Konice,_z%C3%A1mek_a_v%C4%9B%C5%BE_kostela.jpg',
  author: 'Palickap',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale:'cs_CZ',
    title:'Konice – barokní zámek, kostel a příběh staré obchodní cesty | Europe Explorer',
    description:'Poznejte Konici v Drahanské vrchovině. Objevte barokní zámek, kostel Narození Panny Marie a historii města na staré obchodní cestě.',
    kicker:'Město Drahanské vrchoviny s barokním srdcem',
    lead:'Konice se rozkládá v údolí říčky Jesenky, mezi lesy, loukami a zvlněnou krajinou Drahanské vrchoviny. Její podobu dodnes určuje barokní zámek s kostelem, jejichž příběh začal u středověké tvrze střežící důležitou cestu mezi Čechami a Moravou.',
    support:'Na mapě Europe Exploreru můžete prozkoumat historické centrum Konice i další zajímavá místa v okolní krajině.',
    cta:'Prozkoumat na mapě',
    storyTitle:'Od strážní tvrze k barokní rezidenci',
    story:'První písemná zmínka o Konici pochází z 1. září 1200. Na místě dnešního zámku tehdy stála tvrz, která chránila obchodní cestu mezi Čechami a Moravou. Později se stala sídlem panství, které více než dvě století vlastnili páni ze Švábenic. Roku 1699 získal Konicko premonstrátský klášter Hradisko u Olomouce. Opat Norbert Želecký z Počenic nechal přestavět kostel Narození Panny Marie a na místě zpustlé tvrze vystavět barokní zámek. Dokončen byl kolem let 1705–1706 jako letní rezidence řádu. Čtyřkřídlá budova s nádvořím a arkádami tvoří s kostelem výrazný celek, který dodnes určuje podobu centra. Po zrušení kláštera přešel majetek do státní správy a roku 1825 zámek koupil brněnský podnikatel Karel Příza. Konice tak uchovává příběh proměny středověké tvrze v barokní sídlo.',
    factLabel:'Věděli jste?',
    fact:'Konice získala městský statut v roce 1970. Její historický příběh je však doložen už od roku 1200.',
    imageAlt:'Barokní zámek Konice a věž kostela Narození Panny Marie',
    back:'Zpět na Europe Explorer'
  },
  de: {
    locale:'de_DE',
    title:'Konice – Barockschloss, Kirche und alte Handelswege | Europe Explorer',
    description:'Entdecken Sie Konice im Drahany-Bergland: das Barockschloss, die Geburtskirche Mariens und die Geschichte eines alten Handelswegs zwischen Böhmen und Mähren.',
    kicker:'Eine Stadt im Drahany-Bergland mit barockem Mittelpunkt',
    lead:'Konice liegt im Tal des Flüsschens Jesenka, zwischen Wäldern, Wiesen und den sanften Höhen des Drahany-Berglands. Das Stadtbild prägt bis heute ein Barockschloss mit Kirche, dessen Geschichte an einer mittelalterlichen Festung an einer wichtigen Handelsroute begann.',
    support:'Auf der Europe-Explorer-Karte können Sie die historische Mitte von Konice und weitere interessante Orte der umliegenden Landschaft entdecken.',
    cta:'Auf der Karte entdecken',
    storyTitle:'Von der Wegefestung zur barocken Residenz',
    story:'Die erste schriftliche Erwähnung von Konice stammt vom 1. September 1200. An der Stelle des heutigen Schlosses stand eine Festung, die einen Handelsweg zwischen Böhmen und Mähren schützen sollte. 1699 erwarb das Prämonstratenserkloster Hradisko bei Olmütz das Gebiet. Abt Norbert Želecký z Počenic ließ die Geburtskirche Mariens umbauen und auf den Ruinen der Festung ein Barockschloss errichten, das um 1705–1706 als Sommerresidenz des Ordens vollendet wurde. Der vierflügelige Bau mit Innenhof und Arkaden bildet mit der Kirche das markante Ensemble im Zentrum. Nach der Aufhebung des Klosters gelangte das Gut in staatliche Verwaltung; 1825 kaufte der Brünner Unternehmer Karel Příza das Schloss. Konice erzählt so von einer mittelalterlichen Festung, die zum barocken Herrschaftssitz wurde.',
    factLabel:'Schon gewusst?',
    fact:'Konice erhielt 1970 das Stadtrecht. Seine schriftlich belegte Geschichte reicht jedoch bis ins Jahr 1200 zurück.',
    imageAlt:'Das Barockschloss Konice und der Turm der Geburtskirche Mariens',
    back:'Zurück zu Europe Explorer'
  },
  en: {
    locale:'en_US',
    title:'Konice – a Baroque château, church and old trade route | Europe Explorer',
    description:'Explore Konice in the Drahany Highlands, with its Baroque château, Church of the Nativity of the Virgin Mary and history on an old route between Bohemia and Moravia.',
    kicker:'A Drahany Highlands town with a Baroque heart',
    lead:'Konice sits in the valley of the Jesenka stream, amid the woods, meadows and rolling terrain of the Drahany Highlands. Its character is still shaped by a Baroque château and church whose story began with a medieval stronghold guarding an important route between Bohemia and Moravia.',
    support:'Explore Konice’s historic centre and other places in the surrounding countryside on the Europe Explorer map.',
    cta:'Explore on the map',
    storyTitle:'From a roadside stronghold to a Baroque residence',
    story:'The first written record of Konice dates to 1 September 1200. A fortified manor stood on the site of today’s château, guarding a trade route between Bohemia and Moravia. In 1699 the Premonstratensian monastery of Hradisko near Olomouc acquired the domain. Abbot Norbert Želecký z Počenic commissioned a Baroque château and the rebuilding of the nearby Church of the Nativity of the Virgin Mary; completed around 1705–1706, it served as a summer residence for the order. Its four wings enclose a courtyard with arcades, forming the ensemble that still defines the town centre. After the monastery was dissolved, the estate passed to the state and Brno industrialist Karel Příza bought the château in 1825. Konice preserves the story of a medieval stronghold transformed into a Baroque residence.',
    factLabel:'Did you know?',
    fact:'Konice received town status in 1970, although its documented history reaches back to 1200.',
    imageAlt:'The Baroque château of Konice beside the tower of the Church of the Nativity of the Virgin Mary',
    back:'Back to Europe Explorer'
  },
  es: {
    locale:'es_ES',
    title:'Konice – castillo barroco, iglesia y antigua ruta comercial | Europe Explorer',
    description:'Descubre Konice, en las Tierras Altas de Drahany: su castillo barroco, la iglesia de la Natividad de la Virgen María y su historia junto a una antigua ruta entre Bohemia y Moravia.',
    kicker:'Una ciudad de las Tierras Altas de Drahany con corazón barroco',
    lead:'Konice se extiende por el valle del arroyo Jesenka, entre bosques, prados y colinas suaves de las Tierras Altas de Drahany. Su silueta sigue marcada por un castillo barroco y una iglesia cuya historia comenzó con una fortaleza medieval que protegía una importante ruta entre Bohemia y Moravia.',
    support:'Explora el centro histórico de Konice y otros lugares del paisaje cercano en el mapa de Europe Explorer.',
    cta:'Explorar en el mapa',
    storyTitle:'De fortaleza del camino a residencia barroca',
    story:'La primera mención escrita de Konice data del 1 de septiembre de 1200. En el lugar del castillo actual existía una fortaleza que protegía una ruta comercial entre Bohemia y Moravia. En 1699 pasó al monasterio de Hradisko, cerca de Olomouc. El abad Norbert Želecký z Počenic impulsó la reconstrucción de la iglesia de la Natividad de la Virgen María y un castillo barroco sobre las ruinas de la fortaleza; terminado hacia 1705–1706, sirvió como residencia de verano de la orden. Sus cuatro alas rodean un patio con arcadas y forman el conjunto que define el centro de Konice. Tras la disolución del monasterio, la propiedad pasó al Estado y en 1825 el empresario de Brno Karel Příza compró el castillo. El edificio conserva la memoria de una fortaleza medieval convertida en residencia barroca.',
    factLabel:'¿Sabías que…?',
    fact:'Konice obtuvo el título de ciudad en 1970, aunque su historia documentada se remonta al año 1200.',
    imageAlt:'El castillo barroco de Konice y la torre de la iglesia de la Natividad de la Virgen María',
    back:'Volver a Europe Explorer'
  },
  fr: {
    locale:'fr_FR',
    title:'Konice – château baroque, église et ancienne route commerciale | Europe Explorer',
    description:'Découvrez Konice dans les hauteurs de Drahany : son château baroque, l’église de la Nativité de la Vierge Marie et son histoire sur une ancienne route entre Bohême et Moravie.',
    kicker:'Une ville des hauteurs de Drahany au cœur baroque',
    lead:'Konice s’étend dans la vallée du ruisseau Jesenka, entre forêts, prairies et collines douces des hauteurs de Drahany. Son paysage urbain reste dominé par un château baroque et une église, dont l’histoire commence avec une forteresse médiévale protégeant une importante route entre la Bohême et la Moravie.',
    support:'Explorez le centre historique de Konice et les lieux intéressants de la campagne environnante sur la carte Europe Explorer.',
    cta:'Explorer sur la carte',
    storyTitle:'D’une forteresse de passage à une résidence baroque',
    story:'La première mention écrite de Konice date du 1er septembre 1200. À l’emplacement du château actuel se dressait une forteresse protégeant une route commerciale entre la Bohême et la Moravie. En 1699, le domaine fut acquis par le monastère prémontré de Hradisko, près d’Olomouc. L’abbé Norbert Želecký z Počenic fit reconstruire l’église de la Nativité de la Vierge Marie et édifier un château baroque sur les vestiges de la forteresse ; achevé vers 1705–1706, il servit de résidence d’été à l’ordre. Ses quatre ailes entourent une cour à arcades et forment avec l’église l’ensemble qui caractérise le centre-ville. En 1825, l’industriel de Brno Karel Příza acheta le château. Konice garde ainsi la mémoire d’une forteresse médiévale devenue résidence baroque.',
    factLabel:'Le saviez-vous ?',
    fact:'Konice a obtenu le statut de ville en 1970, mais son histoire attestée par les sources remonte à 1200.',
    imageAlt:'Le château baroque de Konice et le clocher de l’église de la Nativité de la Vierge Marie',
    back:'Retour à Europe Explorer'
  },
  it: {
    locale:'it_IT',
    title:'Konice – castello barocco, chiesa e antica via commerciale | Europe Explorer',
    description:'Scopri Konice, negli altopiani di Drahany: il castello barocco, la chiesa della Natività della Vergine Maria e la storia di un’antica via tra Boemia e Moravia.',
    kicker:'Una città degli altopiani di Drahany dal cuore barocco',
    lead:'Konice si sviluppa nella valle del torrente Jesenka, tra boschi, prati e colline dolci degli altopiani di Drahany. Il suo profilo è ancora dominato da un castello barocco e da una chiesa, la cui storia iniziò con una fortezza medievale a guardia di un’importante via tra Boemia e Moravia.',
    support:'Esplora il centro storico di Konice e altri luoghi del paesaggio circostante sulla mappa di Europe Explorer.',
    cta:'Esplora sulla mappa',
    storyTitle:'Da fortezza sulla strada a residenza barocca',
    story:'La prima menzione scritta di Konice risale al 1º settembre 1200. Sul luogo dell’attuale castello sorgeva una fortezza che proteggeva una via commerciale tra Boemia e Moravia. Nel 1699 la tenuta fu acquistata dal monastero premonstratense di Hradisko, vicino a Olomouc. L’abate Norbert Želecký z Počenic fece ricostruire la chiesa della Natività della Vergine Maria e costruire un castello barocco sulle rovine della fortezza; completato intorno al 1705–1706, divenne la residenza estiva dell’ordine. Le quattro ali racchiudono un cortile con arcate e formano con la chiesa il complesso che caratterizza il centro. Nel 1825 l’industriale di Brno Karel Příza acquistò il castello. Konice conserva la storia di una fortezza medievale trasformata in residenza barocca.',
    factLabel:'Lo sapevi?',
    fact:'Konice ottenne lo status di città nel 1970, ma la sua storia documentata risale al 1200.',
    imageAlt:'Il castello barocco di Konice e la torre della chiesa della Natività della Vergine Maria',
    back:'Torna a Europe Explorer'
  },
  nl: {
    locale:'nl_NL',
    title:'Konice – barok kasteel, kerk en oude handelsroute | Europe Explorer',
    description:'Ontdek Konice in het Drahany-hoogland: het barokke kasteel, de Geboortekerk van Maria en de geschiedenis van een oude handelsroute tussen Bohemen en Moravië.',
    kicker:'Een stad in het Drahany-hoogland met een barok hart',
    lead:'Konice ligt in het dal van het beekje Jesenka, tussen bossen, weiden en de glooiende heuvels van het Drahany-hoogland. Het stadsbeeld wordt nog altijd bepaald door een barok kasteel en een kerk, waarvan het verhaal begon bij een middeleeuwse burcht die een belangrijke route tussen Bohemen en Moravië bewaakte.',
    support:'Ontdek het historische centrum van Konice en andere bijzondere plekken in het omliggende landschap op de Europe Explorer-kaart.',
    cta:'Ontdek op de kaart',
    storyTitle:'Van routeburcht tot barokke residentie',
    story:'De eerste schriftelijke vermelding van Konice dateert van 1 september 1200. Op de plek van het huidige kasteel stond een burcht die een handelsroute tussen Bohemen en Moravië beschermde. In 1699 kocht het premonstratenzer klooster Hradisko bij Olomouc het gebied. Abt Norbert Želecký z Počenic liet de Geboortekerk van Maria verbouwen en op de ruïnes van de burcht een barok kasteel bouwen; rond 1705–1706 werd het voltooid als zomerresidentie van de orde. De vier vleugels omsluiten een binnenplaats met arcaden en vormen samen met de kerk het ensemble dat het centrum bepaalt. In 1825 kocht de ondernemer Karel Příza uit Brno het kasteel. Konice bewaart zo het verhaal van een middeleeuwse burcht die een barokke residentie werd.',
    factLabel:'Wist je dat?',
    fact:'Konice kreeg in 1970 de status van stad, maar de schriftelijk vastgelegde geschiedenis gaat terug tot 1200.',
    imageAlt:'Het barokke kasteel van Konice en de toren van de Geboortekerk van Maria',
    back:'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: 'Konice', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Konice', alternateName: ['Konitz'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.5903, longitude: 16.8897 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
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
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Konice</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Konice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4865" height="3642" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
