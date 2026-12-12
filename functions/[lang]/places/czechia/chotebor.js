import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/chotebor'
const DESTINATION_ID = 'cz-chotebor'
const REGION_ID = 'cz-vysocina'
const CENTER = { lat: '49.7200', lon: '15.6700', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG/1280px-Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Chot%C4%9Bbo%C5%99_-_z%C3%A1mek_%281%29.JPG',
  author: 'MartinVeselka',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {"cs":{"locale":"cs_CZ","title":"Chotěboř – barokní zámek a brána do Železných hor | Europe Explorer","description":"Objevte Chotěboř: barokní zámek s anglickým parkem, historické náměstí a krajinu Národního geoparku Železné hory.","kicker":"Město královských privilegií na prahu Železných hor","lead":"Chotěboř spojuje příběh někdejšího královského města s barokním zámkem, historickým náměstím a krajinou Železných hor.","storyTitle":"Od stříbrných dolů k baroknímu zámku","factLabel":"Věděli jste?","fact":"Chotěboř získala jihlavské městské právo už v roce 1331 a stala se královským městem.","support":"Prozkoumejte zámek, historické centrum i okolní krajinu na mapě Europe Exploreru.","cta":"Prozkoumat Chotěboř","back":"Zpět na Europe Explorer","imageAlt":"Barokní zámek Chotěboř obklopený stromy v zámeckém parku.","hook":"Chotěboř leží na severním okraji Vysočiny, kde se městská historie potkává s lesy a skalnatými údolími Železných hor. První písemná zmínka o sídle pochází z roku 1265. Stříbrné doly v okolí přivedly pozornost krále Jana Lucemburského, který Chotěboř získal kolem roku 1329. Roku 1331 jí udělil jihlavské městské právo a povýšil ji na královské město. Dnešní centrum připomíná i požár roku 1832, jenž zničil většinu domů na náměstí. Dominantou je barokní zámek, který nechal v letech 1701–1702 vystavět hrabě Vilém Leopold Kinský. Obklopuje jej anglický park a dnes v něm sídlí městské muzeum. K dalším stopám minulosti patří kostel sv. Jakuba, stará radnice a měšťanské domy na náměstí. Chotěboř je také výchozím místem k poznávání Železných hor a údolí Doubravy."},"de":{"locale":"de_DE","title":"Chotěboř – Barockschloss am Tor zum Eisengebirge | Europe Explorer","description":"Entdecken Sie Chotěboř mit Barockschloss, Landschaftspark, historischem Marktplatz und dem Nationalen Geopark Eisengebirge.","kicker":"Eine königliche Stadt am Rand des Eisengebirges","lead":"Chotěboř verbindet die Geschichte einer ehemaligen Königsstadt mit einem Barockschloss, einem historischen Marktplatz und der Landschaft des Eisengebirges.","storyTitle":"Von Silbergruben zum Barockschloss","factLabel":"Schon gewusst?","fact":"Chotěboř erhielt bereits 1331 das Iglauer Stadtrecht und wurde zur königlichen Stadt.","support":"Entdecken Sie das Schloss, die Altstadt und die umliegende Landschaft auf der Europe-Explorer-Karte.","cta":"Chotěboř entdecken","back":"Zurück zu Europe Explorer","imageAlt":"Das Barockschloss Chotěboř zwischen Bäumen im Schlosspark.","hook":"Chotěboř liegt in Vysočina, wo Stadtgeschichte auf Wälder und Felsentäler des Eisengebirges trifft. Erstmals erwähnt wurde der Ort 1265. Silbergruben weckten das Interesse König Johanns von Luxemburg, der Chotěboř um 1329 erwarb. 1331 verlieh er dem Ort das Iglauer Stadtrecht und erhob ihn zur königlichen Stadt. Das Zentrum erinnert auch an den Brand von 1832, der die meisten Häuser am Marktplatz zerstörte. Wahrzeichen ist das Barockschloss, das Graf Vilém Leopold Kinský 1701–1702 errichten ließ. Es liegt in einem englischen Landschaftspark und beherbergt heute das Stadtmuseum. Weitere historische Spuren sind die St.-Jakobs-Kirche, das alte Rathaus und Bürgerhäuser am Platz. Chotěboř ist ein guter Ausgangspunkt, um das Eisengebirge und das Doubrava-Tal zu entdecken."},"en":{"locale":"en_US","title":"Chotěboř – a Baroque château at the Iron Mountains | Europe Explorer","description":"Discover Chotěboř, its Baroque château and park, historic square and the landscapes of the Iron Mountains National Geopark.","kicker":"A former royal town on the edge of the Iron Mountains","lead":"Chotěboř brings together the story of a former royal town, a Baroque château, a historic square and the landscapes of the Iron Mountains.","storyTitle":"From silver mines to a Baroque château","factLabel":"Did you know?","fact":"Chotěboř received the Jihlava town law in 1331 and became a royal town.","support":"Explore the château, historic centre and surrounding countryside on the Europe Explorer map.","cta":"Explore Chotěboř","back":"Back to Europe Explorer","imageAlt":"The Baroque château of Chotěboř among trees in its park.","hook":"Chotěboř stands on the northern edge of the Vysočina region, where town history meets the forests and rocky valleys of the Iron Mountains. First recorded in 1265, it grew around nearby silver mines. King John of Luxembourg acquired the settlement around 1329 and granted it the Jihlava town law in 1331, making it a royal town. The present centre also recalls the fire of 1832, which destroyed most houses on the square. Its landmark is the Baroque château, built in 1701–1702 for Count Vilém Leopold Kinský. Set in an English-style park, it now houses the town museum. Other reminders of the past include St James’s Church, the old town hall and historic houses around the square. Chotěboř is a good starting point for exploring the Iron Mountains and the wooded Doubrava valley."},"es":{"locale":"es_ES","title":"Chotěboř – castillo barroco y puerta a los Montes de Hierro | Europe Explorer","description":"Descubre Chotěboř, su castillo barroco y parque, la plaza histórica y el paisaje de los Montes de Hierro.","kicker":"Una antigua ciudad real junto a los Montes de Hierro","lead":"Chotěboř reúne la historia de una antigua ciudad real, un castillo barroco, una plaza histórica y los paisajes de los Montes de Hierro.","storyTitle":"De las minas de plata al castillo barroco","factLabel":"¿Sabías que…?","fact":"Chotěboř recibió el fuero de Jihlava en 1331 y se convirtió en ciudad real.","support":"Explora el castillo, el centro histórico y el paisaje cercano en el mapa de Europe Explorer.","cta":"Explorar Chotěboř","back":"Volver a Europe Explorer","imageAlt":"El castillo barroco de Chotěboř entre los árboles de su parque.","hook":"Chotěboř se encuentra al norte de Vysočina, entre los bosques y valles rocosos de los Montes de Hierro. La primera mención escrita data de 1265. Las minas de plata atrajeron al rey Juan de Luxemburgo, que adquirió Chotěboř hacia 1329. En 1331 le concedió el fuero de Jihlava y la elevó a ciudad real. El centro actual recuerda también el incendio de 1832, que destruyó la mayoría de las casas de la plaza. El monumento más destacado es el castillo barroco, construido en 1701–1702 para el conde Vilém Leopold Kinský. Rodeado por un parque inglés, hoy alberga el museo municipal. Otros testimonios son la iglesia de Santiago, el antiguo ayuntamiento y las casas históricas de la plaza. Chotěboř es un buen punto de partida para descubrir los Montes de Hierro y el valle del Doubrava."},"fr":{"locale":"fr_FR","title":"Chotěboř – château baroque aux portes des monts de Fer | Europe Explorer","description":"Découvrez Chotěboř, son château baroque et son parc, sa place historique et les paysages des monts de Fer.","kicker":"Une ancienne ville royale au pied des monts de Fer","lead":"Chotěboř associe l’histoire d’une ancienne ville royale, un château baroque, une place historique et les paysages des monts de Fer.","storyTitle":"Des mines d’argent au château baroque","factLabel":"Le saviez-vous ?","fact":"Chotěboř reçut le droit municipal de Jihlava en 1331 et devint une ville royale.","support":"Explorez le château, le centre historique et les paysages alentour sur la carte Europe Explorer.","cta":"Explorer Chotěboř","back":"Retour à Europe Explorer","imageAlt":"Le château baroque de Chotěboř parmi les arbres de son parc.","hook":"Chotěboř se situe au nord de la région de Vysočina, entre les forêts et les vallées rocheuses des monts de Fer. La première mention écrite remonte à 1265. Les mines d’argent attirèrent le roi Jean de Luxembourg, qui acquit Chotěboř vers 1329. En 1331, il lui accorda le droit municipal de Jihlava et en fit une ville royale. Le centre rappelle aussi l’incendie de 1832, qui détruisit la plupart des maisons de la place. Le monument principal est le château baroque, construit en 1701–1702 pour le comte Vilém Leopold Kinský. Entouré d’un parc à l’anglaise, il accueille aujourd’hui le musée municipal. Parmi les autres traces figurent l’église Saint-Jacques, l’ancien hôtel de ville et les maisons historiques de la place. Chotěboř permet de découvrir les monts de Fer et la vallée de la Doubrava."},"it":{"locale":"it_IT","title":"Chotěboř – castello barocco ai piedi dei Monti di Ferro | Europe Explorer","description":"Scopri Chotěboř, il castello barocco con parco, la piazza storica e i paesaggi dei Monti di Ferro.","kicker":"Un’antica città reale alle porte dei Monti di Ferro","lead":"Chotěboř unisce la storia di un’antica città reale, un castello barocco, una piazza storica e i paesaggi dei Monti di Ferro.","storyTitle":"Dalle miniere d’argento al castello barocco","factLabel":"Lo sapevi?","fact":"Nel 1331 Chotěboř ricevette il diritto municipale di Jihlava e divenne città reale.","support":"Esplora il castello, il centro storico e il paesaggio circostante sulla mappa Europe Explorer.","cta":"Esplora Chotěboř","back":"Torna a Europe Explorer","imageAlt":"Il castello barocco di Chotěboř tra gli alberi del suo parco.","hook":"Chotěboř sorge nel nord di Vysočina, tra i boschi e le gole rocciose dei Monti di Ferro. La prima menzione scritta risale al 1265. Le miniere d’argento attirarono il re Giovanni di Lussemburgo, che acquistò Chotěboř intorno al 1329. Nel 1331 le concesse il diritto municipale di Jihlava, elevandola a città reale. Il centro attuale ricorda anche l’incendio del 1832, che distrusse gran parte delle case della piazza. Il monumento più riconoscibile è il castello barocco, costruito nel 1701–1702 per il conte Vilém Leopold Kinský. Immerso in un parco all’inglese, oggi ospita il museo cittadino. Altre testimonianze sono la chiesa di San Giacomo, il vecchio municipio e le case storiche della piazza. Chotěboř è un punto di partenza per esplorare i Monti di Ferro e la valle della Doubrava."},"nl":{"locale":"nl_NL","title":"Chotěboř – barok kasteel aan de rand van het IJzergebergte | Europe Explorer","description":"Ontdek Chotěboř met zijn barokke kasteel en park, het historische plein en de natuur van het IJzergebergte.","kicker":"Een voormalige koninklijke stad bij het IJzergebergte","lead":"Chotěboř verbindt het verhaal van een voormalige koninklijke stad met een barok kasteel, een historisch plein en het landschap van het IJzergebergte.","storyTitle":"Van zilvermijnen naar een barok kasteel","factLabel":"Wist je dat?","fact":"Chotěboř kreeg in 1331 het stadsrecht van Jihlava en werd een koninklijke stad.","support":"Ontdek het kasteel, het historische centrum en de omgeving op de Europe Explorer-kaart.","cta":"Ontdek Chotěboř","back":"Terug naar Europe Explorer","imageAlt":"Het barokke kasteel van Chotěboř tussen de bomen van het kasteelpark.","hook":"Chotěboř ligt in het noorden van Vysočina, tussen de bossen en rotsachtige dalen van het IJzergebergte. De eerste schriftelijke vermelding dateert uit 1265. Zilvermijnen trokken koning Jan van Luxemburg aan, die Chotěboř rond 1329 verwierf. In 1331 verleende hij de plaats het stadsrecht van Jihlava en maakte hij er een koninklijke stad van. Het centrum herinnert aan de brand van 1832, die de meeste huizen aan het plein verwoestte. Het belangrijkste monument is het barokke kasteel, dat graaf Vilém Leopold Kinský in 1701–1702 liet bouwen. Het ligt in een Engels landschapspark en huisvest nu het stadsmuseum. Andere herinneringen zijn de Sint-Jacobskerk, het oude stadhuis en de historische huizen rond het plein. Chotěboř is een goede uitvalsbasis voor het IJzergebergte en de Doubrava."}}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character])
}
function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon,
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === REGION_ID &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.source_file &&
    item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Vysočina'
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region ? '<a href="/' + lang + escapeHtml(region.route) + '">' + escapeHtml(regionName) + '</a>' :
      '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Chotěboř</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Chotěboř',
      alternateName: ['Chotebor'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 49.72, longitude: 15.67 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Vysočina Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: SITE + '/' + lang + (region?.route || '/places/czechia/vysocina') },
        { '@type': 'ListItem', position: 3, name: 'Chotěboř', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Chotěboř</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.hook)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
