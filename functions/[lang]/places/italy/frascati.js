import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/italy/frascati'
const CENTER = { lat: '41.80766', lon: '12.68034', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Itálie', de: 'Italien', en: 'Italy', es: 'Italia', fr: 'Italie', it: 'Italia', nl: 'Italië' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Villa_Aldobrandini_Frascati.jpg/1280px-Villa_Aldobrandini_Frascati.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Villa_Aldobrandini_Frascati.jpg',
  author: 'RobMan69',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_IT', title: 'Frascati – Villa Aldobrandini a město vína v Castelli Romani | Europe Explorer',
    description: 'Objevte Frascati: Villa Aldobrandini, historické centrum, katedrálu sv. Petra, příběh starověkého Tuscula a místní bílé víno.',
    kicker: 'Město renesančních vil, výhledů na Řím a vína z Albanských vrchů',
    lead: 'Nad Římem, na svazích Albanských vrchů, leží Frascati – město, kde se někdejší římská krajina proměnila v elegantní letní sídlo šlechty. Jeho dominantou je Villa Aldobrandini, zatímco historické centrum kolem Piazza San Pietro si uchovává vlastní osobitý rytmus.',
    support: 'Na mapě Europe Exploreru můžete objevovat historické centrum Frascati, jeho vily i další místa v okolí Castelli Romani.',
    cta: 'Prozkoumat na mapě', storyTitle: 'Z útočiště po pádu Tuscula k vilám římské aristokracie',
    story: "Frascati má v názvu možná ozvěnu přístřešků z větví, jeho dějiny však sahají do krajiny někdejšího Tuscula a římských vil. Když bylo Tusculum roku 1191 zničeno, část obyvatel našla útočiště v osadě pod kopcem a ta postupně vyrostla v nové město. Roku 1538 jí papež Pavel III. udělil titul civitas a jméno Tusculum Novum. Od druhé poloviny 16. století si tu římské rody a církevní hodnostáři stavěli reprezentativní vily. Nejvýraznější z nich, Villa Aldobrandini, se zvedá nad městem v terasách a zahradách s vodními prvky. Frascati se stalo zastávkou cestovatelů Grand Tour a roku 1856 získalo první železniční spojení v oblasti Castelli Romani. Vlak přivážel návštěvníky za místním bílým vínem a do fraschette, tradičních hostinců, kde se dodnes potkává jídlo, víno a společenský život.",
    factLabel: 'Věděli jste?', fact: 'Železniční trať z Říma do Frascati byla otevřena roku 1856 a patřila k prvním v Itálii.',
    imageAlt: 'Villa Aldobrandini s terasovitými zahradami nad městem Frascati',
    photoCredit: 'Foto: RobMan69 · Wikimedia Commons', back: 'Zpět na Itálii'
  },
  de: {
    locale: 'de_IT', title: 'Frascati – Villa Aldobrandini und die Weinstadt der Castelli Romani | Europe Explorer',
    description: 'Entdecken Sie Frascati mit der Villa Aldobrandini, der Altstadt, dem Petersdom, der Geschichte von Tusculum und dem lokalen Weißwein.',
    kicker: 'Renaissancevillen, Rom-Panoramen und Wein an den Albaner Bergen',
    lead: 'Oberhalb von Rom, an den Hängen der Albaner Berge, liegt Frascati. Aus einer Landschaft römischer Landgüter wurde ein eleganter Sommersitz des Adels. Die Villa Aldobrandini prägt das Stadtbild, während sich das historische Zentrum um die Piazza San Pietro gruppiert.',
    support: 'Entdecken Sie auf der Europe-Explorer-Karte die Altstadt, die Villen und weitere Orte in den Castelli Romani.',
    cta: 'Auf der Karte entdecken', storyTitle: 'Vom Zufluchtsort nach dem Fall Tusculums zu den Villen des Adels',
    story: "Der Name Frascati erinnert an Hütten aus Reisig; seine Geschichte reicht bis zum antiken Tusculum und römischen Landvillen zurück. Als Tusculum 1191 zerstört wurde, fanden Bewohner Zuflucht in der Siedlung am Hang, aus der eine Stadt entstand. 1538 verlieh Papst Paul III. Frascati den Rang einer Civitas und den Namen Tusculum Novum. Seit dem späten 16. Jahrhundert errichteten Kirchenfürsten und römische Adelsfamilien hier Villen. Die bekannteste ist die Villa Aldobrandini mit Terrassen, Gärten und Wasserspielen hoch über der Stadt. Frascati wurde zu einem Halt der Grand Tour. 1856 erhielt es als erster Ort der Castelli Romani eine Bahnverbindung nach Rom. Sie brachte Besucher zum lokalen Weißwein und in die Fraschette, Lokale, in denen Essen und Geselligkeit zusammengehören.",
    factLabel: 'Schon gewusst?', fact: 'Die Bahnstrecke von Rom nach Frascati wurde 1856 eröffnet und gehörte zu den ersten in Italien.',
    imageAlt: 'Villa Aldobrandini mit ihren terrassierten Gärten oberhalb von Frascati',
    photoCredit: 'Foto: RobMan69 · Wikimedia Commons', back: 'Zurück zu Italien'
  },
  en: {
    locale: 'en_IT', title: 'Frascati – Villa Aldobrandini and the wine town of the Castelli Romani | Europe Explorer',
    description: 'Explore Frascati, from Villa Aldobrandini and the historic centre to St Peter’s Cathedral, ancient Tusculum and local white wine.',
    kicker: 'Renaissance villas, views towards Rome and wine from the Alban Hills',
    lead: 'Above Rome, on the slopes of the Alban Hills, Frascati grew from a landscape of Roman estates into an elegant retreat for the city’s elite. Villa Aldobrandini dominates the hillside, while the historic centre gathers around Piazza San Pietro.',
    support: 'Continue exploring Frascati’s historic centre, villas and the wider Castelli Romani on the Europe Explorer map.',
    cta: 'Explore on the map', storyTitle: 'From refuge after Tusculum to the villas of Roman nobility',
    story: "Frascati may take its name from shelters made of branches, but its story reaches back to ancient Tusculum and the Roman villas on these hills. When Tusculum was destroyed in 1191, some residents took refuge in the settlement below, which gradually grew into a new town. In 1538 Pope Paul III granted Frascati the title of civitas and the name Tusculum Novum. From the late sixteenth century, church dignitaries and Roman noble families built grand residences here. The most striking, Villa Aldobrandini, rises above the town amid terraces, gardens and fountains. Frascati became a stop on the Grand Tour. In 1856 it gained the first railway connection in the Castelli Romani, bringing visitors from Rome for its white wine and fraschette, traditional taverns where food and social life still meet.",
    factLabel: 'Did you know?', fact: 'The railway from Rome to Frascati opened in 1856 and was among the first in Italy.',
    imageAlt: 'Villa Aldobrandini and its terraced gardens above the town of Frascati',
    photoCredit: 'Photo: RobMan69 · Wikimedia Commons', back: 'Back to Italy'
  },
  es: {
    locale: 'es_IT', title: 'Frascati – Villa Aldobrandini y la ciudad del vino de los Castelli Romani | Europe Explorer',
    description: 'Descubre Frascati: Villa Aldobrandini, el centro histórico, la catedral de San Pedro, la antigua Tusculum y el vino local.',
    kicker: 'Villas renacentistas, vistas hacia Roma y vinos de los Montes Albanos',
    lead: 'Por encima de Roma, en las laderas de los Montes Albanos, Frascati pasó de ser un paisaje de fincas romanas a convertirse en un elegante refugio de la aristocracia. Villa Aldobrandini domina la ciudad, cuyo centro histórico se articula alrededor de Piazza San Pietro.',
    support: 'Sigue descubriendo el centro histórico, las villas y los alrededores de los Castelli Romani en el mapa de Europe Explorer.',
    cta: 'Explorar en el mapa', storyTitle: 'Del refugio tras la caída de Tusculum a las villas de la nobleza romana',
    story: "El nombre de Frascati quizá recuerde cabañas de ramas, pero su historia se remonta a la antigua Tusculum y a las villas romanas de estas colinas. Tras su destrucción en 1191, algunos habitantes buscaron refugio en el asentamiento inferior, que creció hasta convertirse en una nueva ciudad. En 1538, el papa Pablo III le concedió el título de civitas y el nombre de Tusculum Novum. Desde finales del siglo XVI, dignatarios eclesiásticos y nobles romanos levantaron aquí villas. La más destacada es Villa Aldobrandini, elevada sobre la ciudad entre terrazas, jardines y fuentes. Frascati fue una parada del Grand Tour. En 1856 obtuvo la primera conexión ferroviaria de los Castelli Romani, que atrajo visitantes por su vino blanco y sus fraschette, tabernas donde se comparten comida y conversación.",
    factLabel: '¿Sabías que…?', fact: 'La línea ferroviaria entre Roma y Frascati se inauguró en 1856 y fue una de las primeras de Italia.',
    imageAlt: 'Villa Aldobrandini con sus jardines en terrazas sobre la ciudad de Frascati',
    photoCredit: 'Foto: RobMan69 · Wikimedia Commons', back: 'Volver a Italia'
  },
  fr: {
    locale: 'fr_IT', title: 'Frascati – Villa Aldobrandini et la ville du vin des Castelli Romani | Europe Explorer',
    description: 'Découvrez Frascati : Villa Aldobrandini, centre historique, cathédrale Saint-Pierre, ancienne Tusculum et vin local.',
    kicker: 'Villas Renaissance, panoramas sur Rome et vignobles des monts Albains',
    lead: 'Au-dessus de Rome, sur les pentes des monts Albains, Frascati est passée d’un paysage de domaines romains à une élégante résidence de villégiature pour l’aristocratie. La Villa Aldobrandini domine la ville, tandis que le centre historique s’organise autour de la Piazza San Pietro.',
    support: 'Poursuivez la découverte du centre historique, des villas et des environs des Castelli Romani sur la carte Europe Explorer.',
    cta: 'Explorer sur la carte', storyTitle: 'Du refuge après la chute de Tusculum aux villas de la noblesse romaine',
    story: "Le nom de Frascati évoque des abris de branchages, mais son histoire plonge dans l’ancienne Tusculum et les villas romaines de ces collines. Après la destruction de Tusculum en 1191, des habitants se réfugièrent dans le bourg en contrebas, qui devint une nouvelle ville. En 1538, le pape Paul III lui accorda le titre de civitas et le nom de Tusculum Novum. Dès la fin du XVIe siècle, dignitaires ecclésiastiques et familles nobles romaines y firent bâtir des villas. La plus remarquable, la Villa Aldobrandini, domine la ville avec terrasses, jardins et jeux d’eau. Frascati devint une étape du Grand Tour. En 1856, elle reçut la première liaison ferroviaire des Castelli Romani, attirant les visiteurs pour son vin blanc et ses fraschette, tavernes où gastronomie et convivialité se rencontrent.",
    factLabel: 'Le saviez-vous ?', fact: 'La ligne ferroviaire entre Rome et Frascati fut inaugurée en 1856 et comptait parmi les premières d’Italie.',
    imageAlt: 'Villa Aldobrandini et ses jardins en terrasses au-dessus de Frascati',
    photoCredit: 'Photo : RobMan69 · Wikimedia Commons', back: 'Retour à l’Italie'
  },
  it: {
    locale: 'it_IT', title: 'Frascati – Villa Aldobrandini e la città del vino dei Castelli Romani | Europe Explorer',
    description: 'Scopri Frascati: Villa Aldobrandini, il centro storico, la Cattedrale di San Pietro, l’antica Tusculum e il vino locale.',
    kicker: 'Ville rinascimentali, panorami su Roma e vino dei Colli Albani',
    lead: 'Sopra Roma, sui pendii dei Colli Albani, Frascati è passata da un paesaggio di ville romane a raffinato luogo di villeggiatura dell’aristocrazia. Villa Aldobrandini domina la città, mentre il centro storico si raccoglie intorno a Piazza San Pietro.',
    support: 'Continua a esplorare il centro storico, le ville e i dintorni dei Castelli Romani sulla mappa di Europe Explorer.',
    cta: 'Esplora sulla mappa', storyTitle: 'Dal rifugio dopo la caduta di Tusculum alle ville della nobiltà romana',
    story: "Il nome di Frascati richiama forse le capanne di frasche, ma la sua storia affonda le radici nell’antica Tusculum e nelle ville romane di queste colline. Quando Tusculum fu distrutta nel 1191, alcuni abitanti si rifugiarono nell’insediamento sottostante, che divenne una nuova città. Nel 1538 papa Paolo III le conferì il titolo di civitas e il nome di Tusculum Novum. Dalla fine del Cinquecento ecclesiastici e nobili romani vi costruirono sontuose ville. La più scenografica è Villa Aldobrandini, che domina la città con terrazze, giardini e giochi d’acqua. Frascati divenne una tappa del Grand Tour. Nel 1856 ottenne il primo collegamento ferroviario dei Castelli Romani, attirando visitatori per il vino bianco locale e le fraschette, osterie dove cibo e convivialità si incontrano.",
    factLabel: 'Lo sapevi?', fact: 'La ferrovia da Roma a Frascati fu inaugurata nel 1856 e fu tra le prime in Italia.',
    imageAlt: 'Villa Aldobrandini con i suoi giardini terrazzati sopra la città di Frascati',
    photoCredit: 'Foto: RobMan69 · Wikimedia Commons', back: 'Torna all’Italia'
  },
  nl: {
    locale: 'nl_IT', title: 'Frascati – Villa Aldobrandini en de wijnstad van de Castelli Romani | Europe Explorer',
    description: 'Ontdek Frascati: Villa Aldobrandini, het historische centrum, de Sint-Pieterskathedraal, het oude Tusculum en lokale witte wijn.',
    kicker: 'Renaissancevilla’s, uitzicht op Rome en wijn uit de Albanese Heuvels',
    lead: 'Boven Rome, op de hellingen van de Albanese Heuvels, groeide Frascati uit van een landschap met Romeinse landhuizen tot een elegante buitenplaats voor de adel. Villa Aldobrandini torent boven de stad uit; het historische centrum ligt rond Piazza San Pietro.',
    support: 'Ontdek het historische centrum, de villa’s en de omgeving van de Castelli Romani verder op de kaart van Europe Explorer.',
    cta: 'Ontdek op de kaart', storyTitle: 'Van toevlucht na de val van Tusculum tot buitenverblijven van de adel',
    story: "De naam Frascati verwijst mogelijk naar hutten van takken, maar de geschiedenis voert terug tot het oude Tusculum. Toen Tusculum in 1191 werd verwoest, zochten inwoners hun toevlucht in de nederzetting lager op de helling. Die groeide uit tot een nieuwe stad. In 1538 verleende paus Paulus III Frascati de titel civitas en de naam Tusculum Novum. Vanaf het einde van de zestiende eeuw bouwden kerkelijke bestuurders en Romeinse adellijke families hier villa’s. De bekendste is Villa Aldobrandini, met terrassen, tuinen en waterpartijen boven de stad. Frascati werd een halte op de Grand Tour. In 1856 kreeg het als eerste plaats in de Castelli Romani een spoorverbinding met Rome. Die bracht bezoekers voor de wijn en de fraschette, tavernes waar eten en gezelligheid samenkomen.",
    factLabel: 'Wist je dat?', fact: 'De spoorlijn tussen Rome en Frascati werd in 1856 geopend en was een van de eerste in Italië.',
    imageAlt: 'Villa Aldobrandini met de terrastuinen boven de stad Frascati',
    photoCredit: 'Foto: RobMan69 · Wikimedia Commons', back: 'Terug naar Italië'
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'IT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const discovery = await destinationDiscoveryHtml(lang, 'it-frascati')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Frascati', alternateName: ['Tusculum Novum'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Lazio' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: Number(CENTER.lat), longitude: Number(CENTER.lon) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/italy' },
      { '@type': 'ListItem', position: 2, name: 'Frascati', item: canonical }
    ] }
  ]
  const styles = [
    "@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');",
    ":root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}html,body{margin:0;min-width:320px;background:#101c2b;color:#e9edf0}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}",
    ".topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.primary-nav{display:flex;align-items:center;gap:8px}.primary-nav a{padding:8px 11px;color:#c4d0d7;text-decoration:none;font:600 12px Manrope,sans-serif;border:1px solid #34495b;border-radius:4px}.primary-nav a:hover,.primary-nav a:focus-visible{color:#f2a65a;border-color:#f2a65a}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}",
    ".hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:28px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb:before{content:'';width:25px;height:1px;background:#f2a65a}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}",
    ".story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}",
    "@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}"
  ].join('')
  const html = [
    '<!doctype html><html lang="' + lang + '"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>' + styles + '</style></head><body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark" aria-hidden="true">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="primary-nav" aria-label="Primary navigation"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a></nav><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero" aria-labelledby="page-title"><nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + '/places/italy">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Frascati</span></nav>',
    '<div class="hero-grid"><div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1 id="page-title">Frascati</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" alt="' + escapeHtml(t.imageAlt) + '" width="1280" height="854" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">' + escapeHtml(t.photoCredit) + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + escapeHtml(PHOTO.license) + '</a></figcaption></figure></div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><aside class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</aside></article></section>',
    discovery, '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/' + lang + '/places/italy">' + escapeHtml(t.back) + ' ↗</a></footer></div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
