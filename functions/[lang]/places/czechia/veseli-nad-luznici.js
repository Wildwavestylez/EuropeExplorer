import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/veseli-nad-luznici'
const NAME = 'Veselí nad Lužnicí'
const CENTER = { lat: '49.1874', lon: '14.6990', zoom: '16' }
const DESTINATION = { lat: 49.1874, lon: 14.6990 }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vesel%C3%AD_nad_Lu%C5%BEnic%C3%AD%2C_T._G._Masaryka_Square_No110%2B111_%2801%29.jpg?width=1280', filePage: 'https://commons.wikimedia.org/wiki/File:Vesel%C3%AD_nad_Lu%C5%BEnic%C3%AD,_T._G._Masaryka_Square_No110%2B111_(01).jpg', author: 'Czeva', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const COUNTRY = { cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const region = regionRegistry.regions.find(item => item.id === 'cz-south-bohemia')
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Veselí nad Lužnicí – město na soutoku řek | Europe Explorer",
    "description": "Historické náměstí, kostel Povýšení sv. Kříže i krajinu řek a pískoven objevujte na mapě Europe Exploreru.",
    "kicker": "Město na soutoku Lužnice a Nežárky",
    "lead": "Veselí nad Lužnicí vyrostlo na soutoku dvou řek a na křižovatce cest mezi jižními Čechami a Rakouskem. Jeho příběh spojuje dvě historická sídla, renesanční domy na náměstí, kostel na návrší i železniční uzel.",
    "support": "Historické náměstí, kostel Povýšení sv. Kříže i krajinu řek a pískoven objevujte na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Dvě města, dvě řeky a stará obchodní křižovatka",
    "story": "Veselí nad Lužnicí leží na soutoku Lužnice a Nežárky, v krajině rybníků, pískoven a mokřadů. Nejstarší písemná zmínka o osadě Wessele pochází z roku 1259. Po staletí se zde rozvíjela dvě sousední sídla – Veselí a Mezimostí –, která spojila až správní změna roku 1943. Kraj měl strategickou polohu na cestách směrem k Vitorazsku, Linci i Praze a od roku 1871 získal další význam díky železnici. Historické náměstí připomíná renesanční radnice postavená roku 1616 po požáru starší budovy a sousední Weisův dům, někdejší měšťanské sídlo s obnovenými sgrafity, dnes součást Blatského muzea. Na vyvýšeném místě nad městem stojí kostel Povýšení sv. Kříže, písemně doložený roku 1259; jeho gotický presbytář uchovává středověké malby. Ve věži jsou historické zvony z let 1493, 1503, 1597 a 1662. Veselí tak vypráví nejen o dvou řekách, ale i o proměně obchodní křižovatky v železniční město.",
    "factLabel": "Věděli jste?",
    "fact": "V kostele Povýšení sv. Kříže jsou čtyři historické zvony; nejstarší pochází z roku 1493.",
    "imageAlt": "Kostel Povýšení svatého Kříže ve Veselí nad Lužnicí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Veselí nad Lužnicí – Stadt am Zusammenfluss zweier Flüsse | Europe Explorer",
    "description": "Entdecken Sie den historischen Platz, die Kreuzerhöhungskirche und die Flusslandschaft auf der Europe-Explorer-Karte.",
    "kicker": "Eine Stadt am Zusammenfluss zweier Flüsse",
    "lead": "Veselí nad Lužnicí entstand an alten Verkehrswegen zwischen Südböhmen und Österreich. Seine Geschichte verbindet zwei ehemals eigenständige Orte, Renaissancehäuser am Marktplatz, eine Kirche auf einer Anhöhe und einen Eisenbahnknoten.",
    "support": "Entdecken Sie den historischen Platz, die Kreuzerhöhungskirche und die Flusslandschaft auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Zwei Städte, zwei Flüsse und ein alter Verkehrsknoten",
    "story": "Veselí nad Lužnicí liegt dort, wo Lužnice und Nežárka zusammenfließen, in einer Landschaft aus Teichen, Sandgruben und Feuchtgebieten. Die älteste schriftliche Erwähnung der Siedlung Wessele stammt aus dem Jahr 1259. Über Jahrhunderte entwickelten sich hier zwei benachbarte Orte – Veselí und Mezimostí –, die erst 1943 verwaltungsmäßig vereinigt wurden. Die Lage an den Wegen Richtung Vitoraz, Linz und Prag machte den Ort zu einem wichtigen Verkehrsknoten. Mit der Eisenbahn, die 1871 hierher kam, gewann er zusätzlich an Bedeutung. Am Marktplatz erinnern das 1616 nach einem Brand errichtete Renaissance-Rathaus und das benachbarte Weis-Haus an die wohlhabende Bürgerschaft. Das Haus mit erneuerten Sgraffiti beherbergt heute einen Teil des Blatské-Museums. Auf einer Anhöhe steht die Kreuzerhöhungskirche, die bereits 1259 erwähnt wird; ihr gotischer Chor bewahrt mittelalterliche Wandmalereien. Im Turm hängen historische Glocken aus den Jahren 1493, 1503, 1597 und 1662. So erzählt Veselí vom Wandel eines alten Wegekreuzes zur Eisenbahnstadt.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kirche besitzt vier historische Glocken. Die älteste stammt aus dem Jahr 1493.",
    "imageAlt": "Kreuzerhöhungskirche in Veselí nad Lužnicí",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Veselí nad Lužnicí – a South Bohemian town where two rivers meet | Europe Explorer",
    "description": "Explore the historic square, the Church of the Exaltation of the Holy Cross and the surrounding rivers on the Europe Explorer map.",
    "kicker": "A town shaped by two rivers",
    "lead": "Veselí nad Lužnicí grew at a crossroads linking South Bohemia with Austria. Its character reflects two historic settlements brought together, Renaissance buildings around the square, a church on a hill and a railway junction that transformed local life.",
    "support": "Explore the historic square, the Church of the Exaltation of the Holy Cross and the surrounding rivers on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "Two towns, two rivers and a historic crossroads",
    "story": "Veselí nad Lužnicí stands where the Lužnice and Nežárka rivers meet, amid the ponds, former sand pits and wetlands of South Bohemia. The earliest written reference to Wessele dates to 1259. For centuries, two neighbouring places – Veselí and Mezimostí – developed side by side before they were united administratively in 1943. Their position on routes towards the Vitoraz region, Linz and Prague made the area an important crossroads. The railway arrived in 1871 and gave the town a new economic role. The long main square preserves the Renaissance town hall, rebuilt in 1616 after an earlier building burned down, and the neighbouring Weis House, a burgher residence with restored sgraffito decoration that now forms part of the Blatské Museum. On a rise above the town stands the Church of the Exaltation of the Holy Cross, recorded in 1259; its Gothic chancel preserves medieval wall paintings. Four historic bells hang in its tower, dating from 1493, 1503, 1597 and 1662. Veselí’s story is also that of an old trading crossroads reshaped by the railway.",
    "factLabel": "Did you know?",
    "fact": "The church has four historic bells; the oldest dates from 1493.",
    "imageAlt": "Church of the Exaltation of the Holy Cross in Veselí nad Lužnicí",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Veselí nad Lužnicí – ciudad entre dos ríos | Europe Explorer",
    "description": "Explora la plaza histórica, la iglesia de la Exaltación de la Santa Cruz y el paisaje fluvial en el mapa de Europe Explorer.",
    "kicker": "Una ciudad en la confluencia de dos ríos",
    "lead": "Veselí nad Lužnicí nació en una antigua encrucijada entre Bohemia del Sur y Austria. Su identidad reúne dos localidades históricas, casas renacentistas en la plaza, una iglesia sobre una colina y un nudo ferroviario.",
    "support": "Explora la plaza histórica, la iglesia de la Exaltación de la Santa Cruz y el paisaje fluvial en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Dos ciudades, dos ríos y una encrucijada histórica",
    "story": "Veselí nad Lužnicí se encuentra donde confluyen los ríos Lužnice y Nežárka, en un paisaje de estanques, antiguas graveras y humedales. La primera referencia escrita a Wessele data de 1259. Durante siglos se desarrollaron aquí dos localidades vecinas, Veselí y Mezimostí, unidas administrativamente en 1943. Su posición en las rutas hacia la región de Vitoraz, Linz y Praga convirtió el lugar en un importante cruce de caminos. La llegada del ferrocarril en 1871 reforzó su papel económico. En la larga plaza principal destacan el ayuntamiento renacentista, reconstruido en 1616 tras un incendio, y la cercana Casa Weis, antigua residencia burguesa con esgrafiados restaurados que hoy forma parte del Museo Blatské. En una elevación se alza la iglesia de la Exaltación de la Santa Cruz, documentada desde 1259; su presbiterio gótico conserva pinturas murales medievales. En la torre cuelgan cuatro campanas históricas de 1493, 1503, 1597 y 1662. La historia de Veselí habla también de una antigua encrucijada transformada por el ferrocarril.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia conserva cuatro campanas históricas; la más antigua data de 1493.",
    "imageAlt": "Iglesia de la Exaltación de la Santa Cruz en Veselí nad Lužnicí",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Veselí nad Lužnicí – une ville au confluent de deux rivières | Europe Explorer",
    "description": "Explorez la place historique, l’église de l’Exaltation de la Sainte-Croix et les paysages fluviaux sur la carte Europe Explorer.",
    "kicker": "Une ville au confluent de deux rivières",
    "lead": "Veselí nad Lužnicí s’est développée sur les routes reliant la Bohême du Sud à l’Autriche. Son identité associe deux bourgs historiques réunis, des maisons Renaissance, une église sur une hauteur et un nœud ferroviaire.",
    "support": "Explorez la place historique, l’église de l’Exaltation de la Sainte-Croix et les paysages fluviaux sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Deux bourgs, deux rivières et un ancien carrefour",
    "story": "Veselí nad Lužnicí se trouve au confluent de la Lužnice et de la Nežárka, dans un paysage d’étangs, d’anciennes sablières et de zones humides. La première mention écrite du village de Wessele date de 1259. Pendant des siècles, deux localités voisines, Veselí et Mezimostí, se sont développées séparément avant leur fusion administrative en 1943. Leur position sur les routes vers la région de Vitoraz, Linz et Prague en faisait un carrefour important. L’arrivée du chemin de fer en 1871 a renforcé ce rôle. La longue place principale conserve l’hôtel de ville Renaissance, reconstruit en 1616 après un incendie, ainsi que la Maison Weis, ancienne demeure bourgeoise ornée de sgraffites restaurés et aujourd’hui intégrée au musée Blatské. Sur une hauteur se dresse l’église de l’Exaltation de la Sainte-Croix, attestée dès 1259 ; son chœur gothique conserve des peintures murales médiévales. Sa tour abrite quatre cloches historiques datant de 1493, 1503, 1597 et 1662. Veselí raconte aussi l’histoire d’un ancien carrefour commercial transformé par le chemin de fer.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église possède quatre cloches historiques ; la plus ancienne date de 1493.",
    "imageAlt": "Église de l’Exaltation de la Sainte-Croix à Veselí nad Lužnicí",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Veselí nad Lužnicí – città tra due fiumi | Europe Explorer",
    "description": "Esplora la piazza storica, la chiesa dell’Esaltazione della Santa Croce e il paesaggio fluviale sulla mappa di Europe Explorer.",
    "kicker": "Una città alla confluenza di due fiumi",
    "lead": "Veselí nad Lužnicí è cresciuta lungo le antiche vie tra la Boemia meridionale e l’Austria. La sua identità unisce due centri storici, case rinascimentali, una chiesa su un’altura e un nodo ferroviario.",
    "support": "Esplora la piazza storica, la chiesa dell’Esaltazione della Santa Croce e il paesaggio fluviale sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Due città, due fiumi e un antico crocevia",
    "story": "Veselí nad Lužnicí sorge alla confluenza dei fiumi Lužnice e Nežárka, in un paesaggio di stagni, cave di sabbia e zone umide. La prima menzione scritta di Wessele risale al 1259. Per secoli si svilupparono qui due località vicine, Veselí e Mezimostí, unite amministrativamente soltanto nel 1943. La posizione sulle vie verso la regione di Vitoraz, Linz e Praga ne fece un importante crocevia. L’arrivo della ferrovia nel 1871 rafforzò il ruolo economico della città. Sulla piazza principale si trovano il municipio rinascimentale, ricostruito nel 1616 dopo un incendio, e la vicina Casa Weis, antica dimora borghese con graffiti restaurati, oggi parte del Museo Blatské. Su un’altura sorge la chiesa dell’Esaltazione della Santa Croce, documentata dal 1259; il presbiterio gotico conserva pitture murali medievali. Nella torre sono custodite quattro campane storiche del 1493, 1503, 1597 e 1662. La storia di Veselí parla anche di un antico crocevia trasformato dalla ferrovia.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa conserva quattro campane storiche; la più antica risale al 1493.",
    "imageAlt": "Chiesa dell’Esaltazione della Santa Croce a Veselí nad Lužnicí",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Veselí nad Lužnicí – stad aan twee rivieren | Europe Explorer",
    "description": "Ontdek het historische plein, de Kerk van de Verheffing van het Heilig Kruis en het rivierlandschap op de Europe Explorer-kaart.",
    "kicker": "Een stad waar twee rivieren samenkomen",
    "lead": "Veselí nad Lužnicí groeide langs oude routes tussen Zuid-Bohemen en Oostenrijk. De stad draagt het verhaal van twee historische plaatsen, renaissancehuizen aan het plein, een kerk op een heuvel en een spoorwegknooppunt.",
    "support": "Ontdek het historische plein, de Kerk van de Verheffing van het Heilig Kruis en het rivierlandschap op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Twee plaatsen, twee rivieren en een historisch kruispunt",
    "story": "Veselí nad Lužnicí ligt waar de rivieren Lužnice en Nežárka samenvloeien, te midden van vijvers, voormalige zandafgravingen en wetlands. De oudste schriftelijke vermelding van Wessele dateert uit 1259. Eeuwenlang ontwikkelden twee naburige plaatsen, Veselí en Mezimostí, zich naast elkaar; pas in 1943 werden ze bestuurlijk samengevoegd. Door de ligging aan routes richting de regio Vitoraz, Linz en Praag was dit een belangrijk verkeersknooppunt. De komst van de spoorweg in 1871 versterkte die rol. Aan het langgerekte marktplein staan het renaissance-stadhuis, herbouwd in 1616 na een brand, en het naburige Weis-huis, een burgerwoning met gerestaureerde sgraffito’s die nu deel uitmaakt van het Blatské Museum. Op een heuvel staat de Kerk van de Verheffing van het Heilig Kruis, al vermeld in 1259; het gotische koor bewaart middeleeuwse muurschilderingen. In de toren hangen vier historische klokken uit 1493, 1503, 1597 en 1662. Zo vertelt Veselí ook het verhaal van een oud handelskruispunt dat door de spoorweg veranderde.",
    "factLabel": "Wist je dat?",
    "fact": "De kerk heeft vier historische klokken; de oudste dateert uit 1493.",
    "imageAlt": "Kerk van de Verheffing van het Heilig Kruis in Veselí nad Lužnicí",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>\"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region?.route ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
  const regionName = region?.localized_names?.[lang] || 'South Bohemia'
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: ['Veselí nad Lužnicí Monastery', 'Jarlochovo Veselí nad Lužnicí'], description: t.description, url: canonical, image: PHOTO.src, geo: { '@type': 'GeoCoordinates', latitude: DESTINATION.lat, longitude: DESTINATION.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discoveryHtml = await destinationDiscoveryHtml(lang, 'cz-veseli-nad-luznici')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:secure_url" content="' + PHOTO.src + '"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="960"><meta property="og:image:height" content="1440">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}',
    '.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER / DISCOVER</span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + (region?.route || '/places/czechia/south-bohemia') + '">' + escapeHtml(regionName) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + NAME + '</span></nav>',
    '<div class="hero-grid"><div class="copy"><div class="kicker">' + escapeHtml(t.kicker) + '</div><h1>' + NAME + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="960" height="1440" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discoveryHtml,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/czechia">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}