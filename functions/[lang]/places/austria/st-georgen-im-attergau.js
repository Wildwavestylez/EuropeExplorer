import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// Map focus: parish church of St George and the historic market centre.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-georgen-im-attergau'
const DESTINATION_ID = 'at-st-georgen-im-attergau'
const CENTER = { lat: '47.933870', lon: '13.490870', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Kirche_St_Georgen_im_Attergau.jpg/960px-Kirche_St_Georgen_im_Attergau.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kirche_St_Georgen_im_Attergau.jpg',
  author: 'BFK Vöcklabruck',
  license: 'CC BY-SA 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  width: 960,
  height: 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "St. Georgen im Attergau – gotický kostel a muzea Attergau | Europe Explorer",
    "description": "Objevte St. Georgen im Attergau: pozdně gotický kostel sv. Jiří s 72metrovou věží, farní muzeum a venkovské Aignerhaus.",
    "kicker": "Gotický kostel a příběhy venkovského Attergau",
    "lead": "St. Georgen im Attergau je historické městečko mezi Attersee a hornorakouskou krajinou. Jeho dominantou je pozdně gotický kostel sv. Jiří s 72metrovou věží; dvě místní muzea přibližují církevní dědictví i každodenní život regionu.",
    "support": "Prozkoumejte kostel sv. Jiří, farní muzeum, Aignerhaus i okolní Attergau na mapě Europe Exploreru.",
    "cta": "Prozkoumat St. Georgen na mapě",
    "storyTitle": "Gotická věž, barokní umění a život v Attergau",
    "factLabel": "Věděli jste?",
    "fact": "St. Georgen uchovává nejstarší odpustkový list Horního Rakouska, datovaný rokem 1299.",
    "imageAlt": "Farní kostel sv. Jiří v St. Georgen im Attergau s vysokou věží a barokní střechou",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "St. Georgen im Attergau je starý tržní sídelní bod mezi jezerem Attersee a zvlněnou krajinou Horního Rakouska. Jeho dominantou je farní kostel sv. Jiří, doložený roku 1264. Dnešní pozdně gotická stavba vznikala od konce 14. století a byla dokončena kolem roku 1496. Dvouloďní síň s jemnou síťovou klenbou a 72 metrů vysokou věží později získala barokní výzdobu. Kazatelna z let 1709–1713 je spojena s dílnou Meinrada Guggenbichlera a hlavní oltářní obraz vytvořil Bartolomeo Altomonte roku 1753. Místní dějiny přibližují dvě muzea: Pfarrmuseum uchovává církevní archiv, řemeslné památky i předměty lidové zbožnosti, zatímco Aignerhaus ukazuje tradiční venkovské hospodářství, tkalcovství a každodenní práci. Městečko tak nabízí vrstevnatou kroniku Attergau."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "St. Georgen im Attergau – gotische Kirche und Attergau-Museen | Europe Explorer",
    "description": "Entdecken Sie St. Georgen im Attergau mit der spätgotischen Georgskirche, ihrem 72 Meter hohen Turm, Pfarrmuseum und Aignerhaus.",
    "kicker": "Gotische Kirche und Geschichten aus dem Attergau",
    "lead": "St. Georgen im Attergau ist ein historischer Marktort zwischen Attersee und oberösterreichischer Hügellandschaft. Die spätgotische Georgskirche mit ihrem 72 Meter hohen Turm prägt den Ort; zwei Museen erzählen vom kirchlichen Erbe und vom ländlichen Alltag.",
    "support": "Entdecken Sie die Georgskirche, das Pfarrmuseum, das Aignerhaus und die Umgebung auf der Europe-Explorer-Karte.",
    "cta": "St. Georgen auf der Karte entdecken",
    "storyTitle": "Gotischer Turm, barocke Kunst und das Leben im Attergau",
    "factLabel": "Schon gewusst?",
    "fact": "St. Georgen bewahrt den ältesten Ablassbrief Oberösterreichs, aus dem Jahr 1299.",
    "imageAlt": "Pfarrkirche St. Georg in St. Georgen im Attergau mit hohem Turm und barockem Dach",
    "back": "Zurück zum Oberösterreich-Guide",
    "story": "St. Georgen im Attergau ist ein historischer Marktort zwischen dem Attersee und der sanften Landschaft Oberösterreichs. Sein Wahrzeichen ist die Pfarrkirche zum heiligen Georg, die bereits 1264 urkundlich belegt ist. Der heutige spätgotische Bau entstand ab dem späten 14. Jahrhundert und wurde um 1496 vollendet. Die zweischiffige Hallenkirche mit Netzrippengewölbe und 72 Meter hohem Turm erhielt später eine barocke Ausstattung. Die Kanzel aus den Jahren 1709 bis 1713 stammt aus der Werkstatt Meinrad Guggenbichlers, das Hochaltarbild schuf Bartolomeo Altomonte 1753. Zwei Museen erzählen vom Alltag: Das Pfarrmuseum bewahrt Pfarrarchiv, Zunftzeugnisse und Gegenstände der Volksfrömmigkeit; das Aignerhaus zeigt bäuerliches Leben, Weberei und alte Handwerksgeräte."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "St. Georgen im Attergau – Gothic church and Attergau museums | Europe Explorer",
    "description": "Discover St. Georgen im Attergau, its late-Gothic St George’s Church and 72-metre tower, parish museum and traditional Aignerhaus.",
    "kicker": "Gothic church and stories of rural Attergau",
    "lead": "St. Georgen im Attergau is a historic market town between Lake Attersee and Upper Austria’s rolling countryside. Its late-Gothic St George’s Church, crowned by a 72-metre tower, defines the centre, while two museums reveal the area’s religious heritage and rural life.",
    "support": "Explore St George’s Church, the parish museum, Aignerhaus and the surrounding Attergau on the Europe Explorer map.",
    "cta": "Explore St. Georgen on the map",
    "storyTitle": "A Gothic tower, Baroque art and life in the Attergau",
    "factLabel": "Did you know?",
    "fact": "St. Georgen preserves Upper Austria’s oldest indulgence letter, dating from 1299.",
    "imageAlt": "Parish church of St George in St. Georgen im Attergau with its tall tower and Baroque roof",
    "back": "Back to the Upper Austria guide",
    "story": "St. Georgen im Attergau is a historic market town between Lake Attersee and the rolling countryside of Upper Austria. Its landmark is the parish church dedicated to St George, documented as early as 1264. The present late-Gothic building took shape from the late fourteenth century and was completed around 1496. The two-aisled hall church, with its net vault and 72-metre tower, later gained a Baroque interior. Its pulpit, made between 1709 and 1713, is associated with sculptor Meinrad Guggenbichler’s workshop; Bartolomeo Altomonte painted the high-altar picture in 1753. The parish museum preserves church archives, guild memorabilia and objects of popular devotion, while the Aignerhaus presents rural life through its open hearth, loom, textiles and historic tools."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Georgen im Attergau – iglesia gótica y museos del Attergau | Europe Explorer",
    "description": "Descubre St. Georgen im Attergau, su iglesia gótica de san Jorge con torre de 72 metros, el museo parroquial y Aignerhaus.",
    "kicker": "Una iglesia gótica y relatos del Attergau rural",
    "lead": "St. Georgen im Attergau es una histórica localidad de mercado entre el lago Attersee y las colinas de Alta Austria. La iglesia gótica tardía de san Jorge, con su torre de 72 metros, domina el centro; dos museos muestran el patrimonio religioso y la vida rural.",
    "support": "Explora la iglesia de san Jorge, el museo parroquial, Aignerhaus y el entorno del Attergau en el mapa de Europe Explorer.",
    "cta": "Explorar St. Georgen en el mapa",
    "storyTitle": "Torre gótica, arte barroco y vida en el Attergau",
    "factLabel": "¿Sabías que…?",
    "fact": "St. Georgen conserva la carta de indulgencia más antigua de Alta Austria, fechada en 1299.",
    "imageAlt": "Iglesia parroquial de san Jorge en St. Georgen im Attergau con su alta torre y tejado barroco",
    "back": "Volver a la guía de Alta Austria",
    "story": "St. Georgen im Attergau es una antigua localidad de mercado entre el lago Attersee y las suaves colinas de Alta Austria. Su emblema es la iglesia parroquial dedicada a san Jorge, documentada en 1264. La actual construcción gótica tardía comenzó a finales del siglo XIV y quedó terminada hacia 1496. La iglesia de dos naves, con bóveda de nervaduras en red y una torre de 72 metros, recibió más tarde una decoración barroca. El púlpito, realizado entre 1709 y 1713, se vincula al taller de Meinrad Guggenbichler, mientras que Bartolomeo Altomonte pintó el retablo mayor en 1753. Dos museos acercan la vida cotidiana: el museo parroquial conserva archivos, testimonios de gremios y objetos de religiosidad popular; el Aignerhaus muestra la vida agrícola con su telar, textiles y herramientas antiguas."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "St. Georgen im Attergau – église gothique et musées de l’Attergau | Europe Explorer",
    "description": "Découvrez St. Georgen im Attergau, son église gothique Saint-Georges et sa tour de 72 mètres, le musée paroissial et l’Aignerhaus.",
    "kicker": "Église gothique et récits de l’Attergau rural",
    "lead": "St. Georgen im Attergau est un ancien bourg de marché entre le lac Attersee et les collines de Haute-Autriche. L’église gothique Saint-Georges et sa tour de 72 mètres dominent le centre ; deux musées dévoilent le patrimoine religieux et la vie rurale.",
    "support": "Explorez l’église Saint-Georges, le musée paroissial, l’Aignerhaus et les environs de l’Attergau sur la carte Europe Explorer.",
    "cta": "Explorer St. Georgen sur la carte",
    "storyTitle": "Tour gothique, art baroque et vie dans l’Attergau",
    "factLabel": "Le saviez-vous ?",
    "fact": "St. Georgen conserve la plus ancienne lettre d’indulgence de Haute-Autriche, datée de 1299.",
    "imageAlt": "Église paroissiale Saint-Georges à St. Georgen im Attergau, avec sa haute tour et son toit baroque",
    "back": "Retour au guide de Haute-Autriche",
    "story": "St. Georgen im Attergau est un ancien bourg de marché entre le lac Attersee et les collines douces de Haute-Autriche. Son emblème est l’église paroissiale dédiée à saint Georges, attestée dès 1264. L’église gothique actuelle fut reconstruite à partir de la fin du XIVe siècle et achevée vers 1496. Cette halle à deux nefs, dotée d’une voûte réticulée et d’une tour de 72 mètres, reçut ensuite un décor baroque. La chaire, réalisée entre 1709 et 1713, est liée à l’atelier de Meinrad Guggenbichler, tandis que Bartolomeo Altomonte peignit le tableau du maître-autel en 1753. Deux musées racontent la vie locale : le musée paroissial conserve archives, souvenirs des corporations et objets de piété populaire ; l’Aignerhaus évoque le monde rural avec son métier à tisser et ses outils anciens."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Georgen im Attergau – chiesa gotica e musei dell’Attergau | Europe Explorer",
    "description": "Scopri St. Georgen im Attergau, la chiesa tardogotica di San Giorgio con torre di 72 metri, il museo parrocchiale e l’Aignerhaus.",
    "kicker": "Una chiesa gotica e storie dell’Attergau rurale",
    "lead": "St. Georgen im Attergau è un antico borgo di mercato tra il lago Attersee e le colline dell’Alta Austria. La chiesa tardogotica di San Giorgio, con la torre alta 72 metri, domina il centro; due musei raccontano il patrimonio religioso e la vita rurale.",
    "support": "Esplora la chiesa di San Giorgio, il museo parrocchiale, l’Aignerhaus e i dintorni dell’Attergau sulla mappa di Europe Explorer.",
    "cta": "Esplora St. Georgen sulla mappa",
    "storyTitle": "Torre gotica, arte barocca e vita nell’Attergau",
    "factLabel": "Lo sapevi?",
    "fact": "St. Georgen conserva la più antica lettera d’indulgenza dell’Alta Austria, datata 1299.",
    "imageAlt": "Chiesa parrocchiale di San Giorgio a St. Georgen im Attergau con torre alta e tetto barocco",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "St. Georgen im Attergau è un antico borgo di mercato tra il lago Attersee e le dolci colline dell’Alta Austria. Il suo simbolo è la chiesa parrocchiale dedicata a san Giorgio, documentata già nel 1264. L’attuale edificio tardogotico fu ricostruito dalla fine del XIV secolo e completato intorno al 1496. La chiesa a due navate, con volta a rete e torre alta 72 metri, venne poi arricchita da arredi barocchi. Il pulpito, realizzato tra il 1709 e il 1713, è legato alla bottega di Meinrad Guggenbichler; Bartolomeo Altomonte dipinse la pala dell’altare maggiore nel 1753. Il museo parrocchiale conserva archivi, testimonianze delle corporazioni e oggetti della devozione popolare; l’Aignerhaus presenta il mondo contadino con telaio, tessuti e strumenti antichi."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "St. Georgen im Attergau – gotische kerk en musea van Attergau | Europe Explorer",
    "description": "Ontdek St. Georgen im Attergau met de laatgotische Sint-Joriskerk en 72 meter hoge toren, het parochiemuseum en Aignerhaus.",
    "kicker": "Een gotische kerk en verhalen uit landelijk Attergau",
    "lead": "St. Georgen im Attergau is een historische marktplaats tussen de Attersee en het glooiende landschap van Opper-Oostenrijk. De laatgotische Sint-Joriskerk met haar 72 meter hoge toren bepaalt het centrum; twee musea tonen religieus erfgoed en het landelijke leven.",
    "support": "Verken de Sint-Joriskerk, het parochiemuseum, Aignerhaus en de omgeving van Attergau op de Europe Explorer-kaart.",
    "cta": "Ontdek St. Georgen op de kaart",
    "storyTitle": "Gotische toren, barokke kunst en het leven in Attergau",
    "factLabel": "Wist je dat?",
    "fact": "St. Georgen bewaart de oudste aflaatbrief van Opper-Oostenrijk, uit 1299.",
    "imageAlt": "Parochiekerk Sint-Joris in St. Georgen im Attergau met hoge toren en barok dak",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "St. Georgen im Attergau is een historische marktplaats tussen de Attersee en het glooiende landschap van Opper-Oostenrijk. Het herkenbare middelpunt is de parochiekerk gewijd aan Sint-Joris, die al in 1264 wordt vermeld. Het huidige laatgotische gebouw ontstond vanaf het einde van de veertiende eeuw en was rond 1496 voltooid. De tweebeukige hallenkerk met haar netribgewelf en 72 meter hoge toren kreeg later een barok interieur. De preekstoel uit 1709–1713 wordt verbonden met de werkplaats van Meinrad Guggenbichler; Bartolomeo Altomonte schilderde het hoogaltaarstuk in 1753. Het parochiemuseum bewaart kerkelijke archieven, gildevoorwerpen en objecten van volksdevotie; het Aignerhaus toont het boerenleven met weefgetouw, textiel en oude werktuigen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">St. Georgen im Attergau</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'St. Georgen im Attergau',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.933870, longitude: 13.490870 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Georgen im Attergau', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Georgen im Attergau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
