import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/podersdorf-am-see'
const DESTINATION_ID = 'at-podersdorf-am-see'
const CENTER = { lat: '47.860681', lon: '16.826933', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/burgenland'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Leuchtturm_Podersdorf.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Leuchtturm_Podersdorf.jpg',
  author: 'Zamb20',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 2016,
  height: 1512
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Burgenlandsko',
    title: 'Podersdorf am See – maják, větrný mlýn a Neziderské jezero | Europe Explorer',
    description: 'Objevte Podersdorf am See na břehu Neziderského jezera: ikonický maják, historický větrný mlýn a krajinu národního parku Neusiedler See–Seewinkel.',
    kicker: 'Maják na břehu pannonického jezera',
    lead: 'Podersdorf am See spojuje otevřenou krajinu Seewinkelu s živým pobřežím Neziderského jezera. Maják u přístavu a historický větrný mlýn dávají obci nezaměnitelnou siluetu.',
    support: 'Na mapě Europe Exploreru prozkoumáte přístav, historické centrum i okolní krajinu Neziderského jezera.',
    cta: 'Prozkoumat Podersdorf na mapě',
    storyTitle: 'Od cisterciáckého majetku k jezernímu letovisku',
    factLabel: 'Věděli jste?',
    fact: 'Maják vysoký přibližně dvanáct metrů sloužil původně k orientaci na jezeře a k předávání bouřkových varování.',
    imageAlt: 'Maják Podersdorf na molu u Neziderského jezera při večerním soumraku',
    story: 'Podersdorf am See leží na východním břehu Neziderského jezera v pannonické krajině Seewinkelu. První písemná zmínka pochází z roku 1217, kdy uherský král Ondřej II. daroval zdejší majetek cisterciáckému klášteru Heiligenkreuz. V rovinatém kraji bez vhodných vodních toků poháněl mlýny vítr. Z někdejších sedmi větrných mlýnů v okolí se dochoval podersdorfský, dodnes přístupný a spojený s rodinou Lentsch. Obec se později proslavila pobřežím vhodným ke koupání a vodním sportům. Maják u přístavu původně sloužil k orientaci na jezeře a k předávání bouřkových varování; dnes patří k hlavním symbolům Podersdorfu. Plážový život, jachting a kitesurfing tu sousedí s chráněnými mokřady národního parku Neusiedler See–Seewinkel.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Burgenland',
    title: 'Podersdorf am See – Leuchtturm, Windmühle und Neusiedler See | Europe Explorer',
    description: 'Entdecken Sie Podersdorf am See am Neusiedler See: den markanten Leuchtturm, die historische Windmühle und die Landschaft des Nationalparks Neusiedler See–Seewinkel.',
    kicker: 'Ein Leuchtturm am pannonischen Seeufer',
    lead: 'Podersdorf am See verbindet die offene Landschaft des Seewinkels mit dem lebendigen Ufer des Neusiedler Sees. Der Leuchtturm am Hafen und die historische Windmühle prägen das Ortsbild.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte den Hafen, den Ortskern und die Landschaft rund um den Neusiedler See.',
    cta: 'Podersdorf auf der Karte entdecken',
    storyTitle: 'Vom Zisterzienserbesitz zum Urlaubsort am See',
    factLabel: 'Schon gewusst?',
    fact: 'Der rund zwölf Meter hohe Leuchtturm diente ursprünglich der Orientierung auf dem See und der Übermittlung von Sturmwarnungen.',
    imageAlt: 'Der Leuchtturm von Podersdorf auf der Mole am Neusiedler See in der Abenddämmerung',
    story: 'Podersdorf am See liegt am Ostufer des Neusiedler Sees in der pannonischen Landschaft des Seewinkels. Erstmals erwähnt wurde der Ort 1217, als König Andreas II. von Ungarn Besitzungen dem Zisterzienserstift Heiligenkreuz schenkte. In der flachen Region ohne geeignete Wasserläufe trieb vor allem der Wind die Mühlen an. Von einst sieben Windmühlen blieb jene von Podersdorf vollständig erhalten; sie ist zugänglich und bis heute mit der Familie Lentsch verbunden. Später wurde der Ort für sein zum Baden und für Wassersport geeignetes Ufer bekannt. Der Leuchtturm am kleinen Hafen diente der Orientierung auf dem See und der Übermittlung von Sturmwarnungen. Heute ist er ein Wahrzeichen von Podersdorf. Strand, Segeln und Kitesurfen treffen auf die geschützten Feuchtgebiete des Nationalparks Neusiedler See–Seewinkel.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Burgenland',
    title: 'Podersdorf am See – lighthouse, windmill and Lake Neusiedl | Europe Explorer',
    description: 'Explore Podersdorf am See on Lake Neusiedl: its iconic lighthouse, historic windmill and the landscapes of Neusiedler See–Seewinkel National Park.',
    kicker: 'A lighthouse on the Pannonian lakeshore',
    lead: 'Podersdorf am See brings together the open landscapes of the Seewinkel and the lively shore of Lake Neusiedl. Its harbour lighthouse and historic windmill give the village a distinctive character.',
    support: 'Explore the harbour, village centre and the Lake Neusiedl landscape on the Europe Explorer map.',
    cta: 'Explore Podersdorf on the map',
    storyTitle: 'From a Cistercian estate to a lakeside destination',
    factLabel: 'Did you know?',
    fact: 'The lighthouse, about twelve metres high, was originally built to guide lake users and relay storm warnings.',
    imageAlt: 'Podersdorf lighthouse on the pier of Lake Neusiedl at dusk',
    story: 'Podersdorf am See lies on the eastern shore of Lake Neusiedl, in the Pannonian landscape of the Seewinkel. The settlement was first recorded in 1217, when Andrew II of Hungary granted local property to the Cistercian monastery of Heiligenkreuz. In this flat region, where streams could not power watermills, windmills played an essential role. Of the seven mills once found nearby, Podersdorf’s is the only one preserved in full; it remains open to visitors and linked to the Lentsch family. The village later became known for its shoreline, suited to bathing and water sports. Its lighthouse beside the small harbour was built to guide lake users and relay storm warnings. Today it is a defining landmark. Beaches, sailing and kitesurfing share the setting with the protected wetlands of Neusiedler See–Seewinkel National Park.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Burgenland',
    title: 'Podersdorf am See – faro, molino y lago Neusiedl | Europe Explorer',
    description: 'Descubre Podersdorf am See, junto al lago Neusiedl: su emblemático faro, el molino histórico y los paisajes del Parque Nacional Neusiedler See-Seewinkel.',
    kicker: 'Un faro junto al lago panónico',
    lead: 'Podersdorf am See combina los paisajes abiertos del Seewinkel con la animada orilla del lago Neusiedl. El faro del puerto y el antiguo molino de viento definen su carácter.',
    support: 'Explora en el mapa de Europe Explorer el puerto, el centro del pueblo y el entorno del lago Neusiedl.',
    cta: 'Explorar Podersdorf en el mapa',
    storyTitle: 'De propiedad cisterciense a destino junto al lago',
    factLabel: '¿Sabías que…?',
    fact: 'El faro, de unos doce metros de altura, se construyó para orientar a quienes navegaban y transmitir avisos de tormenta.',
    imageAlt: 'Faro de Podersdorf en el muelle del lago Neusiedl al anochecer',
    story: 'Podersdorf am See se encuentra en la orilla oriental del lago Neusiedl, en el paisaje panónico del Seewinkel. La primera mención escrita data de 1217, cuando Andrés II de Hungría donó propiedades locales al monasterio cisterciense de Heiligenkreuz. En esta llanura, sin cursos de agua adecuados para mover molinos hidráulicos, el viento fue esencial. De los siete molinos que hubo en la zona, el de Podersdorf es el único que se conserva íntegro; puede visitarse y sigue vinculado a la familia Lentsch. Más tarde, el pueblo se hizo conocido por su orilla, apropiada para el baño y los deportes náuticos. El faro junto al pequeño puerto se construyó para orientar a quienes navegaban y transmitir avisos de tormenta. Hoy es uno de sus símbolos. Playas, vela y kitesurf conviven con los humedales protegidos del Parque Nacional Neusiedler See-Seewinkel.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Burgenland',
    title: 'Podersdorf am See – phare, moulin et lac de Neusiedl | Europe Explorer',
    description: 'Découvrez Podersdorf am See, au bord du lac de Neusiedl : son phare emblématique, son moulin historique et les paysages du parc national Neusiedler See-Seewinkel.',
    kicker: 'Un phare sur les rives du lac pannonien',
    lead: 'Podersdorf am See associe les paysages ouverts du Seewinkel à la vie animée des rives du lac de Neusiedl. Le phare du port et le moulin historique caractérisent le village.',
    support: 'Explorez sur la carte Europe Explorer le port, le centre du village et les paysages du lac de Neusiedl.',
    cta: 'Explorer Podersdorf sur la carte',
    storyTitle: 'D’un domaine cistercien à une destination lacustre',
    factLabel: 'Le saviez-vous ?',
    fact: 'Le phare, haut d’environ douze mètres, servait à guider les usagers du lac et à transmettre les alertes de tempête.',
    imageAlt: 'Le phare de Podersdorf sur la jetée du lac de Neusiedl au crépuscule',
    story: 'Podersdorf am See se situe sur la rive orientale du lac de Neusiedl, dans les paysages pannonniens du Seewinkel. Le village est mentionné en 1217, lorsque le roi André II de Hongrie fit don de biens locaux à l’abbaye cistercienne de Heiligenkreuz. Dans cette plaine dépourvue de cours d’eau adaptés aux moulins hydrauliques, le vent jouait un rôle essentiel. Des sept moulins autrefois présents, celui de Podersdorf est le seul conservé dans son intégralité ; il se visite et reste lié à la famille Lentsch. Le village est ensuite devenu connu pour sa rive propice à la baignade et aux sports nautiques. Le phare près du petit port fut construit pour guider les usagers du lac et transmettre les alertes de tempête. Il est aujourd’hui un symbole du village. Plages, voile et kitesurf côtoient les zones humides protégées du parc national Neusiedler See-Seewinkel.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Burgenland',
    title: 'Podersdorf am See – faro, mulino e lago di Neusiedl | Europe Explorer',
    description: 'Scopri Podersdorf am See sul lago di Neusiedl: il faro simbolo del paese, il mulino storico e i paesaggi del Parco nazionale Neusiedler See-Seewinkel.',
    kicker: 'Un faro sulle rive del lago pannonico',
    lead: 'Podersdorf am See unisce i paesaggi aperti del Seewinkel alla vivace riva del lago di Neusiedl. Il faro del porto e il mulino storico caratterizzano il paese.',
    support: 'Esplora sulla mappa Europe Explorer il porto, il centro del paese e i dintorni del lago di Neusiedl.',
    cta: 'Esplora Podersdorf sulla mappa',
    storyTitle: 'Da proprietà cistercense a località sul lago',
    factLabel: 'Lo sapevi?',
    fact: 'Il faro, alto circa dodici metri, fu costruito per orientare chi navigava e trasmettere gli avvisi di tempesta.',
    imageAlt: 'Il faro di Podersdorf sul molo del lago di Neusiedl al crepuscolo',
    story: 'Podersdorf am See sorge sulla riva orientale del lago di Neusiedl, nel paesaggio pannonico del Seewinkel. La prima menzione scritta risale al 1217, quando Andrea II d’Ungheria donò possedimenti locali all’abbazia cistercense di Heiligenkreuz. In questa pianura, priva di corsi d’acqua adatti ai mulini idraulici, il vento ebbe un ruolo essenziale. Dei sette mulini un tempo presenti, quello di Podersdorf è l’unico conservato integralmente; è visitabile ed è ancora legato alla famiglia Lentsch. In seguito il paese divenne noto per la riva adatta alla balneazione e agli sport acquatici. Il faro presso il piccolo porto fu costruito per orientare chi navigava e trasmettere gli avvisi di tempesta. Oggi è uno dei simboli del paese. Spiagge, vela e kitesurf convivono con le zone umide protette del Parco nazionale Neusiedler See-Seewinkel.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Burgenland',
    title: 'Podersdorf am See – vuurtoren, windmolen en de Neusiedler See | Europe Explorer',
    description: 'Ontdek Podersdorf am See aan de Neusiedler See: de herkenbare vuurtoren, de historische windmolen en het landschap van Nationaal Park Neusiedler See-Seewinkel.',
    kicker: 'Een vuurtoren aan het Pannonische meer',
    lead: 'Podersdorf am See verbindt het open landschap van de Seewinkel met de levendige oever van de Neusiedler See. De vuurtoren bij de haven en de historische windmolen bepalen het dorpsbeeld.',
    support: 'Verken op de kaart van Europe Explorer de haven, het dorpscentrum en het landschap rond de Neusiedler See.',
    cta: 'Ontdek Podersdorf op de kaart',
    storyTitle: 'Van cisterciënzer bezit tot bestemming aan het meer',
    factLabel: 'Wist je dat?',
    fact: 'De vuurtoren is ongeveer twaalf meter hoog en werd gebouwd als oriëntatiepunt en om stormwaarschuwingen door te geven.',
    imageAlt: 'De vuurtoren van Podersdorf op de pier aan de Neusiedler See tijdens de schemering',
    story: 'Podersdorf am See ligt aan de oostelijke oever van de Neusiedler See, in het Pannonische landschap van de Seewinkel. De plaats wordt voor het eerst genoemd in 1217, toen Andreas II van Hongarije bezittingen schonk aan de cisterciënzerabdij Heiligenkreuz. In deze vlakke streek, waar beken geen watermolens konden aandrijven, was windkracht onmisbaar. Van de zeven molens die hier ooit stonden, is die van Podersdorf als enige volledig bewaard gebleven; hij is te bezoeken en blijft verbonden met de familie Lentsch. Later werd het dorp bekend om zijn oever, geschikt voor zwemmen en watersport. De vuurtoren bij de kleine haven werd gebouwd als oriëntatiepunt en om stormwaarschuwingen door te geven. Inmiddels is hij een herkenningsteken van Podersdorf. Strandplezier, zeilen en kitesurfen gaan samen met de beschermde wetlands van Nationaal Park Neusiedler See-Seewinkel.'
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Podersdorf am See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Podersdorf am See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.85709, longitude: 16.83414 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Podersdorf am See', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Podersdorf am See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2016" height="1512" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
