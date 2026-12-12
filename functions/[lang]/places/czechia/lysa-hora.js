// Independent mountain destination; no small-municipality parent page.
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/lysa-hora'
const DESTINATION_ID = 'cz-lysa-hora'
const CENTER = { lat: '49.5459758', lon: '18.4472775', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Lys%C3%A1_hora_ze_z%C3%A1padu.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Lys%C3%A1_hora_ze_z%C3%A1padu.jpg',
  author: 'Petr Štefek',
  license: 'CC BY-SA 3.0 CZ',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/cz/deed.en'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "name": "Lysá hora",
    "title": "Lysá hora – královna Beskyd s výhledem až k Tatrám | Europe Explorer",
    "description": "Objevte Lysou horu, nejvyšší vrchol Moravskoslezských Beskyd. Poznejte její turistickou historii, meteorologickou stanici a daleké výhledy.",
    "kicker": "Královna Beskyd nad hlubokými údolími",
    "lead": "Nejvyšší vrchol Moravskoslezských Beskyd spojuje široké horské rozhledy, dlouhou turistickou tradici a charakteristickou siluetu vysílače.",
    "support": "Prozkoumejte vrchol Lysé hory a okolní beskydské trasy přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Lysou horu na mapě",
    "storyTitle": "Vrchol, který pozoruje počasí už od 19. století",
    "factLabel": "Věděli jste?",
    "fact": "Pravidelná meteorologická pozorování na Lysé hoře začala 15. července 1897.",
    "imageAlt": "Západní pohled na masiv Lysé hory s vrcholovým vysílačem",
    "back": "Zpět na Europe Explorer",
    "story": "Lysá hora (1 323 m) je nejvyšším vrcholem Moravskoslezských Beskyd. Její široký masiv vystupuje nad údolími Ostravice, Řečice a Mohelnice. V listinách se objevuje už roku 1261 jako Lissa huera; vrchol se pojí také se starým jménem Gigula, které připomněl Petr Bezruč. S rozvojem turistiky na konci 19. století vznikaly horské útulny a 15. července 1897 zde začala pravidelná meteorologická pozorování. Českou turistickou chatu otevřel Klub českých turistů v roce 1935; její základní kámen položili o dva roky dříve. Historické chaty později zničily požáry. Dnešní vrchol charakterizuje meteorologická stanice, televizní vysílač a horské zázemí. Za jasného dne se rozhled rozšiřuje přes Beskydy a Jeseníky až k Tatrám. Lysá hora tak spojuje horskou krajinu s dlouhou tradicí turistiky."
  },
  "de": {
    "locale": "de_DE",
    "name": "Lysá hora",
    "title": "Lysá hora – Königin der Beskiden mit Fernblick bis zur Tatra | Europe Explorer",
    "description": "Entdecken Sie den 1.323 Meter hohen Lysá hora, den höchsten Gipfel der Mährisch-Schlesischen Beskiden, seine Wandertradition und weiten Ausblicke.",
    "kicker": "Die Königin der Beskiden über tiefen Tälern",
    "lead": "Der höchste Gipfel der Mährisch-Schlesischen Beskiden verbindet weite Bergpanoramen, eine lange Wandergeschichte und die markante Silhouette des Fernsehturms.",
    "support": "Entdecken Sie den Gipfel und die Wanderwege der Beskiden direkt auf der Europe-Explorer-Karte.",
    "cta": "Lysá hora auf der Karte entdecken",
    "storyTitle": "Ein Gipfel mit Wetterbeobachtungen seit dem 19. Jahrhundert",
    "factLabel": "Schon gewusst?",
    "fact": "Regelmäßige Wetterbeobachtungen auf dem Lysá hora begannen am 15. Juli 1897.",
    "imageAlt": "Westansicht des Lysá-hora-Massivs mit dem Sendemast auf dem Gipfel",
    "back": "Zurück zu Europe Explorer",
    "story": "Der Lysá hora ist mit 1.323 Metern der höchste Gipfel der Mährisch-Schlesischen Beskiden. Sein breiter Rücken erhebt sich über den Tälern von Ostravice, Řečice und Mohelnice. Urkunden nennen ihn 1261 als Lissa huera; der Name Gigula wurde durch den Dichter Petr Bezruč wieder bekannt. Mit dem Aufschwung des Tourismus entstanden Ende des 19. Jahrhunderts erste Unterkünfte. Wetterbeobachtungen begannen am 15. Juli 1897. Der Klub tschechischer Touristen eröffnete 1935 eine tschechische Wanderhütte; ihr Grundstein war zwei Jahre zuvor gelegt worden. Heute prägen Wetterstation, Fernsehturm und Berghütten den Gipfel. Bei klarer Sicht reicht das Panorama über Beskiden und Altvatergebirge bis zu den Tatra-Gipfeln. Der Lysá hora verbindet weite Naturblicke mit langer Wandergeschichte."
  },
  "en": {
    "locale": "en_GB",
    "name": "Lysá hora",
    "title": "Lysá hora – Queen of the Beskids with views to the Tatras | Europe Explorer",
    "description": "Discover Lysá hora, the highest peak in the Moravian-Silesian Beskids, and explore its hiking heritage, summit weather station and far-reaching views.",
    "kicker": "The Queen of the Beskids above deep valleys",
    "lead": "The highest peak in the Moravian-Silesian Beskids combines sweeping mountain views, a long hiking heritage and the distinctive outline of its summit transmitter.",
    "support": "Explore the summit of Lysá hora and nearby Beskids trails on the Europe Explorer map.",
    "cta": "Explore Lysá hora on the map",
    "storyTitle": "A summit recording the weather since the nineteenth century",
    "factLabel": "Did you know?",
    "fact": "Regular weather observations on Lysá hora began on 15 July 1897.",
    "imageAlt": "View of the Lysá hora massif from the west, with its summit transmitter",
    "back": "Back to Europe Explorer",
    "story": "Lysá hora, at 1,323 metres, is the highest peak in the Moravian-Silesian Beskids. Its broad summit rises above the Ostravice, Řečice and Mohelnice valleys. Records mention it in 1261 as Lissa huera; the old name Gigula was revived by poet Petr Bezruč. As hiking grew popular in the late nineteenth century, shelters appeared on the mountain. Regular weather observations began on 15 July 1897. The Czech Tourist Club opened a hikers’ hut in 1935, two years after laying its cornerstone. Historic huts were later destroyed by fires. Today, a weather station and television transmitter mark the summit. On clear days, views stretch across the Beskids and Jeseníky Mountains towards the Tatras. Lysá hora combines a broad natural panorama with a long tradition of mountain walking."
  },
  "es": {
    "locale": "es_ES",
    "name": "Lysá hora",
    "title": "Lysá hora – la reina de los Beskides y sus vistas a los Tatras | Europe Explorer",
    "description": "Descubre Lysá hora, la cima más alta de los Beskides de Moravia-Silesia, su historia excursionista, estación meteorológica y grandes panorámicas.",
    "kicker": "La reina de los Beskides sobre profundos valles",
    "lead": "La cumbre más alta de los Beskides de Moravia-Silesia reúne amplios paisajes de montaña, una larga tradición excursionista y la silueta de su transmisor.",
    "support": "Explora la cima de Lysá hora y los senderos cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Lysá hora en el mapa",
    "storyTitle": "Una cima que observa el tiempo desde el siglo XIX",
    "factLabel": "¿Sabías que…?",
    "fact": "Las observaciones meteorológicas regulares en Lysá hora comenzaron el 15 de julio de 1897.",
    "imageAlt": "Vista occidental del macizo de Lysá hora con el transmisor de la cumbre",
    "back": "Volver a Europe Explorer",
    "story": "Con 1.323 metros, Lysá hora es la cumbre más alta de los Beskides de Moravia-Silesia. Su macizo domina los valles de los ríos Ostravice, Řečice y Mohelnice. Los documentos la mencionan en 1261 como Lissa huera; el nombre antiguo de Gigula fue recuperado por el poeta Petr Bezruč. Con el auge del excursionismo a finales del siglo XIX aparecieron refugios. Las observaciones meteorológicas regulares comenzaron el 15 de julio de 1897. El Club de Turismo Checo inauguró su refugio en 1935, dos años después de colocar la primera piedra. Hoy, una estación meteorológica y un transmisor de televisión caracterizan la cima. En días despejados, las vistas abarcan los Beskides y Jeseníky hasta los Tatras. Lysá hora une un amplio mirador natural con una larga tradición excursionista."
  },
  "fr": {
    "locale": "fr_FR",
    "name": "Lysá hora",
    "title": "Lysá hora – la reine des Beskides jusqu’aux panoramas des Tatras | Europe Explorer",
    "description": "Découvrez Lysá hora, le plus haut sommet des Beskides moravo-silésiennes, son histoire de randonnée, sa station météo et ses panoramas.",
    "kicker": "La reine des Beskides au-dessus des vallées",
    "lead": "Le plus haut sommet des Beskides moravo-silésiennes réunit de vastes panoramas, une longue tradition de randonnée et la silhouette de son émetteur.",
    "support": "Explorez le sommet de Lysá hora et les sentiers des Beskides sur la carte Europe Explorer.",
    "cta": "Explorer Lysá hora sur la carte",
    "storyTitle": "Un sommet où l’on observe le temps depuis le XIXe siècle",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les observations météorologiques régulières à Lysá hora ont commencé le 15 juillet 1897.",
    "imageAlt": "Vue occidentale du massif de Lysá hora et de son émetteur au sommet",
    "back": "Retour à Europe Explorer",
    "story": "Avec ses 1 323 mètres, le Lysá hora est le plus haut sommet des Beskides moravo-silésiennes. Son massif domine les vallées de l’Ostravice, de la Řečice et de la Mohelnice. Des documents le citent dès 1261 sous le nom de Lissa huera ; l’ancien nom de Gigula fut remis en lumière par le poète Petr Bezruč. Le tourisme se développa à la fin du XIXe siècle. Les observations météorologiques régulières commencèrent le 15 juillet 1897. Le Club des touristes tchèques inaugura son refuge en 1935, deux ans après la pose de la première pierre. Aujourd’hui, une station météo et un émetteur de télévision marquent le sommet. Par temps clair, le panorama s’étend des Beskides et des Jeseníky jusqu’aux Tatras. Lysá hora associe un vaste belvédère naturel à une longue tradition de randonnée."
  },
  "it": {
    "locale": "it_IT",
    "name": "Lysá hora",
    "title": "Lysá hora – la regina dei Beschidi con vista sui Tatra | Europe Explorer",
    "description": "Scopri il Lysá hora, la vetta più alta dei Beschidi moravo-slesiani, la sua storia escursionistica, la stazione meteo e i panorami.",
    "kicker": "La regina dei Beschidi sopra valli profonde",
    "lead": "La vetta più alta dei Beschidi moravo-slesiani unisce ampi panorami montani, una lunga tradizione escursionistica e la sagoma del trasmettitore.",
    "support": "Esplora la vetta del Lysá hora e i sentieri vicini sulla mappa Europe Explorer.",
    "cta": "Esplora il Lysá hora sulla mappa",
    "storyTitle": "Una vetta che osserva il tempo dal XIX secolo",
    "factLabel": "Lo sapevi?",
    "fact": "Le osservazioni meteorologiche regolari sul Lysá hora iniziarono il 15 luglio 1897.",
    "imageAlt": "Vista occidentale del massiccio del Lysá hora con il trasmettitore sulla vetta",
    "back": "Torna a Europe Explorer",
    "story": "Con i suoi 1.323 metri, il Lysá hora è la vetta più alta dei Beschidi moravo-slesiani. Il suo massiccio domina le valli dei fiumi Ostravice, Řečice e Mohelnice. I documenti citano la montagna già nel 1261 come Lissa huera; il nome antico Gigula fu riportato in uso dal poeta ceco Petr Bezruč. Con la crescita dell’escursionismo alla fine dell’Ottocento comparvero i primi rifugi. Le osservazioni meteorologiche regolari iniziarono il 15 luglio 1897. Il Club turistico ceco inaugurò il rifugio nel 1935, due anni dopo la posa della prima pietra. Oggi la vetta è segnata dalla stazione meteorologica e dal trasmettitore televisivo. Nelle giornate limpide lo sguardo spazia dai Beschidi e dai monti Jeseníky fino ai Tatra. Il Lysá hora unisce un panorama naturale a una lunga tradizione escursionistica."
  },
  "nl": {
    "locale": "nl_NL",
    "name": "Lysá hora",
    "title": "Lysá hora – koningin van de Beskiden met uitzicht op de Tatra | Europe Explorer",
    "description": "Ontdek de Lysá hora, de hoogste top van de Moravisch-Silezische Beskiden, met zijn wandelgeschiedenis, weerstation en weidse uitzichten.",
    "kicker": "De koningin van de Beskiden boven diepe dalen",
    "lead": "De hoogste top van de Moravisch-Silezische Beskiden combineert weidse bergpanorama’s, een lange wandeltraditie en de herkenbare zendmast op de top.",
    "support": "Verken de top van de Lysá hora en de Beskidenroutes op de kaart van Europe Explorer.",
    "cta": "Ontdek de Lysá hora op de kaart",
    "storyTitle": "Een bergtop waar sinds de negentiende eeuw het weer wordt gemeten",
    "factLabel": "Wist je dat?",
    "fact": "Regelmatige weermetingen op de Lysá hora begonnen op 15 juli 1897.",
    "imageAlt": "Westelijk uitzicht op het massief van de Lysá hora met de zendmast op de top",
    "back": "Terug naar Europe Explorer",
    "story": "Met 1.323 meter is de Lysá hora de hoogste top van de Moravisch-Silezische Beskiden. De bergkam torent uit boven de dalen van de rivieren Ostravice, Řečice en Mohelnice. Oude documenten noemen de berg al in 1261 als Lissa huera; de oude naam Gigula werd opnieuw bekend door dichter Petr Bezruč. Toen het bergtoerisme aan het einde van de negentiende eeuw groeide, verschenen er schuilhutten. Regelmatige weermetingen begonnen op 15 juli 1897. De Tsjechische Toeristenclub opende in 1935 een eigen berghut, twee jaar nadat de eerste steen was gelegd. Tegenwoordig bepalen een weerstation en een televisiezendmast het beeld van de top. Bij helder weer reikt het uitzicht over de Beskiden en het Jeseníkygebergte tot aan de Tatra. De Lysá hora verbindt een weids panorama met een lange wandeltraditie."
  }
}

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
    '<span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Lysá hora',
      alternateName: ['Lysa hora', 'Lysá hora (Moravskoslezské Beskydy)', 'Gigula'],
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      containedInPlace: { '@type': 'MountainRange', name: 'Moravian-Silesian Beskids' },
      additionalProperty: { '@type': 'PropertyValue', name: 'Elevation', value: 1323, unitText: 'metres' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4505" height="2997" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
