import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is anchored to the verified Anton Bruckner birthplace coordinates.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/ansfelden'
const DESTINATION_ID = 'at-ansfelden'
const CENTER = { lat: '48.209443', lon: '14.291004', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Anton-Bruckner-Geburtshaus%20Ansfelden.jpg?width=960",
  "filePage": "https://commons.wikimedia.org/wiki/File:Anton-Bruckner-Geburtshaus_Ansfelden.jpg",
  "author": "Laser632",
  "license": "CC BY-SA 3.0 AT",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/at/",
  "width": 960,
  "height": 807
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Ansfelden – rodiště Antona Brucknera v Horním Rakousku | Europe Explorer",
    "description": "Objevte Ansfelden, rodiště Antona Brucknera: jeho muzeum v bývalé škole, farní kostel a Symfonickou stezku do St. Florianu.",
    "kicker": "Město, kde se narodil Anton Bruckner",
    "lead": "Jižně od Lince leží Ansfelden, rodiště skladatele Antona Brucknera. Jeho příběh tu připomíná muzeum v bývalém školním domě i Symfonická stezka do St. Florianu.",
    "support": "Prozkoumejte Brucknerovo rodiště a historické centrum přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Ansfelden na mapě",
    "storyTitle": "Po stopách Antona Brucknera",
    "factLabel": "Věděli jste?",
    "fact": "Anton Bruckner se narodil v Ansfeldenu 4. září 1824.",
    "imageAlt": "Bývalý školní dům v Ansfeldenu, rodiště skladatele Antona Brucknera a dnešní Anton-Bruckner-Museum",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Ansfelden jižně od Lince je spojeno především s Antonem Brucknerem. Skladatel se narodil 4. září 1824 v místním školním domě, kde jeho otec působil jako učitel a varhaník. Rodina zde žila do roku 1837 a město uchovává počátky příběhu hudebníka, jehož symfonie později zazněly na evropských pódiích. Bývalá škola v Augustinerstraße 3 dnes hostí Anton-Bruckner-Museum s osobními předměty, rukopisy a nástroji. Nedaleko stojí farní kostel sv. Valentina a barokní farní dvůr z počátku 18. století. Brucknerův odkaz připomíná také Symfonická stezka do St. Florianu. Přibližně devítikilometrová trasa vede poli, loukami a zalesněnými kopci; její zastavení přibližují skladatelův život a hudbu. Ansfelden propojuje hudební paměť, historickou architekturu a krajinu Horního Rakouska.",
    "brucknerLink": "Více o Antonu Brucknerovi na webu města Ansfelden"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Ansfelden – Geburtsort von Anton Bruckner | Europe Explorer",
    "description": "Entdecken Sie Ansfelden, den Geburtsort Anton Bruckners, mit seinem Museum im ehemaligen Schulhaus und dem Bruckner-Symphoniewanderweg.",
    "kicker": "Die Geburtsstadt Anton Bruckners",
    "lead": "Südlich von Linz liegt Ansfelden, der Geburtsort des Komponisten Anton Bruckner. An ihn erinnern das Museum im ehemaligen Schulhaus und der Symphoniewanderweg nach St. Florian.",
    "support": "Entdecken Sie Bruckners Geburtsort und den historischen Ortskern auf der Europe-Explorer-Karte.",
    "cta": "Ansfelden auf der Karte entdecken",
    "storyTitle": "Auf den Spuren Anton Bruckners",
    "factLabel": "Schon gewusst?",
    "fact": "Anton Bruckner wurde am 4. September 1824 in Ansfelden geboren.",
    "imageAlt": "Ehemaliges Schulhaus in Ansfelden, Geburtsort Anton Bruckners und heutiges Anton-Bruckner-Museum",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Ansfelden südlich von Linz ist eng mit Anton Bruckner verbunden. Der Komponist wurde am 4. September 1824 im Schulhaus geboren, in dem sein Vater als Lehrer und Organist wirkte. Die Familie lebte bis 1837 hier; die Stadt bewahrt die Anfänge eines Musikers, dessen Sinfonien später in Europas Konzertsälen erklangen. Das ehemalige Schulhaus in der Augustinerstraße 3 beherbergt heute das Anton-Bruckner-Museum mit Erinnerungsstücken, Handschriften und Instrumenten. Der Bruckner-Symphoniewanderweg führt von Ansfelden nach St. Florian. Die rund neun Kilometer lange Strecke verläuft durch Felder, Wiesen und bewaldete Hügel; Stationen erzählen von seinem Leben und seiner Musik. So verbindet die Stadt musikalisches Erbe mit historischer Architektur und der Landschaft Oberösterreichs.",
    "brucknerLink": "Mehr über Anton Bruckner auf der Website der Stadt Ansfelden"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Ansfelden – birthplace of Anton Bruckner | Europe Explorer",
    "description": "Discover Ansfelden, Anton Bruckner’s birthplace, with its museum in the former schoolhouse and the Bruckner Symphony Trail.",
    "kicker": "The birthplace of Anton Bruckner",
    "lead": "Just south of Linz lies Ansfelden, birthplace of composer Anton Bruckner. His story lives on in the museum housed in the former schoolhouse and along the trail to St. Florian.",
    "support": "Explore Bruckner’s birthplace and the historic centre on the Europe Explorer map.",
    "cta": "Explore Ansfelden on the map",
    "storyTitle": "Following Anton Bruckner’s footsteps",
    "factLabel": "Did you know?",
    "fact": "Anton Bruckner was born in Ansfelden on 4 September 1824.",
    "imageAlt": "The former schoolhouse in Ansfelden, birthplace of composer Anton Bruckner and home of the Anton Bruckner Museum",
    "back": "Back to the Upper Austria guide",
    "story": "Ansfelden, south of Linz, is best known as Anton Bruckner’s birthplace. The composer was born here on 4 September 1824 in the schoolhouse where his father worked as a teacher and organist. The family stayed until 1837, and the town preserves the beginnings of a musician whose symphonies later reached concert halls across Europe. The former schoolhouse at Augustinerstraße 3 is now the Anton Bruckner Museum, displaying personal objects, manuscripts and instruments. The Bruckner Symphony Trail leads from Ansfelden to St. Florian. About nine kilometres long, it crosses fields, meadows and wooded hills, with stops introducing visitors to the composer’s life and music. Ansfelden brings together musical heritage, historic buildings and the landscapes of Upper Austria.",
    "brucknerLink": "More about Anton Bruckner on the City of Ansfelden website"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ansfelden – lugar de nacimiento de Anton Bruckner | Europe Explorer",
    "description": "Descubre Ansfelden, cuna de Anton Bruckner, su museo en la antigua escuela y el Sendero Sinfónico hasta St. Florian.",
    "kicker": "La ciudad natal de Anton Bruckner",
    "lead": "Al sur de Linz se encuentra Ansfelden, lugar de nacimiento del compositor Anton Bruckner. Su legado pervive en el museo de la antigua escuela y en el sendero hasta St. Florian.",
    "support": "Explora el lugar de nacimiento de Bruckner y el centro histórico en el mapa de Europe Explorer.",
    "cta": "Explorar Ansfelden en el mapa",
    "storyTitle": "Tras los pasos de Anton Bruckner",
    "factLabel": "¿Sabías que…?",
    "fact": "Anton Bruckner nació en Ansfelden el 4 de septiembre de 1824.",
    "imageAlt": "Antigua escuela de Ansfelden, lugar de nacimiento de Anton Bruckner y actual Museo Anton Bruckner",
    "back": "Volver a la guía de Alta Austria",
    "story": "Ansfelden, al sur de Linz, es conocida sobre todo por ser la cuna de Anton Bruckner. El compositor nació aquí el 4 de septiembre de 1824, en la escuela local donde su padre trabajaba como maestro y organista. La familia vivió allí hasta 1837; la ciudad conserva los comienzos de un músico cuyas sinfonías llegarían después a las salas de concierto europeas. La antigua escuela de Augustinerstraße 3 alberga hoy el Museo Anton Bruckner, con objetos personales, manuscritos e instrumentos. El Sendero Sinfónico de Bruckner une Ansfelden con St. Florian. Sus nueve kilómetros atraviesan campos, prados y colinas boscosas, con paradas dedicadas a la vida y la música del compositor. Ansfelden reúne memoria musical, arquitectura histórica y paisaje de Alta Austria.",
    "brucknerLink": "Más información sobre Anton Bruckner en la web del municipio de Ansfelden"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Ansfelden – lieu de naissance d’Anton Bruckner | Europe Explorer",
    "description": "Découvrez Ansfelden, ville natale d’Anton Bruckner, son musée dans l’ancienne école et le sentier symphonique vers St. Florian.",
    "kicker": "La ville natale d’Anton Bruckner",
    "lead": "Au sud de Linz se trouve Ansfelden, lieu de naissance du compositeur Anton Bruckner. Son musée dans l’ancienne école et le sentier vers St. Florian perpétuent sa mémoire.",
    "support": "Explorez le lieu de naissance de Bruckner et le centre historique sur la carte Europe Explorer.",
    "cta": "Explorer Ansfelden sur la carte",
    "storyTitle": "Sur les traces d’Anton Bruckner",
    "factLabel": "Le saviez-vous ?",
    "fact": "Anton Bruckner est né à Ansfelden le 4 septembre 1824.",
    "imageAlt": "Ancienne école d’Ansfelden, lieu de naissance d’Anton Bruckner et actuel musée Anton-Bruckner",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Au sud de Linz, Ansfelden est surtout connue comme le lieu de naissance d’Anton Bruckner. Le compositeur y est né le 4 septembre 1824, dans l’école où son père enseignait et jouait de l’orgue. La famille y vécut jusqu’en 1837 ; la ville conserve les débuts d’un musicien dont les symphonies résonneront plus tard dans les grandes salles européennes. L’ancienne école, au 3 Augustinerstraße, abrite aujourd’hui le musée Anton-Bruckner, avec des objets personnels, des manuscrits et des instruments. Le sentier symphonique Bruckner relie Ansfelden à St. Florian. Long d’environ neuf kilomètres, il traverse champs, prairies et collines boisées ; ses étapes évoquent la vie et la musique du compositeur. Ansfelden associe mémoire musicale, architecture historique et paysage de Haute-Autriche.",
    "brucknerLink": "En savoir plus sur Anton Bruckner sur le site de la ville d’Ansfelden"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Ansfelden – luogo natale di Anton Bruckner | Europe Explorer",
    "description": "Scopri Ansfelden, luogo natale di Anton Bruckner, il museo nell’antica scuola e il Sentiero Sinfonico verso St. Florian.",
    "kicker": "La città natale di Anton Bruckner",
    "lead": "A sud di Linz si trova Ansfelden, luogo natale del compositore Anton Bruckner. La sua memoria vive nel museo allestito nell’antica scuola e nel sentiero verso St. Florian.",
    "support": "Esplora il luogo natale di Bruckner e il centro storico sulla mappa di Europe Explorer.",
    "cta": "Esplora Ansfelden sulla mappa",
    "storyTitle": "Sulle orme di Anton Bruckner",
    "factLabel": "Lo sapevi?",
    "fact": "Anton Bruckner nacque ad Ansfelden il 4 settembre 1824.",
    "imageAlt": "Antica scuola di Ansfelden, luogo natale di Anton Bruckner e sede dell’attuale Museo Anton Bruckner",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "A sud di Linz, Ansfelden è conosciuta soprattutto come luogo natale di Anton Bruckner. Il compositore nacque qui il 4 settembre 1824, nella scuola dove suo padre lavorava come insegnante e organista. La famiglia rimase in città fino al 1837; Ansfelden conserva gli inizi di un musicista le cui sinfonie avrebbero poi raggiunto le sale da concerto europee. L’antica scuola in Augustinerstraße 3 ospita oggi il Museo Anton Bruckner, con oggetti personali, manoscritti e strumenti. Il Sentiero Sinfonico di Bruckner collega Ansfelden a St. Florian. Il percorso, lungo circa nove chilometri, attraversa campi, prati e colline boscose; le tappe raccontano la vita e la musica del compositore. Ansfelden unisce memoria musicale, architettura storica e paesaggio dell’Alta Austria.",
    "brucknerLink": "Scopri di più su Anton Bruckner sul sito del Comune di Ansfelden"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Ansfelden – geboorteplaats van Anton Bruckner | Europe Explorer",
    "description": "Ontdek Ansfelden, de geboorteplaats van Anton Bruckner, met het museum in het voormalige schoolgebouw en de symfoniewandelweg.",
    "kicker": "De geboorteplaats van Anton Bruckner",
    "lead": "Ten zuiden van Linz ligt Ansfelden, de geboorteplaats van componist Anton Bruckner. Zijn verhaal leeft voort in het museum in het voormalige schoolhuis en op de route naar St. Florian.",
    "support": "Ontdek Bruckners geboorteplaats en het historische centrum op de kaart van Europe Explorer.",
    "cta": "Ontdek Ansfelden op de kaart",
    "storyTitle": "In de voetsporen van Anton Bruckner",
    "factLabel": "Wist je dat?",
    "fact": "Anton Bruckner werd op 4 september 1824 in Ansfelden geboren.",
    "imageAlt": "Het voormalige schoolgebouw in Ansfelden, geboorteplaats van Anton Bruckner en nu het Anton Bruckner Museum",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Ansfelden, ten zuiden van Linz, is vooral bekend als geboorteplaats van Anton Bruckner. De componist werd hier op 4 september 1824 geboren in het schoolgebouw waar zijn vader als leraar en organist werkte. Het gezin bleef tot 1837 hier; Ansfelden bewaart het begin van een musicus wiens symfonieën later in Europese concertzalen klonken. Het voormalige schoolhuis aan de Augustinerstraße 3 is nu het Anton Bruckner Museum, met persoonlijke voorwerpen, handschriften en instrumenten. De Bruckner-Symfoniewandelweg verbindt Ansfelden met St. Florian. De route is ongeveer negen kilometer lang en voert langs velden, weiden en beboste heuvels, met haltes over zijn leven en muziek. Ansfelden verbindt muzikaal erfgoed, historische architectuur en het landschap van Opper-Oostenrijk.",
    "brucknerLink": "Meer over Anton Bruckner op de website van de gemeente Ansfelden"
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
    '<span aria-hidden="true">›</span><span aria-current="page">Ansfelden</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Ansfelden',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.209443, longitude: 14.291004 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Ansfelden', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ansfelden</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="677" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://www.ansfelden.at/freizeit-sport-und-kultur/anton-bruckner" target="_blank" rel="noopener noreferrer">${escapeHtml(t.brucknerLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
