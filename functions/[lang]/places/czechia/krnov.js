import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/krnov'
const CENTER = { lat: '50.08976', lon: '17.70350', zoom: '16' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Krnov%2C_Cvil%C3%ADn_%282%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Krnov,_Cvil%C3%ADn_(2).jpg',
  author: 'Vlach Pavel',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Krnov – slezské město pod poutním vrchem Cvilín | Europe Explorer",
    "description": "Poznejte Krnov: město na soutoku Opavy a Opavice, s poutním Cvilínem, historickou synagogou a radnicí s věží.",
    "kicker": "Slezské město, nad kterým bdí poutní Cvilín",
    "lead": "Krnov vyrostl na křižovatce cest u soutoku Opavy a Opavice. Jeho panorama určuje Cvilín s barokním poutním kostelem a rozhlednou; centrum uchovává výrazné vrstvy slezské historie.",
    "support": "Na mapě Europe Exploreru můžete prozkoumat krnovské památky, Cvilín i další místa na česko-polském pomezí.",
    "cta": "Prozkoumat Krnov na mapě",
    "storyTitle": "Město mezi dvěma řekami a poutním vrchem",
    "story": "Krnov se v písemných pramenech objevuje roku 1240 pod názvem Kyrnow; městská privilegia potvrdila královna Kunhuta roku 1279. Poloha na soutoku Opavy a Opavice i na obchodních cestách pomohla městu vyrůst v důležité slezské centrum a později sídlo samostatného Krnovského knížectví. Jeho panorama utváří Cvilín: barokní poutní kostel Panny Marie Sedmibolestné vznikl v letech 1722–1727 a vede k němu kamenné schodiště o 222 stupních. Na vrchu stojí také rozhledna, nedaleko leží zřícenina hradu Šelenburk. V centru připomíná židovskou historii synagoga z let 1871–1872, která přečkala nacistický pogrom díky přeměně na tržnici. Dnešní radnice s neobarokní podobou a secesními detaily byla postavena v letech 1901–1903. Krnov tak spojuje městské dějiny, duchovní krajinu i výrazné vrstvy architektury.",
    "factLabel": "Věděli jste?",
    "fact": "K poutnímu kostelu na Cvilíně vede kamenné schodiště s 222 stupni. Kostel byl postaven v letech 1722–1727 a patří k výrazným poutním místům Slezska.",
    "imageAlt": "Barokní poutní kostel Panny Marie Sedmibolestné na Cvilíně nad Krnovem",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Jägerndorf (Krnov) – schlesische Stadt unter dem Wallfahrtsberg Cvilín | Europe Explorer",
    "description": "Entdecken Sie Krnov: die Stadt am Zusammenfluss von Oppa und Goldoppa mit dem Wallfahrtsort Cvilín, einer historischen Synagoge und dem Rathaus.",
    "kicker": "Eine schlesische Stadt im Blick des Wallfahrtsbergs Cvilín",
    "lead": "Krnov entstand am Zusammenfluss von Oppa und Goldoppa an alten Handelswegen. Bis heute prägt Cvilín mit seiner barocken Wallfahrtskirche und dem Aussichtsturm das Stadtbild; im Zentrum begegnen sich schlesische Geschichte und Architektur.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Sehenswürdigkeiten von Krnov, den Cvilín und weitere Orte im tschechisch-polnischen Grenzraum.",
    "cta": "Krnov auf der Karte entdecken",
    "storyTitle": "Eine Stadt zwischen zwei Flüssen und dem Wallfahrtsberg",
    "story": "Krnov erscheint 1240 in schriftlichen Quellen unter dem Namen Kyrnow; seine Stadtrechte bestätigte Königin Kunigunde 1279. Die Lage am Zusammenfluss von Oppa und Goldoppa sowie an Handelswegen ließ die Stadt zu einem schlesischen Zentrum und später zum Sitz des Herzogtums Jägerndorf werden. Das Stadtbild prägt der Cvilín: Die barocke Wallfahrtskirche der Schmerzhaften Muttergottes entstand 1722–1727, zu ihr führt eine steinerne Treppe mit 222 Stufen. Auf dem Berg stehen außerdem ein Aussichtsturm; unweit liegen die Ruinen der Burg Šelenburk. Im Zentrum erinnert die Synagoge von 1871–1872 an die jüdische Geschichte. Sie überstand das Novemberpogrom, weil sie in eine Markthalle umgewandelt wurde. Das heutige Rathaus mit neobarocken Formen und Jugendstildetails wurde 1901–1903 errichtet.",
    "factLabel": "Schon gewusst?",
    "fact": "Zur Wallfahrtskirche auf dem Cvilín führt eine steinerne Treppe mit 222 Stufen. Die Kirche entstand zwischen 1722 und 1727 und zählt zu den bedeutenden Wallfahrtsorten Schlesiens.",
    "imageAlt": "Barocke Wallfahrtskirche der Schmerzhaften Muttergottes auf dem Cvilín bei Krnov",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Krnov – a Silesian town beneath the pilgrimage hill of Cvilín | Europe Explorer",
    "description": "Discover Krnov, set where the Opava and Opavice meet, with the Cvilín pilgrimage church, historic synagogue and distinctive town hall.",
    "kicker": "A Silesian town watched over by the hill of Cvilín",
    "lead": "Krnov grew beside the meeting of the Opava and Opavice rivers. Its skyline is still shaped by Cvilín, crowned by a Baroque pilgrimage church and lookout tower, while the centre preserves layers of Silesian history.",
    "support": "Explore Krnov’s landmarks, Cvilín hill and other places along the Czech–Polish border on the Europe Explorer map.",
    "cta": "Explore Krnov on the map",
    "storyTitle": "A town between two rivers and a pilgrimage hill",
    "story": "Krnov appears in written records in 1240 as Kyrnow; Queen Kunigunde confirmed its town privileges in 1279. Its position where the Opava and Opavice meet, beside important trade routes, helped it become a Silesian centre and later the seat of the Duchy of Krnov. The town’s defining silhouette is Cvilín. The Baroque pilgrimage church of Our Lady of Sorrows was built in 1722–1727, reached by a stone staircase of 222 steps. A lookout tower crowns the hill, while the ruins of Šelenburk Castle lie nearby. In the centre, the synagogue built in 1871–1872 recalls the town’s Jewish heritage. It survived the Nazi pogrom of November 1938 because it was converted into a market hall. Krnov’s present town hall, with Neo-Baroque forms and Art Nouveau details, was built in 1901–1903.",
    "factLabel": "Did you know?",
    "fact": "A stone staircase of 222 steps climbs to the pilgrimage church on Cvilín. The Baroque church was built between 1722 and 1727 and remains one of Silesia’s notable pilgrimage sites.",
    "imageAlt": "Baroque pilgrimage church of Our Lady of Sorrows on Cvilín hill above Krnov",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Krnov – ciudad silesiana bajo la colina de peregrinación de Cvilín | Europe Explorer",
    "description": "Descubre Krnov, en la confluencia de los ríos Opava y Opavice, con el santuario barroco de Cvilín, la sinagoga histórica y el ayuntamiento.",
    "kicker": "Una ciudad silesiana bajo la mirada de Cvilín",
    "lead": "Krnov nació junto a la confluencia de los ríos Opava y Opavice. Su perfil sigue dominado por Cvilín, con su iglesia barroca de peregrinación y su torre mirador; el centro conserva la historia de Silesia.",
    "support": "Explora en el mapa de Europe Explorer los monumentos de Krnov, la colina de Cvilín y otros lugares de la frontera checo-polaca.",
    "cta": "Explorar Krnov en el mapa",
    "storyTitle": "Una ciudad entre dos ríos y una colina de peregrinación",
    "story": "Krnov aparece en documentos de 1240 con el nombre de Kyrnow; la reina Kunigunda confirmó sus privilegios urbanos en 1279. Su posición en la confluencia de los ríos Opava y Opavice y junto a rutas comerciales favoreció su desarrollo como centro de Silesia y, más tarde, como sede del Ducado de Krnov. El perfil de la ciudad lo define Cvilín. La iglesia barroca de Nuestra Señora de los Dolores se construyó entre 1722 y 1727; hasta ella conduce una escalinata de piedra de 222 peldaños. En la colina también se alza una torre mirador y cerca están las ruinas del castillo de Šelenburk. En el centro, la sinagoga de 1871–1872 recuerda la historia judía local. Sobrevivió al pogromo nazi de 1938 porque fue transformada en mercado.",
    "factLabel": "¿Sabías que…?",
    "fact": "Una escalinata de piedra con 222 peldaños conduce a la iglesia de peregrinación de Cvilín. El templo barroco se construyó entre 1722 y 1727 y es uno de los santuarios destacados de Silesia.",
    "imageAlt": "Iglesia barroca de peregrinación de Nuestra Señora de los Dolores en Cvilín, sobre Krnov",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Krnov – ville silésienne au pied de la colline de pèlerinage de Cvilín | Europe Explorer",
    "description": "Découvrez Krnov, au confluent de l’Opava et de l’Opavice, avec le sanctuaire baroque de Cvilín, sa synagogue historique et son hôtel de ville.",
    "kicker": "Une ville silésienne dominée par la colline de Cvilín",
    "lead": "Krnov s’est développée près de la rencontre des rivières Opava et Opavice. Son panorama reste marqué par Cvilín, avec son église baroque de pèlerinage et sa tour d’observation ; le centre révèle l’histoire silésienne.",
    "support": "Explorez sur la carte Europe Explorer les monuments de Krnov, la colline de Cvilín et d’autres lieux de la frontière tchéco-polonaise.",
    "cta": "Explorer Krnov sur la carte",
    "storyTitle": "Une ville entre deux rivières et une colline de pèlerinage",
    "story": "Krnov apparaît dans les sources en 1240 sous le nom de Kyrnow ; la reine Cunégonde confirma ses privilèges urbains en 1279. Sa situation au confluent de l’Opava et de l’Opavice, sur d’importantes routes commerciales, favorisa son essor comme centre silésien puis comme siège du duché de Krnov. La silhouette de la ville est dominée par Cvilín. L’église baroque Notre-Dame-des-Sept-Douleurs fut construite entre 1722 et 1727 ; un escalier de pierre de 222 marches y conduit. Une tour d’observation se dresse aussi sur la colline, près des ruines du château de Šelenburk. Au centre, la synagogue bâtie en 1871–1872 témoigne de l’histoire juive locale. Elle échappa au pogrom nazi de 1938 parce qu’elle fut transformée en halle de marché.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un escalier de pierre de 222 marches mène à l’église de pèlerinage de Cvilín. Ce sanctuaire baroque fut construit entre 1722 et 1727 et compte parmi les lieux de pèlerinage importants de Silésie.",
    "imageAlt": "Église baroque de pèlerinage Notre-Dame-des-Sept-Douleurs sur la colline de Cvilín, au-dessus de Krnov",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Krnov – città slesiana ai piedi della collina di pellegrinaggio di Cvilín | Europe Explorer",
    "description": "Scopri Krnov, alla confluenza dei fiumi Opava e Opavice, con il santuario barocco di Cvilín, la sinagoga storica e il municipio.",
    "kicker": "Una città slesiana dominata dalla collina di Cvilín",
    "lead": "Krnov è cresciuta presso la confluenza dei fiumi Opava e Opavice. Il suo profilo è ancora segnato da Cvilín, con la chiesa barocca di pellegrinaggio e la torre panoramica; il centro racconta la storia della Slesia.",
    "support": "Esplora sulla mappa di Europe Explorer i monumenti di Krnov, la collina di Cvilín e altri luoghi lungo il confine ceco-polacco.",
    "cta": "Esplora Krnov sulla mappa",
    "storyTitle": "Una città tra due fiumi e una collina di pellegrinaggio",
    "story": "Krnov compare nelle fonti scritte nel 1240 con il nome di Kyrnow; la regina Cunegonda confermò i privilegi cittadini nel 1279. La posizione alla confluenza dei fiumi Opava e Opavice, lungo importanti vie commerciali, favorì la crescita della città come centro della Slesia e poi come sede del Ducato di Krnov. Il profilo urbano è dominato da Cvilín. La chiesa barocca della Madonna Addolorata fu costruita tra il 1722 e il 1727 ed è raggiungibile tramite una scalinata in pietra di 222 gradini. Sulla collina si trova anche una torre panoramica; poco distante sorgono le rovine del castello di Šelenburk. Nel centro, la sinagoga del 1871–1872 ricorda la storia ebraica locale. Sopravvisse al pogrom nazista del 1938 perché fu trasformata in mercato coperto.",
    "factLabel": "Lo sapevi?",
    "fact": "Una scalinata di pietra con 222 gradini conduce alla chiesa di pellegrinaggio di Cvilín. Il santuario barocco fu costruito tra il 1722 e il 1727 ed è uno dei luoghi di pellegrinaggio più significativi della Slesia.",
    "imageAlt": "Chiesa barocca di pellegrinaggio della Madonna Addolorata sulla collina di Cvilín, sopra Krnov",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Krnov – Silezische stad aan de voet van bedevaartheuvel Cvilín | Europe Explorer",
    "description": "Ontdek Krnov, bij de samenvloeiing van de Opava en Opavice, met de barokke bedevaartskerk op Cvilín, de historische synagoge en het stadhuis.",
    "kicker": "Een Silezische stad onder de blik van de Cvilín-heuvel",
    "lead": "Krnov groeide bij de samenvloeiing van de Opava en Opavice. De skyline wordt nog altijd bepaald door Cvilín, met zijn barokke bedevaartskerk en uitkijktoren; in het centrum komen Silezische geschiedenis en architectuur samen.",
    "support": "Ontdek op de Europe Explorer-kaart de bezienswaardigheden van Krnov, de Cvilín-heuvel en andere plekken aan de Tsjechisch-Poolse grens.",
    "cta": "Ontdek Krnov op de kaart",
    "storyTitle": "Een stad tussen twee rivieren en een bedevaartheuvel",
    "story": "Krnov wordt in bronnen uit 1240 vermeld als Kyrnow; koningin Kunigunde bevestigde de stadsprivileges in 1279. De ligging aan de samenvloeiing van de Opava en Opavice en aan handelsroutes maakte de stad tot een belangrijk Silezisch centrum en later tot zetel van het hertogdom Krnov. De skyline wordt bepaald door Cvilín. De barokke bedevaartskerk van Onze-Lieve-Vrouw van Smarten werd gebouwd tussen 1722 en 1727 en is bereikbaar via een stenen trap met 222 treden. Op de heuvel staat ook een uitkijktoren; vlakbij liggen de ruïnes van kasteel Šelenburk. In het centrum herinnert de synagoge uit 1871–1872 aan de Joodse geschiedenis. Het gebouw overleefde de nazi-pogrom van 1938 doordat het tot markthal werd omgevormd.",
    "factLabel": "Wist je dat?",
    "fact": "Een stenen trap met 222 treden leidt naar de bedevaartskerk op Cvilín. De barokke kerk werd tussen 1722 en 1727 gebouwd en is een van de belangrijke bedevaartsoorden van Silezië.",
    "imageAlt": "Barokke bedevaartskerk van Onze-Lieve-Vrouw van Smarten op de Cvilín-heuvel boven Krnov",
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

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Krnov</span></nav>'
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
      '@type': 'City',
      name: 'Krnov',
      alternateName: ['Jägerndorf'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 50.08976, longitude: 17.7035 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Krnov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-krnov')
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Krnov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="3648" height="2432" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
