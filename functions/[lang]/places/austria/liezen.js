import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/liezen'
const DESTINATION_ID = 'at-liezen'
const CENTER = { lat: '47.5674', lon: '14.2380', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Liezen_Kath_Pfarrkirche.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Liezen_Kath_Pfarrkirche.JPG',
  author: 'Isiwal',
  license: 'CC BY-SA 3.0 AT',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en',
  width: 4288,
  height: 2848
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Liezen – město v údolí Enže, kostel sv. Víta a Kalvárská kaple | Europe Explorer",
    "description": "Poznejte Liezen ve Štýrsku: kostel sv. Víta doložený roku 1150, barokní Kalvárskou kapli a město, které získalo městská práva v roce 1947.",
    "kicker": "Město v údolí Enže mezi starou farní tradicí a alpskými cestami",
    "lead": "Liezen vyrostl na důležité dopravní křižovatce Ennstalu. Jeho příběh spojuje kostel sv. Víta s kořeny ve středověku, neobvyklou barokní kapli na návrší a moderní městský rozvoj.",
    "support": "Prozkoumejte centrum Liezen, jeho památky i alpské okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Liezen na mapě",
    "storyTitle": "Staré farní kořeny a mladé město v srdci Ennstalu",
    "factLabel": "Věděli jste?",
    "fact": "Liezen získal městská práva s účinností od 1. června 1947; slavnostní povýšení se konalo v září téhož roku.",
    "imageAlt": "Pohled na Liezen s kostelem svatého Víta a horským údolím v pozadí.",
    "story": "Liezen neleží mezi slavnými alpskými středisky, přesto je důležitým bodem údolí Enže. Poloha na cestách k Pyhrnskému průsmyku a do horního Ennstalu mu dlouho dávala roli dopravního i správního centra. Nejstarší výraznou památkou je kostel svatého Víta, doložený už roku 1150. Jeho gotické prvky připomínají, že dějiny místa sahají hlouběji než jeho moderní městský status. Na návrší nad centrem stojí barokní Kalvárská kaple, vystavěná kolem let 1720–1730. Kruhový půdorys, čtyři výklenky a cibulová věžička jí dávají neobvyklou siluetu. Liezen bylo povýšeno na město teprve roku 1947, kdy jeho význam rostl díky správě, obchodu, dopravě a průmyslu. Spojení staré farní tradice, barokní kaple a mladšího městského příběhu vytváří osobitý obraz tohoto místa v alpském údolí."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Liezen – Stadt im Ennstal, Pfarrkirche St. Veit und Kalvarienbergkapelle | Europe Explorer",
    "description": "Entdecken Sie Liezen in der Steiermark: die 1150 erwähnte Pfarrkirche St. Veit, die barocke Kalvarienbergkapelle und die Stadterhebung von 1947.",
    "kicker": "Eine junge Stadt im Ennstal mit tiefen kirchlichen Wurzeln",
    "lead": "Liezen entwickelte sich an einem wichtigen Verkehrsknoten des Ennstals. Die Pfarrkirche St. Veit, eine ungewöhnliche Barockkapelle und die jüngere Stadtgeschichte erzählen von sehr unterschiedlichen Epochen.",
    "support": "Entdecken Sie das Zentrum von Liezen, seine Bauwerke und die alpine Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Liezen auf der Karte entdecken",
    "storyTitle": "Alte Pfarrgeschichte und eine junge Stadt im Ennstal",
    "factLabel": "Schon gewusst?",
    "fact": "Liezen erhielt das Stadtrecht mit Wirkung vom 1. Juni 1947; gefeiert wurde die Stadterhebung im September desselben Jahres.",
    "imageAlt": "Blick auf Liezen mit der Pfarrkirche St. Veit und dem Gebirgstal im Hintergrund.",
    "story": "Liezen ist kein berühmter alpiner Ferienort, aber ein wichtiger Ort im Ennstal. Seine Lage am Pyhrnpass machte es lange zu einem Verkehrs- und Verwaltungszentrum. Das älteste markante Bauwerk ist die dem heiligen Vitus geweihte Pfarrkirche, die bereits 1150 erwähnt wurde. Gotische Elemente erinnern an die lange Geschichte des Ortes. Auf einer Anhöhe steht die barocke Kalvarienbergkapelle, errichtet um 1720 bis 1730. Ihr runder Grundriss, vier Nischen und der kleine Zwiebelturm bilden eine ungewöhnliche Silhouette. Zur Stadt erhoben wurde Liezen erst 1947, als Verwaltung, Handel, Verkehr und Industrie seine Bedeutung stärkten. Die Verbindung aus alter Pfarrgeschichte, barocker Kapelle und jüngerer Stadtentwicklung verleiht Liezen seinen eigenen Charakter im breiten Alpental."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Liezen – Enns Valley town, St Vitus Church and Calvary Chapel | Europe Explorer",
    "description": "Explore Liezen in Styria: St Vitus parish church, first recorded in 1150, its Baroque Calvary Chapel and the town’s 1947 elevation.",
    "kicker": "An Enns Valley town with medieval parish roots and Alpine crossroads",
    "lead": "Liezen grew around an important transport junction in the Enns Valley. Its story brings together the old parish church of St Vitus, an unusual Baroque hilltop chapel and a more recent urban identity.",
    "support": "Explore Liezen’s centre, historic buildings and Alpine surroundings on the Europe Explorer map.",
    "cta": "Explore Liezen on the map",
    "storyTitle": "Old parish roots and a young town in the Enns Valley",
    "factLabel": "Did you know?",
    "fact": "Liezen received town status effective 1 June 1947; the official celebration followed that September.",
    "imageAlt": "A view across Liezen with the parish church of St Vitus and mountains behind the town.",
    "story": "Liezen is not a famous Alpine resort, but an important town in the Enns Valley. Its position near the Pyhrn Pass made it a transport and administrative centre. The oldest prominent building is the parish church dedicated to Saint Vitus, recorded as early as 1150. Its Gothic features show that local history reaches far beyond the town’s modern civic status. Above the centre stands the Baroque Calvary Chapel, built around 1720–1730. Its circular plan, four rounded recesses and small onion dome create a distinctive silhouette. Liezen was granted town status only in 1947, reflecting its growing role in administration, trade, transport and industry. An old parish tradition, an unusual hilltop chapel and a comparatively young civic identity give Liezen its own character in the Alpine valley."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Liezen – ciudad del valle del Enns, iglesia de San Vito y capilla del Calvario | Europe Explorer",
    "description": "Descubre Liezen, en Estiria: la iglesia de San Vito documentada en 1150, la capilla barroca del Calvario y su título de ciudad de 1947.",
    "kicker": "Una ciudad del valle del Enns entre antiguas raíces parroquiales y rutas alpinas",
    "lead": "Liezen creció junto a un importante cruce de caminos del valle del Enns. Su historia reúne la iglesia de San Vito, una singular capilla barroca en la colina y una identidad urbana más reciente.",
    "support": "Explora el centro de Liezen, sus edificios históricos y el paisaje alpino en el mapa de Europe Explorer.",
    "cta": "Explorar Liezen en el mapa",
    "storyTitle": "Antiguas raíces parroquiales y una ciudad joven en el valle del Enns",
    "factLabel": "¿Sabías que…?",
    "fact": "Liezen obtuvo el título de ciudad con efecto desde el 1 de junio de 1947; la celebración oficial tuvo lugar en septiembre.",
    "imageAlt": "Vista de Liezen con la iglesia parroquial de San Vito y las montañas al fondo.",
    "story": "Liezen no es un destino alpino famoso, pero sí un eje del valle del Enns. Su posición cerca del paso de Pyhrn le dio un papel de transporte y administración. El edificio más antiguo es la iglesia parroquial dedicada a san Vito, documentada ya en 1150. Sus formas góticas hablan de una historia anterior a su título de ciudad. En una colina sobre el centro se alza la capilla barroca del Calvario, construida hacia 1720–1730. Su planta circular, cuatro nichos curvos y pequeña cúpula bulbosa forman una silueta singular. Liezen obtuvo el título de ciudad en 1947, cuando crecían sus funciones administrativas, comerciales, viarias e industriales. La tradición parroquial, la capilla barroca y una identidad urbana reciente se unen para definir el carácter propio de Liezen en este valle alpino."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Liezen – ville de la vallée de l’Enns, église Saint-Vit et chapelle du Calvaire | Europe Explorer",
    "description": "Découvrez Liezen en Styrie : l’église Saint-Vit attestée en 1150, la chapelle baroque du Calvaire et son statut de ville obtenu en 1947.",
    "kicker": "Une ville de la vallée de l’Enns entre héritage paroissial et routes alpines",
    "lead": "Liezen s’est développée à un carrefour important de la vallée de l’Enns. Son histoire associe l’église Saint-Vit, une chapelle baroque insolite sur les hauteurs et une identité urbaine plus récente.",
    "support": "Explorez le centre de Liezen, ses édifices et son environnement alpin sur la carte Europe Explorer.",
    "cta": "Explorer Liezen sur la carte",
    "storyTitle": "Anciennes racines paroissiales et jeune ville de la vallée de l’Enns",
    "factLabel": "Le saviez-vous ?",
    "fact": "Liezen a obtenu le statut de ville avec effet au 1er juin 1947 ; la célébration officielle eut lieu en septembre.",
    "imageAlt": "Vue sur Liezen avec l’église paroissiale Saint-Vit et les montagnes en arrière-plan.",
    "story": "Liezen n’est pas une grande station alpine, mais un lieu clé de la vallée de l’Enns. Sa position près du col du Pyhrn lui a donné un rôle de centre de transport et d’administration. Le plus ancien édifice remarquable est l’église paroissiale dédiée à saint Vit, attestée dès 1150. Ses formes gothiques témoignent d’une histoire ancienne. Sur une hauteur se trouve la chapelle baroque du Calvaire, construite vers 1720–1730. Son plan circulaire, ses quatre niches arrondies et son petit clocher à bulbe composent une silhouette singulière. Liezen n’a obtenu le statut de ville qu’en 1947, avec l’essor de ses fonctions administratives, commerciales, routières et industrielles. Cette alliance entre tradition paroissiale, chapelle baroque et ville récente forge son caractère dans la vallée alpine."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Liezen – città nella valle dell’Enns, chiesa di San Vito e cappella del Calvario | Europe Explorer",
    "description": "Scopri Liezen in Stiria: la chiesa di San Vito attestata nel 1150, la cappella barocca del Calvario e il titolo di città del 1947.",
    "kicker": "Una città nella valle dell’Enns tra antiche radici parrocchiali e vie alpine",
    "lead": "Liezen si è sviluppata attorno a un importante nodo stradale della valle dell’Enns. La chiesa di San Vito, una singolare cappella barocca e la più recente storia urbana raccontano epoche diverse.",
    "support": "Esplora il centro di Liezen, i suoi edifici storici e il paesaggio alpino sulla mappa Europe Explorer.",
    "cta": "Esplora Liezen sulla mappa",
    "storyTitle": "Antiche radici parrocchiali e una città giovane nella valle dell’Enns",
    "factLabel": "Lo sapevi?",
    "fact": "Liezen ottenne il titolo di città con effetto dal 1º giugno 1947; la celebrazione ufficiale si svolse a settembre.",
    "imageAlt": "Veduta di Liezen con la chiesa parrocchiale di San Vito e le montagne sullo sfondo.",
    "story": "Liezen non è una grande località alpina, ma un centro importante nella valle dell’Enns. La posizione vicino al passo del Pyhrn le ha dato un ruolo nei trasporti e nell’amministrazione. L’edificio più antico è la chiesa parrocchiale dedicata a san Vito, attestata già nel 1150. Le forme gotiche raccontano una storia antica. Su un’altura sorge la cappella barocca del Calvario, costruita intorno al 1720–1730. La pianta circolare, le quattro nicchie curve e la piccola cupola a cipolla ne disegnano una sagoma particolare. Liezen ottenne il titolo di città soltanto nel 1947, con la crescita delle sue funzioni amministrative, commerciali, viarie e industriali. Questa miscela di storia e paesaggio dà a Liezen un carattere proprio nella valle alpina."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Liezen – stad in het Ennsdal, Sint-Vituskerk en Calvariekapel | Europe Explorer",
    "description": "Ontdek Liezen in Stiermarken: de Sint-Vituskerk uit 1150, de barokke Calvariekapel en de stadsrechten van 1947.",
    "kicker": "Een stad in het Ennsdal met oude parochiewortels en Alpenroutes",
    "lead": "Liezen groeide bij een belangrijk verkeersknooppunt in het Ennsdal. De Sint-Vituskerk, een bijzondere barokke kapel op de heuvel en de jongere stadsgeschiedenis vertellen samen het verhaal.",
    "support": "Ontdek het centrum van Liezen, historische gebouwen en het Alpenlandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek Liezen op de kaart",
    "storyTitle": "Oude parochiewortels en een jonge stad in het Ennsdal",
    "factLabel": "Wist je dat?",
    "fact": "Liezen kreeg met ingang van 1 juni 1947 stadsrechten; de officiële viering volgde in september van dat jaar.",
    "imageAlt": "Uitzicht op Liezen met de Sint-Vitusparochiekerk en bergen op de achtergrond.",
    "story": "Liezen is geen beroemd Alpenresort, maar een belangrijke plaats in het Ennsdal. De ligging bij de Pyhrnpas maakte het tot een centrum voor verkeer en bestuur. Het oudste markante gebouw is de aan Sint-Vitus gewijde parochiekerk, die al in 1150 wordt vermeld. De gotische elementen tonen dat de plaatsgeschiedenis ouder is dan de moderne stadsstatus. Op een heuvel staat de barokke Calvariekapel, gebouwd rond 1720–1730. De ronde plattegrond, vier gebogen nissen en kleine uivormige toren geven haar een bijzondere vorm. Liezen kreeg pas in 1947 stadsrechten, toen het belang voor bestuur, handel, verkeer en industrie groeide. De oude parochietraditie, de barokke kapel en een relatief jonge stedelijke identiteit geven Liezen een eigen karakter in het brede Alpendal."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Liezen</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Liezen', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.56667, longitude: 14.23333 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Liezen', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Liezen</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4288" height="2848" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
