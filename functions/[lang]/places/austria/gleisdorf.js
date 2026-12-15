import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/gleisdorf'
const DESTINATION_ID = 'at-gleisdorf'
const CENTER = { lat: '47.10573', lon: '15.71042', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Kirche_am_Hauptplatz_Gleisdorf.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kirche_am_Hauptplatz_Gleisdorf.jpg',
  author: 'Niki.L',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1678,
  height: 1678
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Štýrsko',
    title: 'Gleisdorf – sluneční město s římskými kořeny ve východním Štýrsku | Europe Explorer',
    description: 'Poznejte Gleisdorf, štýrské město s římskou minulostí, barokním kostelem sv. Vavřince, historickým náměstím a příběhem moderní Sluneční metropole.',
    kicker: 'Sluneční město na staré cestě východním Štýrskem',
    lead: 'Gleisdorf spojuje římské dědictví, historické městské centrum a současnou identitu „slunečního města“. Na hlavním náměstí se potkává barokní kostel, Mariánský sloup i každodenní život východního Štýrska.',
    support: 'Prozkoumejte historické centrum, kostel sv. Vavřince i další místa v okolí na mapě Europe Exploreru.',
    cta: 'Prozkoumat Gleisdorf na mapě',
    storyTitle: 'Od římské křižovatky k modernímu slunečnímu městu',
    factLabel: 'Věděli jste?',
    fact: 'Gleisdorf získal městská práva v roce 1920; železnice sem dorazila už roku 1872 a výrazně podpořila jeho růst.',
    imageAlt: 'Kostel svatého Vavřince a Mariánský sloup na hlavním náměstí v Gleisdorfu.',
    back: 'Zpět do Štýrska',
    story: 'Gleisdorf leží v údolí řeky Raab na místě, kde se odedávna křížily cesty napříč východním Štýrskem. Archeologické nálezy dokládají osídlení už v pravěku a také významnou římskou osadu, která využívala strategickou polohu zdejšího údolí. Písemná historie středověkého sídla začíná roku 1229 zmínkou o kostele; jako trh je Gleisdorf doložen roku 1284. Po staletí tvořil duchovní i společenské centrum kostel svatého Vavřince. Hlavní náměstí dnes připomíná Mariánský sloup z roku 1665 a historické měšťanské domy, zatímco radnice na Florianiplatzu pochází z roku 1894. Zásadní proměnu přinesla železnice v roce 1872 a městská práva získal Gleisdorf roku 1920. Dnešní pověst Slunečního města odkazuje na jeho dlouhodobý zájem o solární energii a inovace.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Steiermark',
    title: 'Gleisdorf – Solarstadt mit römischen Wurzeln in der Oststeiermark | Europe Explorer',
    description: 'Entdecken Sie Gleisdorf: römische Vergangenheit, die barocke Stadtpfarrkirche St. Laurentius, den historischen Hauptplatz und die moderne Solarstadt.',
    kicker: 'Die Solarstadt an alten Wegen durch die Oststeiermark',
    lead: 'Gleisdorf verbindet römisches Erbe, ein gewachsenes Stadtzentrum und die heutige Identität als Solarstadt. Am Hauptplatz treffen die Stadtpfarrkirche, die Mariensäule und das alltägliche Leben der Oststeiermark aufeinander.',
    support: 'Entdecken Sie die Altstadt, die Stadtpfarrkirche St. Laurentius und weitere Orte der Umgebung auf der Europe-Explorer-Karte.',
    cta: 'Gleisdorf auf der Karte entdecken',
    storyTitle: 'Von der römischen Wegkreuzung zur modernen Solarstadt',
    factLabel: 'Wussten Sie schon?',
    fact: 'Gleisdorf erhielt 1920 das Stadtrecht; der Eisenbahnanschluss von 1872 gab der wirtschaftlichen Entwicklung entscheidende Impulse.',
    imageAlt: 'Stadtpfarrkirche St. Laurentius und Mariensäule am Hauptplatz von Gleisdorf.',
    back: 'Zurück zur Steiermark',
    story: 'Gleisdorf liegt im Raabtal an einem Ort, an dem sich seit alters her wichtige Wege durch die Oststeiermark kreuzten. Archäologische Funde belegen eine Besiedlung seit vorgeschichtlicher Zeit und eine bedeutende römische Siedlung, die von der günstigen Lage des Tales profitierte. Die schriftliche Geschichte des mittelalterlichen Ortes beginnt 1229 mit der Erwähnung der Kirche; 1284 wird Gleisdorf erstmals als Markt genannt. Über Jahrhunderte bildete die Pfarrkirche St. Laurentius das geistliche und gesellschaftliche Zentrum. Der Hauptplatz wird heute von der Mariensäule aus dem Jahr 1665 und historischen Bürgerhäusern geprägt; das Rathaus am Florianiplatz stammt von 1894. Einen wichtigen Entwicklungsschub brachte der Eisenbahnanschluss 1872. 1920 erhielt Gleisdorf das Stadtrecht. Der heutige Beiname Solarstadt verweist auf das langjährige Engagement für Solarenergie und Innovation.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Styria',
    title: 'Gleisdorf – a solar town with Roman roots in Eastern Styria | Europe Explorer',
    description: 'Explore Gleisdorf, where Roman history meets a Baroque parish church, a historic main square and the modern identity of Styria’s Solar City.',
    kicker: 'The Solar City on an old crossroads in Eastern Styria',
    lead: 'Gleisdorf brings together Roman heritage, a historic town centre and its contemporary identity as a Solar City. Around the main square, the parish church and Marian column stand alongside the everyday life of Eastern Styria.',
    support: 'Explore the historic centre, St Lawrence’s Church and other places nearby on the Europe Explorer map.',
    cta: 'Explore Gleisdorf on the map',
    storyTitle: 'From a Roman crossroads to a modern Solar City',
    factLabel: 'Did you know?',
    fact: 'Gleisdorf received town rights in 1920; the railway arrived in 1872 and helped transform its economy.',
    imageAlt: 'St Lawrence parish church and the Marian column on Gleisdorf’s main square.',
    back: 'Back to Styria',
    story: 'Gleisdorf lies in the Raab valley, at a point where routes across Eastern Styria have met for centuries. Archaeological discoveries attest to prehistoric settlement and to a substantial Roman settlement that benefited from the valley’s strategic position. The written history of the medieval town begins in 1229, when its church was recorded; Gleisdorf was first mentioned as a market in 1284. For centuries, St Lawrence’s parish church formed the religious and social centre. Today the main square is marked by a Marian column dating from 1665 and historic burgher houses, while the town hall on Florianiplatz was built in 1894. The railway connection in 1872 brought a major new impulse, and Gleisdorf became a town in 1920. Its modern nickname, Solar City, reflects a long-standing commitment to solar energy and innovation.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Estiria',
    title: 'Gleisdorf – ciudad solar con raíces romanas en Estiria Oriental | Europe Explorer',
    description: 'Descubra Gleisdorf: pasado romano, iglesia barroca de San Lorenzo, plaza histórica y la identidad contemporánea de la Ciudad Solar.',
    kicker: 'La Ciudad Solar en los antiguos caminos de Estiria Oriental',
    lead: 'Gleisdorf reúne patrimonio romano, un centro urbano histórico y su identidad actual como Ciudad Solar. En la plaza principal, la iglesia parroquial y la columna mariana conviven con la vida cotidiana de Estiria Oriental.',
    support: 'Explore el centro histórico, la iglesia de San Lorenzo y otros lugares cercanos en el mapa de Europe Explorer.',
    cta: 'Explorar Gleisdorf en el mapa',
    storyTitle: 'De cruce de caminos romano a moderna Ciudad Solar',
    factLabel: '¿Sabía que…?',
    fact: 'Gleisdorf obtuvo el título de ciudad en 1920; el ferrocarril llegó en 1872 y favoreció su desarrollo económico.',
    imageAlt: 'Iglesia parroquial de San Lorenzo y columna mariana en la plaza principal de Gleisdorf.',
    back: 'Volver a Estiria',
    story: 'Gleisdorf se encuentra en el valle del Raab, en un lugar donde desde antiguo se cruzaban rutas por Estiria Oriental. Los hallazgos arqueológicos documentan asentamientos prehistóricos y también una importante población romana, favorecida por la posición estratégica del valle. La historia escrita de la localidad medieval comienza en 1229, cuando se menciona su iglesia; en 1284 Gleisdorf aparece por primera vez como mercado. Durante siglos, la iglesia de San Lorenzo fue el centro religioso y social. Hoy la plaza principal está marcada por la columna mariana de 1665 y por casas burguesas históricas, mientras que el ayuntamiento de Florianiplatz data de 1894. La conexión ferroviaria de 1872 impulsó una nueva etapa de crecimiento y Gleisdorf recibió el título de ciudad en 1920. Su nombre actual de Ciudad Solar refleja una apuesta duradera por la energía solar y la innovación.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Styrie',
    title: 'Gleisdorf – ville solaire aux racines romaines en Styrie orientale | Europe Explorer',
    description: 'Découvrez Gleisdorf : héritage romain, église baroque Saint-Laurent, place historique et identité contemporaine de ville solaire.',
    kicker: 'La ville solaire au carrefour des anciennes routes de Styrie orientale',
    lead: 'Gleisdorf associe héritage romain, centre historique et identité contemporaine de ville solaire. Autour de la place principale, l’église paroissiale et la colonne mariale côtoient la vie quotidienne de la Styrie orientale.',
    support: 'Explorez le centre historique, l’église Saint-Laurent et les environs sur la carte Europe Explorer.',
    cta: 'Explorer Gleisdorf sur la carte',
    storyTitle: 'D’un carrefour romain à une ville solaire moderne',
    factLabel: 'Le saviez-vous ?',
    fact: 'Gleisdorf obtint le statut de ville en 1920 ; le chemin de fer y arriva en 1872 et accéléra son développement.',
    imageAlt: 'Église paroissiale Saint-Laurent et colonne mariale sur la place principale de Gleisdorf.',
    back: 'Retour en Styrie',
    story: 'Gleisdorf se situe dans la vallée de la Raab, à un endroit où les routes de la Styrie orientale se croisent depuis des siècles. Les découvertes archéologiques attestent une occupation préhistorique ainsi qu’un important établissement romain, favorisé par la position stratégique de la vallée. L’histoire écrite du bourg médiéval commence en 1229 avec la mention de son église ; Gleisdorf est cité comme marché en 1284. Pendant des siècles, l’église paroissiale Saint-Laurent fut le centre religieux et social. Aujourd’hui, la place principale est marquée par une colonne mariale de 1665 et des maisons bourgeoises historiques ; l’hôtel de ville du Florianiplatz date de 1894. L’arrivée du chemin de fer en 1872 donna une impulsion décisive à l’économie locale. Gleisdorf obtint le statut de ville en 1920. Son surnom actuel de ville solaire souligne son engagement durable en faveur de l’énergie solaire et de l’innovation.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Stiria',
    title: 'Gleisdorf – città solare dalle radici romane nella Stiria orientale | Europe Explorer',
    description: 'Scoprite Gleisdorf: eredità romana, chiesa barocca di San Lorenzo, piazza storica e moderna identità di Città del Sole.',
    kicker: 'La Città del Sole lungo le antiche vie della Stiria orientale',
    lead: 'Gleisdorf unisce il patrimonio romano, un centro storico e la sua identità contemporanea di Città del Sole. Sulla piazza principale, la chiesa parrocchiale e la colonna mariana incontrano la vita quotidiana della Stiria orientale.',
    support: 'Esplorate il centro storico, la chiesa di San Lorenzo e i luoghi vicini sulla mappa di Europe Explorer.',
    cta: 'Esplora Gleisdorf sulla mappa',
    storyTitle: 'Da crocevia romano a moderna Città del Sole',
    factLabel: 'Lo sapevate?',
    fact: 'Gleisdorf ottenne il titolo di città nel 1920; la ferrovia arrivò nel 1872 e diede impulso alla sua crescita.',
    imageAlt: 'Chiesa parrocchiale di San Lorenzo e colonna mariana sulla piazza principale di Gleisdorf.',
    back: 'Torna in Stiria',
    story: 'Gleisdorf sorge nella valle della Raab, in un luogo dove da secoli si incrociano le vie della Stiria orientale. I ritrovamenti archeologici attestano insediamenti preistorici e una significativa presenza romana, favorita dalla posizione strategica della valle. La storia documentata del centro medievale inizia nel 1229 con la menzione della chiesa; nel 1284 Gleisdorf compare per la prima volta come mercato. Per secoli la chiesa parrocchiale di San Lorenzo fu il centro religioso e sociale. Oggi la piazza principale è caratterizzata dalla colonna mariana del 1665 e da case borghesi storiche, mentre il municipio sul Florianiplatz risale al 1894. L’arrivo della ferrovia nel 1872 diede un forte impulso allo sviluppo economico e nel 1920 Gleisdorf ottenne il titolo di città. L’attuale soprannome di Città del Sole riflette l’impegno di lunga data per l’energia solare e l’innovazione.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Stiermarken',
    title: 'Gleisdorf – zonnestad met Romeinse wortels in Oost-Stiermarken | Europe Explorer',
    description: 'Ontdek Gleisdorf: Romeins erfgoed, de barokke Laurentiuskerk, het historische marktplein en de moderne identiteit als zonnestad.',
    kicker: 'De zonnestad op oude kruispunten in Oost-Stiermarken',
    lead: 'Gleisdorf verenigt Romeins erfgoed, een historisch stadscentrum en zijn hedendaagse identiteit als zonnestad. Rond het centrale plein staan de parochiekerk en de Mariakolom midden in het dagelijkse leven van Oost-Stiermarken.',
    support: 'Verken het historische centrum, de Laurentiuskerk en andere plaatsen in de omgeving op de Europe Explorer-kaart.',
    cta: 'Ontdek Gleisdorf op de kaart',
    storyTitle: 'Van Romeins kruispunt tot moderne zonnestad',
    factLabel: 'Wist je dat?',
    fact: 'Gleisdorf kreeg in 1920 stadsrechten; de spoorlijn bereikte de plaats al in 1872 en stimuleerde de groei.',
    imageAlt: 'De parochiekerk Sint-Laurentius en de Mariakolom op het centrale plein van Gleisdorf.',
    back: 'Terug naar Stiermarken',
    story: 'Gleisdorf ligt in het Raabdal, op een plek waar routes door Oost-Stiermarken al eeuwenlang samenkomen. Archeologische vondsten wijzen op prehistorische bewoning en op een belangrijke Romeinse nederzetting, die profiteerde van de strategische ligging van het dal. De schriftelijke geschiedenis van de middeleeuwse plaats begint in 1229 met een vermelding van de kerk; in 1284 wordt Gleisdorf voor het eerst als markt genoemd. Eeuwenlang vormde de parochiekerk Sint-Laurentius het religieuze en maatschappelijke middelpunt. Tegenwoordig bepalen de Mariakolom uit 1665 en historische burgerhuizen het centrale plein; het stadhuis aan de Florianiplatz dateert uit 1894. De spoorverbinding van 1872 gaf de economie een belangrijke impuls. In 1920 kreeg Gleisdorf stadsrechten. De huidige bijnaam Zonnestad verwijst naar de langdurige inzet voor zonne-energie en innovatie.'
  }
}

function mapUrl(lang) {
  return '/' + '?' + new URLSearchParams({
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
    '<span aria-hidden="true">›</span><span aria-current="page">Gleisdorf</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Gleisdorf',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.10573, longitude: 15.71042 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Gleisdorf', item: canonical }
      ]
    }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#f2a65a;margin:0 0 15px;font:11px 'DM Mono',monospace;letter-spacing:1.1px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Gleisdorf</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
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
