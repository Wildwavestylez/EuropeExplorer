import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/raggaschlucht'
const DESTINATION_ID = 'at-raggaschlucht'
const CENTER = { lat: '46.928830', lon: '13.140990', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Raggaschlucht.jpg/960px-Raggaschlucht.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Raggaschlucht.jpg",
  "author": "H. Raab (Vesta)",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 1440
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – soutěska divoké vody v Korutanech | Europe Explorer",
    "description": "Objevte soutěsku Raggaschlucht v Korutanech: vodopády, dřevěné lávky, 800 metrů skalní cesty a geologickou stezku.",
    "kicker": "Tam, kde horský potok po tisíciletí tvaruje kámen",
    "lead": "V úzké soutěsce Raggaschlucht vede cesta po dřevěných lávkách nad divokým Raggabachem, mezi strmými skalami a vodopády.",
    "support": "Na mapě Europe Exploreru prozkoumáte soutěsku, její vstup i okolní krajinu údolí Mölltal.",
    "cta": "Prozkoumat Raggaschlucht",
    "storyTitle": "Osm set metrů mezi vodou a skalními stěnami",
    "story": "Raggaschlucht je úzká soutěska v údolí Mölltal, kterou potok Raggabach po tisíciletí vyhluboval do skály. Voda se prodírá mezi vysokými stěnami, mizí v puklinách a znovu se objevuje v kaskádách a vodopádech. Dřevěné lávky a schodiště vedou návštěvníky přímo nad proudem hluboko do nitra soutěsky. Místo bylo zpřístupněno roku 1882 a od roku 1978 je přírodní památkou. Průchod měří přibližně 800 metrů a překonává asi 200 výškových metrů. Dvanáct zastavení geologické naučné stezky přibližuje vznik soutěsky i utváření Alp. Trasa vede jedním směrem od dolního vstupu vzhůru; zpět se jde lesní cestou. Celý okruh zabere zhruba hodinu a půl. Raggaschlucht tak nabízí nejen působivé setkání s divokou vodou, ale také s geologickou historií hor.",
    "factLabel": "Věděli jste?",
    "fact": "Soutěska byla zpřístupněna návštěvníkům roku 1882 a přírodní památkou je od roku 1978.",
    "imageAlt": "Dřevěné lávky nad proudem Raggabachu v úzké skalní soutěsce Raggaschlucht.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – wilde Klamm im Mölltal in Kärnten | Europe Explorer",
    "description": "Entdecken Sie die Raggaschlucht in Kärnten: tosende Wasserfälle, Holzstege, 800 Meter Klamm und einen geologischen Lehrpfad.",
    "kicker": "Wo ein Gebirgsbach den Fels über Jahrtausende formt",
    "lead": "In der Raggaschlucht führen Holzstege direkt über dem tosenden Raggabach durch eine enge Welt aus Felswänden und Wasserfällen.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie die Klamm, ihren Eingang und die Landschaft des Mölltals.",
    "cta": "Raggaschlucht entdecken",
    "storyTitle": "Acht Hundert Meter zwischen Wasser und Fels",
    "story": "Die Raggaschlucht ist eine enge Klamm im Mölltal, die der Raggabach über Jahrtausende tief in das Gestein eingeschnitten hat. Das Wasser zwängt sich zwischen hohen Felswänden hindurch und stürzt über Kaskaden talwärts. Holzstege und Treppen führen unmittelbar über dem Bach in die Schlucht. Für Besucher erschlossen wurde sie 1882; seit 1978 ist sie als Naturdenkmal geschützt. Der Durchgang ist etwa 800 Meter lang und überwindet rund 200 Höhenmeter. Zwölf Stationen eines geologischen Lehrpfads erläutern die Entstehung der Klamm und die Bildung der Alpen. Der Weg verläuft in einer Richtung von unten nach oben; zurück geht es über einen Waldweg. Für die Runde sollte man anderthalb Stunden einplanen. Die Raggaschlucht verbindet rauschendes Bergwasser mit Einblicken in die Erdgeschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Klamm wurde 1882 für Besucher erschlossen und 1978 zum Naturdenkmal erklärt.",
    "imageAlt": "Holzstege über dem Raggabach in der engen Felsschlucht Raggaschlucht.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – a dramatic gorge in Carinthia’s Möll Valley | Europe Explorer",
    "description": "Explore Raggaschlucht in Carinthia, Austria: waterfalls, wooden walkways, an 800-metre gorge and a geological trail.",
    "kicker": "Where a mountain stream has shaped the rock for millennia",
    "lead": "Wooden walkways follow the rushing Raggabach through Raggaschlucht, a narrow world of towering rock walls and waterfalls.",
    "support": "Explore the gorge, its entrance and the surrounding Möll Valley on the Europe Explorer map.",
    "cta": "Explore Raggaschlucht",
    "storyTitle": "Eight hundred metres between water and stone",
    "story": "Raggaschlucht is a narrow gorge in the Möll Valley, carved into the rock over thousands of years by the Raggabach stream. Water squeezes between towering walls before tumbling over cascades. Wooden walkways and steps lead visitors above the rushing stream and deep into the gorge. The site opened to visitors in 1882 and has been a protected natural monument since 1978. The passage is about 800 metres long, with an elevation gain of roughly 200 metres. Twelve stops along a geological trail explain how the gorge formed and how the Alps took shape. The route is one-way, climbing from the lower entrance; the return follows a forest path. Allow around an hour and a half for the circuit. Raggaschlucht brings the power of mountain water together with an introduction to Alpine geology.",
    "factLabel": "Did you know?",
    "fact": "The gorge opened to visitors in 1882 and was declared a natural monument in 1978.",
    "imageAlt": "Wooden walkways above the Raggabach stream inside the narrow Raggaschlucht gorge.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – garganta natural en Carintia, Austria | Europe Explorer",
    "description": "Descubra Raggaschlucht en Carintia: cascadas, pasarelas de madera, una garganta de 800 metros y un sendero geológico.",
    "kicker": "Donde un arroyo alpino lleva milenios modelando la roca",
    "lead": "Las pasarelas de madera siguen el curso del Raggabach por Raggaschlucht, entre paredes rocosas y cascadas.",
    "support": "Explore la garganta, su entrada y el paisaje del valle de Mölltal en el mapa de Europe Explorer.",
    "cta": "Explorar Raggaschlucht",
    "storyTitle": "Ochocientos metros entre el agua y la roca",
    "story": "Raggaschlucht es una garganta del valle de Mölltal, excavada en la roca durante miles de años por el arroyo Raggabach. El agua se abre paso entre paredes elevadas y cae en cascadas. Pasarelas y escaleras de madera conducen al visitante sobre la corriente y hacia el interior del desfiladero. Abierta al público en 1882, está protegida como monumento natural desde 1978. El tramo tiene unos 800 metros y salva 200 metros de desnivel. Doce estaciones de un sendero geológico explican la formación de la garganta y de los Alpes. La travesía es de sentido único, desde la entrada inferior hacia arriba; el regreso se realiza por un camino forestal. El circuito completo requiere alrededor de una hora y media. Raggaschlucht permite sentir la fuerza del agua y conocer la historia geológica alpina.",
    "factLabel": "¿Sabía que…?",
    "fact": "La garganta se abrió al público en 1882 y fue declarada monumento natural en 1978.",
    "imageAlt": "Pasarelas de madera sobre el arroyo Raggabach dentro de la estrecha garganta Raggaschlucht.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – une gorge sauvage en Carinthie | Europe Explorer",
    "description": "Découvrez la Raggaschlucht en Carinthie : cascades, passerelles en bois, 800 mètres de gorge et sentier géologique.",
    "kicker": "Là où un torrent alpin sculpte la roche depuis des millénaires",
    "lead": "Des passerelles en bois suivent le Raggabach au cœur de la Raggaschlucht, entre parois abruptes et cascades.",
    "support": "Explorez la gorge, son entrée et les paysages du Mölltal sur la carte Europe Explorer.",
    "cta": "Explorer la Raggaschlucht",
    "storyTitle": "Huit cents mètres entre l’eau et la roche",
    "story": "La Raggaschlucht est une gorge de la vallée du Mölltal, creusée dans la roche au fil des millénaires par le torrent Raggabach. L’eau se fraie un passage entre de hautes parois avant de dévaler en cascades. Des passerelles et escaliers en bois conduisent les visiteurs au-dessus du courant. Ouverte au public en 1882, elle est classée monument naturel depuis 1978. Le passage mesure environ 800 mètres et présente un dénivelé d’environ 200 mètres. Douze stations géologiques expliquent la formation de la gorge et des Alpes. La traversée se fait dans un seul sens, depuis l’entrée basse vers le haut ; le retour emprunte un chemin forestier. Il faut compter environ une heure et demie pour la boucle. La Raggaschlucht associe la puissance de l’eau à la découverte de l’histoire géologique alpine.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La gorge a été ouverte aux visiteurs en 1882 et classée monument naturel en 1978.",
    "imageAlt": "Passerelles en bois au-dessus du torrent Raggabach dans l’étroite gorge de la Raggaschlucht.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – gola naturale in Carinzia, Austria | Europe Explorer",
    "description": "Scoprite la Raggaschlucht in Carinzia: cascate, passerelle di legno, una gola di 800 metri e un sentiero geologico.",
    "kicker": "Dove un torrente alpino modella la roccia da millenni",
    "lead": "Le passerelle di legno seguono il Raggabach nella Raggaschlucht, tra pareti rocciose verticali e cascate.",
    "support": "Esplora sulla mappa Europe Explorer la gola, il suo ingresso e il paesaggio della valle del Mölltal.",
    "cta": "Esplora la Raggaschlucht",
    "storyTitle": "Ottocento metri tra acqua e roccia",
    "story": "La Raggaschlucht è una gola nella valle del Mölltal, scavata nella roccia dal torrente Raggabach nel corso di migliaia di anni. L’acqua si fa strada tra pareti imponenti e precipita in cascate. Passerelle e scale di legno conducono i visitatori sopra il torrente, nel cuore della gola. Il sito fu aperto al pubblico nel 1882 e dal 1978 è tutelato come monumento naturale. Il percorso è lungo circa 800 metri e supera un dislivello di 200 metri. Dodici tappe geologiche raccontano la formazione della gola e delle Alpi. L’attraversamento avviene in un’unica direzione, dall’ingresso inferiore verso l’alto; il ritorno segue un sentiero nel bosco. Per l’anello occorre circa un’ora e mezza. La Raggaschlucht unisce l’incontro con l’acqua impetuosa alla scoperta della storia geologica alpina.",
    "factLabel": "Lo sapevate?",
    "fact": "La gola fu aperta ai visitatori nel 1882 e dichiarata monumento naturale nel 1978.",
    "imageAlt": "Passerelle di legno sopra il torrente Raggabach nella stretta gola della Raggaschlucht.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Raggaschlucht",
    "title": "Raggaschlucht – kloof met watervallen in Karinthië | Europe Explorer",
    "description": "Ontdek de Raggaschlucht in Karinthië: watervallen, houten loopbruggen, een kloof van 800 meter en een geologisch wandelpad.",
    "kicker": "Waar een bergbeek al duizenden jaren de rotsen vormt",
    "lead": "Houten loopbruggen volgen de bruisende Raggabach door de Raggaschlucht, tussen steile rotswanden en watervallen.",
    "support": "Verken de kloof, de ingang en het landschap van het Mölltal op de Europe Explorer-kaart.",
    "cta": "Ontdek de Raggaschlucht",
    "storyTitle": "Achthonderd meter tussen water en rots",
    "story": "De Raggaschlucht is een kloof in het Mölltal, die door de beek Raggabach in duizenden jaren in het gesteente is uitgesleten. Het water wringt zich tussen hoge rotswanden door en stort als watervallen naar beneden. Houten loopbruggen en trappen voeren bezoekers vlak boven de beek de kloof in. De kloof werd in 1882 geopend en is sinds 1978 een beschermd natuurmonument. De doorgang is ongeveer 800 meter lang en overbrugt circa 200 hoogtemeters. Twaalf informatiepunten langs een geologisch pad vertellen hoe de kloof en de Alpen ontstonden. De route gaat één kant op, vanaf de lage ingang omhoog; terug loopt men via een bospad. Voor de rondwandeling kun je ongeveer anderhalf uur rekenen. De Raggaschlucht toont de kracht van bergwater en de geologische geschiedenis van de Alpen.",
    "factLabel": "Wist je dat?",
    "fact": "De kloof werd in 1882 voor bezoekers geopend en is sinds 1978 een beschermd natuurmonument.",
    "imageAlt": "Houten loopbruggen boven de Raggabach in de smalle rotskloof Raggaschlucht.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Raggaschlucht</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: t.name,
      alternateName: ['Ragga Gorge', 'Raggaschlucht gorge', 'Gorge Raggaschlucht', 'Raggaschlucht-Klamm'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.92883, longitude: 13.14099 },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://raggaschlucht.info/en/', 'https://raggaschlucht.info/en/the-gorge/', 'https://www.kaerntencard.at/sommer/en/betriebe/raggaschlucht-gorge/']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero">' + breadcrumbHtml(lang) + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Raggaschlucht</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
