import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/blansko'
const CENTER = { lat: '49.36175', lon: '16.64461', zoom: '16' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Blansko_-_n%C3%A1m%C4%9Bst%C3%AD_Republiky_04.jpg/1280px-Blansko_-_n%C3%A1m%C4%9Bst%C3%AD_Republiky_04.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Blansko_-_n%C3%A1m%C4%9Bst%C3%AD_Republiky_04.jpg',
  author: 'Petr1888',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Jižní Morava', de: 'Südmähren', en: 'South Moravia',
  es: 'Moravia del Sur', fr: 'Moravie du Sud',
  it: 'Moravia meridionale', nl: 'Zuid-Moravië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Blansko – brána Moravského krasu, zámek a tradice železářství | Europe Explorer",
    "description": "Poznejte Blansko: renesanční zámek, Muzeum Blanenska, kostel sv. Martina, dřevěný kostelík i příběh slavné umělecké litiny.",
    "kicker": "Město železa, umělecké litiny a vstupní brána do Moravského krasu",
    "lead": "Blansko spojuje průmyslové dědictví s renesančním zámkem a neobvyklými sakrálními památkami. Zároveň je přirozeným výchozím bodem pro výpravy do Moravského krasu.",
    "support": "Prozkoumejte historické centrum Blanska a okolní zajímavá místa přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Od středověkých osad k městu proslulému uměleckou litinou",
    "story": "Blansko leží v údolí Svitavy a jeho středověký příběh se odvíjel na obou březích řeky. První písemná zmínka pochází z roku 1136; Nové Blansko vzniklo na protějším břehu koncem 13. století a obě části se spojily roku 1526. Roku 1580 získalo Blansko status městečka, v roce 1905 bylo povýšeno na město. Jeho další rozvoj určilo železářství: hrabě Gellhorn zde roku 1698 založil železárny, které později rozvíjel rod Salmů. V první polovině 19. století proslavila město umělecká litina s jemnými dekorativními tvary. Renesanční zámek, přestavěný roku 1604, dnes hostí Muzeum Blanenska a připomíná také lékaře a archeologa Jindřicha Wankela. K pozoruhodnostem patří barokní kostel sv. Martina s historickým zvonem Poledníkem i dřevěný kostelík sv. Paraskivy, přenesený roku 1936 z Podkarpatské Rusi.",
    "factLabel": "Věděli jste?",
    "fact": "Dřevěný kostelík sv. Paraskivy pochází z obce Nižné Seliště v dnešní Zakarpatské oblasti. Stavěl se v letech 1601–1641 a do Blanska byl přenesen roku 1936. Patří k nejstarším stavbám svého druhu v Česku.",
    "imageAlt": "Náměstí Republiky v Blansku s budovou městského úřadu",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Blansko – Tor zum Mährischen Karst, Schloss und Kunstguss | Europe Explorer",
    "description": "Entdecken Sie Blansko mit Renaissance-Schloss, Museum, Martinskirche, einer einzigartigen Holzkirche und der Geschichte des Kunstgusses.",
    "kicker": "Eine Stadt der Eisenkunst und das Tor zum Mährischen Karst",
    "lead": "Blansko verbindet industrielles Erbe mit einem Renaissanceschloss und ungewöhnlichen Sakralbauten. Zugleich ist die Stadt ein natürlicher Ausgangspunkt für Ausflüge in den Mährischen Karst.",
    "support": "Entdecken Sie die historische Mitte von Blansko und interessante Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Von mittelalterlichen Siedlungen zur Stadt des Kunstgusses",
    "story": "Blansko liegt im Tal der Svitava. Die erste schriftliche Erwähnung stammt aus dem Jahr 1136; Neu-Blansko entstand am gegenüberliegenden Ufer im späten 13. Jahrhundert, beide Teile wurden 1526 vereinigt. Marktrecht erhielt Blansko 1580, Stadtrecht 1905. Die Eisenindustrie prägte den Ort: Graf Gellhorn gründete hier 1698 ein Eisenwerk, das später von der Familie Salm ausgebaut wurde. Im 19. Jahrhundert machte vor allem die kunstvolle Gusseisenproduktion Blansko bekannt. Das 1604 im Renaissancestil umgebaute Schloss beherbergt heute das Museum der Region Blansko und erinnert an den Arzt und Archäologen Jindřich Wankel. Sehenswert sind auch die barocke Martinskirche mit der Glocke Poledník und die hölzerne Kirche der heiligen Paraskeva, die 1936 aus der Karpatenukraine hierher gebracht wurde.",
    "factLabel": "Schon gewusst?",
    "fact": "Die Holzkirche der heiligen Paraskeva stammt aus Nyžné Selyšče in der heutigen Karpatenukraine. Sie wurde 1601–1641 errichtet und 1936 nach Blansko gebracht.",
    "imageAlt": "Der Platz náměstí Republiky in Blansko mit dem Gebäude der Stadtverwaltung",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Blansko – Gateway to the Moravian Karst, chateau and ironwork | Europe Explorer",
    "description": "Discover Blansko: its Renaissance chateau, regional museum, St Martin’s Church, remarkable wooden church and artistic cast-iron heritage.",
    "kicker": "A town shaped by iron, artistic casting and the Moravian Karst",
    "lead": "Blansko brings together industrial heritage, a Renaissance chateau and unusual historic churches. It is also a natural starting point for exploring the nearby Moravian Karst.",
    "support": "Explore Blansko’s historic centre and nearby places of interest on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "From medieval settlements to a town famed for artistic cast iron",
    "story": "Blansko grew in the valley of the Svitava River. First recorded in 1136, it developed on both banks: New Blansko arose on the opposite side in the late 13th century, and the two settlements united in 1526. The town’s later identity was shaped by ironmaking. Count Gellhorn founded an ironworks here in 1698, later expanded under the Salm family; in the 19th century, Blansko became known for its finely crafted artistic cast iron. The Renaissance chateau, remodelled in 1604, now houses the Museum of the Blansko Region and recalls physician and archaeologist Jindřich Wankel. Other distinctive landmarks include the Baroque Church of St Martin, with its historic Poledník bell, and the wooden Church of St Paraskeva, brought from Subcarpathian Ruthenia in 1936. Blansko received town status in 1905.",
    "factLabel": "Did you know?",
    "fact": "The wooden Church of St Paraskeva came from Nyzhnie Selyshche in today’s Zakarpattia region. Built between 1601 and 1641, it was moved to Blansko in 1936 and is among the oldest buildings of its type in Czechia.",
    "imageAlt": "Náměstí Republiky in Blansko with the town administration building",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Blansko – puerta al Karst de Moravia, castillo y fundición artística | Europe Explorer",
    "description": "Descubre Blansko: su castillo renacentista, museo regional, iglesia de San Martín, templo de madera y tradición de hierro artístico.",
    "kicker": "Una ciudad marcada por el hierro y la puerta del Karst de Moravia",
    "lead": "Blansko combina patrimonio industrial, un castillo renacentista y templos históricos singulares. También es un punto de partida natural para conocer el cercano Karst de Moravia.",
    "support": "Explora el centro histórico de Blansko y los lugares de interés de sus alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "De los asentamientos medievales a la ciudad del hierro artístico",
    "story": "Blansko creció en el valle del río Svitava. La primera mención escrita data de 1136; Nuevo Blansko surgió en la orilla opuesta a finales del siglo XIII y ambos asentamientos se unieron en 1526. La industria del hierro marcó su identidad: el conde Gellhorn fundó aquí una ferrería en 1698, ampliada después por la familia Salm. Durante el siglo XIX, la ciudad se hizo célebre por su fundición artística. El castillo renacentista, remodelado en 1604, alberga hoy el Museo de la Región de Blansko y recuerda al médico y arqueólogo Jindřich Wankel. Destacan también la iglesia barroca de San Martín, con su campana histórica Poledník, y la iglesia de madera de Santa Paraskeva, trasladada desde la Rutenia subcarpática en 1936. Blansko obtuvo el rango de ciudad en 1905.",
    "factLabel": "¿Sabías que…?",
    "fact": "La iglesia de madera de Santa Paraskeva procede de Nyzhnie Selyshche, en la actual región ucraniana de Zakarpatia. Se construyó entre 1601 y 1641 y fue trasladada a Blansko en 1936.",
    "imageAlt": "La plaza Náměstí Republiky de Blansko y el edificio del ayuntamiento",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Blansko – porte du Karst morave, château et fonte d’art | Europe Explorer",
    "description": "Découvrez Blansko : son château Renaissance, son musée régional, l’église Saint-Martin, une église en bois remarquable et la fonte d’art.",
    "kicker": "Une ville façonnée par le fer et aux portes du Karst morave",
    "lead": "Blansko associe patrimoine industriel, château Renaissance et édifices religieux singuliers. La ville constitue aussi un point de départ naturel pour découvrir le Karst morave voisin.",
    "support": "Explorez le centre historique de Blansko et les lieux intéressants des environs sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Des villages médiévaux à la ville de la fonte d’art",
    "story": "Blansko s’est développé dans la vallée de la Svitava. La première mention écrite date de 1136 ; la Nouvelle Blansko s’est formée sur l’autre rive à la fin du XIIIe siècle, et les deux communautés ont été réunies en 1526. La métallurgie a marqué son identité : le comte Gellhorn y fonda une forge en 1698, ensuite développée par la famille Salm. Au XIXe siècle, la ville devint célèbre pour sa fonte d’art aux motifs délicats. Le château Renaissance, remanié en 1604, abrite le musée de la région de Blansko et évoque le médecin et archéologue Jindřich Wankel. Parmi les monuments remarquables figurent l’église baroque Saint-Martin, avec sa cloche historique Poledník, et l’église en bois Sainte-Parascève, transférée de Ruthénie subcarpathique en 1936. Blansko obtint le statut de ville en 1905.",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’église en bois Sainte-Parascève vient de Nyžné Selyšče, dans l’actuelle région ukrainienne de Transcarpatie. Construite entre 1601 et 1641, elle fut transférée à Blansko en 1936.",
    "imageAlt": "La place náměstí Republiky à Blansko et le bâtiment de l’administration municipale",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Blansko – porta del Carso moravo, castello e ghisa artistica | Europe Explorer",
    "description": "Scopri Blansko: il castello rinascimentale, il museo regionale, la chiesa di San Martino, una chiesa lignea e la tradizione della ghisa artistica.",
    "kicker": "Una città segnata dal ferro e porta del Carso moravo",
    "lead": "Blansko unisce il patrimonio industriale a un castello rinascimentale e a edifici sacri insoliti. È anche un punto di partenza naturale per esplorare il vicino Carso moravo.",
    "support": "Esplora il centro storico di Blansko e i luoghi interessanti nei dintorni sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Dagli insediamenti medievali alla città della ghisa artistica",
    "story": "Blansko nacque nella valle del fiume Svitava. La prima menzione scritta risale al 1136; il Nuovo Blansko sorse sulla riva opposta alla fine del XIII secolo e i due insediamenti furono uniti nel 1526. La lavorazione del ferro segnò la sua identità: il conte Gellhorn fondò qui una ferriera nel 1698, poi ampliata dalla famiglia Salm. Nell’Ottocento Blansko divenne famosa per la ghisa artistica dalle raffinate forme decorative. Il castello rinascimentale, ristrutturato nel 1604, ospita oggi il Museo della regione di Blansko e ricorda il medico e archeologo Jindřich Wankel. Tra i monumenti figurano la chiesa barocca di San Martino, con la storica campana Poledník, e la chiesa lignea di Santa Paraskeva, trasferita dalla Rutenia subcarpatica nel 1936. Blansko ottenne il titolo di città nel 1905.",
    "factLabel": "Lo sapevi?",
    "fact": "La chiesa lignea di Santa Paraskeva proviene da Nyzhnie Selyshche, nell’attuale regione ucraina della Transcarpazia. Costruita tra il 1601 e il 1641, fu trasferita a Blansko nel 1936.",
    "imageAlt": "Piazza náměstí Republiky a Blansko con l’edificio dell’amministrazione comunale",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Blansko – poort naar de Moravische Karst, kasteel en kunstgietwerk | Europe Explorer",
    "description": "Ontdek Blansko: het renaissancekasteel, streekmuseum, de Sint-Martinuskerk, een bijzondere houten kerk en de traditie van artistiek gietijzer.",
    "kicker": "Een stad van ijzer, kunstgietwerk en de poort naar de Moravische Karst",
    "lead": "Blansko verbindt industrieel erfgoed met een renaissancekasteel en bijzondere historische kerken. De stad is bovendien een natuurlijk vertrekpunt voor uitstapjes naar de nabijgelegen Moravische Karst.",
    "support": "Verken het historische centrum van Blansko en interessante plekken in de omgeving op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Van middeleeuwse nederzettingen tot stad van artistiek gietijzer",
    "story": "Blansko ontstond in het dal van de Svitava. Al in 1136 wordt de plaats genoemd; Nieuw-Blansko groeide vanaf het einde van de dertiende eeuw op de tegenoverliggende oever en beide delen werden in 1526 verenigd. De ijzerindustrie bepaalde het karakter: graaf Gellhorn stichtte hier in 1698 een ijzerwerk, later uitgebouwd door de familie Salm. In de negentiende eeuw werd Blansko bekend om zijn verfijnde artistieke gietijzer. Het renaissanceslot, verbouwd in 1604, huisvest het Museum van de regio Blansko en herinnert aan arts en archeoloog Jindřich Wankel. Bijzondere bezienswaardigheden zijn de barokke Sint-Martinuskerk met klok Poledník en de houten kerk van Sint-Paraskeva, die in 1936 vanuit Subkarpatisch Roethenië naar Blansko werd overgebracht. Blansko kreeg stadsrechten in 1905.",
    "factLabel": "Wist je dat?",
    "fact": "De houten kerk van Sint-Paraskeva komt uit Nyzhnie Selyshche in de huidige Oekraïense regio Transkarpatië. De bouw duurde van 1601 tot 1641; in 1936 werd de kerk naar Blansko overgebracht.",
    "imageAlt": "Het plein náměstí Republiky in Blansko met het gebouw van het gemeentebestuur",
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
    '<a href="/' + lang + '/places/czechia/south-moravia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Blansko</span></nav>'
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
      name: 'Blansko',
      alternateName: ['Blansko'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'South Moravian Region, Czechia' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.36175, longitude: 16.64461 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/south-moravia' },
        { '@type': 'ListItem', position: 3, name: 'Blansko', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-blansko')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + escapeHtml(t.title) + '"><meta name="twitter:description" content="' + escapeHtml(t.description) + '"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Blansko</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="853" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
