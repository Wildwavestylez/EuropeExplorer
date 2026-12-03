import { westBohemiaBreadcrumb, westBohemiaRelated } from '../../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prestice'
const CENTER = { lat: '49.570022', lon: '13.328608', zoom: '17' }
const LANGS = {
  cs: {
    locale: 'cs_CZ', title: 'Přeštice – monumentální barokní chrám Nanebevzetí Panny Marie | Europe Explorer',
    description: 'Poznejte Přeštice a jejich nepřehlédnutelnou dominantu: barokní chrám Nanebevzetí Panny Marie od Kiliána Ignáce Dientzenhofera.',
    eyebrow: 'ČESKO · ZÁPADNÍ ČECHY', kicker: 'Město, nad kterým se zvedá monumentální barokní chrám',
    lead: 'Při cestě z Plzně směrem na Klatovy se nad Přešticemi objeví výrazná červenobílá silueta chrámu, který patří k nejpůsobivějším barokním stavbám západních Čech.',
    hook: 'Přeštice leží v údolí Úhlavy na staré cestě z Plzeňska směrem do Bavor. První písemná zmínka o zdejší trhové vsi pochází z roku 1226; o třináct let později získal Přeštice kladrubský benediktinský klášter a zřídil zde probošství. Právě benediktini se v 18. století zasloužili o stavbu monumentálního poutního chrámu Nanebevzetí Panny Marie. Stavba začala roku 1750 podle plánů Kiliána Ignáce Dientzenhofera a pokračovala pod vedením dalších významných architektů až do slavnostního otevření v roce 1775. Chrám vznikl kvůli rostoucímu počtu poutníků, kteří přicházeli k obrazu Panny Marie Přeštické, uznanému roku 1711 za milostný a zázračný. Dvě výrazné věže získal až při dostavbě v letech 1994–1995. Dnes je kostel národní kulturní památkou a nepřehlédnutelnou dominantou města i širší krajiny.',
    factLabel: 'Věděli jste?', fact: 'Chrám je dlouhý přibližně 55,5 metru a jeho věže dosahují výšky kolem 52 metrů. Národní kulturní památkou byl prohlášen v roce 2008.',
    support: 'Na mapě Europe Exploreru můžete prozkoumat chrám, historické centrum Přeštic i zajímavá místa v okolí.',
    cta: 'Prozkoumat Přeštice na mapě', back: 'Zpět na Europe Explorer',
    imageAlt: 'Barokní chrám Nanebevzetí Panny Marie, výrazná červenobílá dominanta Přeštic'
  },
  de: {
    locale: 'de_DE', title: 'Přeštice – monumentale Barockkirche Mariä Himmelfahrt | Europe Explorer',
    description: 'Entdecken Sie Přeštice und das weithin sichtbare Wahrzeichen der Stadt: die Barockkirche Mariä Himmelfahrt nach Plänen von Kilian Ignaz Dientzenhofer.',
    eyebrow: 'TSCHECHIEN · WESTBÖHMEN', kicker: 'Eine Stadt im Schatten einer monumentalen Barockkirche',
    lead: 'Wer von Pilsen in Richtung Klattau fährt, sieht über Přeštice die markante rot-weiße Silhouette einer der eindrucksvollsten Barockkirchen Westböhmens.',
    hook: 'Přeštice liegt im Tal der Úhlava an einer alten Handelsroute von der Pilsener Gegend nach Bayern. Die erste schriftliche Erwähnung des Marktfleckens stammt aus dem Jahr 1226. 1239 kam der Ort in den Besitz des Benediktinerklosters Kladruby, das hier eine Propstei einrichtete. Die Benediktiner ließen im 18. Jahrhundert die monumentale Wallfahrtskirche Mariä Himmelfahrt errichten. Der Bau begann 1750 nach Plänen von Kilian Ignaz Dientzenhofer und wurde von weiteren bedeutenden Baumeistern bis zur feierlichen Eröffnung 1775 fortgeführt. Anlass war der wachsende Strom von Pilgern, die zum Bild der Schmerzhaften Muttergottes von Přeštice kamen, das 1711 als wundertätig anerkannt worden war. Ihre markanten Turmhelme erhielt die Kirche erst 1994 und 1995. Heute ist sie ein nationales Kulturdenkmal und prägt das Stadtbild ebenso wie die umliegende Landschaft.',
    factLabel: 'Schon gewusst?', fact: 'Die Kirche ist etwa 55,5 Meter lang; ihre Türme erreichen rund 52 Meter. 2008 wurde sie zum nationalen Kulturdenkmal erklärt.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Kirche, die Altstadt von Přeštice und weitere Orte in der Umgebung.',
    cta: 'Přeštice auf der Karte entdecken', back: 'Zurück zu Europe Explorer',
    imageAlt: 'Die rot-weiße Barockkirche Mariä Himmelfahrt, das Wahrzeichen von Přeštice'
  },
  en: {
    locale: 'en_US', title: 'Přeštice – the monumental Baroque Church of the Assumption | Europe Explorer',
    description: 'Discover Přeštice and its striking landmark: the Baroque Church of the Assumption of the Virgin Mary, designed by Kilian Ignaz Dientzenhofer.',
    eyebrow: 'CZECHIA · WEST BOHEMIA', kicker: 'A town crowned by a monumental Baroque church',
    lead: 'Travelling from Plzeň towards Klatovy, the striking red-and-white silhouette of a church rises above Přeštice, one of West Bohemia’s most impressive Baroque landmarks.',
    hook: 'Přeštice lies in the Úhlava valley on an old route leading from the Plzeň region towards Bavaria. The first written record of the market settlement dates to 1226. In 1239 it came into the possession of the Benedictine monastery at Kladruby, which established a provostry here. The Benedictines later commissioned the monumental pilgrimage church of the Assumption of the Virgin Mary. Construction began in 1750 to a design by Kilian Ignaz Dientzenhofer and continued under several notable architects until the church was ceremonially opened in 1775. The new building was needed because growing numbers of pilgrims travelled to venerate the image of the Sorrowful Virgin of Přeštice, recognised by the Church as miraculous in 1711. The church’s distinctive tower cupolas were completed much later, in 1994–1995. Today it is a Czech national cultural monument and the defining landmark of both the town and its wider landscape.',
    factLabel: 'Did you know?', fact: 'The church is about 55.5 metres long, and its towers rise to roughly 52 metres. It was designated a national cultural monument in 2008.',
    support: 'Explore the church, the historic centre of Přeštice and nearby places on the Europe Explorer map.',
    cta: 'Explore Přeštice on the map', back: 'Back to Europe Explorer',
    imageAlt: 'The red-and-white Baroque Church of the Assumption, the landmark of Přeštice'
  },
  es: {
    locale: 'es_ES', title: 'Přeštice – la monumental iglesia barroca de la Asunción | Europe Explorer',
    description: 'Descubre Přeštice y su gran emblema: la iglesia barroca de la Asunción de la Virgen María, diseñada por Kilian Ignaz Dientzenhofer.',
    eyebrow: 'CHEQUIA · BOHEMIA OCCIDENTAL', kicker: 'Una ciudad coronada por un monumental templo barroco',
    lead: 'Al viajar desde Plzeň hacia Klatovy, destaca sobre Přeštice la silueta rojiblanca de uno de los templos barrocos más llamativos de Bohemia occidental.',
    hook: 'Přeštice se encuentra en el valle del río Úhlava, junto a una antigua ruta que conectaba la región de Plzeň con Baviera. La primera mención escrita del asentamiento comercial data de 1226. En 1239 pasó a manos del monasterio benedictino de Kladruby, que estableció aquí una provostía. En el siglo XVIII, los benedictinos impulsaron la construcción de la monumental iglesia de peregrinación de la Asunción de la Virgen María. Las obras comenzaron en 1750 según los planos de Kilian Ignaz Dientzenhofer y continuaron bajo la dirección de otros arquitectos destacados hasta su apertura solemne en 1775. El nuevo templo respondió a la creciente afluencia de peregrinos que acudían a venerar la imagen de la Virgen Dolorosa de Přeštice, reconocida como milagrosa por la Iglesia en 1711. Las características cúpulas de las torres no se completaron hasta 1994–1995. Hoy la iglesia es monumento cultural nacional y domina tanto la ciudad como el paisaje de los alrededores.',
    factLabel: '¿Sabías que…?', fact: 'La iglesia mide unos 55,5 metros de largo y sus torres alcanzan aproximadamente 52 metros. Fue declarada monumento cultural nacional en 2008.',
    support: 'Explora en el mapa de Europe Explorer la iglesia, el centro histórico de Přeštice y otros lugares cercanos.',
    cta: 'Explorar Přeštice en el mapa', back: 'Volver a Europe Explorer',
    imageAlt: 'La iglesia barroca rojiblanca de la Asunción, emblema de Přeštice'
  },
  fr: {
    locale: 'fr_FR', title: 'Přeštice – la monumentale église baroque de l’Assomption | Europe Explorer',
    description: 'Découvrez Přeštice et son monument emblématique : l’église baroque de l’Assomption de la Vierge, conçue par Kilian Ignaz Dientzenhofer.',
    eyebrow: 'TCHÉQUIE · BOHÊME OCCIDENTALE', kicker: 'Une ville dominée par une église baroque monumentale',
    lead: 'Sur la route de Plzeň vers Klatovy, la silhouette rouge et blanche d’une église se détache au-dessus de Přeštice : l’un des grands monuments baroques de Bohême occidentale.',
    hook: 'Přeštice se trouve dans la vallée de l’Úhlava, sur un ancien itinéraire reliant la région de Plzeň à la Bavière. La première mention écrite du bourg marchand remonte à 1226. En 1239, il passa aux mains du monastère bénédictin de Kladruby, qui y établit un prieuré. Au XVIIIe siècle, les bénédictins firent construire le monumental sanctuaire de pèlerinage de l’Assomption de la Vierge. Les travaux commencèrent en 1750 d’après les plans de Kilian Ignaz Dientzenhofer et se poursuivirent sous la direction de plusieurs architectes renommés jusqu’à l’ouverture solennelle de 1775. L’édifice répondait à l’affluence croissante des pèlerins venus vénérer l’image de la Vierge douloureuse de Přeštice, reconnue miraculeuse par l’Église en 1711. Les coupoles caractéristiques des tours ne furent achevées qu’en 1994–1995. Aujourd’hui classée monument culturel national, l’église domine la ville et le paysage alentour.',
    factLabel: 'Le saviez-vous ?', fact: 'L’église mesure environ 55,5 mètres de long et ses tours culminent à près de 52 mètres. Elle a été classée monument culturel national en 2008.',
    support: 'Explorez sur la carte Europe Explorer l’église, le centre historique de Přeštice et les lieux voisins.',
    cta: 'Explorer Přeštice sur la carte', back: 'Retour à Europe Explorer',
    imageAlt: 'L’église baroque rouge et blanche de l’Assomption, monument emblématique de Přeštice'
  },
  it: {
    locale: 'it_IT', title: 'Přeštice – la monumentale chiesa barocca dell’Assunzione | Europe Explorer',
    description: 'Scopri Přeštice e il suo monumento simbolo: la chiesa barocca dell’Assunzione della Vergine Maria, progettata da Kilian Ignaz Dientzenhofer.',
    eyebrow: 'CECHIA · BOEMIA OCCIDENTALE', kicker: 'Una cittadina dominata da una monumentale chiesa barocca',
    lead: 'Lungo la strada da Plzeň verso Klatovy, sopra Přeštice si staglia la caratteristica sagoma bianca e rossa di una delle chiese barocche più imponenti della Boemia occidentale.',
    hook: 'Přeštice sorge nella valle del fiume Úhlava, lungo un’antica via che dalla regione di Plzeň conduceva verso la Baviera. La prima menzione scritta dell’insediamento mercantile risale al 1226. Nel 1239 passò al monastero benedettino di Kladruby, che vi istituì una prepositura. Nel XVIII secolo i benedettini promossero la costruzione del monumentale santuario dell’Assunzione della Vergine Maria. I lavori iniziarono nel 1750 su progetto di Kilian Ignaz Dientzenhofer e proseguirono sotto la guida di altri importanti architetti fino all’inaugurazione solenne del 1775. La nuova chiesa fu resa necessaria dal crescente numero di pellegrini che accorrevano a venerare l’immagine della Madonna Addolorata di Přeštice, riconosciuta miracolosa dalla Chiesa nel 1711. Le caratteristiche cupole delle torri furono completate molto più tardi, nel 1994–1995. Oggi la chiesa è monumento culturale nazionale e domina la cittadina e il paesaggio circostante.',
    factLabel: 'Lo sapevi?', fact: 'La chiesa è lunga circa 55,5 metri e le sue torri raggiungono circa 52 metri. Nel 2008 è stata dichiarata monumento culturale nazionale.',
    support: 'Esplora sulla mappa di Europe Explorer la chiesa, il centro storico di Přeštice e i luoghi vicini.',
    cta: 'Esplora Přeštice sulla mappa', back: 'Torna a Europe Explorer',
    imageAlt: 'La chiesa barocca rosso-bianca dell’Assunzione, simbolo di Přeštice'
  },
  nl: {
    locale: 'nl_NL', title: 'Přeštice – de monumentale barokke Maria-Hemelvaartkerk | Europe Explorer',
    description: 'Ontdek Přeštice en het markante herkenningspunt van de stad: de barokke Maria-Hemelvaartkerk, ontworpen door Kilian Ignaz Dientzenhofer.',
    eyebrow: 'TSJECHIË · WEST-BOHEMEN', kicker: 'Een stad met een monumentale barokkerk aan de horizon',
    lead: 'Wie van Plzeň richting Klatovy rijdt, ziet boven Přeštice het opvallende rood-witte silhouet van een van de indrukwekkendste barokkerken van West-Bohemen.',
    hook: 'Přeštice ligt in het dal van de Úhlava, aan een oude route van de regio Plzeň naar Beieren. De eerste schriftelijke vermelding van de marktplaats dateert uit 1226. In 1239 kwam de plaats in handen van het benedictijnenklooster van Kladruby, dat hier een proosdij vestigde. In de achttiende eeuw lieten de benedictijnen de monumentale bedevaartskerk van Maria-Tenhemelopneming bouwen. De werkzaamheden begonnen in 1750 naar een ontwerp van Kilian Ignaz Dientzenhofer en werden door andere vooraanstaande architecten voortgezet tot de plechtige opening in 1775. De kerk was nodig omdat steeds meer pelgrims naar het beeld van de Smartenrijke Maria van Přeštice kwamen, dat in 1711 door de kerk als wonderbaarlijk werd erkend. De kenmerkende torenspitsen werden pas in 1994–1995 voltooid. Tegenwoordig is de kerk een nationaal cultuurmonument en bepaalt zij het silhouet van de stad en het omringende landschap.',
    factLabel: 'Wist je dat?', fact: 'De kerk is ongeveer 55,5 meter lang en de torens zijn circa 52 meter hoog. In 2008 kreeg zij de status van nationaal cultuurmonument.',
    support: 'Ontdek op de kaart van Europe Explorer de kerk, het historische centrum van Přeštice en andere plekken in de omgeving.',
    cta: 'Ontdek Přeštice op de kaart', back: 'Terug naar Europe Explorer',
    imageAlt: 'De rood-witte barokke Maria-Hemelvaartkerk, het herkenningspunt van Přeštice'
  }
}

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/P%C5%99e%C5%A1tice%2C_kostel_Nanebevzet%C3%AD_Panny_Marie_%2801%29.jpg/960px-P%C5%99e%C5%A1tice%2C_kostel_Nanebevzet%C3%AD_Panny_Marie_%2801%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:P%C5%99e%C5%A1tice,_kostel_Nanebevzet%C3%AD_Panny_Marie_(01).jpg',
  author: 'Jana Sekyrová (Anaj7)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/'
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Přeštice', alternateName: ['Prestice'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.eyebrow.split(' · ')[0], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: t.eyebrow.split(' · ')[1], item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
        { '@type': 'ListItem', position: 3, name: 'Přeštice', item: canonical }
      ]
    }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{margin-bottom:26px}.eyebrow a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;margin-top:25px}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="eyebrow">${westBohemiaBreadcrumb(lang, 'cz-prestice')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Přeštice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.kicker)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${westBohemiaRelated(lang, 'cz-prestice')}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
