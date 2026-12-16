import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/malta-hochalmstrasse-koelnbreinsperre'
const DESTINATION_ID = 'at-malta-hochalmstrasse-koelnbreinsperre'
const CENTER = { lat: '47.0790', lon: '13.3380', zoom: '13' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/kaernten'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/K%C3%B6lnbreinsperre.jpg/1280px-K%C3%B6lnbreinsperre.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:K%C3%B6lnbreinsperre.jpg",
  "author": "Franz Egger",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 1280,
  "height": 960
}
const REGION = { cs: 'Korutany', de: 'Kärnten', en: 'Carinthia', es: 'Carintia', fr: 'Carinthie', it: 'Carinzia', nl: 'Karinthië' }
const COUNTRY = { cs: 'Rakousko', de: 'Österreich', en: 'Austria', es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk' }
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Malta Hochalmstraße a Kölnbreinsperre",
    "title": "Malta Hochalmstraße a Kölnbreinsperre – alpská silnice a přehrada | Europe Explorer",
    "description": "Poznejte panoramatickou silnici Malta Hochalmstraße, vodopády Maltatalu a 200 metrů vysokou hráz Kölnbreinsperre v Korutanech.",
    "kicker": "Cesta údolím vodopádů k mohutné alpské přehradě",
    "lead": "Čtrnáct kilometrů horských zatáček, skalních tunelů a vodopádů vede k tyrkysové hladině Kölnbreinspeicher a jedné z nejvýraznějších technických staveb rakouských Alp.",
    "support": "Na mapě Europe Exploreru prozkoumáte celou horskou silnici, Kölnbreinsperre i okolní krajinu Vysokých Taur.",
    "cta": "Prozkoumat společnou destinaci",
    "storyTitle": "Alpská cesta zakončená mistrovským vodním dílem",
    "story": "Malta Hochalmstraße stoupá z obce Malta do horského světa Vysokých Taur. Panoramatická silnice dlouhá 14,4 kilometru se vine mezi skalními stěnami, vodopády a tunely vytesanými do skály. Prudké zatáčky a úzká místa řízená světelnou signalizací patří k cestě stejně jako výhledy na vodu padající ze svahů Maltatalu. Na konci se otevírá Kölnbreinspeicher a před ním se zvedá oblouková hráz Kölnbreinsperre. Stavba vysoká 200 metrů je součástí soustavy Malta-Reißeck, která ukládá vodu a využívá výškový rozdíl k výrobě elektřiny. Výstava a komentované prohlídky přibližují její fungování. Vyhlídka Airwalk nabízí pohled do hloubky podél hráze. Silnice a přehrada tvoří jeden cíl, v němž se vysokohorská krajina setkává s mimořádným technickým dílem.",
    "factLabel": "Věděli jste?",
    "fact": "Kölnbreinsperre je 200 metrů vysoká a 626 metrů široká; patří k největším rakouským přehradním stavbám.",
    "imageAlt": "Oblouková hráz Kölnbreinsperre sevřená vysokými horskými svahy v Korutanech.",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_AT",
    "name": "Malta Hochalmstraße und Kölnbreinsperre",
    "title": "Malta Hochalmstraße und Kölnbreinsperre – Alpenstraße und Staumauer | Europe Explorer",
    "description": "Entdecken Sie die Malta Hochalmstraße mit Wasserfällen, Felstunneln und der 200 Meter hohen Kölnbreinsperre in Kärnten.",
    "kicker": "Eine Panoramafahrt zu einem gewaltigen Bauwerk der Alpen",
    "lead": "Kurven, Felsentunnel und Wasserfälle begleiten die Bergstraße bis zum türkisfarbenen Kölnbreinspeicher und zur mächtigen Staumauer hoch über dem Maltatal.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie die Bergstraße, die Kölnbreinsperre und die Landschaft der Hohen Tauern.",
    "cta": "Gemeinsames Ausflugsziel entdecken",
    "storyTitle": "Eine alpine Erlebnisstraße endet an einem Meisterwerk der Technik",
    "story": "Die Malta Hochalmstraße führt von Malta in die Bergwelt der Hohen Tauern. Auf 14,4 Kilometern windet sich die Panoramastraße zwischen Felswänden, Wasserfällen und in den Fels gehauenen Tunneln bergwärts. Enge Kehren und geregelte Engstellen gehören ebenso zur Fahrt wie die Ausblicke auf das Wasser des Maltatals. Am Ende erscheint der Kölnbreinspeicher mit der Bogenstaumauer der Kölnbreinsperre. Das 200 Meter hohe Bauwerk gehört zur Kraftwerksgruppe Malta-Reißeck, die Wasser speichert und Höhenunterschiede zur Stromerzeugung nutzt. Eine Ausstellung und Führungen erklären Bau und Funktion der Staumauer. Vom Airwalk reicht der Blick neben der Sperre in die Tiefe. Straße, Speichersee und Staumauer bilden ein Ausflugsziel, an dem alpine Landschaft und Ingenieurbau zusammentreffen.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kölnbreinsperre ist 200 Meter hoch und 626 Meter breit – eine der größten Staumauern Österreichs.",
    "imageAlt": "Die geschwungene Kölnbreinsperre zwischen den steilen Berghängen in Kärnten.",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_AT",
    "name": "Malta High Alpine Road and Kölnbrein Dam",
    "title": "Malta High Alpine Road and Kölnbrein Dam – Alpine drive in Carinthia | Europe Explorer",
    "description": "Explore the Malta High Alpine Road, its waterfalls and rock tunnels, and the 200-metre Kölnbrein Dam in Carinthia, Austria.",
    "kicker": "A high mountain road leading to an extraordinary dam",
    "lead": "Hairpin bends, rock tunnels and waterfalls lead through the Maltatal to the deep-blue Kölnbrein Reservoir and its immense Alpine dam.",
    "support": "Explore the full mountain road, Kölnbrein Dam and the surrounding Hohe Tauern scenery on the Europe Explorer map.",
    "cta": "Explore the combined destination",
    "storyTitle": "An Alpine road ending at a feat of engineering",
    "story": "The Malta High Alpine Road climbs from Malta into the Hohe Tauern. Over 14.4 kilometres, it winds between rock faces, waterfalls and tunnels cut through the stone. Hairpin bends and traffic lights at narrow sections are part of the journey, alongside views of streams tumbling down the Maltatal slopes. At the end, the Kölnbrein Reservoir appears beneath the curved wall of the Kölnbreinsperre. The 200-metre dam belongs to the Malta-Reißeck power system, which stores water and uses differences in elevation to generate electricity. An exhibition and guided tours introduce visitors to its construction and operation. The Airwalk viewpoint offers a dramatic look down beside the wall. The road and reservoir form one destination, where high Alpine scenery meets remarkable engineering.",
    "factLabel": "Did you know?",
    "fact": "The Kölnbrein Dam is 200 metres high and 626 metres long, making it one of Austria’s most imposing dams.",
    "imageAlt": "The curved Kölnbrein Dam framed by steep Alpine mountain slopes in Carinthia.",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_AT",
    "name": "Carretera alpina de Malta y presa de Kölnbrein",
    "title": "Carretera alpina de Malta y presa de Kölnbrein | Europe Explorer",
    "description": "Descubra la carretera alpina Malta Hochalmstraße, sus cascadas y túneles, y la presa de Kölnbrein, de 200 metros, en Carintia.",
    "kicker": "Una ruta panorámica hasta una gran obra alpina",
    "lead": "Curvas de montaña, túneles excavados en la roca y cascadas acompañan el ascenso por el Maltatal hasta el embalse de Kölnbrein y su enorme presa.",
    "support": "Explore en el mapa de Europe Explorer la carretera de montaña, la presa de Kölnbrein y el paisaje de los Hohe Tauern.",
    "cta": "Explorar el destino conjunto",
    "storyTitle": "Una carretera alpina que termina en una obra de ingeniería",
    "story": "La carretera alpina Malta Hochalmstraße asciende desde Malta hasta los Hohe Tauern. A lo largo de 14,4 kilómetros, la ruta serpentea entre paredes rocosas, cascadas y túneles excavados en la piedra. Las curvas cerradas y los semáforos en los pasos estrechos forman parte del recorrido, junto con las vistas del agua que cae por las laderas del Maltatal. Al final aparece el embalse de Kölnbrein, dominado por la presa de arco Kölnbreinsperre. Con 200 metros de altura, forma parte del sistema hidroeléctrico Malta-Reißeck, que almacena agua y aprovecha los desniveles para producir electricidad. Una exposición y visitas guiadas explican su funcionamiento. Desde el mirador Airwalk se contempla la profundidad junto al muro. La carretera y el embalse reúnen paisaje alpino e ingeniería en un destino.",
    "factLabel": "¿Sabía que…?",
    "fact": "La presa de Kölnbrein mide 200 metros de altura y 626 metros de longitud; es una de las mayores de Austria.",
    "imageAlt": "La presa curva de Kölnbrein rodeada por las escarpadas montañas de Carintia.",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Route alpine de Malta et barrage de Kölnbrein",
    "title": "Route alpine de Malta et barrage de Kölnbrein – Alpes de Carinthie | Europe Explorer",
    "description": "Découvrez la route panoramique de Malta, ses cascades et tunnels, ainsi que le barrage de Kölnbrein, haut de 200 mètres, en Carinthie.",
    "kicker": "Une route de montagne vers un ouvrage alpin spectaculaire",
    "lead": "Virages en épingle, tunnels creusés dans la roche et cascades accompagnent la montée du Maltatal jusqu’au réservoir de Kölnbrein et à son immense barrage.",
    "support": "Explorez sur la carte Europe Explorer la route alpine, le barrage de Kölnbrein et les paysages des Hohe Tauern.",
    "cta": "Explorer cette destination commune",
    "storyTitle": "Une route alpine qui mène à un ouvrage d’ingénierie remarquable",
    "story": "La route alpine Malta Hochalmstraße remonte le Maltatal depuis Malta jusqu’aux Hohe Tauern. Sur 14,4 kilomètres, elle serpente entre parois rocheuses, cascades et tunnels creusés dans la pierre. Les virages en épingle et les passages étroits régulés par des feux font partie du trajet, avec les vues sur l’eau qui dévale les pentes. Au bout apparaît le réservoir de Kölnbrein, dominé par le barrage-voûte de la Kölnbreinsperre. Haut de 200 mètres, il appartient au complexe hydroélectrique Malta-Reißeck, qui stocke l’eau et exploite les différences d’altitude pour produire de l’électricité. Une exposition et des visites guidées présentent son fonctionnement. Depuis l’Airwalk, le regard plonge le long du mur dans le paysage alpin. Route et réservoir réunissent montagne et ingénierie.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le barrage de Kölnbrein mesure 200 mètres de haut et 626 mètres de long ; c’est l’un des plus imposants d’Autriche.",
    "imageAlt": "Le barrage-voûte de Kölnbrein au milieu des hauts versants alpins de Carinthie.",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_AT",
    "name": "Strada alpina di Malta e diga di Kölnbrein",
    "title": "Strada alpina di Malta e diga di Kölnbrein – Carinzia | Europe Explorer",
    "description": "Scoprite la strada panoramica Malta Hochalmstraße, le cascate e i tunnel nella roccia, fino alla diga di Kölnbrein alta 200 metri.",
    "kicker": "Una strada panoramica verso una grande opera alpina",
    "lead": "Tornanti, gallerie scavate nella roccia e cascate accompagnano la salita nella valle del Maltatal fino al bacino di Kölnbrein e alla sua imponente diga.",
    "support": "Esplora sulla mappa Europe Explorer la strada alpina, la diga di Kölnbrein e il paesaggio degli Alti Tauri.",
    "cta": "Esplora la destinazione comune",
    "storyTitle": "Una strada alpina che conduce a una straordinaria opera tecnica",
    "story": "La strada alpina Malta Hochalmstraße risale il Maltatal da Malta fino agli Alti Tauri. Per 14,4 chilometri il percorso si snoda tra pareti rocciose, cascate e gallerie scavate nella roccia. I tornanti e i semafori nei passaggi più stretti fanno parte del viaggio, insieme alle vedute dell’acqua che scende lungo i pendii. Alla fine appare il bacino di Kölnbrein, sovrastato dalla diga ad arco Kölnbreinsperre. Alta 200 metri, appartiene al sistema idroelettrico Malta-Reißeck, che accumula acqua e sfrutta i dislivelli per produrre elettricità. Una mostra e le visite guidate ne spiegano il funzionamento. Dalla piattaforma Airwalk lo sguardo scende lungo il muro verso le montagne. Strada e bacino uniscono paesaggio alpino e ingegneria in un’unica destinazione.",
    "factLabel": "Lo sapevate?",
    "fact": "La diga di Kölnbrein è alta 200 metri e lunga 626 metri: è una delle più imponenti dell’Austria.",
    "imageAlt": "La diga ad arco di Kölnbrein tra gli alti pendii montuosi della Carinzia.",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Malta Hochalmstraße en Kölnbreindam",
    "title": "Malta Hochalmstraße en Kölnbreindam – Alpenroute in Karinthië | Europe Explorer",
    "description": "Ontdek de Malta Hochalmstraße met watervallen en rotstunnels, en de 200 meter hoge Kölnbreindam in Karinthië.",
    "kicker": "Een panoramische bergweg naar een indrukwekkende stuwdam",
    "lead": "Haarspeldbochten, rotstunnels en watervallen begeleiden de klim door het Maltatal naar het diepblauwe stuwmeer Kölnbrein en zijn enorme dam.",
    "support": "Verken op de kaart van Europe Explorer de bergweg, de Kölnbreindam en het landschap van de Hohe Tauern.",
    "cta": "Ontdek de gecombineerde bestemming",
    "storyTitle": "Een Alpenroute eindigt bij een technisch meesterwerk",
    "story": "De Malta Hochalmstraße voert vanuit Malta het Maltatal in, omhoog naar de Hohe Tauern. Over 14,4 kilometer slingert de weg langs rotswanden, watervallen en tunnels die in de rots zijn uitgehouwen. Haarspeldbochten en verkeerslichten bij smalle doorgangen horen bij de rit, net als de uitzichten op water dat langs de berghellingen naar beneden stort. Aan het einde verschijnt het stuwmeer Kölnbrein met de boogdam Kölnbreinsperre. De 200 meter hoge dam maakt deel uit van het waterkrachtsysteem Malta-Reißeck, dat water opslaat en hoogteverschillen benut om elektriciteit op te wekken. Een tentoonstelling en rondleidingen laten zien hoe de dam werkt. Vanaf de Airwalk kijk je langs de muur diep het berglandschap in. De bergweg en het stuwmeer brengen Alpenlandschap en techniek samen.",
    "factLabel": "Wist je dat?",
    "fact": "De Kölnbreindam is 200 meter hoog en 626 meter lang en behoort tot de indrukwekkendste dammen van Oostenrijk.",
    "imageAlt": "De gebogen Kölnbreindam tussen de steile berghellingen in Karinthië.",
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
  return '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(REGION[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(LANGS[lang].name) + '</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = breadcrumbHtml(lang)
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: t.name,
      alternateName: ['Malta Hochalmstraße', 'Malta High Alpine Road', 'Kölnbreinsperre', 'Kölnbrein Dam', 'Kölnbreinspeicher'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) },
      containedInPlace: { '@type': 'AdministrativeArea', name: REGION[lang] + ', ' + COUNTRY[lang] },
      image: PHOTO.src,
      sameAs: ['https://visit.verbund.com/en/malta', 'https://www.kaernten.at/sehenswertes/ausflugsziele-mit-qualitaetszertifikat/malta-hochalmstrasse/', 'https://power.verbund.com/de/detailseiten/Malta-Hauptstufe']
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
    '<main><section class="hero">' + breadcrumb + '<div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.name) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="' + PHOTO.width + '" height="' + PHOTO.height + '" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
