import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/batuv-kanal'
const DESTINATION_ID = 'cz-batuv-kanal'
const CENTER = { lat: '48.9539', lon: '17.37298', zoom: '10' }
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Plavebn%C3%AD_kan%C3%A1l%2C_Str%C3%A1%C5%BEnice_-_Vnorovy.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Plavebn%C3%AD_kan%C3%A1l,_Str%C3%A1%C5%BEnice_-_Vnorovy.jpg',
  author: 'Fry72',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Baťův kanál – historická vodní cesta jižní Moravou | Europe Explorer',
    description: 'Objevte Baťův kanál: technickou památku z let 1934–1938, plavební komory, přístavy a vodní turistiku na Slovácku.',
    kicker: 'Baťův kanál – technická památka, která dnes zve na vodu',
    lead: 'Více než padesát kilometrů vodní cesty propojuje Otrokovice, Slovácko a Rohatec. Někdejší průmyslová tepna pro přepravu lignitu se proměnila v oblíbenou trasu pro výletní lodě, hausbóty i cyklisty.',
    support: 'Na mapě Europe Exploreru prozkoumejte přístavy, plavební komory, obce a zajímavá místa podél kanálu.',
    cta: 'Prozkoumat kanál na mapě',
    storyTitle: 'Od přepravy uhlí k vodní turistice',
    story: 'Baťův kanál dnes slouží výletním lodím, původně však vznikl jako technická vodní cesta pro dopravu lignitu a zavlažování krajiny. Myšlenka regulace Moravy zaujala Tomáše Baťu kolem roku 1927; po jeho smrti ji rozvinul Jan Antonín Baťa. Stavba začala v říjnu 1934 a skončila na podzim 1938. Plavební trasa mezi Otrokovicemi a Rohatcem měřila 51,8 kilometru a měla čtrnáct plavebních komor. Čluny s nosností až 150 tun vozily lignit z Ratíškovic do továren a elektrárny v Otrokovicích. Ve Vnorovech kanál kříží řeku Moravu a hladiny propojuje potrubí vedené pod jejím korytem. Nákladní doprava skončila na začátku šedesátých let. V devadesátých letech se začala obnovovat turistická plavba a dnes kanál spojuje přístavy, vesnice, cyklostezky i krajinu Slovácka.',
    factLabel: 'Věděli jste?',
    fact: 'Ve Vnorovech kanál překonává řeku Moravu neobvyklým způsobem: pod jejím korytem vede potrubí, které propojuje vodní hladiny na obou stranách křížení.',
    imageAlt: 'Plavební kanál mezi Strážnicí a Vnorovy, lemovaný zelenými břehy a stromy',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Baťa-Kanal – historische Wasserstraße in Mähren | Europe Explorer',
    description: 'Entdecken Sie den Baťa-Kanal: eine technische Wasserstraße von 1934 bis 1938 mit Schleusen, Häfen und Freizeitbooten.',
    kicker: 'Baťa-Kanal – ein technisches Denkmal wird zur Erlebnisroute',
    lead: 'Mehr als fünfzig Kilometer Wasserweg verbinden Otrokovice, die Mährische Slowakei und Rohatec. Aus einer industriellen Transportader für Braunkohle wurde eine beliebte Route für Ausflugsboote, Hausboote und Radfahrer.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte Häfen, Schleusen, Orte und Sehenswürdigkeiten entlang des Kanals.',
    cta: 'Den Kanal auf der Karte entdecken',
    storyTitle: 'Vom Kohletransport zur Freizeitschifffahrt',
    story: 'Der Baťa-Kanal dient heute der Freizeitschifffahrt, entstand jedoch für Braunkohlentransport und Bewässerung. Tomáš Baťa griff um 1927 die Idee einer Regulierung der March auf; nach seinem Tod führte Jan Antonín Baťa sie weiter. Der Bau begann im Oktober 1934 und endete 1938. Die 51,8 Kilometer lange Route zwischen Otrokovice und Rohatec hatte vierzehn Schleusen. Frachtschiffe mit bis zu 150 Tonnen Tragfähigkeit brachten Braunkohle aus Ratíškovice zu den Fabriken und zum Kraftwerk in Otrokovice. Bei Vnorovy kreuzt der Kanal die March; eine Rohrleitung unter dem Fluss verbindet die Wasserstände. Der Güterverkehr endete Anfang der 1960er-Jahre. In den 1990er-Jahren begann die touristische Wiederbelebung. Häfen und Radwege erschließen heute die Landschaft der Mährischen Slowakei.',
    factLabel: 'Schon gewusst?',
    fact: 'Bei Vnorovy kreuzt der Kanal die March. Eine Leitung unter dem Flussbett verbindet die Wasserstände auf beiden Seiten dieser ungewöhnlichen Wasserkreuzung.',
    imageAlt: 'Schifffahrtskanal zwischen Strážnice und Vnorovy mit grünen Ufern und Bäumen',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_GB',
    title: 'Baťa Canal – a historic waterway through Moravia | Europe Explorer',
    description: 'Explore the Baťa Canal, a 1930s engineering project now linking Moravian harbours, locks, villages and leisure boating.',
    kicker: 'Baťa Canal – an industrial waterway with a new life',
    lead: 'More than fifty kilometres of waterway connect Otrokovice, the Slovácko region and Rohatec. Once a freight route for lignite, the canal is now a favourite for day boats, houseboats and cycling along its banks.',
    support: 'Explore harbours, navigation locks, villages and places of interest along the canal on the Europe Explorer map.',
    cta: 'Explore the canal on the map',
    storyTitle: 'From coal transport to leisure boating',
    story: 'The Baťa Canal is now used for leisure boating, but it was built to transport lignite and irrigate the countryside. The idea of regulating the Morava River attracted Tomáš Baťa around 1927; after his death, Jan Antonín Baťa took the project forward. Construction began in October 1934 and ended in 1938. The 51.8-kilometre route between Otrokovice and Rohatec had fourteen locks. Cargo boats carrying up to 150 tonnes transported lignite from Ratíškovice to factories and the power station in Otrokovice. At Vnorovy, the canal crosses the Morava and a pipe beneath the river connects the water levels. Freight traffic ended in the early 1960s. Tourism revived the waterway in the 1990s. Its harbours, villages and towpaths now offer a distinctive way to explore Slovácko.',
    factLabel: 'Did you know?',
    fact: 'At Vnorovy, the canal crosses the Morava River. A pipe beneath the riverbed links the water levels on either side of this unusual crossing.',
    imageAlt: 'Navigation canal between Strážnice and Vnorovy, bordered by green banks and trees',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Canal Baťa – vía navegable histórica de Moravia | Europe Explorer',
    description: 'Descubre el canal Baťa, una obra hidráulica de los años treinta que hoy ofrece esclusas, puertos y navegación recreativa.',
    kicker: 'Canal Baťa – una vía industrial convertida en ruta de ocio',
    lead: 'Más de cincuenta kilómetros de vía navegable conectan Otrokovice, la región de Slovácko y Rohatec. Antigua ruta para transportar lignito, hoy es un destino para barcos de recreo, casas flotantes y ciclistas.',
    support: 'Explora en el mapa de Europe Explorer los puertos, las esclusas, los pueblos y los lugares de interés junto al canal.',
    cta: 'Explorar el canal en el mapa',
    storyTitle: 'Del transporte de carbón a la navegación recreativa',
    story: 'Hoy el canal Baťa se utiliza para la navegación recreativa, pero fue construido para transportar lignito y regar los campos. La idea de regular el río Morava interesó a Tomáš Baťa hacia 1927; tras su muerte, Jan Antonín Baťa continuó el proyecto. Las obras comenzaron en octubre de 1934 y terminaron en 1938. La ruta de 51,8 kilómetros entre Otrokovice y Rohatec contaba con catorce esclusas. Barcazas de hasta 150 toneladas llevaban lignito desde Ratíškovice a las fábricas y la central de Otrokovice. En Vnorovy, el canal cruza el Morava y una tubería bajo su cauce conecta los niveles del agua. El transporte terminó a comienzos de los años sesenta. En los noventa comenzó la recuperación turística. Hoy, sus puertos y caminos de sirga permiten descubrir Slovácko.',
    factLabel: '¿Sabías que…?',
    fact: 'En Vnorovy, el canal cruza el río Morava. Una tubería situada bajo el cauce conecta los niveles del agua a ambos lados de este cruce singular.',
    imageAlt: 'Canal navegable entre Strážnice y Vnorovy, con orillas verdes y árboles',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Canal Baťa – voie navigable historique de Moravie | Europe Explorer',
    description: 'Découvrez le canal Baťa, ouvrage des années 1930 devenu un itinéraire de plaisance entre ports, écluses et villages moraves.',
    kicker: 'Canal Baťa – une voie industrielle devenue itinéraire de découverte',
    lead: 'Plus de cinquante kilomètres de voie d’eau relient Otrokovice, la région de Slovácko et Rohatec. Ancien axe de transport du lignite, le canal attire aujourd’hui bateaux de promenade, péniches habitables et cyclistes.',
    support: 'Explorez sur la carte Europe Explorer les ports, les écluses, les villages et les lieux remarquables le long du canal.',
    cta: 'Explorer le canal sur la carte',
    storyTitle: 'Du transport du charbon à la navigation de plaisance',
    story: 'Le canal Baťa sert aujourd’hui à la navigation de plaisance, mais fut construit pour transporter du lignite et irriguer les terres. L’idée de réguler la Morava intéressa Tomáš Baťa vers 1927 ; après sa mort, Jan Antonín Baťa poursuivit le projet. Les travaux commencèrent en octobre 1934 et s’achevèrent en 1938. La voie navigable de 51,8 kilomètres entre Otrokovice et Rohatec comptait quatorze écluses. Des péniches de 150 tonnes transportaient le lignite de Ratíškovice vers les usines et la centrale d’Otrokovice. À Vnorovy, le canal croise la Morava ; une conduite sous le lit de la rivière relie les niveaux d’eau. Le transport prit fin au début des années 1960. La relance touristique débuta dans les années 1990. Ports et chemins de halage invitent à découvrir Slovácko.',
    factLabel: 'Le saviez-vous ?',
    fact: 'À Vnorovy, le canal croise la Morava. Une conduite passe sous le lit de la rivière pour relier les niveaux d’eau de part et d’autre de ce croisement.',
    imageAlt: 'Canal navigable entre Strážnice et Vnorovy, bordé de berges vertes et d’arbres',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Canale Baťa – storica via d’acqua in Moravia | Europe Explorer',
    description: 'Scopri il Canale Baťa, opera idraulica degli anni Trenta oggi dedicata alla navigazione turistica tra porti e chiuse.',
    kicker: 'Canale Baťa – una via industriale rinata per il turismo',
    lead: 'Oltre cinquanta chilometri di via d’acqua collegano Otrokovice, la regione della Slovácko e Rohatec. Nato per il trasporto della lignite, oggi il canale accoglie barche da escursione, houseboat e ciclisti lungo le sue rive.',
    support: 'Esplora sulla mappa di Europe Explorer porti, chiuse, villaggi e luoghi interessanti lungo il canale.',
    cta: 'Esplora il canale sulla mappa',
    storyTitle: 'Dal trasporto del carbone alla navigazione turistica',
    story: 'Oggi il Canale Baťa è usato per la navigazione da diporto, ma fu costruito per trasportare lignite e irrigare i campi. L’idea di regolare il fiume Morava interessò Tomáš Baťa intorno al 1927; dopo la sua morte il progetto fu portato avanti da Jan Antonín Baťa. I lavori iniziarono nell’ottobre 1934 e terminarono nel 1938. La via navigabile di 51,8 chilometri tra Otrokovice e Rohatec aveva quattordici chiuse. Chiatte fino a 150 tonnellate trasportavano lignite da Ratíškovice alle fabbriche e alla centrale di Otrokovice. A Vnorovy il canale attraversa la Morava e una condotta sotto il fiume collega i livelli dell’acqua. Il trasporto cessò all’inizio degli anni Sessanta. Negli anni Novanta iniziò il rilancio turistico. Oggi porti e alzaie fanno scoprire il paesaggio della Slovácko.',
    factLabel: 'Lo sapevi?',
    fact: 'A Vnorovy il canale attraversa il fiume Morava. Una condotta sotto il letto del fiume collega i livelli dell’acqua sui due lati dell’incrocio.',
    imageAlt: 'Canale navigabile tra Strážnice e Vnorovy, con rive verdi e alberi',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Baťa-kanaal – historische vaarroute door Moravië | Europe Explorer',
    description: 'Ontdek het Baťa-kanaal, een waterbouwkundig project uit de jaren dertig dat nu havens, sluizen en recreatievaart verbindt.',
    kicker: 'Baťa-kanaal – van industriële vaarweg tot recreatieve route',
    lead: 'Meer dan vijftig kilometer vaarweg verbindt Otrokovice, de regio Slovácko en Rohatec. Wat ooit een route voor bruinkooltransport was, is nu geliefd bij rondvaartboten, houseboats en fietsers langs de oevers.',
    support: 'Ontdek op de Europe Explorer-kaart de havens, sluizen, dorpen en bezienswaardigheden langs het kanaal.',
    cta: 'Ontdek het kanaal op de kaart',
    storyTitle: 'Van kolenvervoer naar pleziervaart',
    story: 'Het Baťa-kanaal wordt nu gebruikt voor pleziervaart, maar werd aangelegd voor het vervoer van bruinkool en irrigatie. Het plan om de Morava te reguleren sprak Tomáš Baťa rond 1927 aan; na zijn dood zette Jan Antonín Baťa het project voort. De bouw begon in oktober 1934 en eindigde in 1938. De 51,8 kilometer lange vaarroute tussen Otrokovice en Rohatec telde veertien sluizen. Schepen met een laadvermogen tot 150 ton vervoerden bruinkool uit Ratíškovice naar fabrieken en de centrale in Otrokovice. Bij Vnorovy kruist het kanaal de Morava; een leiding onder de rivier verbindt de waterstanden. Het goederenvervoer stopte begin jaren zestig. In de jaren negentig kwam het toerisme op gang. Havens en jaagpaden laten bezoekers nu het landschap van Slovácko ontdekken.',
    factLabel: 'Wist je dat?',
    fact: 'Bij Vnorovy kruist het kanaal de Morava. Een leiding onder de rivierbedding verbindt de waterstanden aan weerszijden van deze bijzondere kruising.',
    imageAlt: 'Vaarroute tussen Strážnice en Vnorovy, omzoomd door groene oevers en bomen',
    back: 'Terug naar Europe Explorer'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Baťův kanál</span></nav>'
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
      name: 'Baťův kanál',
      alternateName: ['Baťa Canal', 'Bata Canal', 'Baťov kanál', 'Průplav Otrokovice–Rohatec'],
      additionalType: 'https://www.wikidata.org/entity/Q812765',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Zlín Region and South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.9539, longitude: 17.37298 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: ['https://www.batacanal.cz/']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: 'Baťův kanál', item: canonical }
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
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Baťův kanál</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4000" height="3000" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
