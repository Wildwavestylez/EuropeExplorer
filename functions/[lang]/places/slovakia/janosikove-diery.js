import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const ID = 'sk-janosikove-diery'
const SLUG = '/places/slovakia/janosikove-diery'
const CENTER = { lat: '49.25023', lon: '19.0733', zoom: '15' } // Representative coordinates in the gorge system (WGS84).
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/J%C3%A1no%C5%A1%C3%ADkove_diery_%281%29.jpg/960px-J%C3%A1no%C5%A1%C3%ADkove_diery_%281%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Jánošíkove_diery_(1).jpg",
  "author": "Aqalexor",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Slovensko', de: 'Slowakei', en: 'Slovakia', es: 'Eslovaquia', fr: 'Slovaquie', it: 'Slovacchia', nl: 'Slowakije' }
const LANGS = {
  "cs": {
    "locale": "cs_SK",
    "name": "Jánošíkovy diery",
    "title": "Jánošíkovy diery – soutěsky, vodopády a lávky v Malé Fatře | Europe Explorer",
    "description": "Objevte Jánošíkovy diery v Malé Fatře: tři části soutěsek, vodopády, lávky a žebříky v národní přírodní rezervaci Rozsutec.",
    "kicker": "Soutěsky vytesané vodou v srdci Malé Fatry",
    "lead": "Vápencové stěny, zurčící potok a lávky nad vodopády vytvářejí v Jánošíkových dierách jednu z nejpůsobivějších horských tras Slovenska.",
    "support": "Prohlédněte si polohu soutěsek a výchozího místa Biely Potok na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Tři soutěsky, jeden horský potok",
    "factLabel": "Věděli jste?",
    "fact": "Jánošíkovy diery tvoří Dolní, Nové a Horní diery; společně v nich najdete více než dvacet vodopádů.",
    "imageAlt": "Úzká skalní soutěska Jánošíkových dier s dřevěnou lávkou a vodopádem.",
    "back": "Zpět na Slovensko",
    "story": "Jánošíkovy diery leží v Kriváňské Malé Fatře, v národní přírodní rezervaci Rozsutec nad obcí Terchová. Dierový potok zde po tisíciletí modeloval vápencové podloží a vytvořil soustavu úzkých soutěsek, skalních prahů a vodopádů. Trasa prochází třemi odlišnými částmi: Dolními, Novými a Horními dierami. Dřevěné lávky vedou těsně nad proudem, kovové žebříky překonávají stupně a vodopády a místy se stezka protahuje mezi skalními stěnami. Klidnější okruh přes Dolní a Nové diery nabízí kratší setkání s kaňonem, náročnější varianta pokračuje Horními dierami směrem k sedlu Medzirozsutce. Výchozím místem je Biely Potok v Terchové. Po dešti, při vysoké vodě nebo v mrazu mohou být žebříky a lávky kluzké či neprůchodné; aktuální stav trasy je proto dobré ověřit před výletem."
  },
  "de": {
    "locale": "de_SK",
    "name": "Jánošík-Schluchten",
    "title": "Jánošík-Schluchten – Wasserfälle und Stege in der Kleinen Fatra | Europe Explorer",
    "description": "Entdecken Sie die Jánošík-Schluchten in der Kleinen Fatra: drei Schluchtabschnitte, Wasserfälle, Stege und Leitern im Naturreservat Rozsutec.",
    "kicker": "Vom Wasser geformte Schluchten in der Kleinen Fatra",
    "lead": "Kalksteinwände, ein rauschender Bach und Stege über Wasserfällen machen die Jánošík-Schluchten zu einem eindrucksvollen Wanderziel der Slowakei.",
    "support": "Entdecken Sie die Lage der Schluchten und den Ausgangspunkt Biely Potok auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Drei Schluchten, ein Gebirgsbach",
    "factLabel": "Schon gewusst?",
    "fact": "Die Jánošík-Schluchten bestehen aus Dolné diery, Nové diery und Horné diery; zusammen gibt es hier mehr als zwanzig Wasserfälle.",
    "imageAlt": "Enge Felsschlucht der Jánošík-Schluchten mit Holzsteg und Wasserfall.",
    "back": "Zurück in die Slowakei",
    "story": "Die Jánošík-Schluchten liegen in der Kriváň-Mala-Fatra im Naturreservat Rozsutec oberhalb von Terchová. Der Bach Dierový potok hat das Kalkgestein zu engen Schluchten, Felsstufen und Wasserfällen geformt. Das Gebiet besteht aus drei Abschnitten: Dolné diery, Nové diery und Horné diery. Stege führen dicht über dem Wasser, Metallleitern überwinden Felsstufen neben den Kaskaden, manche Passagen verlaufen zwischen steilen Wänden. Eine kürzere Runde führt durch die unteren und neuen Schluchten; die anspruchsvollere Variante setzt sich durch die oberen Schluchten zum Sattel Medzirozsutce fort. Ausgangspunkt ist Biely Potok bei Terchová. Nach Regen oder Frost können Leitern und Stege rutschig oder unpassierbar sein. Prüfen Sie vor der Wanderung den Zustand der Wege."
  },
  "en": {
    "locale": "en_SK",
    "name": "Jánošík’s Holes",
    "title": "Jánošík’s Holes – gorges, waterfalls and ladders in Malá Fatra | Europe Explorer",
    "description": "Explore Jánošík’s Holes in the Malá Fatra: three gorge sections, waterfalls, footbridges and ladders in the Rozsutec Nature Reserve.",
    "kicker": "Water-carved gorges in the heart of Malá Fatra",
    "lead": "Limestone walls, a rushing mountain stream and footbridges above waterfalls make Jánošík’s Holes one of Slovakia’s most striking hiking destinations.",
    "support": "Explore the gorge system and the Biely Potok trailhead on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Three gorges shaped by one mountain stream",
    "factLabel": "Did you know?",
    "fact": "Jánošík’s Holes comprise the Lower, New and Upper Holes, with more than twenty waterfalls across the gorge system.",
    "imageAlt": "A narrow rocky gorge at Jánošík’s Holes, with a wooden footbridge and waterfall.",
    "back": "Back to Slovakia",
    "story": "Jánošík’s Holes lie in the Kriváň section of the Malá Fatra Mountains, within the Rozsutec Nature Reserve above Terchová. The Dierový potok stream has carved limestone into narrow gorges, rocky steps and waterfalls. The area has three sections: Dolné diery (Lower Holes), Nové diery (New Holes) and Horné diery (Upper Holes). Footbridges pass close above the water, metal ladders climb beside cascades, and some stretches squeeze between steep rock walls. A shorter circuit follows the Lower and New Holes; a more demanding route continues through the Upper Holes towards the Medzirozsutce saddle. The usual starting point is Biely Potok in Terchová. After heavy rain or in freezing conditions, ladders and bridges can become slippery or impassable. Check trail conditions before setting out."
  },
  "es": {
    "locale": "es_SK",
    "name": "Gargantas de Jánošík",
    "title": "Gargantas de Jánošík – cascadas y pasarelas en la Malá Fatra | Europe Explorer",
    "description": "Descubra las gargantas de Jánošík en la Malá Fatra: tres sectores, cascadas, pasarelas y escaleras en la reserva natural de Rozsutec.",
    "kicker": "Desfiladeros esculpidos por el agua en la Malá Fatra",
    "lead": "Paredes de caliza, un arroyo de montaña y pasarelas sobre cascadas convierten las gargantas de Jánošík en una ruta inolvidable de Eslovaquia.",
    "support": "Explore la ubicación de las gargantas y el inicio del sendero en Biely Potok en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Tres gargantas modeladas por un arroyo",
    "factLabel": "¿Sabías que…?",
    "fact": "Las gargantas comprenden Dolné diery, Nové diery y Horné diery, con más de veinte cascadas en conjunto.",
    "imageAlt": "Desfiladero rocoso y estrecho de las gargantas de Jánošík, con pasarela de madera y cascada.",
    "back": "Volver a Eslovaquia",
    "story": "Las gargantas de Jánošík se encuentran en la Malá Fatra de Kriváň, dentro de la reserva natural de Rozsutec, sobre Terchová. El arroyo Dierový potok ha modelado la caliza y creado desfiladeros estrechos, escalones rocosos y cascadas. El conjunto comprende tres sectores: Dolné diery (gargantas inferiores), Nové diery (nuevas) y Horné diery (superiores). Las pasarelas pasan junto al agua, las escaleras metálicas salvan desniveles cerca de las cascadas. Un circuito corto recorre las gargantas inferiores y nuevas; la ruta más exigente continúa por las superiores hacia el collado Medzirozsutce. El punto de partida es Biely Potok, en Terchová. Tras lluvias intensas o heladas, las escaleras pueden resultar resbaladizas. Compruebe el estado de los senderos antes de salir."
  },
  "fr": {
    "locale": "fr_SK",
    "name": "Gorges de Jánošík",
    "title": "Gorges de Jánošík – cascades et passerelles dans la Petite Fatra | Europe Explorer",
    "description": "Découvrez les gorges de Jánošík dans la Petite Fatra : trois secteurs, cascades, passerelles et échelles dans la réserve de Rozsutec.",
    "kicker": "Des gorges sculptées par l’eau dans la Petite Fatra",
    "lead": "Parois calcaires, torrent de montagne et passerelles au-dessus des cascades font des gorges de Jánošík un site de randonnée remarquable en Slovaquie.",
    "support": "Repérez les gorges et le départ du sentier à Biely Potok sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Trois gorges façonnées par un torrent",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les gorges comprennent Dolné diery, Nové diery et Horné diery ; l’ensemble compte plus de vingt cascades.",
    "imageAlt": "Passage étroit des gorges rocheuses de Jánošík, avec une passerelle en bois et une cascade.",
    "back": "Retour en Slovaquie",
    "story": "Les gorges de Jánošík se trouvent dans la partie Kriváň de la Petite Fatra, dans la réserve naturelle de Rozsutec, au-dessus de Terchová. Le ruisseau Dierový potok a creusé le calcaire et façonné des passages étroits, des seuils rocheux et des cascades. L’ensemble comprend trois secteurs : Dolné diery (gorges inférieures), Nové diery (nouvelles gorges) et Horné diery (gorges supérieures). Des passerelles longent l’eau, des échelles métalliques franchissent les ressauts près des chutes. Un circuit court traverse les gorges inférieures et nouvelles ; un itinéraire plus exigeant poursuit par les gorges supérieures vers le col de Medzirozsutce. Le départ se situe à Biely Potok, près de Terchová. Après la pluie ou le gel, les échelles peuvent glisser. Vérifiez l’état des sentiers."
  },
  "it": {
    "locale": "it_SK",
    "name": "Gole di Jánošík",
    "title": "Gole di Jánošík – cascate e passerelle nella Piccola Fatra | Europe Explorer",
    "description": "Scopri le gole di Jánošík nella Piccola Fatra: tre settori, cascate, passerelle e scale nella riserva naturale di Rozsutec.",
    "kicker": "Gole scolpite dall’acqua nel cuore della Piccola Fatra",
    "lead": "Pareti calcaree, un torrente di montagna e passerelle sospese sulle cascate rendono le gole di Jánošík una meta escursionistica speciale in Slovacchia.",
    "support": "Esplora sulla mappa Europe Explorer la posizione delle gole e la partenza del sentiero a Biely Potok.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Tre gole modellate da un torrente",
    "factLabel": "Lo sapevi?",
    "fact": "Le gole comprendono Dolné diery, Nové diery e Horné diery; nel complesso si contano più di venti cascate.",
    "imageAlt": "Stretto passaggio roccioso nelle gole di Jánošík, con passerella di legno e cascata.",
    "back": "Torna alla Slovacchia",
    "story": "Le gole di Jánošík si trovano nella parte Kriváň della Piccola Fatra, nella riserva naturale di Rozsutec, sopra Terchová. Il torrente Dierový potok ha modellato la roccia calcarea creando gole strette, gradini rocciosi e cascate. Il complesso comprende tre settori: Dolné diery (gole inferiori), Nové diery (gole nuove) e Horné diery (gole superiori). Le passerelle costeggiano l’acqua, le scale metalliche superano salti rocciosi accanto alle cascate. Un anello breve attraversa le gole inferiori e nuove; l’itinerario più impegnativo prosegue nelle gole superiori verso la sella di Medzirozsutce. Il punto di partenza è Biely Potok, a Terchová. Dopo forti piogge o gelo, le scale possono essere scivolose. Verificate le condizioni dei sentieri prima dell’escursione."
  },
  "nl": {
    "locale": "nl_SK",
    "name": "Jánošík-kloof",
    "title": "Jánošík-kloof – watervallen en loopbruggen in de Kleine Fatra | Europe Explorer",
    "description": "Ontdek de Jánošík-kloof in de Kleine Fatra: drie kloofdelen, watervallen, loopbruggen en ladders in het natuurreservaat Rozsutec.",
    "kicker": "Door water uitgesleten kloven in de Kleine Fatra",
    "lead": "Kalkstenen rotswanden, een bruisende bergbeek en loopbruggen boven watervallen maken de Jánošík-kloof tot een bijzondere wandelbestemming in Slowakije.",
    "support": "Bekijk de ligging van de kloof en het beginpunt Biely Potok op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Drie kloven gevormd door één bergbeek",
    "factLabel": "Wist je dat?",
    "fact": "De Jánošík-kloof bestaat uit Dolné diery, Nové diery en Horné diery, samen met meer dan twintig watervallen.",
    "imageAlt": "Een smalle rotsachtige kloof in de Jánošík-kloof, met een houten loopbrug en waterval.",
    "back": "Terug naar Slowakije",
    "story": "De Jánošík-kloof ligt in het Kriváň-deel van de Kleine Fatra, in het natuurreservaat Rozsutec boven Terchová. De beek Dierový potok heeft het kalksteen uitgesleten tot nauwe kloven, rotstreden en watervallen. Het gebied bestaat uit drie delen: Dolné diery (Benedenkloven), Nové diery (Nieuwe kloven) en Horné diery (Bovenkloven). Loopbruggen voeren vlak boven het water langs, metalen ladders overbruggen rotsrichels naast watervallen en sommige passages lopen tussen steile rotswanden. Een kortere rondwandeling voert door de Beneden- en Nieuwe kloven; de zwaardere route gaat verder door de Bovenkloven richting de pas Medzirozsutce. Het vertrekpunt is Biely Potok bij Terchová. Na zware regen of vorst kunnen ladders en bruggen glad zijn. Controleer vóór vertrek de toestand van de wandelpaden."
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}
function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}
function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/slovakia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: t.name, alternateName: ['Jánošíkove diery', 'Jánošík’s Holes', 'Diery'], containedInPlace: { '@type': 'Place', name: 'Rozsutec National Nature Reserve, Malá Fatra, Slovakia' }, geo: { '@type': 'GeoCoordinates', latitude: 49.25023, longitude: 19.0733 }, description: t.description, url: canonical, image: PHOTO.src },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/slovakia' }, { '@type': 'ListItem', position: 2, name: t.name, item: canonical }] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, ID)
  const html = [
    '<!doctype html>', '<html lang="' + lang + '">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>', '</head>', '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1280" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/slovakia">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
