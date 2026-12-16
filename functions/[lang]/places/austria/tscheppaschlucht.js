import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/tscheppaschlucht'
const DESTINATION_ID = 'at-tscheppaschlucht'
const CENTER = { lat: '46.486400', lon: '14.272200', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Tscheppaschlucht_Loiblbach_gorge_12072008_51.jpg/3840px-Tscheppaschlucht_Loiblbach_gorge_12072008_51.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Tscheppaschlucht_Loiblbach_gorge_12072008_51.jpg',
  author: 'Johann Jaritz',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 3840,
  height: 2571
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Tscheppaschlucht – divoká soutěska a vodopád Tschaukofall | Europe Explorer",
    "description": "Objevte Tscheppaschlucht v Korutanech: soutěsku s divokým potokem, 26metrovým vodopádem Tschaukofall, lávkami a skalními stěnami.",
    "h1": "Tscheppaschlucht",
    "kicker": "Voda, která si v Karnských Alpách prorazila cestu skálou",
    "lead": "V údolí Loibltal se potok zařezává mezi strmé skalní stěny a vytváří jednu z nejpůsobivějších soutěsek Korutan. Cestu Tscheppaschlucht provázejí vodopády, lávky i úzké skalní průchody.",
    "support": "Prohlédněte si polohu soutěsky a okolní krajinu jižních Korutan na mapě Europe Exploreru.",
    "cta": "Prozkoumat Tscheppaschlucht na mapě",
    "storyTitle": "Soutěska, v níž je slyšet síla vody",
    "story": "Tscheppaschlucht leží v údolí Loibltal u Ferlachu, na severním okraji pohoří Karavanky. Potok Loiblbach zde po dlouhou dobu modeloval vápencové a dolomitické horniny a vytvořil úzké průchody, tůně i vodopády sevřené vysokými skalními stěnami. Návštěvnická trasa měří přibližně 4,4 kilometru a vede po zabezpečených stezkách, schodištích, žebřících a mostech. Jejím nejznámějším místem je Tschaukofall, kde voda padá z výšky 26 metrů. Cestu doplňuje také Teufelsbrücke a přírodní skalní brána, která připomíná, jak rozmanité tvary dokáže proudící voda vytvořit. Více než tři sta schodů a úzká místa vyžadují pevnou obuv a jistý krok. Samotný průchod zabere zhruba hodinu a půl až tři hodiny; celkový výlet je delší podle dopravy a zastávek.",
    "factLabel": "Věděli jste?",
    "fact": "Vodopád Tschaukofall měří 26 metrů; celá návštěvnická trasa soutěskou má přibližně 4,4 kilometru.",
    "imageAlt": "Úzká skalní soutěska Tscheppaschlucht s prudce tekoucí vodou potoka Loiblbach.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "title": "Tscheppaschlucht – wilde Klamm und Tschaukofall in Kärnten | Europe Explorer",
    "description": "Entdecken Sie die Tscheppaschlucht in Kärnten mit dem 26 Meter hohen Tschaukofall, Stegen, Brücken und engen Felsdurchgängen.",
    "h1": "Tscheppaschlucht",
    "kicker": "Wo Wasser seinen Weg durch den Fels der Karawanken bahnt",
    "lead": "Im Loibltal hat der Bach eine enge Schlucht zwischen steilen Felswänden geformt. Der Weg durch die Tscheppaschlucht führt vorbei an Wasserfällen, Stegen und schmalen Felspassagen.",
    "support": "Entdecken Sie die Lage der Klamm und die Landschaft Südkärntens auf der Europe-Explorer-Karte.",
    "cta": "Tscheppaschlucht auf der Karte entdecken",
    "storyTitle": "Eine Klamm, in der die Kraft des Wassers spürbar wird",
    "story": "Die Tscheppaschlucht liegt im Loibltal bei Ferlach am Nordrand der Karawanken. Über lange Zeit hat der Loiblbach das Kalk- und Dolomitgestein geformt und enge Durchbrüche, Becken und Wasserfälle zwischen hohen Felswänden geschaffen. Der Besucherweg ist rund 4,4 Kilometer lang und führt über gesicherte Steige, Treppen, Leitern und Brücken. Sein bekanntester Höhepunkt ist der Tschaukofall, an dem das Wasser 26 Meter in die Tiefe stürzt. Auch die Teufelsbrücke und ein natürliches Felsentor gehören zu den eindrucksvollen Abschnitten. Mehr als dreihundert Stufen und stellenweise schmale Passagen verlangen festes Schuhwerk und Trittsicherheit. Für die reine Gehzeit sollte man etwa eineinhalb bis drei Stunden einplanen; Anreise und Pausen kommen hinzu.",
    "factLabel": "Schon gewusst?",
    "fact": "Der Tschaukofall ist 26 Meter hoch; der Besucherweg durch die Schlucht misst rund 4,4 Kilometer.",
    "imageAlt": "Die enge Tscheppaschlucht mit dem tosenden Wasser des Loiblbachs zwischen steilen Felswänden.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "title": "Tscheppaschlucht – a dramatic gorge and the Tschaukofall | Europe Explorer",
    "description": "Explore Tscheppaschlucht in Carinthia, a rugged gorge with the 26-metre Tschaukofall, footbridges, ladders and steep rock walls.",
    "h1": "Tscheppaschlucht",
    "kicker": "Where water cuts a passage through the Karawanken rock",
    "lead": "In the Loibl Valley, a mountain stream runs through a narrow cleft between steep rock walls. The Tscheppaschlucht trail follows waterfalls, footbridges and dramatic passages through the gorge.",
    "support": "Explore the gorge’s location and the surrounding landscape of southern Carinthia on the Europe Explorer map.",
    "cta": "Explore Tscheppaschlucht on the map",
    "storyTitle": "A gorge shaped by the force of moving water",
    "story": "Tscheppaschlucht lies in the Loibl Valley near Ferlach, along the northern edge of the Karawanken range. Over long periods, the Loiblbach stream has cut into limestone and dolomite, shaping narrow passages, pools and waterfalls enclosed by high rock walls. The visitor route is about 4.4 kilometres long and follows secured paths, stairways, ladders and bridges. Its best-known feature is the Tschaukofall, where water plunges 26 metres. The route also passes the Teufelsbrücke, or Devil’s Bridge, and a natural rock gateway carved by erosion. More than three hundred steps and some narrow sections make sturdy footwear and sure footing essential. Allow roughly one and a half to three hours for walking time, with additional time for travel and stops.",
    "factLabel": "Did you know?",
    "fact": "The Tschaukofall drops 26 metres, and the marked gorge route is approximately 4.4 kilometres long.",
    "imageAlt": "The narrow Tscheppaschlucht gorge with the fast-flowing Loiblbach stream between steep rock walls.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "title": "Tscheppaschlucht – garganta alpina y cascada Tschaukofall | Europe Explorer",
    "description": "Descubre Tscheppaschlucht, en Carintia: una garganta rocosa con la cascada Tschaukofall de 26 metros, pasarelas y escaleras.",
    "h1": "Tscheppaschlucht",
    "kicker": "El agua abre camino entre las rocas de los Karawanken",
    "lead": "En el valle de Loibl, un torrente atraviesa un estrecho desfiladero entre paredes escarpadas. El recorrido de Tscheppaschlucht pasa junto a cascadas, pasarelas y sorprendentes pasos excavados en la roca.",
    "support": "Explora en el mapa de Europe Explorer la ubicación de la garganta y el paisaje del sur de Carintia.",
    "cta": "Explorar Tscheppaschlucht en el mapa",
    "storyTitle": "Una garganta esculpida por la fuerza del agua",
    "story": "Tscheppaschlucht se encuentra en el valle de Loibl, cerca de Ferlach, en el extremo norte de los Karawanken. Durante largos periodos, el arroyo Loiblbach ha erosionado las rocas calizas y dolomíticas, formando pasos estrechos, pozas y cascadas entre paredes muy elevadas. El itinerario para visitantes tiene unos 4,4 kilómetros y discurre por senderos asegurados, escaleras, peldaños, pasarelas y puentes. Su punto más conocido es la cascada Tschaukofall, donde el agua cae desde 26 metros de altura. Más de trescientas escaleras y algunos tramos estrechos requieren calzado resistente y buen equilibrio. Conviene reservar entre una hora y media y tres horas para caminar, sin contar el desplazamiento ni las pausas.",
    "factLabel": "¿Sabías que…?",
    "fact": "La cascada Tschaukofall tiene 26 metros de altura y la ruta señalizada por la garganta mide unos 4,4 kilómetros.",
    "imageAlt": "El estrecho desfiladero de Tscheppaschlucht con las aguas del arroyo Loiblbach entre paredes rocosas.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Tscheppaschlucht – gorge sauvage et cascade du Tschaukofall | Europe Explorer",
    "description": "Découvrez la Tscheppaschlucht en Carinthie, une gorge spectaculaire avec la cascade de 26 mètres du Tschaukofall et ses passerelles.",
    "h1": "Tscheppaschlucht",
    "kicker": "L’eau a creusé son passage dans les rochers des Karawanken",
    "lead": "Dans la vallée de Loibl, un torrent traverse une gorge étroite entre de hautes parois rocheuses. Le sentier de la Tscheppaschlucht longe cascades, passerelles et passages encaissés.",
    "support": "Repérez la gorge et explorez les paysages du sud de la Carinthie sur la carte Europe Explorer.",
    "cta": "Explorer la Tscheppaschlucht sur la carte",
    "storyTitle": "Une gorge façonnée par la puissance de l’eau",
    "story": "La Tscheppaschlucht se trouve dans la vallée de Loibl, près de Ferlach, au nord du massif des Karawanken. Au fil du temps, le ruisseau Loiblbach a entaillé les roches calcaires et dolomitiques, créant des passages étroits, des vasques et des cascades entre de hautes parois. Le parcours aménagé mesure environ 4,4 kilomètres et emprunte des sentiers sécurisés, des escaliers, des échelles et des passerelles. Son site le plus connu est le Tschaukofall, où l’eau chute de 26 mètres. Le chemin passe aussi par le Teufelsbrücke, le pont du Diable, et par une arche rocheuse naturelle sculptée par l’érosion. Plus de trois cents marches et certains passages resserrés demandent de bonnes chaussures et un pas assuré.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La cascade du Tschaukofall mesure 26 mètres et le parcours balisé de la gorge environ 4,4 kilomètres.",
    "imageAlt": "La gorge étroite de la Tscheppaschlucht et les eaux vives du Loiblbach entre de hautes parois rocheuses.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "title": "Tscheppaschlucht – gola alpina e cascata Tschaukofall | Europe Explorer",
    "description": "Scopri la Tscheppaschlucht in Carinzia: una gola rocciosa con la cascata Tschaukofall alta 26 metri, passerelle e scalinate.",
    "h1": "Tscheppaschlucht",
    "kicker": "L’acqua si apre un varco nella roccia dei Karawanken",
    "lead": "Nella valle del Loibl, un torrente scorre in una gola stretta tra pareti rocciose scoscese. Il percorso della Tscheppaschlucht attraversa cascate, passerelle e suggestivi passaggi nella roccia.",
    "support": "Esplora sulla mappa di Europe Explorer la posizione della gola e il paesaggio della Carinzia meridionale.",
    "cta": "Esplora la Tscheppaschlucht sulla mappa",
    "storyTitle": "Una gola scolpita dalla forza dell’acqua",
    "story": "La Tscheppaschlucht si trova nella valle del Loibl, vicino a Ferlach, sul margine settentrionale dei Karawanken. Nel corso del tempo il torrente Loiblbach ha inciso le rocce calcaree e dolomitiche, creando passaggi stretti, pozze e cascate racchiuse da alte pareti. Il percorso per i visitatori è lungo circa 4,4 chilometri e segue sentieri protetti, scale, gradini, passerelle e ponti. Il punto più noto è la cascata Tschaukofall, dove l’acqua precipita per 26 metri. L’itinerario passa anche sul Teufelsbrücke, il Ponte del Diavolo, e accanto a un arco naturale modellato dall’erosione. Oltre trecento gradini e alcuni tratti stretti richiedono scarpe robuste e passo sicuro. Per la sola camminata occorrono circa un’ora e mezza o tre ore, a cui aggiungere il viaggio e le soste.",
    "factLabel": "Lo sapevi?",
    "fact": "La cascata Tschaukofall è alta 26 metri e il percorso segnalato nella gola misura circa 4,4 chilometri.",
    "imageAlt": "La stretta gola della Tscheppaschlucht con le acque impetuose del torrente Loiblbach tra alte pareti rocciose.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Tscheppaschlucht – ruige kloof en de Tschaukofall-waterval | Europe Explorer",
    "description": "Ontdek de Tscheppaschlucht in Karinthië: een rotsachtige kloof met de 26 meter hoge Tschaukofall, loopbruggen en trappen.",
    "h1": "Tscheppaschlucht",
    "kicker": "Waar water zich een weg baant door het gesteente van de Karawanken",
    "lead": "In het Loibltal stroomt een bergbeek door een nauwe kloof tussen steile rotswanden. De route door de Tscheppaschlucht voert langs watervallen, loopbruggen en smalle doorgangen.",
    "support": "Bekijk de ligging van de kloof en het landschap van Zuid-Karinthië op de kaart van Europe Explorer.",
    "cta": "Ontdek de Tscheppaschlucht op de kaart",
    "storyTitle": "Een kloof gevormd door de kracht van stromend water",
    "story": "De Tscheppaschlucht ligt in het Loibltal bij Ferlach, aan de noordrand van het Karawankengebergte. De Loiblbach heeft gedurende lange tijd in kalksteen en dolomiet gesneden en zo nauwe doorgangen, waterkommen en watervallen tussen hoge rotswanden gevormd. De bezoekersroute is ongeveer 4,4 kilometer lang en loopt over beveiligde paden, trappen, ladders, loopbruggen en bruggen. Het bekendste punt is de Tschaukofall, waar het water 26 meter naar beneden stort. Ook de Teufelsbrücke en een natuurlijke rotspoort behoren tot de markante plekken onderweg. Meer dan driehonderd treden en enkele smalle passages vragen om stevige schoenen en een zekere tred. Reken voor de wandeling op ongeveer anderhalf tot drie uur; reistijd en pauzes komen daar nog bij.",
    "factLabel": "Wist je dat?",
    "fact": "De Tschaukofall is 26 meter hoog en de gemarkeerde route door de kloof is ongeveer 4,4 kilometer lang.",
    "imageAlt": "De nauwe Tscheppaschlucht met het snelstromende water van de Loiblbach tussen steile rotswanden.",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].h1) + '</span></nav>'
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
      '@type': 'Place',
      name: 'Tscheppaschlucht',
      alternateName: ['Čepa', 'Tscheppaschlucht gorge', 'Gola della Tscheppa', 'Gorges de la Tscheppa'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.4864, longitude: 14.2722 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.tscheppaschlucht-ferlach.at/',
        'https://www.tscheppaschlucht-ferlach.at/ueber-uns/highlights/',
        'https://www.tscheppaschlucht-ferlach.at/anfahrt/',
        'https://www.tscheppaschlucht-ferlach.at/preise/',
        'https://www.tscheppaschlucht-ferlach.at/bildrechte/',
        PHOTO.filePage
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.h1, item: canonical }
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
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
