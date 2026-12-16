import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/groppensteinschlucht'
const DESTINATION_ID = 'at-groppensteinschlucht'
const CENTER = { lat: '46.940140', lon: '13.185761', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Zechnerfall.jpg/960px-Zechnerfall.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Zechnerfall.jpg",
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
    "name": "Groppensteinschlucht",
    "title": "Groppensteinschlucht – soutěska vodopádů v Korutanech | Europe Explorer",
    "description": "Objevte Groppensteinschlucht u Obervellachu: 2,5 km lávek nad peřejemi, vodopády, historická mýtní věž a výhledy do skal.",
    "kicker": "Stezka nad horskou vodou v srdci údolí Mölltal",
    "lead": "Groppensteinschlucht vtahuje návštěvníky do skalního sevření Mallnitzbachu. Mosty a lávky vedou nad peřejemi a vodopády až k výrazné skalní stěně u Zechnerfallu.",
    "support": "Na mapě Europe Exploreru prozkoumáte vstup do soutěsky v Raufenu i okolní krajinu Obervellachu.",
    "cta": "Prozkoumat Groppensteinschlucht",
    "storyTitle": "Mezi středověkou obchodní cestou a horským potokem",
    "story": "Groppensteinschlucht leží u Obervellachu v údolí Mölltal, kde Mallnitzbach po tisíciletí modeloval úzký skalní průlom. Cesta dlouhá asi 2,5 kilometru vede po mostech a připevněných lávkách nad peřejemi, tůněmi a vodopády. Od vstupu v osadě Raufen stoupá přibližně o 230 metrů; míjí Raufenfall a Groppensteinfall a v horní části přivádí návštěvníky k technicky působivé stezce u Zechnerfallu. Prohlídka trvá zhruba hodinu a půl a vyžaduje pevnou obuv i jistý krok. U vstupu stojí někdejší mýtní věž, připomínka středověké obchodní cesty přes Korntauern směrem do Gasteinu. Historie dopravy, geologie Tauernského okna a síla horské vody se tu potkávají v jediné cestě. Návrat vede mimo soutěsku kolem hradu Groppenstein.",
    "factLabel": "Věděli jste?",
    "fact": "Okružní trasa měří přibližně 2,5 km, překonává asi 230 výškových metrů a zabere kolem 1,5 hodiny.",
    "imageAlt": "Vodopád Zechnerfall a lávka připevněná ke skalní stěně v soutěsce Groppensteinschlucht.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Groppensteinschlucht",
    "title": "Groppensteinschlucht – Wasserfälle und Felssteige im Mölltal | Europe Explorer",
    "description": "Entdecken Sie die Groppensteinschlucht bei Obervellach: 2,5 km Steige, Brücken, Wasserfälle und der historische Mautturm.",
    "kicker": "Ein Weg über dem Gebirgsbach im Herzen des Mölltals",
    "lead": "Die Groppensteinschlucht führt mitten in die Felswelt des Mallnitzbachs. Brücken und Steige verlaufen über Stromschnellen und Wasserfälle bis zur eindrucksvollen Felswand am Zechnerfall.",
    "support": "Auf der Europe-Explorer-Karte entdecken Sie den Eingang in Raufen und die Landschaft rund um Obervellach.",
    "cta": "Groppensteinschlucht entdecken",
    "storyTitle": "Zwischen mittelalterlichem Handelsweg und Gebirgsbach",
    "story": "Die Groppensteinschlucht liegt bei Obervellach im Mölltal. Der Mallnitzbach hat hier einen Durchbruch in den Fels geformt. Ein rund 2,5 Kilometer langer Weg führt über Brücken und Steige an Stromschnellen, Gumpen und Wasserfällen vorbei. Vom Eingang in Raufen steigt die Route etwa 230 Höhenmeter an. Sie passiert den Raufenfall und den Groppensteinfall und erreicht die Steiganlage am Zechnerfall. Für die Wanderung sollte man rund anderthalb Stunden einplanen; festes Schuhwerk und Trittsicherheit sind wichtig. Am Eingang erinnert der historische Mautturm an den mittelalterlichen Handelsweg über den Korntauern nach Gastein. Die Klamm liegt im Tauernfenster, in dem tiefe Gesteinsschichten der Alpen sichtbar werden. Der Rückweg führt außerhalb der Schlucht an der Burg Groppenstein vorbei.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Rundweg ist etwa 2,5 km lang, überwindet rund 230 Höhenmeter und dauert ungefähr anderthalb Stunden.",
    "imageAlt": "Der Wasserfall Zechnerfall und ein Steig an der Felswand in der Groppensteinschlucht.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Groppenstein Gorge",
    "title": "Groppenstein Gorge – waterfalls and cliff walk in Carinthia | Europe Explorer",
    "description": "Explore Groppenstein Gorge near Obervellach: a 2.5 km trail of bridges, cliff walkways, waterfalls and a medieval toll tower.",
    "kicker": "A walkway above mountain water in the Möll Valley",
    "lead": "Groppenstein Gorge draws visitors into the rocky passage carved by the Mallnitzbach. Bridges and cliffside walkways cross rapids and waterfalls towards the dramatic Zechnerfall.",
    "support": "Explore the gorge entrance at Raufen and the surrounding Obervellach landscape on the Europe Explorer map.",
    "cta": "Explore Groppenstein Gorge",
    "storyTitle": "Between a medieval trade route and a mountain stream",
    "story": "Groppenstein Gorge lies near Obervellach in the Möll Valley, where the Mallnitzbach has carved a narrow passage through the rock. A trail of about 2.5 kilometres follows bridges and walkways past rapids, pools and waterfalls. Starting at Raufen, it climbs roughly 230 metres, passing the Raufenfall and Groppensteinfall before reaching the walkway beside the Zechnerfall. Allow around an hour and a half; sturdy footwear and sure footing are essential. At the entrance, the historic toll tower recalls a medieval trading route over the Korntauern towards the Gastein valley. The gorge lies within the geological Tauern Window, where deep Alpine rock formations are exposed. The return path leaves the gorge and passes Groppenstein Castle.",
    "factLabel": "Did you know?",
    "fact": "The circuit is about 2.5 km long, climbs around 230 metres and takes roughly an hour and a half.",
    "imageAlt": "The Zechnerfall waterfall and a walkway attached to the rock face in Groppenstein Gorge.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Garganta de Groppenstein",
    "title": "Groppensteinschlucht – garganta de cascadas en Carintia | Europe Explorer",
    "description": "Descubra Groppensteinschlucht, cerca de Obervellach: 2,5 km de pasarelas, puentes, cascadas y una antigua torre de peaje.",
    "kicker": "Un sendero sobre el agua alpina en el valle de Mölltal",
    "lead": "Groppensteinschlucht conduce al visitante por el estrecho paso rocoso del Mallnitzbach. Puentes y pasarelas junto al precipicio atraviesan rápidos y cascadas hasta Zechnerfall.",
    "support": "Explore en el mapa de Europe Explorer la entrada de Raufen y el paisaje que rodea Obervellach.",
    "cta": "Explorar Groppensteinschlucht",
    "storyTitle": "Entre una ruta comercial medieval y un arroyo alpino",
    "story": "La garganta de Groppenstein se encuentra cerca de Obervellach, en el valle de Mölltal, donde el arroyo Mallnitzbach ha excavado un estrecho paso entre las rocas. Un sendero de unos 2,5 kilómetros recorre puentes y pasarelas junto a rápidos, pozas y cascadas. Desde Raufen, el camino asciende unos 230 metros y pasa por Raufenfall y Groppensteinfall antes de llegar a la pasarela superior, junto a Zechnerfall. La visita requiere alrededor de una hora y media, calzado resistente y buen equilibrio. En la entrada, la antigua torre de peaje recuerda la ruta comercial medieval que cruzaba el Korntauern hacia el valle de Gastein. La garganta forma parte de la ventana tectónica de los Tauern, donde afloran rocas profundas de los Alpes. El regreso pasa junto al castillo de Groppenstein.",
    "factLabel": "¿Sabía que…?",
    "fact": "El recorrido circular mide unos 2,5 km, salva cerca de 230 metros de desnivel y dura alrededor de hora y media.",
    "imageAlt": "La cascada Zechnerfall y una pasarela fijada a la pared rocosa de Groppensteinschlucht.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Gorge de Groppenstein",
    "title": "Groppensteinschlucht – cascades et passerelles en Carinthie | Europe Explorer",
    "description": "Découvrez la gorge de Groppenstein près d’Obervellach : 2,5 km de passerelles, ponts, cascades et tour de péage médiévale.",
    "kicker": "Un sentier au-dessus d’un torrent alpin dans le Mölltal",
    "lead": "La gorge de Groppenstein plonge au cœur du passage rocheux creusé par le Mallnitzbach. Ponts et passerelles accrochées à la falaise franchissent rapides et cascades jusqu’au Zechnerfall.",
    "support": "Explorez sur la carte Europe Explorer l’entrée de Raufen et les paysages autour d’Obervellach.",
    "cta": "Explorer la gorge de Groppenstein",
    "storyTitle": "Entre ancienne route commerciale et torrent alpin",
    "story": "La gorge de Groppenstein se trouve près d’Obervellach, dans la vallée du Mölltal, où le torrent Mallnitzbach a creusé un passage dans la roche. Un sentier d’environ 2,5 kilomètres emprunte des ponts et des passerelles au-dessus des rapides et des cascades. Depuis Raufen, le parcours gagne près de 230 mètres. Il passe devant les chutes du Raufenfall et du Groppensteinfall, puis rejoint la passerelle près du Zechnerfall. Comptez environ une heure et demie de marche ; des chaussures solides et un pas sûr sont indispensables. À l’entrée, l’ancienne tour de péage rappelle la route commerciale médiévale qui franchissait le Korntauern vers la vallée de Gastein. La gorge appartient à la fenêtre des Tauern, où affleurent des roches alpines profondes. Le retour passe près du château de Groppenstein.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le circuit mesure environ 2,5 km, présente un dénivelé de 230 mètres et demande près d’une heure et demie.",
    "imageAlt": "La cascade du Zechnerfall et une passerelle fixée à la paroi rocheuse de la gorge de Groppenstein.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Gola di Groppenstein",
    "title": "Groppensteinschlucht – cascate e passerelle in Carinzia | Europe Explorer",
    "description": "Scoprite la gola di Groppenstein vicino a Obervellach: 2,5 km di ponti, passerelle, cascate e una torre medievale del pedaggio.",
    "kicker": "Un sentiero sopra l’acqua alpina nella valle del Mölltal",
    "lead": "La gola di Groppenstein accompagna nel passaggio roccioso scavato dal Mallnitzbach. Ponti e passerelle sulla parete attraversano rapide e cascate fino allo Zechnerfall.",
    "support": "Esplorate sulla mappa Europe Explorer l’ingresso di Raufen e il paesaggio intorno a Obervellach.",
    "cta": "Esplora la gola di Groppenstein",
    "storyTitle": "Tra un’antica via commerciale e un torrente alpino",
    "story": "La gola di Groppenstein si trova vicino a Obervellach, nella valle del Mölltal, dove il torrente Mallnitzbach ha scavato uno stretto passaggio nella roccia. Un percorso di circa 2,5 chilometri attraversa ponti e passerelle sopra rapide e cascate. Dall’ingresso di Raufen il sentiero sale di circa 230 metri, passa accanto alle cascate Raufenfall e Groppensteinfall e raggiunge la passerella presso lo Zechnerfall. Per la visita occorre circa un’ora e mezza; servono scarpe robuste e passo sicuro. All’ingresso, l’antica torre del pedaggio ricorda la via commerciale medievale che attraversava il Korntauern verso la valle di Gastein. La gola appartiene alla Finestra dei Tauri, dove affiorano rocce profonde delle Alpi. Il ritorno passa vicino al castello di Groppenstein.",
    "factLabel": "Lo sapevate?",
    "fact": "Il percorso ad anello misura circa 2,5 km, supera 230 metri di dislivello e richiede un’ora e mezza.",
    "imageAlt": "La cascata Zechnerfall e una passerella fissata alla parete rocciosa nella gola di Groppenstein.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Groppensteinschlucht",
    "title": "Groppensteinschlucht – watervallen en rotsbruggen in Karinthië | Europe Explorer",
    "description": "Ontdek de Groppensteinschlucht bij Obervellach: 2,5 km wandelpad met bruggen, rotsloopbruggen, watervallen en een middeleeuwse toltoren.",
    "kicker": "Een wandelpad boven bergwater in het Mölltal",
    "lead": "De Groppensteinschlucht voert diep het rotsdal van de Mallnitzbach in. Bruggen en loopbruggen langs de rotswand kruisen stroomversnellingen en watervallen tot aan de Zechnerfall.",
    "support": "Verken op de Europe Explorer-kaart de ingang bij Raufen en het landschap rond Obervellach.",
    "cta": "Ontdek de Groppensteinschlucht",
    "storyTitle": "Tussen een middeleeuwse handelsroute en een bergbeek",
    "story": "De Groppensteinschlucht ligt bij Obervellach in het Mölltal, waar de Mallnitzbach een smalle kloof door het gesteente heeft uitgesleten. Een wandelroute van ongeveer 2,5 kilometer voert over bruggen en loopbruggen langs stroomversnellingen en watervallen. Vanaf Raufen klimt het pad circa 230 meter. Het passeert de Raufenfall en de Groppensteinfall en bereikt hogerop de indrukwekkende loopbrug bij de Zechnerfall. Reken op ongeveer anderhalf uur wandelen; stevige schoenen en een vaste tred zijn noodzakelijk. Bij de ingang herinnert de historische toltoren aan de middeleeuwse handelsroute over de Korntauern richting het Gasteinertal. De kloof ligt in het Tauernvenster, waar diepe gesteentelagen van de Alpen aan de oppervlakte komen. De terugweg loopt langs kasteel Groppenstein.",
    "factLabel": "Wist je dat?",
    "fact": "De rondwandeling is ongeveer 2,5 km lang, overbrugt circa 230 hoogtemeters en duurt anderhalf uur.",
    "imageAlt": "De Zechnerfall-waterval en een loopbrug langs de rotswand in de Groppensteinschlucht.",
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
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Groppensteinschlucht</span></nav>'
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
      alternateName: ['Groppenstein Gorge', 'Groppensteinschlucht Obervellach', 'Gorge de Groppenstein', 'Gola di Groppenstein'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 46.940140, longitude: 13.185761 },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://www.groppensteinschlucht.at/en/', 'https://www.groppensteinschlucht.at/en/information/', 'https://www.groppensteinschlucht.at/en/map/']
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Groppensteinschlucht</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + escapeHtml(PHOTO.author) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
