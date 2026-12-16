import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is centred on Schloss Traun and the historic town centre.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/traun'
const DESTINATION_ID = 'at-traun'
const CENTER = { lat: '48.218779', lon: '14.237105', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Wasserschloss_Traun.jpg?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Linzer_Turmlinie_Turm_9.jpg",
  "author": "Traungeher",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 540
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Traun – vodní zámek a kulturní život u Lince | Europe Explorer",
    "description": "Objevte Traun v Horním Rakousku: vodní zámek doložený roku 1113, historické centrum a kulturní areál Schloss Traun a Spinnerei.",
    "kicker": "Město, jehož příběh vyrůstá z vodního hradu",
    "lead": "Na břehu řeky Traun, kousek od Lince, se rozvíjelo město spojené s vodním zámkem, průmyslovou minulostí a živou kulturní scénou.",
    "support": "Prozkoumejte zámek Traun, historické centrum i okolí řeky přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Traun na mapě",
    "storyTitle": "Od vodního hradu k městskému kulturnímu centru",
    "factLabel": "Věděli jste?",
    "fact": "Zámek Traun je písemně doložen už roku 1113; městská práva získal Traun až v roce 1973.",
    "imageAlt": "Vodní zámek Schloss Traun s historickou budovou a vodním příkopem",
    "back": "Zpět na průvodce Horním Rakouskem",
    "storyLink": "Poznejte historii zámku Traun",
    "story": "Traun leží na severním břehu stejnojmenné řeky nedaleko Lince. Název se v pramenech objevuje kolem roku 790 jako „dru“, patrně keltské označení řeky; osada je doložena v listině z let 813–824. Dějiny města jsou spojené se zámkem Traun, jehož vodní pevnost je písemně připomínána roku 1113. V 16. století se hrad proměnil v renesanční sídlo a roku 1725 získal barokní podobu. Obec kolem něj po staletí žila z rybolovu a mlýnů. Od poloviny 19. století přibývaly textilní a papírenské podniky. Dnešní farní kostel vznikl roku 1882. Traun se rozrostl po druhé světové válce a 21. května 1973 získal městská práva. Dnes zámek, park a sousední Spinnerei propojují historii s koncerty, divadlem a kulturním životem."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Traun – Wasserschloss und Kulturleben bei Linz | Europe Explorer",
    "description": "Entdecken Sie Traun in Oberösterreich: das 1113 erstmals erwähnte Wasserschloss, das historische Zentrum und den Kulturpark mit der Spinnerei.",
    "kicker": "Eine Stadt, deren Geschichte mit einer Wasserburg beginnt",
    "lead": "Am Ufer der Traun, nahe Linz, entwickelte sich eine Stadt rund um ein Wasserschloss – geprägt von Industriegeschichte und einem lebendigen Kulturangebot.",
    "support": "Entdecken Sie Schloss Traun, das historische Zentrum und das Flussumfeld auf der Europe-Explorer-Karte.",
    "cta": "Traun auf der Karte entdecken",
    "storyTitle": "Von der Wasserburg zum kulturellen Mittelpunkt",
    "factLabel": "Schon gewusst?",
    "fact": "Schloss Traun wurde bereits 1113 urkundlich erwähnt; das Stadtrecht erhielt Traun erst 1973.",
    "imageAlt": "Wasserschloss Schloss Traun mit historischem Herrenhaus und Wassergraben",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "storyLink": "Erfahren Sie mehr über die Geschichte von Schloss Traun",
    "story": "Traun liegt am Nordufer des gleichnamigen Flusses nahe Linz. Der Ortsname erscheint um 790 als „dru“, vermutlich ein keltischer Flussname; die Siedlung ist in einer Urkunde aus den Jahren 813 bis 824 belegt. Eng verbunden ist die Stadt mit Schloss Traun, dessen Wasserburg 1113 erstmals erwähnt wurde. Im 16. Jahrhundert wurde die mittelalterliche Festung zum Renaissancebau, 1725 erhielt sie ihre barocke Gestalt. Rund um das Schloss prägten Fischerei und Mühlen lange den Alltag. Ab der Mitte des 19. Jahrhunderts kamen Textil- und Papierbetriebe hinzu. Die heutige Stadtpfarrkirche entstand 1882. Nach dem Zweiten Weltkrieg wuchs Traun stark und erhielt am 21. Mai 1973 das Stadtrecht. Heute verbinden Schloss, Park und Spinnerei Geschichte mit Konzerten, Theater und Kultur."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Traun – a moated castle and culture near Linz | Europe Explorer",
    "description": "Explore Traun in Upper Austria, from its moated castle first recorded in 1113 to the historic centre and the Schloss Traun cultural quarter.",
    "kicker": "A town shaped by the story of a moated castle",
    "lead": "On the banks of the Traun, close to Linz, a town grew around a waterside castle, an industrial past and a lively cultural scene.",
    "support": "Explore Schloss Traun, the historic centre and the riverside on the Europe Explorer map.",
    "cta": "Explore Traun on the map",
    "storyTitle": "From moated fortress to cultural quarter",
    "factLabel": "Did you know?",
    "fact": "Schloss Traun is documented as early as 1113, while Traun did not receive town status until 1973.",
    "imageAlt": "Schloss Traun, the historic moated castle and manor house",
    "back": "Back to the Upper Austria guide",
    "storyLink": "Discover the history of Schloss Traun",
    "story": "Traun stands on the northern bank of its namesake river, close to Linz. The place-name appears around 790 as “dru”, probably a Celtic river name; the settlement is recorded in a deed from 813–824. The town is closely linked to Schloss Traun, a moated fortress first mentioned in 1113. In the sixteenth century it became a Renaissance residence, and in 1725 it gained its Baroque form. Fishing and mills shaped the settlement for centuries. From the mid-nineteenth century, textile works and paper production changed the local economy. The present parish church was built in 1882. Traun grew rapidly after the Second World War and received town status on 21 May 1973. Today, the castle, park and neighbouring Spinnerei bring history together with concerts, theatre and cultural events."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Traun – castillo de agua y cultura junto a Linz | Europe Explorer",
    "description": "Descubre Traun, en Alta Austria: su castillo de agua documentado en 1113, el centro histórico y el espacio cultural Schloss Traun y Spinnerei.",
    "kicker": "Una ciudad nacida alrededor de un castillo de agua",
    "lead": "A orillas del río Traun y cerca de Linz, la ciudad combina la historia de un castillo rodeado de agua, su pasado industrial y una activa vida cultural.",
    "support": "Explora el castillo de Traun, el centro histórico y la ribera en el mapa de Europe Explorer.",
    "cta": "Explorar Traun en el mapa",
    "storyTitle": "De fortaleza acuática a centro cultural",
    "factLabel": "¿Sabías que…?",
    "fact": "El castillo de Traun aparece en documentos desde 1113; la localidad obtuvo el título de ciudad en 1973.",
    "imageAlt": "Schloss Traun, castillo histórico rodeado de agua",
    "back": "Volver a la guía de Alta Austria",
    "storyLink": "Conoce la historia del castillo de Traun",
    "story": "Traun se encuentra en la orilla norte del río, cerca de Linz. El nombre aparece hacia 790 como «dru», probablemente una antigua denominación celta del río; el asentamiento se cita en un documento de donación de los años 813–824. Su historia está ligada al castillo de Traun, cuya fortaleza rodeada de agua se menciona en 1113. En el siglo XVI se convirtió en residencia renacentista y, en 1725, adquirió su imagen barroca. Durante siglos, la pesca y los molinos marcaron la vida local. Desde mediados del siglo XIX llegaron industrias textiles y papeleras. La iglesia parroquial actual se construyó en 1882. Tras la Segunda Guerra Mundial, Traun creció y obtuvo el título de ciudad el 21 de mayo de 1973. Hoy, el castillo, el parque y la Spinnerei reúnen historia, conciertos y teatro."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Traun – château d’eau et culture près de Linz | Europe Explorer",
    "description": "Découvrez Traun en Haute-Autriche : son château d’eau attesté en 1113, son centre historique et le pôle culturel Schloss Traun et Spinnerei.",
    "kicker": "Une ville façonnée par l’histoire d’un château d’eau",
    "lead": "Sur les rives de la Traun, près de Linz, la ville s’est développée autour d’un château d’eau, d’un passé industriel et d’une vie culturelle animée.",
    "support": "Explorez le château de Traun, le centre historique et les berges sur la carte Europe Explorer.",
    "cta": "Explorer Traun sur la carte",
    "storyTitle": "De la forteresse aquatique au lieu culturel",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le château de Traun est attesté dès 1113 ; la localité n’a obtenu le statut de ville qu’en 1973.",
    "imageAlt": "Schloss Traun, château historique entouré d’eau",
    "back": "Retour au guide de Haute-Autriche",
    "storyLink": "Découvrez l’histoire du château de Traun",
    "story": "Traun se trouve sur la rive nord de la rivière qui lui a donné son nom, près de Linz. Le nom apparaît vers 790 sous la forme « dru », probablement un terme celtique désignant le cours d’eau ; le village est attesté dans un acte de donation de 813 à 824. Son histoire est liée au château de Traun, dont la forteresse est mentionnée en 1113. Au XVIe siècle, elle devient une résidence Renaissance, puis prend en 1725 son aspect baroque. La pêche et les moulins rythment la vie locale. Dès le milieu du XIXe siècle, des entreprises textiles et papetières s’installent ici. L’église paroissiale est construite en 1882. Après 1945, Traun connaît une croissance et obtient le statut de ville le 21 mai 1973. Aujourd’hui, le château, son parc et la Spinnerei associent patrimoine, concerts et théâtre."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Traun – castello d’acqua e cultura vicino a Linz | Europe Explorer",
    "description": "Scopri Traun in Alta Austria: il castello d’acqua documentato dal 1113, il centro storico e il polo culturale Schloss Traun e Spinnerei.",
    "kicker": "Una città nata attorno a un castello d’acqua",
    "lead": "Sulle rive del fiume Traun, vicino a Linz, la città unisce la storia di un castello circondato dall’acqua, il passato industriale e una vivace scena culturale.",
    "support": "Esplora il castello di Traun, il centro storico e il fiume sulla mappa di Europe Explorer.",
    "cta": "Esplora Traun sulla mappa",
    "storyTitle": "Da fortezza sull’acqua a centro culturale",
    "factLabel": "Lo sapevi?",
    "fact": "Il castello di Traun è documentato già nel 1113; Traun ha ottenuto lo status di città soltanto nel 1973.",
    "imageAlt": "Schloss Traun, storico castello circondato dall’acqua",
    "back": "Torna alla guida dell’Alta Austria",
    "storyLink": "Scopri la storia del castello di Traun",
    "story": "Traun sorge sulla riva nord del fiume omonimo, vicino a Linz. Il nome compare intorno al 790 nella forma «dru», probabilmente un termine celtico riferito al fiume; l’insediamento è attestato in un atto del periodo 813–824. La città è legata al castello di Traun, la cui fortezza circondata dall’acqua è menzionata nel 1113. Nel XVI secolo divenne una residenza rinascimentale e nel 1725 assunse l’aspetto barocco. Per secoli pesca e mulini caratterizzarono la vita locale. Dalla metà dell’Ottocento arrivarono industrie tessili e cartiere. L’attuale chiesa parrocchiale fu costruita nel 1882. Dopo la Seconda guerra mondiale Traun crebbe rapidamente e il 21 maggio 1973 ottenne lo status di città. Oggi castello, parco e Spinnerei uniscono storia, concerti e teatro."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Traun – waterburcht en cultuur bij Linz | Europe Explorer",
    "description": "Ontdek Traun in Opper-Oostenrijk: de waterburcht die al in 1113 werd vermeld, het historische centrum en cultuurpark Schloss Traun en Spinnerei.",
    "kicker": "Een stad met een geschiedenis rond een waterburcht",
    "lead": "Aan de rivier de Traun, vlak bij Linz, groeide een stad rond een waterburcht, een industrieel verleden en een levendig cultureel aanbod.",
    "support": "Ontdek Schloss Traun, het historische centrum en de rivieroevers op de kaart van Europe Explorer.",
    "cta": "Ontdek Traun op de kaart",
    "storyTitle": "Van waterburcht tot cultureel centrum",
    "factLabel": "Wist je dat?",
    "fact": "Schloss Traun wordt al in 1113 schriftelijk vermeld; Traun kreeg pas in 1973 stadsrechten.",
    "imageAlt": "Schloss Traun, de historische waterburcht met herenhuis",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "storyLink": "Lees meer over de geschiedenis van Schloss Traun",
    "story": "Traun ligt op de noordelijke oever van de gelijknamige rivier, vlak bij Linz. De plaatsnaam verschijnt rond 790 als ‘dru’, vermoedelijk een Keltische naam voor de rivier; de nederzetting wordt genoemd in een akte uit 813–824. De stad is nauw verbonden met Schloss Traun, waarvan de waterburcht in 1113 voor het eerst wordt vermeld. In de zestiende eeuw werd het een renaissanceverblijf en in 1725 kreeg het gebouw zijn barokke vorm. Visserij en molens bepaalden eeuwenlang het leven. Vanaf het midden van de negentiende eeuw kwamen textielbedrijven en papierfabrieken. De huidige parochiekerk werd in 1882 gebouwd. Na de Tweede Wereldoorlog groeide Traun snel en op 21 mei 1973 kreeg het stadsrechten. Vandaag verbinden het kasteel, het park en de Spinnerei geschiedenis met concerten en theater."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Traun</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Traun',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.218779, longitude: 14.237105 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Traun', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Traun</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://www.traun.at/kultur-events/kulturwanderwege" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
