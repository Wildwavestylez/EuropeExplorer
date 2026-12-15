import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hermagor-pressegger-see'
const DESTINATION_ID = 'at-hermagor-pressegger-see'
const CENTER = { lat: '46.6267345', lon: '13.3717332', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Pressegger_See_01%2C_Bezirk_Hermagor%2C_K%C3%A4rnten.jpg/960px-Pressegger_See_01%2C_Bezirk_Hermagor%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pressegger_See_01,_Bezirk_Hermagor,_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 542
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  cs: {
    locale: 'cs_AT', country: 'Rakousko', region: 'Korutany',
    title: 'Hermagor-Pressegger See – historické město a jezero v Korutanech | Europe Explorer',
    description: 'Objevte Hermagor-Pressegger See: historické město v údolí Gail, jezero Pressegger See a muzeum v zámku Möderndorf.',
    kicker: 'Město v údolí Gail mezi jezerem a horskými průsmyky',
    lead: 'Hermagor-Pressegger See spojuje historické městečko na křižovatce korutanských údolí s jezerem, horskými vesnicemi a cestami k Nassfeldu.',
    support: 'Prozkoumejte centrum Hermagoru, Pressegger See i okolní alpskou krajinu na mapě Europe Exploreru.',
    cta: 'Prozkoumat Hermagor na mapě', storyTitle: 'Na křižovatce údolí Gail a Gitschtal',
    factLabel: 'Věděli jste?', fact: 'Farnost Hermagor je písemně doložena roku 1169, tržní právo získalo sídlo roku 1288.',
    imageAlt: 'Jezero Pressegger See s horami v pozadí a člunem na vodní hladině.', back: 'Zpět do Korutan',
    story: 'Hermagor vyrostl v dolním údolí Gailu na křižovatce cest podél řeky a do údolí Gitschtal. Jméno připomíná svatého Hermagora, spojeného s raně křesťanskou tradicí Aquileje. Zdejší farnost je doložena roku 1169, tržní právo získala roku 1288 a městská práva až v roce 1930. Dnešní obec Hermagor-Pressegger See zahrnuje 64 sídel, jezero Pressegger See i horské obce směrem k Nassfeldu. Příběh zdejších údolí přibližuje Gailtalské vlastivědné muzeum na zámku Möderndorf. Jeho sbírka čítá přes 5 000 předmětů každodenního života, řemesel a víry z údolí Gail, Gitsch a Lesach. K pozoruhodným exponátům patří zkamenělý kmen starý asi 300 milionů let a Lutherova bible z roku 1541. Hermagor tak spojuje obchodní minulost údolí s krajinou řeky, jezera a Karnských i Gailtalských Alp.'
  },
  de: {
    locale: 'de_AT', country: 'Österreich', region: 'Kärnten',
    title: 'Hermagor-Pressegger See – Gailtal, See und Alpen | Europe Explorer',
    description: 'Entdecken Sie Hermagor-Pressegger See: die historische Stadt im Gailtal, den Pressegger See und das Gailtaler Heimatmuseum.',
    kicker: 'Eine Stadt zwischen Gailtal, See und Alpenpässen',
    lead: 'Hermagor-Pressegger See verbindet einen historischen Marktort am Schnittpunkt der Kärntner Täler mit Seeufer, Bergdörfern und den Wegen zum Nassfeld.',
    support: 'Entdecken Sie das Zentrum von Hermagor, den Pressegger See und die alpine Umgebung auf der Europe-Explorer-Karte.',
    cta: 'Hermagor auf der Karte entdecken', storyTitle: 'Am Schnittpunkt von Gailtal und Gitschtal',
    factLabel: 'Schon gewusst?', fact: 'Die Pfarre Hermagor ist 1169 belegt; 1288 erhielt der Ort das Marktrecht.',
    imageAlt: 'Der Pressegger See mit Bergen im Hintergrund und einem Boot auf dem Wasser.', back: 'Zurück nach Kärnten',
    story: 'Hermagor entstand im unteren Gailtal am Knotenpunkt der Route entlang der Gail und des Weges ins Gitschtal. Der Name erinnert an den heiligen Hermagoras und Aquileia. Die Pfarre ist 1169 belegt, 1288 erhielt der Ort das Marktrecht und 1930 das Stadtrecht. Gemeinde und Umland umfassen 64 Ortschaften, den Pressegger See und Bergdörfer am Nassfeld. Die Geschichte der Täler bewahrt das Gailtaler Heimatmuseum auf Schloss Möderndorf. Seine Sammlung umfasst über 5.000 Objekte aus Alltag, Handwerk und religiösem Leben des Gail-, Gitsch- und Lesachtals. Dazu zählen ein 300 Millionen Jahre alter versteinerter Siegelbaum und eine Lutherbibel von 1541. Hermagor verbindet seine Vergangenheit als Handelszentrum mit einer Landschaft zwischen Fluss, See und den Karnischen und Gailtaler Alpen.'
  },
  en: {
    locale: 'en_AT', country: 'Austria', region: 'Carinthia',
    title: 'Hermagor-Pressegger See – a town between lake and Alps | Europe Explorer',
    description: 'Explore Hermagor-Pressegger See in Carinthia: the historic Gail Valley town, Lake Pressegger See and Möderndorf Castle museum.',
    kicker: 'A valley town between a warm lake and alpine passes',
    lead: 'Hermagor-Pressegger See brings together a historic market town at the crossroads of Carinthian valleys, a lakeshore and mountain villages on the way to Nassfeld.',
    support: 'Explore Hermagor’s centre, Lake Pressegger See and the surrounding Alps on the Europe Explorer map.',
    cta: 'Explore Hermagor on the map', storyTitle: 'Where the Gail and Gitsch valleys meet',
    factLabel: 'Did you know?', fact: 'Hermagor’s parish was recorded in 1169, and the settlement received market rights in 1288.',
    imageAlt: 'Lake Pressegger See with mountains in the background and a boat on the water.', back: 'Back to Carinthia',
    story: 'Hermagor grew in the lower Gail Valley where the route along the river meets the road into the Gitsch Valley. Its name recalls Saint Hermagoras and church links with Aquileia. The parish was documented in 1169; market rights followed in 1288 and town status in 1930. Today’s municipality includes 64 settlements, Lake Pressegger See and mountain villages towards Nassfeld. The Gailtal Museum in Möderndorf Castle preserves the history of the valleys. Its collection holds over 5,000 objects on everyday life, crafts and religious traditions across the Gail, Gitsch and Lesach valleys. Highlights include a fossilised tree trunk around 300 million years old and a Luther Bible from 1541. Hermagor links its past as a trading centre with a landscape of river, lake and the Carnic and Gailtal Alps.'
  },
  es: {
    locale: 'es_AT', country: 'Austria', region: 'Carintia',
    title: 'Hermagor-Pressegger See – historia y paisaje alpino en Carintia | Europe Explorer',
    description: 'Descubre Hermagor-Pressegger See: la histórica localidad del valle del Gail, el lago Pressegger See y el museo del castillo de Möderndorf.',
    kicker: 'Un cruce de valles entre el lago y los Alpes',
    lead: 'Hermagor-Pressegger See reúne un antiguo núcleo comercial en el cruce de los valles carintios, el lago Pressegger See y pueblos de montaña hacia Nassfeld.',
    support: 'Explora el centro de Hermagor, el lago Pressegger See y su entorno alpino en el mapa de Europe Explorer.',
    cta: 'Explorar Hermagor en el mapa', storyTitle: 'En el encuentro de los valles del Gail y Gitsch',
    factLabel: '¿Sabías que…?', fact: 'La parroquia de Hermagor está documentada desde 1169 y la localidad obtuvo derechos de mercado en 1288.',
    imageAlt: 'El lago Pressegger See, con montañas al fondo y una embarcación sobre el agua.', back: 'Volver a Carintia',
    story: 'Hermagor creció en el valle bajo del Gail, donde la ruta junto al río se cruza con el camino hacia Gitsch. Su nombre recuerda a san Hermágoras y a vínculos religiosos con Aquilea. La parroquia aparece documentada en 1169; la localidad obtuvo derechos de mercado en 1288 y el título de ciudad en 1930. El municipio reúne 64 localidades, el lago Pressegger See y pueblos de montaña hacia Nassfeld. El Museo del Gailtal, instalado en el castillo de Möderndorf, conserva la historia de estos valles. Su colección reúne más de 5.000 objetos sobre la vida cotidiana, los oficios y las tradiciones religiosas del Gail, Gitsch y Lesach. Destacan un tronco fósil de unos 300 millones de años y una Biblia de Lutero de 1541. Hermagor une su pasado comercial con un paisaje de río, lago y Alpes Cárnicos.'
  },
  fr: {
    locale: 'fr_AT', country: 'Autriche', region: 'Carinthie',
    title: 'Hermagor-Pressegger See – entre vallée, lac et Alpes | Europe Explorer',
    description: 'Découvrez Hermagor-Pressegger See : la ville historique de la vallée de la Gail, le lac Pressegger See et le musée de Möderndorf.',
    kicker: 'Une ville de vallée entre lac et cols alpins',
    lead: 'Hermagor-Pressegger See associe un ancien bourg marchand au carrefour des vallées carinthiennes, un lac et des villages de montagne vers le Nassfeld.',
    support: 'Explorez le centre de Hermagor, le lac Pressegger See et les paysages alpins sur la carte Europe Explorer.',
    cta: 'Explorer Hermagor sur la carte', storyTitle: 'Au croisement des vallées de la Gail et du Gitsch',
    factLabel: 'Le saviez-vous ?', fact: 'La paroisse de Hermagor est attestée en 1169 ; le bourg obtint le droit de marché en 1288.',
    imageAlt: 'Le lac Pressegger See avec les montagnes en arrière-plan et un bateau sur l’eau.', back: 'Retour en Carinthie',
    story: 'Hermagor s’est développé dans la basse vallée de la Gail, au croisement de la route du fleuve et de celle du Gitschtal. Son nom rappelle saint Hermagoras et les liens religieux avec Aquilée. La paroisse est attestée en 1169 ; le bourg obtint le droit de marché en 1288 et le statut de ville en 1930. La commune regroupe 64 localités, le lac Pressegger See et des villages vers le Nassfeld. Le musée du Gailtal, au château de Möderndorf, conserve l’histoire des vallées. Sa collection réunit 5 000 objets sur la vie quotidienne, les métiers et les traditions religieuses de la Gail, du Gitsch et du Lesach. Elle conserve un tronc fossile vieux d’environ 300 millions d’années et une Bible de Luther de 1541. Hermagor associe son passé marchand aux paysages de rivière, de lac et des Alpes carniques.'
  },
  it: {
    locale: 'it_AT', country: 'Austria', region: 'Carinzia',
    title: 'Hermagor-Pressegger See – tra valle, lago e Alpi | Europe Explorer',
    description: 'Scopri Hermagor-Pressegger See: il centro storico nella valle della Gail, il lago Pressegger See e il museo nel castello di Möderndorf.',
    kicker: 'Una città tra la valle della Gail, il lago e i passi alpini',
    lead: 'Hermagor-Pressegger See unisce un antico centro di mercato all’incrocio delle valli carinziane, il lago e i villaggi montani verso il Nassfeld.',
    support: 'Esplora il centro di Hermagor, il lago Pressegger See e il paesaggio alpino sulla mappa di Europe Explorer.',
    cta: 'Esplora Hermagor sulla mappa', storyTitle: 'All’incontro tra le valli Gail e Gitsch',
    factLabel: 'Lo sapevi?', fact: 'La parrocchia di Hermagor è attestata nel 1169; il borgo ottenne il diritto di mercato nel 1288.',
    imageAlt: 'Il lago Pressegger See con le montagne sullo sfondo e una barca sull’acqua.', back: 'Torna in Carinzia',
    story: 'Hermagor si sviluppò nella bassa valle della Gail, all’incrocio tra la strada lungo il fiume e quella verso il Gitsch. Il nome richiama sant’Ermagora e i legami ecclesiastici con Aquileia. La parrocchia è attestata nel 1169; il borgo ottenne il diritto di mercato nel 1288 e il titolo di città nel 1930. Il comune comprende 64 località, il lago Pressegger See e villaggi montani verso il Nassfeld. Il Museo della Gailtal, nel castello di Möderndorf, conserva la storia delle valli. La raccolta comprende oltre 5.000 oggetti sulla vita quotidiana, i mestieri e le tradizioni religiose di Gail, Gitsch e Lesach. Tra i reperti figurano un tronco fossile di circa 300 milioni di anni e una Bibbia di Lutero del 1541. Hermagor unisce il passato commerciale a un paesaggio di fiume, lago e Alpi Carniche.'
  },
  nl: {
    locale: 'nl_AT', country: 'Oostenrijk', region: 'Karinthië',
    title: 'Hermagor-Pressegger See – stad, meer en Alpen in Karinthië | Europe Explorer',
    description: 'Ontdek Hermagor-Pressegger See: het historische stadje in het Gaildal, de Pressegger See en het museum in Schloss Möderndorf.',
    kicker: 'Een dalstad tussen een meer en bergpassen',
    lead: 'Hermagor-Pressegger See verbindt een historische marktplaats op het kruispunt van Karintische dalen met een meer en bergdorpen richting Nassfeld.',
    support: 'Ontdek het centrum van Hermagor, de Pressegger See en het Alpenlandschap op de Europe Explorer-kaart.',
    cta: 'Ontdek Hermagor op de kaart', storyTitle: 'Waar het Gaildal en het Gitschdal samenkomen',
    factLabel: 'Wist je dat?', fact: 'De parochie van Hermagor wordt vermeld in 1169; in 1288 kreeg de plaats marktrechten.',
    imageAlt: 'De Pressegger See met bergen op de achtergrond en een boot op het water.', back: 'Terug naar Karinthië',
    story: 'Hermagor ontstond in het lagere Gaildal, waar de route langs de rivier kruist met de weg naar het Gitschdal. De naam verwijst naar Sint-Hermagoras en kerkelijke banden met Aquileia. De parochie wordt vermeld in 1169; in 1288 kreeg de plaats marktrechten en in 1930 stadsrechten. De gemeente omvat 64 dorpen en gehuchten, de Pressegger See en bergplaatsen richting Nassfeld. Het Gailtalmuseum in Schloss Möderndorf bewaart de geschiedenis van de dalen. De collectie telt ruim 5.000 voorwerpen over dagelijks leven, ambachten en religieuze tradities in het Gail-, Gitsch- en Lesachdal. Bijzondere stukken zijn een versteende boomstam van circa 300 miljoen jaar oud en een Lutherbijbel uit 1541. Hermagor verbindt zijn handelsverleden met een landschap van rivier, meer en de Karnische Alpen.'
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
    '<span aria-hidden="true">›</span><span aria-current="page">Hermagor-Pressegger See</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Hermagor-Pressegger See',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.724159, longitude: 14.091914 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Hermagor-Pressegger See', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hermagor-Pressegger See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
