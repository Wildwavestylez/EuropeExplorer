import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/snezka'
const DESTINATION_ID = 'cz-snezka'
const CENTER = { lat: '50.7359658', lon: '15.7396608', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Sn%C4%9B%C5%BEka_%28%C5%9Anie%C5%BCka%2C_Schneekoppe%29%2C_Krkono%C5%A1e_mountains.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Sn%C4%9B%C5%BEka_(%C5%9Anie%C5%BCka,_Schneekoppe),_Krkono%C5%A1e_mountains.jpg',
  author: 'Pudelek',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const PARENT = {
  cs: 'Krkonoše', de: 'Riesengebirge', en: 'Krkonoše Mountains',
  es: 'Montes Krkonoše', fr: 'Monts des Krkonoše',
  it: 'Monti Krkonoše', nl: 'Reuzengebergte'
}
const LANGS = {
  "cs": {
    "name": "Sněžka",
    "locale": "cs_CZ",
    "title": "Sněžka – nejvyšší hora Česka a královna Krkonoš | Europe Explorer",
    "description": "Objevte Sněžku, nejvyšší horu Česka s ledovcovým vrcholem, kaplí sv. Vavřince a dalekými výhledy na českou i polskou stranu Krkonoš.",
    "kicker": "Nejvyšší český vrchol na hranici dvou zemí",
    "lead": "Sněžka se zvedá nad Krkonošemi jako výrazná ledovcem modelovaná pyramida. Na vrcholu se potkává horská příroda, historie poutního místa i výhledy přes hranici do Polska.",
    "support": "Na mapě Europe Exploreru najdete vrchol Sněžky i okolní horská místa a výchozí body tras.",
    "cta": "Prozkoumat Sněžku na mapě",
    "storyTitle": "Vrchol, kde se potkává česká a polská krajina",
    "factLabel": "Věděli jste?",
    "fact": "Sněžka měří 1 603 metrů a její nejvyšší bod leží těsně za státní hranicí na polské straně.",
    "imageAlt": "Vrchol Sněžky s horským hřebenem a otevřenou tundrovou krajinou",
    "back": "Zpět na Krkonoše",
    "story": "Sněžka dosahuje 1 603 metrů a leží na česko-polské hranici. Její ostrý vrchol vytvarovaný ledovci vystupuje nad okolní hřebeny a nabízí daleké výhledy do české kotliny i na polskou stranu hor. První známý písemný záznam o výstupu pochází z roku 1456, kdy sem podle tradice vystoupil benátský kupec hledající drahé kamení. Dnes vedou na vrchol turistické cesty z několika směrů a z Pece pod Sněžkou také kabinková lanovka přes Růžovou horu. Siluetu vrcholu dotváří kaple svatého Vavřince, založená v 17. století slezským šlechticem Kryštofem Leopoldem Schaffgotschem, a meteorologická stanice. Každý srpen se u kaple koná tradiční pouť českých a polských poutníků. Počasí se tu mění rychle a vítr, mlha i nízké teploty mohou překvapit také v létě. Sněžka je součástí citlivé arkto-alpínské tundry, proto zůstávejte na značených cestách a chraňte zdejší horskou přírodu."
  },
  "de": {
    "name": "Schneekoppe",
    "locale": "de_DE",
    "title": "Schneekoppe – höchster Berg Tschechiens | Europe Explorer",
    "description": "Entdecken Sie die Schneekoppe mit ihrem eiszeitlich geformten Gipfel, der Laurentiuskapelle und weiten Ausblicken über das Riesengebirge.",
    "kicker": "Der höchste Gipfel Tschechiens an zwei Ländern",
    "lead": "Die Schneekoppe erhebt sich als markante, von Gletschern geformte Pyramide über dem Riesengebirge. Oben treffen empfindliche Hochgebirgsnatur, Wallfahrtstradition und weite Ausblicke aufeinander.",
    "support": "Die Europe-Explorer-Karte zeigt den Gipfel und die umliegenden Bergorte und Wanderzugänge.",
    "cta": "Schneekoppe auf der Karte entdecken",
    "storyTitle": "Ein Gipfel zwischen Böhmen und Schlesien",
    "factLabel": "Schon gewusst?",
    "fact": "Der höchste Punkt der Schneekoppe liegt knapp auf polnischem Gebiet, unmittelbar neben der Staatsgrenze.",
    "imageAlt": "Der Gipfel der Schneekoppe über einem offenen Hochgebirgskamm",
    "back": "Zurück zum Riesengebirge",
    "story": "Die Schneekoppe ist 1.603 Meter hoch und liegt an der tschechisch-polnischen Grenze. Ihr von Gletschern geformter Gipfel hebt sich deutlich von den umliegenden Kämmen ab und eröffnet weite Blicke nach Böhmen und Polen. Der erste bekannte schriftliche Bericht über eine Besteigung stammt aus dem Jahr 1456: Ein venezianischer Kaufmann soll damals auf der Suche nach Edelsteinen hinaufgestiegen sein. Heute führen Wanderwege aus mehreren Richtungen zum Gipfel; von Pec pod Sněžkou fährt zudem eine Kabinenbahn über den Rosenberg. Oben stehen die im 17. Jahrhundert gegründete Laurentiuskapelle und eine markante Wetterstation. Jeden August bringt eine traditionelle Wallfahrt tschechische und polnische Pilger zusammen. Wind, Nebel und niedrige Temperaturen sind selbst im Sommer möglich. Die Schneekoppe gehört zur empfindlichen arktisch-alpinen Tundra des Riesengebirges. Bleiben Sie auf den markierten Wegen und schützen Sie diese besondere Bergnatur."
  },
  "en": {
    "name": "Sněžka",
    "locale": "en_GB",
    "title": "Sněžka – Czechia’s highest mountain | Europe Explorer",
    "description": "Discover Sněžka, Czechia’s highest mountain, with its glacial summit, St Lawrence Chapel and sweeping views across the Krkonoše.",
    "kicker": "Czechia’s highest summit on an international border",
    "lead": "Sněžka rises above the Krkonoše as a striking, glacier-shaped peak. Its summit brings together fragile alpine nature, a centuries-old pilgrimage tradition and far-reaching views into Poland.",
    "support": "Explore the summit, mountain landmarks and nearby trail starting points on the Europe Explorer map.",
    "cta": "Explore Sněžka on the map",
    "storyTitle": "A summit shared by two mountain landscapes",
    "factLabel": "Did you know?",
    "fact": "The mountain’s highest point is just across the state border in Poland, only metres from the Czech side.",
    "imageAlt": "The summit of Sněžka rising above an open mountain ridge",
    "back": "Back to the Krkonoše",
    "story": "At 1,603 metres, Sněžka stands on the Czech–Polish border. Its sharply shaped summit, sculpted by glaciers, rises above the surrounding ridges and offers wide views across both countries. The earliest known written account of an ascent dates to 1456, when a Venetian merchant is said to have climbed the mountain in search of precious stones. Today, hiking trails approach from several directions, and a cable car runs from Pec pod Sněžkou via Růžová hora. Near the summit stand the 17th-century Chapel of St Lawrence and a distinctive weather station. Each August, a traditional pilgrimage brings Czech and Polish visitors together. Conditions change quickly: strong winds, mist and low temperatures are possible even in summer. Sněžka is part of the fragile arctic-alpine tundra of the Krkonoše, so visitors should remain on marked paths and protect this rare high-mountain environment."
  },
  "es": {
    "name": "Monte Sněžka",
    "locale": "es_ES",
    "title": "Monte Sněžka – la montaña más alta de Chequia | Europe Explorer",
    "description": "Descubre el monte Sněžka, el más alto de Chequia, con su cima glaciar, la capilla de San Lorenzo y vistas sobre Krkonoše.",
    "kicker": "La cumbre más alta de Chequia entre dos países",
    "lead": "Sněžka se eleva sobre Krkonoše como una pirámide rocosa modelada por los glaciares. En la cima se unen la naturaleza alpina, una antigua tradición de peregrinación y vistas hacia Polonia.",
    "support": "Explora en el mapa de Europe Explorer la cumbre y los puntos de partida de las rutas cercanas.",
    "cta": "Explorar Sněžka en el mapa",
    "storyTitle": "Una cumbre entre dos paisajes de montaña",
    "factLabel": "¿Sabías que…?",
    "fact": "El punto más alto de la montaña está unos metros al otro lado de la frontera, en territorio polaco.",
    "imageAlt": "La cima del monte Sněžka sobre una cresta de montaña abierta",
    "back": "Volver a los montes Krkonoše",
    "story": "Con 1.603 metros, Sněžka se alza en la frontera entre Chequia y Polonia. Su cima afilada, modelada por los glaciares, sobresale sobre las crestas vecinas y ofrece amplias vistas hacia ambos países. El primer testimonio escrito conocido de una ascensión data de 1456, cuando un mercader veneciano habría subido en busca de piedras preciosas. Hoy se puede llegar a pie por senderos de distintas vertientes o tomar el teleférico desde Pec pod Sněžkou, con parada en Růžová hora. Cerca de la cumbre se encuentran la capilla de San Lorenzo, fundada en el siglo XVII, y la estación meteorológica. Cada agosto se celebra una peregrinación tradicional que reúne a visitantes checos y polacos. El tiempo cambia con rapidez: incluso en verano puede haber viento fuerte, niebla y frío. Sněžka pertenece a la frágil tundra ártico-alpina de Krkonoše; permanece en los senderos señalizados para protegerla."
  },
  "fr": {
    "name": "Mont Sněžka",
    "locale": "fr_FR",
    "title": "Mont Sněžka – le plus haut sommet de Tchéquie | Europe Explorer",
    "description": "Découvrez le mont Sněžka, point culminant de Tchéquie, sa chapelle Saint-Laurent et ses panoramas sur les monts des Krkonoše.",
    "kicker": "Le plus haut sommet tchèque à la frontière de deux pays",
    "lead": "Le Sněžka domine les Krkonoše avec sa silhouette pyramidale sculptée par les glaciers. Son sommet associe nature d’altitude fragile, tradition de pèlerinage et vues lointaines vers la Pologne.",
    "support": "La carte Europe Explorer situe le sommet, les lieux de montagne et les départs de sentiers alentour.",
    "cta": "Explorer le Sněžka sur la carte",
    "storyTitle": "Un sommet entre deux versants",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le point culminant se trouve de quelques mètres en territoire polonais, juste au-delà de la frontière.",
    "imageAlt": "Le sommet du Sněžka au-dessus d’une crête de haute montagne",
    "back": "Retour aux monts des Krkonoše",
    "story": "Avec ses 1 603 mètres, la Sněžka se dresse sur la frontière entre la Tchéquie et la Pologne. Son sommet anguleux, sculpté par les glaciers, domine les crêtes voisines et offre de vastes panoramas sur les deux pays. Le premier témoignage écrit connu d’une ascension remonte à 1456 : un marchand vénitien serait monté à la recherche de pierres précieuses. Aujourd’hui, plusieurs sentiers permettent d’atteindre la cime et un téléphérique relie Pec pod Sněžkou à Růžová hora puis au sommet. Près du point culminant se trouvent la chapelle Saint-Laurent, fondée au XVIIe siècle, et la station météorologique. Chaque mois d’août, un pèlerinage traditionnel rassemble des visiteurs tchèques et polonais. Le temps change vite : vent, brouillard et froid peuvent surprendre même en été. La Sněžka appartient à la fragile toundra arctique-alpine des Krkonoše ; restez sur les sentiers balisés pour la préserver."
  },
  "it": {
    "name": "Monte Sněžka",
    "locale": "it_IT",
    "title": "Monte Sněžka – la vetta più alta della Cechia | Europe Explorer",
    "description": "Scopri il monte Sněžka, la vetta più alta della Cechia, con la cappella di San Lorenzo e i panorami sui monti Krkonoše.",
    "kicker": "La vetta più alta della Cechia tra due paesi",
    "lead": "La Sněžka domina i Krkonoše con la sua forma piramidale modellata dai ghiacciai. In cima si incontrano natura d’alta quota, tradizioni di pellegrinaggio e ampie vedute verso la Polonia.",
    "support": "La mappa Europe Explorer mostra la vetta, i luoghi di montagna e gli accessi ai sentieri vicini.",
    "cta": "Esplora la Sněžka sulla mappa",
    "storyTitle": "Una vetta tra due paesaggi montani",
    "factLabel": "Lo sapevi?",
    "fact": "Il punto più alto della montagna si trova di pochi metri oltre il confine, sul territorio polacco.",
    "imageAlt": "La cima del monte Sněžka sopra una cresta montana aperta",
    "back": "Torna ai monti Krkonoše",
    "story": "Con i suoi 1.603 metri, la Sněžka si trova sul confine tra Cechia e Polonia. La cima aguzza, modellata dai ghiacciai, emerge sopra le creste circostanti e offre ampie vedute sui due paesi. La prima testimonianza scritta conosciuta di un’ascensione risale al 1456, quando un mercante veneziano sarebbe salito alla ricerca di pietre preziose. Oggi diversi sentieri conducono alla vetta e una cabinovia collega Pec pod Sněžkou a Růžová hora. In cima sorgono la cappella di San Lorenzo, fondata nel XVII secolo, e una caratteristica stazione meteorologica. Ogni agosto un pellegrinaggio tradizionale riunisce visitatori cechi e polacchi. Il tempo cambia rapidamente: vento, nebbia e freddo sono possibili persino in estate. La Sněžka fa parte della fragile tundra artico-alpina dei Krkonoše; per tutelarla è importante restare sui sentieri segnalati."
  },
  "nl": {
    "name": "Sněžka",
    "locale": "nl_NL",
    "title": "Sněžka – de hoogste berg van Tsjechië | Europe Explorer",
    "description": "Ontdek de Sněžka, de hoogste berg van Tsjechië, met zijn gletsjertop, Sint-Laurenskapel en weidse uitzichten over het Reuzengebergte.",
    "kicker": "De hoogste Tsjechische top op de grens van twee landen",
    "lead": "De Sněžka torent als een markante, door gletsjers gevormde berg boven het Reuzengebergte uit. Op de top komen kwetsbare hooggebergtenatuur, eeuwenoude bedevaarttradities en uitzichten tot in Polen samen.",
    "support": "Op de kaart van Europe Explorer vind je de top, bergbezienswaardigheden en startpunten van wandelroutes.",
    "cta": "Ontdek de Sněžka op de kaart",
    "storyTitle": "Een top tussen twee berglandschappen",
    "factLabel": "Wist je dat?",
    "fact": "Het hoogste punt van de berg ligt net over de grens op Pools grondgebied, slechts enkele meters van Tsjechië.",
    "imageAlt": "De top van de Sněžka boven een open bergkam",
    "back": "Terug naar het Reuzengebergte",
    "story": "Met 1.603 meter ligt de Sněžka op de grens van Tsjechië en Polen. De door gletsjers gevormde, spitse top steekt boven de bergkammen uit en biedt weidse uitzichten over beide landen. Het oudste bekende schriftelijke verslag van een beklimming dateert uit 1456: een Venetiaanse koopman zou toen naar boven zijn gegaan op zoek naar edelstenen. Tegenwoordig leiden wandelroutes vanuit verschillende richtingen naar de top en rijdt er een kabelbaan vanuit Pec pod Sněžkou via Růžová hora. Boven staan de in de zeventiende eeuw gestichte Sint-Laurenskapel en een opvallend meteorologisch station. Elk jaar in augustus brengt een traditionele bedevaart Tsjechische en Poolse bezoekers samen. Het weer slaat snel om: wind, mist en kou komen zelfs in de zomer voor. De Sněžka maakt deel uit van de kwetsbare arctisch-alpiene toendra van het Reuzengebergte. Blijf op de gemarkeerde paden."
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
    '<a href="/' + lang + '/places/czechia/krkonose">' + escapeHtml(PARENT[lang]) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Landform',
      name: 'Sněžka',
      alternateName: ['Schneekoppe', 'Śnieżka', 'Mount Snezka'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.7359658, longitude: 15.7396608 },
      containedInPlace: { '@type': 'Mountain', name: 'Krkonoše Mountains' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: PARENT[lang], item: SITE + '/' + lang + '/places/czechia/krkonose' },
        { '@type': 'ListItem', position: 3, name: t.name, item: canonical }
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
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1000" height="562" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/krkonose">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
