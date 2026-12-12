import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/palava'
const DESTINATION_ID = 'cz-palava'
const CENTER = { lat: '48.86944', lon: '16.65024', zoom: '11' }
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/View_from_Stolov%C3%A1_hora_to_the_north_in_the_morning.jpg/1280px-View_from_Stolov%C3%A1_hora_to_the_north_in_the_morning.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:View_from_Stolov%C3%A1_hora_to_the_north_in_the_morning.jpg",
  "author": "Tadeáš Bednarz",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
}

const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Pálava – vápencové kopce, stepní příroda a biosférická rezervace UNESCO | Europe Explorer",
    "description": "Objevte Pálavu: Pavlovské vrchy, vápencové skály, Děvín, zříceniny Děvičky a jedinečnou přírodu jižní Moravy.",
    "kicker": "Pálava – bílé vápence nad mořem vinic",
    "lead": "Vápencový hřeben Pavlovských vrchů vystupuje z jihomoravské roviny. Na malém území se tu potkávají skalní útesy, stepní květena, lesy, vinice i výhledy k Novomlýnským nádržím.",
    "support": "Na mapě Europe Exploreru prozkoumejte přírodní zajímavosti, vyhlídky, hrady a místa v okolí Pálavy.",
    "cta": "Prozkoumat Pálavu na mapě",
    "storyTitle": "Krajina, kterou utvářelo dávné moře",
    "story": "Pálava je malá rozlohou, ale mimořádně pestrá krajinou. Chráněná krajinná oblast byla vyhlášena 3. května 1976 a zahrnuje vápencový hřeben Pavlovských vrchů, stepní svahy, lesy, vinice i nivu Dyje. Bílé vápence vznikly před zhruba 150 miliony let na dně dávného moře; dnes vystupují nad jihomoravskou rovinou v podobě skal a útesů. Nejvyšší vrchol Děvín dosahuje přibližně 550 metrů. Na severním okraji hřebene stojí zřícenina Děvičky, poblíž Klentnice pak Sirotčí hrádek. Pálava je domovem teplomilných rostlin a vzácného hmyzu. Roku 1986 se stala součástí biosférické rezervace UNESCO a od roku 2003 náleží k širší rezervaci Dolní Morava. Její hodnotu tvoří soužití přírody, vody, vinic a dlouhé lidské přítomnosti.",
    "factLabel": "Věděli jste?",
    "fact": "CHKO Pálava zahrnuje 17 maloplošných zvláště chráněných území a osm evropsky významných lokalit soustavy Natura 2000.",
    "imageAlt": "Pohled ze Stolové hory na sever: Sirotčí hrádek v popředí a masiv Děvína v pozadí",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Pálava – Kalksteinhügel, Steppenlandschaft und UNESCO-Biosphärenreservat | Europe Explorer",
    "description": "Entdecken Sie die Pálava mit den Pollauer Bergen, Kalkfelsen, dem Děvín und den Burgruinen in Südmähren.",
    "kicker": "Pálava – helle Felsen über dem Meer der Weinberge",
    "lead": "Der Kalksteinkamm der Pollauer Berge erhebt sich über der südmährischen Ebene. Felsen, Steppenflora, Wälder, Weinberge und weite Ausblicke liegen hier dicht beieinander.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte Naturplätze, Aussichtspunkte, Burgruinen und weitere Orte der Pálava.",
    "cta": "Pálava auf der Karte entdecken",
    "storyTitle": "Eine Landschaft aus dem Meer der Urzeit",
    "story": "Die Pálava ist klein, aber vielfältig. Das Landschaftsschutzgebiet wurde am 3. Mai 1976 ausgewiesen und umfasst den Kalksteinkamm der Pollauer Berge, Steppenhänge, Wälder, Weinberge und die Auen der Thaya. Die hellen Kalksteine entstanden vor rund 150 Millionen Jahren am Grund eines urzeitlichen Meeres. Heute treten sie als Felsen über der südmährischen Ebene hervor. Der Děvín erreicht als höchster Gipfel etwa 550 Meter. Am nördlichen Kamm stehen die Ruinen der Burg Děvičky, nahe Klentnice Sirotčí hrádek. Die Pálava ist Lebensraum wärmeliebender Pflanzen und seltener Insekten. 1986 wurde sie Teil eines UNESCO-Biosphärenreservats; seit 2003 gehört sie zum Biosphärenreservat Untere March. Ihren Wert prägt das Zusammenspiel von Natur, Wasser, Weinbergen und Geschichte.",
    "factLabel": "Schon gewusst?",
    "fact": "Das Landschaftsschutzgebiet Pálava umfasst 17 kleinflächige Schutzgebiete und acht Natura-2000-Gebiete von gemeinschaftlicher Bedeutung.",
    "imageAlt": "Blick von der Stolová hora nach Norden mit Sirotčí hrádek im Vordergrund und dem Děvín im Hintergrund",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_GB",
    "title": "Pálava – limestone hills, steppe habitats and a UNESCO Biosphere Reserve | Europe Explorer",
    "description": "Explore Pálava in South Moravia: the Pavlov Hills, limestone cliffs, Děvín, castle ruins and distinctive wildlife.",
    "kicker": "Pálava – pale limestone above a sea of vineyards",
    "lead": "The limestone ridge of the Pavlov Hills rises above the South Moravian plain. Cliffs, steppe flowers, woodland, vineyards and far-reaching views meet in a compact landscape.",
    "support": "Explore nature sites, viewpoints, castle ruins and places around Pálava on the Europe Explorer map.",
    "cta": "Explore Pálava on the map",
    "storyTitle": "A landscape shaped by an ancient sea",
    "story": "Pálava is small but remarkably varied. The protected landscape area was designated on 3 May 1976 and includes the limestone ridge of the Pavlov Hills, dry grassland, woodland, vineyards and the floodplain of the Dyje. Its pale limestone formed around 150 million years ago on the bed of an ancient sea. Today it rises above the South Moravian lowlands as cliffs. Děvín, the highest summit, reaches about 550 metres. The ruins of Děvičky Castle crown the northern ridge; Sirotčí hrádek stands near Klentnice. Pálava shelters heat-loving plants and rare insects. In 1986 it became part of a UNESCO Biosphere Reserve; since 2003 it has belonged to the wider Lower Morava Biosphere Reserve. Its character comes from limestone, steppe, forest, water, vineyards and human history.",
    "factLabel": "Did you know?",
    "fact": "The Pálava Protected Landscape Area contains 17 small protected sites and eight Natura 2000 sites of European importance.",
    "imageAlt": "View north from Stolová hora, with Sirotčí hrádek in the foreground and Děvín behind",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Pálava – colinas calizas, estepas y Reserva de la Biosfera de la UNESCO | Europe Explorer",
    "description": "Descubre Pálava, en Moravia del Sur: colinas de Pavlov, acantilados calizos, Děvín, castillos en ruinas y naturaleza singular.",
    "kicker": "Pálava – roca blanca sobre un mar de viñedos",
    "lead": "La cresta caliza de las colinas de Pavlov se eleva sobre la llanura de Moravia del Sur. Acantilados, flores esteparias, bosques, viñedos y amplias vistas conviven en un paisaje compacto.",
    "support": "Explora en el mapa de Europe Explorer los parajes naturales, miradores, castillos y lugares de interés de Pálava.",
    "cta": "Explorar Pálava en el mapa",
    "storyTitle": "Un paisaje nacido de un mar antiguo",
    "story": "Pálava ocupa poca superficie, pero reúne paisajes diversos. La zona protegida fue declarada el 3 de mayo de 1976 e incluye la cresta caliza de las colinas de Pavlov, estepas, bosques, viñedos y la llanura aluvial del río Dyje. Sus calizas se formaron hace unos 150 millones de años en el fondo de un antiguo mar. Hoy sobresalen sobre las llanuras de Moravia del Sur como roquedos. Děvín, la cima más alta, alcanza unos 550 metros. Las ruinas de Děvičky coronan el norte de la sierra; cerca de Klentnice se alza Sirotčí hrádek. Pálava alberga plantas amantes del calor e insectos poco comunes. En 1986 pasó a formar parte de una Reserva de la Biosfera de la UNESCO y, desde 2003, pertenece a la reserva de Morava Inferior. Su valor nace del encuentro entre roca, estepa, bosque, agua, viñedos y arte.",
    "factLabel": "¿Sabías que…?",
    "fact": "La zona protegida de Pálava reúne 17 pequeños espacios naturales protegidos y ocho lugares de importancia europea de la red Natura 2000.",
    "imageAlt": "Vista hacia el norte desde Stolová hora, con Sirotčí hrádek en primer plano y Děvín al fondo",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Pálava – collines calcaires, steppes et réserve de biosphère de l’UNESCO | Europe Explorer",
    "description": "Découvrez la Pálava en Moravie du Sud : collines de Pavlov, falaises calcaires, Děvín, châteaux en ruine et nature remarquable.",
    "kicker": "Pálava – les roches blanches au-dessus des vignobles",
    "lead": "La crête calcaire des collines de Pavlov domine la plaine de Moravie du Sud. Falaises, fleurs des steppes, forêts, vignes et vastes panoramas composent ce paysage singulier.",
    "support": "Explorez sur la carte Europe Explorer les sites naturels, les points de vue, les ruines et les lieux remarquables de la Pálava.",
    "cta": "Explorer la Pálava sur la carte",
    "storyTitle": "Un paysage façonné par une mer ancienne",
    "story": "La Pálava est peu étendue, mais ses paysages sont variés. La zone protégée a été créée le 3 mai 1976 et comprend la crête calcaire des collines de Pavlov, des steppes, des forêts, des vignobles et la plaine alluviale de la Dyje. Ses calcaires se sont formés il y a 150 millions d’années au fond d’une mer ancienne. Ils émergent au-dessus des plaines de Moravie du Sud sous forme de falaises. Le Děvín culmine à environ 550 mètres. Les ruines de Děvičky dominent le nord de la crête ; Sirotčí hrádek se trouve près de Klentnice. La Pálava abrite des plantes thermophiles et des insectes rares. Réserve de biosphère de l’UNESCO depuis 1986, elle fait partie depuis 2003 de la réserve de la Basse-Morava. Son identité tient au calcaire, à la steppe, aux forêts, à l’eau, aux vignes et à l’histoire.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La zone paysagère protégée de Pálava comprend 17 petits sites naturels protégés et huit sites Natura 2000 d’importance européenne.",
    "imageAlt": "Vue vers le nord depuis Stolová hora, avec Sirotčí hrádek au premier plan et le Děvín à l’arrière-plan",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Pálava – colline calcaree, steppe e Riserva della Biosfera UNESCO | Europe Explorer",
    "description": "Scopri la Pálava in Moravia meridionale: colli di Pavlov, falesie calcaree, Děvín, castelli in rovina e natura speciale.",
    "kicker": "Pálava – rocce chiare sopra un mare di vigneti",
    "lead": "La cresta calcarea dei colli di Pavlov emerge dalla pianura della Moravia meridionale. Pareti rocciose, fiori della steppa, boschi, vigneti e ampi panorami si incontrano in un paesaggio raccolto.",
    "support": "Esplora sulla mappa di Europe Explorer le aree naturali, i punti panoramici, le rovine dei castelli e i luoghi della Pálava.",
    "cta": "Esplora la Pálava sulla mappa",
    "storyTitle": "Un paesaggio modellato da un mare antico",
    "story": "La Pálava è piccola, ma offre paesaggi vari. L’area protetta fu istituita il 3 maggio 1976 e comprende la cresta calcarea dei colli di Pavlov, steppe, boschi, vigneti e la pianura alluvionale del fiume Dyje. I calcari si formarono circa 150 milioni di anni fa sul fondo di un mare antico. Oggi emergono sopra la pianura della Moravia meridionale con pareti rocciose. Il Děvín, vetta più alta, raggiunge circa 550 metri. Le rovine di Děvičky dominano il nord della cresta; vicino a Klentnice si trova Sirotčí hrádek. La Pálava ospita piante amanti del caldo e insetti rari. Nel 1986 entrò nella rete delle riserve della biosfera UNESCO e dal 2003 fa parte della Riserva della Biosfera della Morava Inferiore. Il suo valore nasce dall’incontro tra rocce, steppa, boschi, acqua, vigneti e storia.",
    "factLabel": "Lo sapevi?",
    "fact": "L’area paesaggistica protetta della Pálava comprende 17 piccole aree naturali protette e otto siti Natura 2000 di importanza europea.",
    "imageAlt": "Veduta verso nord dalla Stolová hora, con Sirotčí hrádek in primo piano e il Děvín sullo sfondo",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Pálava – kalksteenheuvels, steppe en UNESCO-biosfeerreservaat | Europe Explorer",
    "description": "Ontdek Pálava in Zuid-Moravië: de Pavlov-heuvels, kalksteenrotsen, Děvín, kasteelruïnes en bijzondere natuur.",
    "kicker": "Pálava – lichte rotsen boven een zee van wijngaarden",
    "lead": "De kalksteenrug van de Pavlov-heuvels steekt boven de Zuid-Moravische vlakte uit. Rotswanden, steppebloemen, bossen, wijngaarden en weidse uitzichten komen hier samen.",
    "support": "Ontdek op de Europe Explorer-kaart natuurgebieden, uitzichtpunten, kasteelruïnes en bijzondere plekken rond Pálava.",
    "cta": "Ontdek Pálava op de kaart",
    "storyTitle": "Een landschap gevormd door een oerzee",
    "story": "Pálava is klein, maar opvallend gevarieerd. Het beschermde landschapsgebied werd op 3 mei 1976 ingesteld en omvat de kalksteenrug van de Pavlov-heuvels, grashellingen, bossen, wijngaarden en de overstromingsvlakte van de Dyje. De kalksteen ontstond 150 miljoen jaar geleden op de bodem van een oerzee. Nu steken de rotslagen boven het Zuid-Moravische laagland uit. Děvín, de hoogste top, reikt tot ongeveer 550 meter. De ruïnes van kasteel Děvičky bekronen het noordelijke uiteinde; Sirotčí hrádek ligt bij Klentnice. Pálava biedt leefruimte aan warmteminnende planten en zeldzame insecten. In 1986 werd het gebied onderdeel van een UNESCO-biosfeerreservaat; sinds 2003 behoort het tot reservaat Neder-Morava. De waarde schuilt in kalksteen, steppe, bos, water, wijngaarden en menselijke historie.",
    "factLabel": "Wist je dat?",
    "fact": "Het beschermde landschapsgebied Pálava omvat 17 kleine beschermde natuurgebieden en acht Natura 2000-gebieden van Europees belang.",
    "imageAlt": "Uitzicht vanaf Stolová hora naar het noorden, met Sirotčí hrádek vooraan en Děvín op de achtergrond",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud', it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Pálava</span></nav>'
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
      name: 'Pálava',
      alternateName: ['Pavlovské vrchy', 'Pavlov Hills', 'Pollauer Berge', 'Pálava Protected Landscape Area'],
            containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 48.86944, longitude: 16.65024 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: ['https://palava.aopk.gov.cz/', 'https://www.unesco.org/en/mab/lower-morava']
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Pálava', item: canonical }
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Pálava</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="5497" height="3526" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
