import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/kladruby-nad-labem'
// Global destination: village and mountain-resort hub in East Bohemia.
// Seven localized variants are checked against the shared editorial contract.
// Each localized editorial story is kept within the 700–800 character target.
const DESTINATION_ID = 'cz-kladruby-nad-labem'
const CENTER = { lat: '50.057773', lon: '15.486188', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Kladruby_nad_Labem%2C_h%C5%99eb%C4%8D%C3%ADn%2C_klisny_s_h%C5%99%C3%ADbaty.jpg/1280px-Kladruby_nad_Labem%2C_h%C5%99eb%C4%8D%C3%ADn%2C_klisny_s_h%C5%99%C3%ADbaty.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Kladruby_nad_Labem,_h%C5%99eb%C4%8D%C3%ADn,_klisny_s_h%C5%99%C3%ADbaty.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Kladruby nad Labem – domov starokladrubských koní a krajiny UNESCO | Europe Explorer",
    "description": "Poznejte Kladruby nad Labem, císařský hřebčín založený roku 1579 a krajinu pastvin, alejí a stájí zapsanou na seznamu UNESCO.",
    "kicker": "Krajina, kterou po staletí utvářejí koně",
    "lead": "V polabské rovině leží místo, kde se historický hřebčín, starokladrubští koně a promyšlená krajina spojily v jedinečné dědictví evropských panovníků.",
    "support": "Na mapě Europe Exploreru prozkoumáte areál hřebčína, historické stavby, aleje i krajinu podél Labe.",
    "cta": "Prozkoumat Kladruby nad Labem",
    "storyTitle": "Krajina navržená pro císařské koně",
    "story": "Kladruby nad Labem jsou místem, kde se krajina po staletí utváří podle potřeb koní. Osada je písemně doložena roku 1295, zásadní proměnu však přinesl rok 1563, kdy zde císař Maxmilián II. založil hřebčín. Rudolf II. mu 6. března 1579 udělil statut císařského dvorního hřebčína. Od počátku 17. století se tu chovají starokladrubští koně určení pro slavnostní kočárovou službu habsburského dvora. Jejich chov proměnil okolí v promyšlený celek pastvin, alejí, vodních kanálů, lesů a starých ramen Labe. Historické jádro tvoří stáje, zámek a kostel sv. Václava a Leopolda. Roku 2019 byla krajina chovu a výcviku ceremoniálních kočárových koní zapsána na seznam světového dědictví UNESCO. Tradice zde není jen minulostí: starokladrubští koně se stále chovají a dál utvářejí každodenní život Polabí.",
    "factLabel": "Věděli jste?",
    "fact": "Rudolf II. udělil hřebčínu 6. března 1579 statut císařského dvorního hřebčína; právě tento rok se považuje za datum jeho založení.",
    "imageAlt": "Starokladrubské klisny a hříbata v historické stáji Národního hřebčína v Kladrubech nad Labem",
    "back": "Zpět na Východní Čechy"
  },
  "de": {
    "locale": "de_DE",
    "title": "Kladruby nad Labem – Heimat der Altkladruber und UNESCO-Kulturlandschaft | Europe Explorer",
    "description": "Entdecken Sie Kladruby nad Labem mit dem kaiserlichen Hofgestüt von 1579 und der UNESCO-Kulturlandschaft aus Weiden, Alleen und historischen Stallungen.",
    "kicker": "Eine Landschaft, seit Jahrhunderten von Pferden geprägt",
    "lead": "In der Elbniederung verbinden sich ein historisches Gestüt, die Altkladruber Pferde und eine bewusst gestaltete Kulturlandschaft zu einem außergewöhnlichen Erbe.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte das Gestüt, historische Gebäude, Alleen und die Landschaft an der Elbe.",
    "cta": "Kladruby nad Labem entdecken",
    "storyTitle": "Eine Landschaft für kaiserliche Pferde",
    "story": "Kladruby nad Labem ist ein Ort, dessen Landschaft seit Jahrhunderten auf Pferde abgestimmt wird. Die Siedlung ist 1295 urkundlich erwähnt; 1563 gründete Kaiser Maximilian II. hier ein Gestüt. Am 6. März 1579 erhob Rudolf II. es zum Kaiserlichen Hofgestüt. Seit dem frühen 17. Jahrhundert werden Altkladruber für den zeremoniellen Kutschendienst am Habsburger Hof gezüchtet. Die Pferdezucht prägte die Umgebung: Weiden, Alleen, Wassergräben, Wälder und alte Elbarme bilden ein gestaltetes Ganzes. Zum historischen Kern gehören Stallungen, Schloss und die Kirche St. Wenzel und Leopold. 2019 wurde die Landschaft für Zucht und Ausbildung zeremonieller Kutschpferde in die UNESCO-Welterbeliste aufgenommen. Die Tradition lebt weiter: Altkladruber werden noch immer hier gezüchtet.",
    "factLabel": "Schon gewusst?",
    "fact": "Rudolf II. erhob das Gestüt am 6. März 1579 zum Kaiserlichen Hofgestüt – dieses Datum gilt als sein Gründungsjahr.",
    "imageAlt": "Altkladruber Stuten und Fohlen in einem historischen Stall des Nationalgestüts Kladruby nad Labem",
    "back": "Zurück nach Ostböhmen"
  },
  "en": {
    "locale": "en_US",
    "title": "Kladruby nad Labem – home of the Old Kladruber and a UNESCO landscape | Europe Explorer",
    "description": "Discover Kladruby nad Labem, the Imperial Court Stud founded in 1579 and its UNESCO-listed landscape of pastures, avenues and historic stables.",
    "kicker": "A landscape shaped by horses for centuries",
    "lead": "In the Elbe lowlands, a historic stud farm, the Old Kladruber horse and a carefully designed landscape come together in a remarkable European heritage site.",
    "support": "Explore the stud farm, historic buildings, tree-lined avenues and the Elbe landscape on the Europe Explorer map.",
    "cta": "Explore Kladruby nad Labem",
    "storyTitle": "A landscape designed for imperial horses",
    "story": "Kladruby nad Labem is a place where the landscape has been shaped around horses for centuries. The settlement is documented in 1295; in 1563, Emperor Maximilian II founded a stud farm here. On 6 March 1579, Rudolf II made it an Imperial Court Stud. Since the early 17th century, Old Kladruber horses have been bred for ceremonial carriage service at the Habsburg court. Their breeding shaped the countryside: pastures, avenues, water channels, woods and old bends of the Elbe form a carefully composed landscape. The historic heart includes the stables, château and Church of St Wenceslas and Leopold. In 2019, the landscape for breeding and training ceremonial carriage horses joined the UNESCO World Heritage List. The tradition remains alive: Old Kladrubers are still bred here.",
    "factLabel": "Did you know?",
    "fact": "On 6 March 1579, Rudolf II granted the stud the status of an Imperial Court Stud; the date is regarded as its foundation.",
    "imageAlt": "Old Kladruber mares and foals inside a historic stable at the National Stud in Kladruby nad Labem",
    "back": "Back to East Bohemia"
  },
  "es": {
    "locale": "es_ES",
    "title": "Kladruby nad Labem – caballos Kladruber y paisaje UNESCO | Europe Explorer",
    "description": "Descubre Kladruby nad Labem, la yeguada imperial fundada en 1579 y su paisaje de praderas, avenidas y cuadras inscrito por la UNESCO.",
    "kicker": "Un paisaje modelado por los caballos durante siglos",
    "lead": "En la llanura del Elba, una yeguada histórica, los caballos Kladruber y un paisaje diseñado con esmero forman un patrimonio europeo excepcional.",
    "support": "Explora en el mapa de Europe Explorer la yeguada, sus edificios históricos, las avenidas y el paisaje del Elba.",
    "cta": "Explorar Kladruby nad Labem",
    "storyTitle": "Un paisaje concebido para los caballos imperiales",
    "story": "Kladruby nad Labem es un lugar donde el paisaje lleva siglos adaptándose a los caballos. El asentamiento aparece documentado en 1295; en 1563, el emperador Maximiliano II fundó aquí una yeguada. El 6 de marzo de 1579, Rodolfo II la convirtió en Yeguada Imperial. Desde comienzos del siglo XVII se crían caballos Kladruber para los carruajes ceremoniales de los Habsburgo. Esta actividad transformó el entorno: praderas, avenidas, canales, bosques y antiguos meandros del Elba forman un paisaje planificado. El núcleo histórico reúne cuadras, palacio e iglesia de San Wenceslao y San Leopoldo. En 2019, el paisaje para la cría y el entrenamiento de caballos de carruaje ceremonial ingresó en la Lista del Patrimonio Mundial de la UNESCO. La tradición sigue viva: los caballos aún se crían aquí.",
    "factLabel": "¿Sabías que…?",
    "fact": "El 6 de marzo de 1579, Rodolfo II concedió a la yeguada el rango de Yeguada Imperial de la Corte; esa fecha se considera su fundación.",
    "imageAlt": "Yeguas y potros Kladruber en una cuadra histórica de la Yeguada Nacional de Kladruby nad Labem",
    "back": "Volver a Bohemia Oriental"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Kladruby nad Labem – chevaux Kladruber et paysage UNESCO | Europe Explorer",
    "description": "Découvrez Kladruby nad Labem, son haras impérial fondé en 1579 et son paysage de pâturages, d’allées et d’écuries inscrit à l’UNESCO.",
    "kicker": "Un paysage façonné par les chevaux depuis des siècles",
    "lead": "Dans la plaine de l’Elbe, un haras historique, les chevaux Kladruber et un paysage soigneusement composé forment un patrimoine européen remarquable.",
    "support": "Explorez sur la carte Europe Explorer le haras, ses bâtiments historiques, ses allées et les paysages de l’Elbe.",
    "cta": "Explorer Kladruby nad Labem",
    "storyTitle": "Un paysage conçu pour les chevaux impériaux",
    "story": "Kladruby nad Labem est un lieu où le paysage est façonné depuis des siècles par les chevaux. Le village est attesté dès 1295 ; en 1563, l’empereur Maximilien II y fonde un haras. Le 6 mars 1579, Rodolphe II lui accorde le statut de haras impérial. Depuis le début du XVIIe siècle, on y élève des chevaux Kladruber pour les attelages cérémoniels des Habsbourg. Cette activité a dessiné les alentours : pâturages, allées, canaux, bois et anciens bras de l’Elbe composent un paysage organisé. Le cœur historique comprend les écuries, le château et l’église Saint-Venceslas-et-Saint-Léopold. En 2019, ce paysage dédié aux chevaux d’attelage cérémoniels est inscrit au patrimoine mondial de l’UNESCO. La tradition reste vivante : les Kladruber sont toujours élevés ici.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le 6 mars 1579, Rodolphe II accorda au haras le statut de haras impérial de la Cour ; cette date marque sa fondation.",
    "imageAlt": "Juments et poulains Kladruber dans une écurie historique du haras national de Kladruby nad Labem",
    "back": "Retour en Bohême orientale"
  },
  "it": {
    "locale": "it_IT",
    "title": "Kladruby nad Labem – cavalli Kladruber e paesaggio UNESCO | Europe Explorer",
    "description": "Scopri Kladruby nad Labem, l’allevamento imperiale fondato nel 1579 e il paesaggio di pascoli, viali e scuderie riconosciuto dall’UNESCO.",
    "kicker": "Un paesaggio modellato dai cavalli da secoli",
    "lead": "Nella pianura dell’Elba, un allevamento storico, i cavalli Kladruber e un paesaggio progettato con cura formano un patrimonio europeo unico.",
    "support": "Esplora sulla mappa di Europe Explorer l’allevamento, gli edifici storici, i viali alberati e il paesaggio dell’Elba.",
    "cta": "Esplora Kladruby nad Labem",
    "storyTitle": "Un paesaggio progettato per i cavalli imperiali",
    "story": "Kladruby nad Labem è un luogo in cui il paesaggio è modellato da secoli attorno ai cavalli. L’insediamento è documentato dal 1295; nel 1563 l’imperatore Massimiliano II fondò qui un allevamento. Il 6 marzo 1579 Rodolfo II gli conferì lo status di allevamento imperiale di corte. Dall’inizio del XVII secolo vi si allevano cavalli Kladruber per le carrozze cerimoniali degli Asburgo. L’attività ha plasmato il territorio: pascoli, viali, canali, boschi e antichi meandri dell’Elba formano un paesaggio progettato. Il nucleo storico comprende scuderie, castello e chiesa di San Venceslao e San Leopoldo. Nel 2019 il paesaggio dei cavalli da carrozza cerimoniali è entrato nella Lista del Patrimonio Mondiale UNESCO. La tradizione continua: i Kladruber sono ancora allevati qui.",
    "factLabel": "Lo sapevi?",
    "fact": "Il 6 marzo 1579 Rodolfo II conferì all’allevamento lo status di allevamento imperiale di corte: la data è considerata quella della fondazione.",
    "imageAlt": "Fattrici e puledri Kladruber in una scuderia storica dell’allevamento nazionale di Kladruby nad Labem",
    "back": "Torna in Boemia orientale"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Kladruby nad Labem – Old Kladruber-paarden en UNESCO-landschap | Europe Explorer",
    "description": "Ontdek Kladruby nad Labem, de keizerlijke stoeterij uit 1579 en het UNESCO-landschap met weiden, lanen en historische stallen.",
    "kicker": "Een landschap dat al eeuwen door paarden wordt gevormd",
    "lead": "In het Elbedal komen een historische stoeterij, de Old Kladruber en een zorgvuldig ontworpen landschap samen in bijzonder Europees erfgoed.",
    "support": "Verken op de Europe Explorer-kaart de stoeterij, historische gebouwen, lanen en het landschap langs de Elbe.",
    "cta": "Ontdek Kladruby nad Labem",
    "storyTitle": "Een landschap ontworpen voor keizerlijke paarden",
    "story": "Kladruby nad Labem is een plaats waar het landschap al eeuwenlang rond paarden is gevormd. De nederzetting wordt vermeld in 1295; in 1563 stichtte keizer Maximiliaan II hier een stoeterij. Op 6 maart 1579 verhief Rudolf II haar tot Keizerlijke Hofstoeterij. Sinds het begin van de zeventiende eeuw worden hier Old Kladruber-paarden gefokt voor ceremoniële koetsdiensten aan het Habsburgse hof. De fokkerij vormde de omgeving: weiden, lanen, watergangen, bossen en oude armen van de Elbe vormen samen een ontworpen landschap. Tot de historische kern behoren stallen, kasteel en de kerk van Sint-Wenceslaus en Sint-Leopold. In 2019 werd dit landschap voor ceremoniële koetspaarden opgenomen op de Werelderfgoedlijst van UNESCO. De traditie leeft voort: de paarden worden hier nog altijd gefokt.",
    "factLabel": "Wist je dat?",
    "fact": "Op 6 maart 1579 verhief Rudolf II de stoeterij tot Keizerlijke Hofstoeterij; deze datum geldt als haar oprichtingsjaar.",
    "imageAlt": "Old Kladruber-merries en veulens in een historische stal van de Nationale Stoeterij in Kladruby nad Labem",
    "back": "Terug naar Oost-Bohemen"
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'cz-east-bohemia' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Východní Čechy'
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/czechia'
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
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Kladruby nad Labem</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Kladruby nad Labem',
      alternateName: ['Kladruby', 'Kladruby nad der Elbe', 'Kladrub'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 50.057773, longitude: 15.486188 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Pardubice Region, Czechia' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
        { '@type': 'ListItem', position: 3, name: 'Kladruby nad Labem', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kladruby nad Labem</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/czechia'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
