import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/holesov'
const CENTER = { lat: '49.33331', lon: '17.57832', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Pohled_na_z%C3%A1mek_Hole%C5%A1ov_ze_zahrady.jpg/960px-Pohled_na_z%C3%A1mek_Hole%C5%A1ov_ze_zahrady.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Pohled_na_z%C3%A1mek_Hole%C5%A1ov_ze_zahrady.jpg',
  author: 'MIC Holešov',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Střední Morava', de: 'Mittelmähren', en: 'Central Moravia',
  es: 'Moravia Central', fr: 'Moravie centrale',
  it: 'Moravia centrale', nl: 'Centraal-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Holešov – barokní zámek, zámecká zahrada a jedinečná Šachova synagoga | Europe Explorer",
    "description": "Objevte Holešov na rozhraní Hané a Valašska: raně barokní zámek, zahradu s vodními kanály, Šachovu synagogu a příběh židovské obce.",
    "kicker": "Město, kde se potkává barokní elegance s židovskou pamětí",
    "lead": "Holešov leží na rozhraní Hané a Valašska. V jeho ulicích se potkává raně barokní zámek s rozlehlou zahradou, mimořádná Šachova synagoga a příběh židovské obce, která po staletí utvářela zdejší život.",
    "support": "Na mapě Europe Exploreru můžete objevovat historické centrum, zámecký areál i židovské památky Holešova a okolí.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které znovu povstalo z popela",
    "story": "Holešov se v listinách objevuje už roku 1141 jako majetek olomouckých biskupů. Z trhové vsi se na přelomu 13. a 14. století stalo město. Za třicetileté války byl opakovaně vydrancován a roku 1643 lehly popelem asi dvě třetiny zástavby. Po roce 1650 mu rod Rottalů vtiskl novou podobu: vybudoval raně barokní zámek a reprezentativní panské sídlo. Zámecká zahrada zaujme vodními kanály ve tvaru Neptunova trojzubce, růžovou zahradou a historickou hvězdárnou. Holešov však uchovává také mimořádnou židovskou historii. Renesanční jádro Šachovy synagogy pochází z roku 1560; nedaleký hřbitov připomíná rabína Šacha i komunitu tragicky zasaženou holokaustem. Město tak propojuje barokní obnovu s pamětí několika staletí.",
    "factLabel": "Věděli jste?",
    "fact": "Šachova synagoga je považována za jedinou dochovanou synagogu polského typu v původní podobě.",
    "imageAlt": "Raně barokní zámek Holešov při pohledu ze zámecké zahrady",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Holešov – Barockschloss, Schlossgarten und die einzigartige Šach-Synagoge | Europe Explorer",
    "description": "Entdecken Sie Holešov zwischen Hanna und Walachei: ein frühbarockes Schloss, einen Garten mit Wasserkanälen, die Šach-Synagoge und die Geschichte der jüdischen Gemeinde.",
    "kicker": "Eine Stadt zwischen barocker Pracht und jüdischer Erinnerung",
    "lead": "Holešov liegt am Übergang von der Hanna zur Walachei. Hier treffen ein frühbarockes Schloss mit weitläufigem Garten, die außergewöhnliche Šach-Synagoge und die Geschichte einer jüdischen Gemeinde aufeinander, die das Stadtleben über Jahrhunderte prägte.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, das Schlossareal und die jüdischen Denkmäler von Holešov und Umgebung.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt, die aus der Asche neu entstand",
    "story": "Holešov wird bereits 1141 als Besitz der Olmützer Bischöfe erwähnt. Aus dem Marktort wurde um die Wende vom 13. zum 14. Jahrhundert eine Stadt. Im Dreißigjährigen Krieg wurde sie mehrfach geplündert; 1643 zerstörte ein Feuer etwa zwei Drittel der Bebauung. Nach 1650 prägte die Familie Rottal den Ort neu: Sie ließ ein frühbarockes Schloss errichten. Der Schlossgarten beeindruckt mit Wasserkanälen in Form von Neptuns Dreizack, einem Rosengarten und einer historischen Sternwarte. Holešov bewahrt jedoch auch ein außergewöhnliches jüdisches Erbe. Der Renaissancekern der Šach-Synagoge stammt aus dem Jahr 1560; der nahe Friedhof erinnert an Rabbi Šach und an die vom Holocaust schwer getroffene Gemeinde. So verbindet die Stadt barocke Erneuerung mit dem Gedächtnis vieler Jahrhunderte.",
    "factLabel": "Wussten Sie schon?",
    "fact": "Die Šach-Synagoge gilt als die einzige Synagoge polnischen Typs, die in ihrer ursprünglichen Form erhalten blieb.",
    "imageAlt": "Das frühbarocke Schloss Holešov vom Schlossgarten aus gesehen",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Holešov – a Baroque château, garden and the remarkable Šach Synagogue | Europe Explorer",
    "description": "Explore Holešov between Haná and Wallachia: an early Baroque château, a garden of water channels, the Šach Synagogue and the story of its Jewish community.",
    "kicker": "A town shaped by Baroque splendour and Jewish memory",
    "lead": "Holešov stands between the Haná lowlands and Wallachia. Its story brings together an early Baroque château and spacious garden, the remarkable Šach Synagogue, and a Jewish community that shaped local life for centuries.",
    "support": "Explore Holešov’s historic centre, château grounds and Jewish heritage on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town rebuilt from the ashes",
    "story": "Holešov appears in written records as early as 1141, when it belonged to the bishops of Olomouc. The market settlement became a town around the turn of the 14th century. During the Thirty Years’ War it was repeatedly plundered, and in 1643 a fire destroyed about two-thirds of its buildings. After 1650, the Rottal family reshaped the town, building an early Baroque château. Its garden is known for water channels arranged like Neptune’s trident, a rose garden and a historic observatory. Yet Holešov also preserves an extraordinary Jewish heritage. The Renaissance core of the Šach Synagogue dates to 1560; the nearby cemetery commemorates Rabbi Šach and a community devastated during the Holocaust. The town brings together Baroque renewal and the memory of many centuries.",
    "factLabel": "Did you know?",
    "fact": "The Šach Synagogue is regarded as the only surviving synagogue of the Polish type preserved in its original form.",
    "imageAlt": "The early Baroque château of Holešov seen from its garden",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Holešov – palacio barroco, jardín histórico y la singular sinagoga Šach | Europe Explorer",
    "description": "Descubre Holešov, entre Haná y Valaquia: un palacio barroco, un jardín con canales de agua, la sinagoga Šach y la historia de su comunidad judía.",
    "kicker": "Una ciudad entre el esplendor barroco y la memoria judía",
    "lead": "Holešov se encuentra entre la región de Haná y Valaquia. Su historia reúne un palacio barroco temprano con un amplio jardín, la extraordinaria sinagoga Šach y una comunidad judía que marcó la vida local durante siglos.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, el recinto del palacio y el patrimonio judío de Holešov y sus alrededores.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad que renació de las cenizas",
    "story": "Holešov aparece en documentos escritos ya en 1141, cuando pertenecía a los obispos de Olomouc. El asentamiento de mercado se convirtió en ciudad alrededor del siglo XIV. Durante la Guerra de los Treinta Años fue saqueada varias veces; en 1643, un incendio destruyó cerca de dos tercios. Después de 1650, la familia Rottal transformó la ciudad y construyó un palacio barroco temprano. Su jardín destaca por los canales de agua con forma de tridente de Neptuno, un jardín de rosas y un observatorio histórico. Pero Holešov conserva también un patrimonio judío excepcional. El núcleo renacentista de la sinagoga Šach data de 1560; el cementerio cercano recuerda al rabino Šach y a una comunidad devastada durante el Holocausto. La ciudad une la renovación barroca con la memoria de varios siglos.",
    "factLabel": "¿Sabías que…?",
    "fact": "La sinagoga Šach se considera la única sinagoga del tipo polaco conservada en su forma original.",
    "imageAlt": "El palacio barroco temprano de Holešov visto desde su jardín",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Holešov – château baroque, jardin historique et remarquable synagogue Šach | Europe Explorer",
    "description": "Découvrez Holešov, entre la Haná et la Valachie : un château baroque, un jardin parcouru de canaux, la synagogue Šach et l’histoire de sa communauté juive.",
    "kicker": "Une ville entre splendeur baroque et mémoire juive",
    "lead": "Holešov se situe entre la plaine de Haná et la Valachie. Son patrimoine associe un château du premier baroque et son vaste jardin, la remarquable synagogue Šach et l’histoire d’une communauté juive qui a façonné la ville pendant des siècles.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, le domaine du château et le patrimoine juif de Holešov et de ses environs.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville renaît de ses cendres",
    "story": "Holešov apparaît dans les sources écrites dès 1141, lorsqu’il appartient aux évêques d’Olomouc. Le bourg marchand devient une ville au tournant du XIVe siècle. Pendant la guerre de Trente Ans, il est pillé à plusieurs reprises ; en 1643, un incendie détruit près des deux tiers des bâtiments. Après 1650, la famille Rottal transforme la ville et fait bâtir un château du premier baroque. Le jardin se distingue par ses canaux dessinant le trident de Neptune, sa roseraie et un observatoire historique. Holešov conserve aussi un patrimoine juif exceptionnel. Le noyau Renaissance de la synagogue Šach date de 1560 ; le cimetière voisin rappelle le rabbin Šach et une communauté décimée pendant la Shoah. La ville associe ainsi renouveau baroque et mémoire de plusieurs siècles.",
    "factLabel": "Le saviez-vous ?",
    "fact": "La synagogue Šach est considérée comme la seule synagogue de type polonais conservée dans sa forme d’origine.",
    "imageAlt": "Le château du premier baroque de Holešov vu depuis son jardin",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Holešov – castello barocco, giardino storico e la singolare sinagoga Šach | Europe Explorer",
    "description": "Scopri Holešov, tra Haná e Valacchia: un castello del primo Barocco, un giardino con canali d’acqua, la sinagoga Šach e la storia della comunità ebraica.",
    "kicker": "Una città tra splendore barocco e memoria ebraica",
    "lead": "Holešov sorge tra la pianura di Haná e la Valacchia. La sua storia intreccia un castello del primo Barocco con un grande giardino, la straordinaria sinagoga Šach e una comunità ebraica che per secoli ha contribuito alla vita della città.",
    "support": "Sulla mappa di Europe Explorer puoi esplorare il centro storico, il complesso del castello e il patrimonio ebraico di Holešov e dintorni.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città rinata dalle ceneri",
    "story": "Holešov compare nei documenti scritti già nel 1141, quando apparteneva ai vescovi di Olomouc. Il villaggio di mercato divenne città intorno al XIV secolo. Durante la guerra dei Trent’anni fu saccheggiata più volte e nel 1643 un incendio distrusse circa due terzi degli edifici. Dopo il 1650 la famiglia Rottal trasformò la città e fece costruire un castello del primo Barocco. Il giardino è noto per i canali d’acqua disposti come il tridente di Nettuno, il roseto e un osservatorio storico. Holešov conserva però anche uno straordinario patrimonio ebraico. Il nucleo rinascimentale della sinagoga Šach risale al 1560; il vicino cimitero ricorda il rabbino Šach e una comunità devastata durante l’Olocausto. La città unisce il rinnovamento barocco alla memoria di molti secoli.",
    "factLabel": "Lo sapevi?",
    "fact": "La sinagoga Šach è considerata l’unica sinagoga di tipo polacco conservata nella sua forma originaria.",
    "imageAlt": "Il castello del primo Barocco di Holešov visto dal giardino",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Holešov – barok kasteel, historische tuin en de bijzondere Šach-synagoge | Europe Explorer",
    "description": "Ontdek Holešov tussen Haná en Walachije: een vroegbarok kasteel, een tuin met waterkanalen, de Šach-synagoge en de geschiedenis van de Joodse gemeenschap.",
    "kicker": "Een stad tussen barokke pracht en Joods erfgoed",
    "lead": "Holešov ligt op de overgang van de Haná-vlakte naar Walachije. Het erfgoed verbindt een vroegbarok kasteel met een uitgestrekte tuin, de bijzondere Šach-synagoge en de geschiedenis van een Joodse gemeenschap die het stadsleven eeuwenlang mede vormgaf.",
    "support": "Ontdek op de Europe Explorer-kaart het historische centrum, het kasteelterrein en het Joodse erfgoed van Holešov en omgeving.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad die uit de as herrees",
    "story": "Holešov wordt al in 1141 genoemd als bezit van de bisschoppen van Olomouc. De marktplaats groeide rond de overgang naar de veertiende eeuw uit tot een stad. Tijdens de Dertigjarige Oorlog werd Holešov herhaaldelijk geplunderd; in 1643 verwoestte een brand ongeveer twee derde van de bebouwing. Na 1650 gaf de familie Rottal de stad een nieuw aanzien met de bouw van een vroegbarok kasteel. De kasteeltuin is bekend om waterkanalen in de vorm van Neptunus’ drietand en een rozentuin. Toch bewaart Holešov ook een bijzonder Joods erfgoed. De renaissancistische kern van de Šach-synagoge dateert uit 1560; de nabijgelegen begraafplaats herinnert aan rabbijn Šach en aan een gemeenschap die zwaar door de Holocaust werd getroffen. Zo verbindt Holešov barokke vernieuwing met eeuwen aan herinnering.",
    "factLabel": "Wist je dat?",
    "fact": "De Šach-synagoge geldt als de enige synagoge van het Poolse type die in haar oorspronkelijke vorm bewaard is gebleven.",
    "imageAlt": "Het vroegbarokke kasteel van Holešov gezien vanuit de kasteeltuin",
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
    '<a href="/' + lang + '/places/czechia/central-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Holešov</span></nav>'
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
      name: 'Holešov',
      alternateName: ['Holleschau'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Kroměříž District, Zlín Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.33331, longitude: 17.57832 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/central-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Holešov', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-holesov')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Holešov</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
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
