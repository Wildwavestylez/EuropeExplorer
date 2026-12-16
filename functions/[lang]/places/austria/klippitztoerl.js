import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/klippitztoerl'
const DESTINATION_ID = 'at-klippitztoerl'
// Klippitztörl is published as a standalone mountain-pass destination, not a city hub.
const CENTER = { lat: '46.936697', lon: '14.674144', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Klippitzt%C3%B6rl_Passh%C3%B6he_1642_m_Seeh%C3%B6he_Bad_St.Leonhard%2C_Bezirk_Wolfsberg%2C_K%C3%A4rnten.jpg/1280px-Klippitzt%C3%B6rl_Passh%C3%B6he_1642_m_Seeh%C3%B6he_Bad_St.Leonhard%2C_Bezirk_Wolfsberg%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Klippitzt%C3%B6rl_Passh%C3%B6he_1642_m_Seeh%C3%B6he_Bad_St.Leonhard,_Bezirk_Wolfsberg,_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 1280,
  height: 763
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Klippitztörl – horský průsmyk v pohoří Saualpe | Europe Explorer",
    "description": "Poznejte Klippitztörl, průsmyk ve výšce přibližně 1 642 m mezi údolími Lavant a Görtschitz, s výhledy na Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Horský průsmyk, kde se potkávají dvě alpská údolí",
    "lead": "V pohoří Saualpe překonává silnice L91 otevřený horský hřbet Klippitztörl. Ve výšce kolem 1 642 metrů se tu setkává krajina údolí Lavantu a Görtschitz a nad průsmykem vystupuje vrchol Hohenwart.",
    "support": "Na mapě Europe Exploreru prozkoumáte horský průsmyk, okolní vrcholy i krajinu nad horním Lavanttalem.",
    "cta": "Prozkoumat Klippitztörl na mapě",
    "storyTitle": "Průsmyk mezi Lavanttalem a Görtschitztalem",
    "factLabel": "Věděli jste?",
    "fact": "Nedaleký Hohenwart dosahuje výšky 1 818 metrů a patří k výrazným vrcholům zdejší horské krajiny.",
    "imageAlt": "Silniční průsmyk Klippitztörl se směrovou tabulí označující nadmořskou výšku 1 642 metrů.",
    "back": "Zpět na Europe Explorer",
    "story": "Klippitztörl není jen jméno horského střediska, ale také skutečný průsmyk v pohoří Saualpe, který ve výšce přibližně 1 642 metrů spojuje údolí Lavantu s údolím Görtschitz. Silnice L91 překonává otevřený horský hřbet a mění se s roční dobou: v létě láká k pěším výletům po alpských loukách a k výhledům na okolní vrcholy, v zimě se krajina proměňuje v prostor pro lyžování a túry na sněžnicích. Nad průsmykem vystupuje Hohenwart do výšky 1 818 metrů a připomíná, že zdejší horský svět nekončí u silničního sedla. Klippitztörl je zároveň malou horskou osadou na území Wolfsbergu. Jeho kouzlo spočívá v propojení průjezdu přes pohoří, klidné alpské přírody a celoročního pobytu na horách, daleko od ruchu velkých středisek."
  },
  "de": {
    "locale": "de_AT",
    "title": "Klippitztörl – Alpenpass in der Saualpe | Europe Explorer",
    "description": "Entdecken Sie das Klippitztörl auf rund 1.642 Metern zwischen Lavanttal und Görtschitztal sowie den nahen Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Ein Alpenpass zwischen zwei Tälern",
    "lead": "Auf der Saualpe überquert die L91 den offenen Gebirgskamm am Klippitztörl. Auf rund 1.642 Metern treffen die Landschaften des Lavanttals und des Görtschitztals aufeinander; darüber erhebt sich der Hohenwart.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Pass, die umliegenden Gipfel und die Berglandschaft über dem oberen Lavanttal.",
    "cta": "Klippitztörl auf der Karte entdecken",
    "storyTitle": "Ein Pass zwischen Lavanttal und Görtschitztal",
    "factLabel": "Schon gewusst?",
    "fact": "Der nahe Hohenwart erreicht 1.818 Meter und zählt zu den markanten Gipfeln der Berglandschaft.",
    "imageAlt": "Die Passstraße am Klippitztörl mit dem Wegweiser zur Passhöhe auf 1.642 Metern.",
    "back": "Zurück zu Europe Explorer",
    "story": "Das Klippitztörl ist nicht nur der Name eines Berggebiets, sondern auch ein echter Pass in der Saualpe. Auf rund 1.642 Metern verbindet er das Lavanttal mit dem Görtschitztal. Die Landesstraße L91 überquert den offenen Gebirgskamm und zeigt je nach Jahreszeit ein anderes Gesicht: Im Sommer laden Almwiesen, Wanderwege und weite Ausblicke zu Touren ein; im Winter wird die Landschaft zum Ziel für Skifahrer und Schneeschuhwanderer. Über der Passhöhe erhebt sich der Hohenwart auf 1.818 Meter und macht deutlich, dass die Bergwelt hier weit über den Straßenübergang hinausreicht. Zugleich bezeichnet Klippitztörl eine kleine Ortschaft im Gebiet der Stadtgemeinde Wolfsberg. Seinen Charakter erhält der Ort aus dem Zusammenspiel von Alpenpass, Bergnatur und Erholung zu allen Jahreszeiten."
  },
  "en": {
    "locale": "en_AT",
    "title": "Klippitztörl – an Alpine pass in the Saualpe | Europe Explorer",
    "description": "Explore Klippitztörl, a mountain pass at about 1,642 metres between the Lavant and Görtschitz valleys, near Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "An Alpine crossing between two valleys",
    "lead": "Across the Saualpe, the L91 road climbs over the open ridge at Klippitztörl. At about 1,642 metres, the landscapes of the Lavant and Görtschitz valleys meet, with Hohenwart rising above the pass.",
    "support": "Explore the mountain pass, nearby summits and uplands above the upper Lavant Valley on the Europe Explorer map.",
    "cta": "Explore Klippitztörl on the map",
    "storyTitle": "A pass between the Lavant and Görtschitz valleys",
    "factLabel": "Did you know?",
    "fact": "Nearby Hohenwart reaches 1,818 metres and is one of the distinctive summits in this mountain landscape.",
    "imageAlt": "The Klippitztörl mountain road and its pass sign showing an elevation of 1,642 metres.",
    "back": "Back to Europe Explorer",
    "story": "Klippitztörl is more than the name of a mountain resort: it is a high pass across the Saualpe, linking the Lavant Valley with the Görtschitz Valley at about 1,642 metres. The L91 road crosses an open mountain ridge whose character changes with the seasons. In summer, alpine pastures, walking paths and broad views invite visitors to explore on foot; in winter, the slopes become a setting for skiing and snowshoe tours. Above the pass, Hohenwart rises to 1,818 metres, showing that the mountain landscape extends well beyond the road crossing itself. Klippitztörl is also a small settlement within the municipality of Wolfsberg. Its appeal lies in this meeting of a genuine Alpine pass, quiet upland nature and year-round mountain recreation."
  },
  "es": {
    "locale": "es_AT",
    "title": "Klippitztörl – puerto alpino en la Saualpe | Europe Explorer",
    "description": "Descubre Klippitztörl, un puerto de montaña a unos 1.642 metros entre los valles del Lavant y del Görtschitz, junto al Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Un paso alpino entre dos valles",
    "lead": "En la sierra de Saualpe, la carretera L91 cruza la cresta abierta de Klippitztörl. A unos 1.642 metros se encuentran los paisajes de los valles del Lavant y del Görtschitz, bajo la cima del Hohenwart.",
    "support": "Explora en el mapa de Europe Explorer el puerto, las cumbres cercanas y las montañas del alto valle del Lavant.",
    "cta": "Explorar Klippitztörl en el mapa",
    "storyTitle": "Un puerto entre los valles del Lavant y del Görtschitz",
    "factLabel": "¿Sabías que…?",
    "fact": "El cercano Hohenwart alcanza los 1.818 metros y destaca entre las cumbres de este paisaje alpino.",
    "imageAlt": "La carretera del puerto de Klippitztörl y su señal, que indica una altitud de 1.642 metros.",
    "back": "Volver a Europe Explorer",
    "story": "Klippitztörl no es solo el nombre de una estación de montaña: también es un puerto de la sierra de Saualpe que, a unos 1.642 metros, comunica el valle del Lavant con el del Görtschitz. La carretera L91 cruza una cresta abierta cuyo paisaje cambia con las estaciones. En verano, los pastos alpinos, los senderos y las amplias vistas invitan a recorrer la montaña a pie; en invierno, las laderas ofrecen espacio para el esquí y las rutas con raquetas de nieve. Por encima del puerto se alza el Hohenwart, de 1.818 metros, que recuerda que el paisaje montañoso va mucho más allá del paso de carretera. Klippitztörl también es un pequeño núcleo habitado del municipio de Wolfsberg. Su atractivo combina un puerto alpino, naturaleza serena y actividades de montaña durante todo el año."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Klippitztörl – un col alpin dans la Saualpe | Europe Explorer",
    "description": "Découvrez le col du Klippitztörl, à environ 1 642 mètres, entre les vallées de la Lavant et de la Görtschitz, près du Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Un passage alpin entre deux vallées",
    "lead": "Dans la Saualpe, la route L91 franchit la crête ouverte du Klippitztörl. À environ 1 642 mètres, les paysages des vallées de la Lavant et de la Görtschitz se rejoignent, sous le sommet du Hohenwart.",
    "support": "Explorez sur la carte Europe Explorer le col, les sommets voisins et les hauteurs de la haute vallée de la Lavant.",
    "cta": "Explorer le Klippitztörl sur la carte",
    "storyTitle": "Un col entre les vallées de la Lavant et de la Görtschitz",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Hohenwart tout proche atteint 1 818 mètres et compte parmi les sommets marquants du secteur.",
    "imageAlt": "La route du col du Klippitztörl et son panneau indiquant une altitude de 1 642 mètres.",
    "back": "Retour à Europe Explorer",
    "story": "Le Klippitztörl n’est pas seulement le nom d’une station de montagne : c’est aussi un col de la Saualpe, qui relie la vallée de la Lavant à celle de la Görtschitz, à environ 1 642 mètres d’altitude. La route L91 franchit une crête ouverte dont le paysage change au fil des saisons. En été, les alpages, les sentiers et les vastes panoramas invitent à parcourir la montagne à pied ; en hiver, les pentes accueillent le ski et les randonnées en raquettes. Au-dessus du col, le Hohenwart atteint 1 818 mètres et rappelle que l’univers montagnard dépasse le simple passage routier. Klippitztörl désigne également un petit hameau rattaché à la commune de Wolfsberg. Le lieu séduit par cette rencontre entre un col alpin, une nature paisible et les activités de montagne en toute saison."
  },
  "it": {
    "locale": "it_AT",
    "title": "Klippitztörl – un passo alpino nella Saualpe | Europe Explorer",
    "description": "Scopri il passo del Klippitztörl, a circa 1.642 metri tra le valli della Lavant e della Görtschitz, vicino all’Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Un valico alpino tra due vallate",
    "lead": "Nella catena della Saualpe, la strada L91 supera il crinale aperto del Klippitztörl. A circa 1.642 metri si incontrano i paesaggi delle valli della Lavant e della Görtschitz, ai piedi dell’Hohenwart.",
    "support": "Esplora sulla mappa di Europe Explorer il passo, le cime vicine e i rilievi dell’alta valle della Lavant.",
    "cta": "Esplora il Klippitztörl sulla mappa",
    "storyTitle": "Un passo tra le valli della Lavant e della Görtschitz",
    "factLabel": "Lo sapevi?",
    "fact": "Il vicino Hohenwart raggiunge i 1.818 metri ed è una delle cime più riconoscibili della zona.",
    "imageAlt": "La strada del passo del Klippitztörl con il cartello che indica la quota di 1.642 metri.",
    "back": "Torna a Europe Explorer",
    "story": "Klippitztörl non è soltanto il nome di una località turistica montana: è un passo della catena della Saualpe, che a circa 1.642 metri collega la valle della Lavant con quella della Görtschitz. La strada L91 attraversa un crinale aperto, il cui paesaggio cambia con le stagioni. In estate, pascoli alpini, sentieri e panorami invitano a esplorare la montagna a piedi; in inverno, i pendii diventano uno scenario per lo sci e le escursioni con le ciaspole. Sopra il passo si innalza l’Hohenwart, alto 1.818 metri, a ricordare che il mondo montano non si esaurisce nel valico stradale. Klippitztörl è anche un piccolo insediamento nel territorio comunale di Wolfsberg. Il suo carattere unisce un valico alpino, la quiete dell’alta quota e le attività di montagna in ogni stagione."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Klippitztörl – Alpenpas in de Saualpe | Europe Explorer",
    "description": "Ontdek Klippitztörl, een bergpas op ongeveer 1.642 meter tussen het Lavantdal en het Görtschitzdal, bij de Hohenwart.",
    "h1": "Klippitztörl",
    "kicker": "Een Alpenovergang tussen twee dalen",
    "lead": "In de Saualpe voert de weg L91 over de open bergrug bij Klippitztörl. Op ongeveer 1.642 meter komen de landschappen van het Lavantdal en het Görtschitzdal samen, met de Hohenwart boven de pas.",
    "support": "Verken de bergpas, nabijgelegen toppen en het bergland boven het Oberes Lavanttal op de Europe Explorer-kaart.",
    "cta": "Ontdek Klippitztörl op de kaart",
    "storyTitle": "Een pas tussen het Lavantdal en het Görtschitzdal",
    "factLabel": "Wist je dat?",
    "fact": "De nabijgelegen Hohenwart reikt tot 1.818 meter en is een markante top in dit berglandschap.",
    "imageAlt": "De bergweg over de Klippitztörl-pas met het bord dat de hoogte van 1.642 meter aangeeft.",
    "back": "Terug naar Europe Explorer",
    "story": "Klippitztörl is niet alleen de naam van een bergresort, maar ook een echte bergpas in de Saualpe. Op ongeveer 1.642 meter verbindt de pas het Lavantdal met het Görtschitzdal. De provinciale weg L91 kruist een open bergrug die er elk seizoen anders uitziet. In de zomer nodigen alpenweiden, wandelpaden en weidse uitzichten uit tot ontdekkingstochten te voet; in de winter vormen de hellingen het decor voor skiën en sneeuwschoenwandelingen. Boven de pas rijst de Hohenwart tot 1.818 meter, als herinnering dat het berglandschap veel verder reikt dan de weg over de kam. Klippitztörl is bovendien een kleine nederzetting binnen de gemeente Wolfsberg. De bijzondere sfeer ontstaat door de combinatie van een echte Alpenpas, rustige bergnatuur en bergactiviteiten in alle seizoenen."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Klippitztörl</span></nav>'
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
      name: 'Klippitztörl',
      alternateName: ['Klippitztörl Pass', 'Klippitztörl Passhöhe', 'Klippitztörl ski area'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.936697, longitude: 14.674144 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.klippitz.at/',
        'https://www.kaernten.at/kaernten-skigebiete/klippitztoerl/',
        'https://www.sommerbergbahnen-kaernten.at/bergbahnen/klippitztoerl/',
        'https://commons.wikimedia.org/wiki/Category:Klippitztörl'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Klippitztörl', item: canonical }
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
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="763" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}

// Page source and map framing are validated by the shared seven-locale destination contract.
