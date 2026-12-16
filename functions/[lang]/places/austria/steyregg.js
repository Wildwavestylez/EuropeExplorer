import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/steyregg'
const DESTINATION_ID = 'at-steyregg'
const CENTER = { lat: '48.286660', lon: '14.371910', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Steyregg_-_Schloss.JPG/960px-Steyregg_-_Schloss.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Steyregg_-_Schloss.JPG",
  "author": "C.Stadler/Bwag",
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
    "title": "Steyregg – historické město a zámek nad Dunajem | Europe Explorer",
    "description": "Objevte Steyregg v Horním Rakousku: Schloss Steyregg, středověké městské hradby a historické centrum nedaleko Lince.",
    "kicker": "Město pod hradem, který střežil dunajské cesty",
    "lead": "Nad historickým centrem Steyreggu se zvedá Schloss Steyregg – někdejší strážní bod nad Dunajem a Traunem, dnes výrazná kulturní dominanta města.",
    "support": "Otevřete historické centrum a zámek přímo na interaktivní mapě Europe Exploreru.",
    "cta": "Prozkoumat Steyregg na mapě",
    "storyTitle": "Město pod hradem na dunajské cestě",
    "factLabel": "Věděli jste?",
    "fact": "Steyregg získal městská práva roku 1482; zámek byl písemně doložen už kolem roku 1150.",
    "imageAlt": "Schloss Steyregg, historický zámek nad městem v Horním Rakousku",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Steyregg leží v dunajské nížině na okraji Linzské kotliny, mezi říčními nivami a prvními kopci Mühlviertelu. Opevněné sídlo nad městem střežilo už ve středověku vodní cesty po Dunaji a Traunu. Hrad je písemně doložen kolem roku 1150; městečko pod ním získalo tržní právo roku 1282 a městská práva roku 1482. Jeho podobu dodnes utváří Schloss Steyregg, městská brána, zbytky hradeb i historické náměstí. Dva požáry v letech 1770 a 1778 zničily velkou část původního zámeckého areálu a po dlouhou dobu z něj zůstalo jen torzo. V letech 2002–2004 byl zámek rozšířen a upraven na kulturní a společenské centrum s rytířským sálem a historickou kaplí. Současné město tak propojuje středověkou obrannou polohu s živou kulturní funkcí svého nejvýraznějšího sídla."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Steyregg – historische Stadt und Schloss über der Donau | Europe Explorer",
    "description": "Entdecken Sie Steyregg in Oberösterreich: Schloss Steyregg, mittelalterliche Stadtmauer und historisches Zentrum nahe Linz.",
    "kicker": "Eine Stadt unter der Burg über den Donauwegen",
    "lead": "Über dem historischen Zentrum von Steyregg erhebt sich Schloss Steyregg – einst ein Wachpunkt über Donau und Traun, heute das prägende Kulturdenkmal der Stadt.",
    "support": "Entdecken Sie das historische Zentrum und das Schloss auf der interaktiven Karte von Europe Explorer.",
    "cta": "Steyregg auf der Karte entdecken",
    "storyTitle": "Eine Stadt unter der Burg an der Donau",
    "factLabel": "Schon gewusst?",
    "fact": "Steyregg erhielt 1482 das Stadtrecht; die Burg ist bereits um 1150 urkundlich belegt.",
    "imageAlt": "Schloss Steyregg, die historische Burganlage über der Stadt in Oberösterreich",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Steyregg liegt in der Donauebene am Rand des Linzer Beckens, zwischen Auwäldern und Mühlviertler Hügeln. Die Burg über dem Ort kontrollierte einst Donau und Traun. Erwähnt wird sie um 1150; 1282 erhielt Steyregg das Marktrecht, 1482 wurde es zur Stadt erhoben. Teile der Stadtmauer, das Stadttor und der alte Stadtplatz prägen noch heute das Zentrum. Über den Dächern thront Schloss Steyregg, dessen Geschichte bis ins 11. oder 12. Jahrhundert reicht. Zwei Brände 1770 und 1778 zerstörten große Teile der Anlage. 2002 bis 2004 wurde das Schloss zum Kultur- und Veranstaltungszentrum erweitert. Es beherbergt einen Rittersaal und eine historisch bedeutende Kapelle. So verbindet Steyregg mittelalterliche Wehrgeschichte mit einem Schloss, das heute wieder kultureller Begegnungsort ist."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Steyregg – historic Danube town and Schloss Steyregg | Europe Explorer",
    "description": "Explore Steyregg in Upper Austria, with its hilltop Schloss Steyregg, medieval town walls and historic centre near Linz.",
    "kicker": "A historic town beneath its castle above the Danube",
    "lead": "Schloss Steyregg rises above the old centre – once a lookout over the Danube and Traun waterways, and today the town’s defining cultural landmark.",
    "support": "Explore the historic centre and castle on the interactive Europe Explorer map.",
    "cta": "Explore Steyregg on the map",
    "storyTitle": "A town beneath the castle on the Danube",
    "factLabel": "Did you know?",
    "fact": "Steyregg received town status in 1482, while its castle is documented as early as around 1150.",
    "imageAlt": "Schloss Steyregg, the historic castle overlooking the town in Upper Austria",
    "back": "Back to the Upper Austria guide",
    "story": "Steyregg lies on the Danube plain at the edge of the Linz Basin, between riverside wetlands and the Mühlviertel hills. The castle above the settlement once watched routes along the Danube and the Traun. It is documented around 1150; Steyregg received market rights in 1282 and town status in 1482. Parts of the old town wall, gate and historic square still shape the centre. Schloss Steyregg rises above the rooftops, with origins in the 11th or 12th century. Fires in 1770 and 1778 destroyed much of the complex. From 2002 to 2004, the castle was extended as a cultural and event venue, with a grand knights’ hall and a historically significant chapel. Steyregg links its medieval defensive past with a landmark that has found a new role as a place for cultural gatherings."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Steyregg – ciudad histórica y castillo sobre el Danubio | Europe Explorer",
    "description": "Descubre Steyregg, en Alta Austria: el castillo Schloss Steyregg, restos de murallas medievales y un centro histórico cerca de Linz.",
    "kicker": "Una ciudad histórica bajo el castillo del Danubio",
    "lead": "Schloss Steyregg domina el centro histórico: antaño vigilaba las rutas fluviales del Danubio y el Traun; hoy es el gran emblema cultural de la ciudad.",
    "support": "Explora el centro histórico y el castillo en el mapa interactivo de Europe Explorer.",
    "cta": "Explorar Steyregg en el mapa",
    "storyTitle": "Una ciudad bajo el castillo junto al Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "Steyregg obtuvo rango de ciudad en 1482; el castillo ya aparece documentado hacia 1150.",
    "imageAlt": "Schloss Steyregg, el castillo histórico que domina la ciudad en Alta Austria",
    "back": "Volver a la guía de Alta Austria",
    "story": "Steyregg se extiende por la llanura del Danubio, en el borde de la cuenca de Linz, entre bosques de ribera y las colinas del Mühlviertel. El castillo sobre la población vigilaba las rutas del Danubio y el Traun. Está documentado hacia 1150; la localidad obtuvo mercado en 1282 y rango de ciudad en 1482. En el centro se conservan tramos de muralla, la antigua puerta y la plaza histórica. Sobre los tejados domina Schloss Steyregg, cuyos orígenes se remontan a los siglos XI o XII. Dos incendios, en 1770 y 1778, destruyeron gran parte del conjunto. Entre 2002 y 2004, el castillo se amplió como centro cultural y de eventos, con una gran sala de caballeros y una capilla histórica. Steyregg une así su pasado defensivo medieval con una nueva vida cultural alrededor de su monumento más reconocible."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Steyregg – ville historique et château au-dessus du Danube | Europe Explorer",
    "description": "Découvrez Steyregg en Haute-Autriche : le château Schloss Steyregg, les vestiges des remparts médiévaux et le centre historique près de Linz.",
    "kicker": "Une ville historique sous son château dominant le Danube",
    "lead": "Schloss Steyregg domine le centre ancien : autrefois poste de surveillance des voies du Danube et de la Traun, il est aujourd’hui le monument culturel emblématique de la ville.",
    "support": "Explorez le centre historique et le château sur la carte interactive Europe Explorer.",
    "cta": "Explorer Steyregg sur la carte",
    "storyTitle": "Une ville au pied du château, sur le Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "Steyregg obtint le statut de ville en 1482 ; son château est attesté dès 1150 environ.",
    "imageAlt": "Schloss Steyregg, le château historique qui domine la ville en Haute-Autriche",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Steyregg s’étend dans la plaine du Danube, à la lisière du bassin de Linz, entre les forêts alluviales et le Mühlviertel. Le château dominant la localité surveillait les voies du Danube et de la Traun. Il est attesté vers 1150 ; Steyregg obtint le droit de marché en 1282, puis le statut de ville en 1482. Le centre conserve des éléments de remparts, une ancienne porte et sa place historique. Schloss Steyregg domine les toits ; ses origines remontent aux XIe ou XIIe siècles. Deux incendies, en 1770 et 1778, détruisirent une partie de l’ensemble. De 2002 à 2004, le château fut agrandi en centre culturel et événementiel, avec une grande salle des chevaliers et une chapelle historique. Steyregg associe ainsi son passé médiéval à une nouvelle vie culturelle autour de son monument emblématique."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Steyregg – città storica e castello sul Danubio | Europe Explorer",
    "description": "Scopri Steyregg in Alta Austria: Schloss Steyregg, le mura medievali e il centro storico vicino a Linz.",
    "kicker": "Una città storica sotto il castello sul Danubio",
    "lead": "Schloss Steyregg domina il centro storico: un tempo sorvegliava le vie d’acqua del Danubio e del Traun, oggi è il principale simbolo culturale della città.",
    "support": "Esplora il centro storico e il castello sulla mappa interattiva di Europe Explorer.",
    "cta": "Esplora Steyregg sulla mappa",
    "storyTitle": "Una città ai piedi del castello sul Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "Steyregg ottenne il titolo di città nel 1482; il castello è documentato già intorno al 1150.",
    "imageAlt": "Schloss Steyregg, il castello storico che domina la città in Alta Austria",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Steyregg sorge nella pianura del Danubio, ai margini del bacino di Linz, tra boschi ripariali e colline del Mühlviertel. Il castello che domina l’abitato controllava le vie d’acqua lungo il Danubio e il Traun. È documentato intorno al 1150; Steyregg ottenne il diritto di mercato nel 1282 e quello di città nel 1482. Nel centro storico restano tratti delle mura, la porta cittadina e la piazza antica. Sopra i tetti si erge Schloss Steyregg, le cui origini risalgono all’XI o al XII secolo. Due incendi, nel 1770 e nel 1778, distrussero gran parte del complesso. Tra il 2002 e il 2004 il castello fu ampliato come centro culturale e per eventi, con una grande sala dei cavalieri e una cappella storica. Steyregg unisce così il passato medievale a una nuova funzione culturale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Steyregg – historische stad en kasteel boven de Donau | Europe Explorer",
    "description": "Ontdek Steyregg in Opper-Oostenrijk: Schloss Steyregg, middeleeuwse stadsmuren en een historisch centrum bij Linz.",
    "kicker": "Een historische stad onder het kasteel aan de Donau",
    "lead": "Schloss Steyregg torent boven het oude centrum uit. Het bewaakte ooit de vaarroutes over de Donau en de Traun en is nu het belangrijkste culturele herkenningspunt van de stad.",
    "support": "Verken het historische centrum en het kasteel op de interactieve kaart van Europe Explorer.",
    "cta": "Ontdek Steyregg op de kaart",
    "storyTitle": "Een stad onder het kasteel aan de Donau",
    "factLabel": "Wist je dat?",
    "fact": "Steyregg kreeg stadsrechten in 1482; het kasteel wordt al rond 1150 vermeld.",
    "imageAlt": "Schloss Steyregg, het historische kasteel boven de stad in Opper-Oostenrijk",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Steyregg ligt in de Donauvlakte aan de rand van het bekken van Linz, tussen ooibossen en de heuvels van het Mühlviertel. Het kasteel boven de plaats bewaakte ooit vaarroutes over de Donau en de Traun. Het wordt rond 1150 vermeld; Steyregg kreeg marktrechten in 1282 en stadsrechten in 1482. In het centrum zijn delen van de stadsmuur, de oude poort en het historische marktplein nog herkenbaar. Boven de daken torent Schloss Steyregg uit, met wortels in de elfde of twaalfde eeuw. Twee branden in 1770 en 1778 verwoestten een groot deel van het complex. Tussen 2002 en 2004 werd het kasteel uitgebreid tot cultureel en evenementencentrum, met een ridderzaal en een historische kapel. Zo verbindt Steyregg zijn middeleeuwse verdedigingsverleden met een nieuwe culturele rol."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Steyregg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Steyregg',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.285847, longitude: 14.373181 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Steyregg', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Steyregg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
