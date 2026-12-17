const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/prague/old-town-square'
const NAME = 'Staroměstské náměstí'
const CENTER = { lat: '50.0870', lon: '14.4206', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = { cs: 'Česko', de: 'Tschechien', en: 'Czechia', es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië' }
const CITY = { cs: 'Praha', de: 'Prag', en: 'Prague', es: 'Praga', fr: 'Prague', it: 'Praga', nl: 'Praag' }
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Prague_old_town_square_panorama.jpg/1280px-Prague_old_town_square_panorama.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Prague_old_town_square_panorama.jpg',
  author: 'Estec GmbH',
  license: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/'
}
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Staroměstské náměstí a orloj – historie srdce Prahy | Europe Explorer',
    description: 'Poznejte Staroměstské náměstí v Praze, jeho středověkou historii, Staroměstskou radnici a slavný orloj z roku 1410.',
    kicker: 'Historické srdce Prahy',
    lead: 'Staroměstské náměstí je jedním z nejvýraznějších míst historické Prahy. Po staletí se zde potkával obchod, městský život i zásadní okamžiky českých dějin. Jeho dominantou je Staroměstská radnice s orlojem, který už od počátku 15. století fascinuje návštěvníky z celého světa.',
    support: 'Prozkoumejte náměstí a jeho okolí přímo na mapě Europe Exploreru.',
    cta: 'Prozkoumat náměstí na mapě',
    storyTitle: 'Tržiště, dějiště dějin a domov slavného orloje',
    story: 'Staroměstské náměstí se ve středověku proměnilo v tržiště na křižovatce obchodních cest. Po staletí sem mířili kupci, řemeslníci i Pražané a kolem tržiště vyrostly domy a kostely. Roku 1338 povolil král Jan Lucemburský zřídit Staroměstskou radnici, která se stala centrem samosprávy. Náměstí bylo svědkem zásadních událostí: 21. června 1621 zde bylo popraveno 27 českých stavů. Jeho nejslavnější památkou je Staroměstský orloj, jehož hodinový stroj vytvořil roku 1410 hodinář Mikuláš z Kadaně. Astronomický ciferník ukazuje pohyby nebeských těles; při odbití celé hodiny se otevírají okénka s průvodem dvanácti apoštolů. Náměstí lemují gotické, renesanční i barokní stavby, například Týnský chrám, palác Kinských a kostel sv. Mikuláše. Na jediném místě se tu potkávají staletí pražské historie.',
    factLabel: 'Věděli jste?',
    fact: 'Orloj je doložen od roku 1410. Jeho původní hodinový stroj je spojován s hodinářem Mikulášem z Kadaně.',
    imageAlt: 'Staroměstské náměstí s historickou Staroměstskou radnicí a orlojem',
    back: 'Zpět na Prahu'
  },
  de: {
    locale: 'de_DE',
    title: 'Altstädter Ring und Astronomische Uhr – das historische Herz Prags | Europe Explorer',
    description: 'Entdecken Sie den Altstädter Ring in Prag, seine mittelalterliche Geschichte, das Alte Rathaus und die berühmte Astronomische Uhr von 1410.',
    kicker: 'Das historische Herz von Prag',
    lead: 'Der Altstädter Ring gehört zu den eindrucksvollsten Orten des historischen Prag. Seit Jahrhunderten treffen hier Handel, Stadtleben und wichtige Momente der böhmischen Geschichte aufeinander. Sein Wahrzeichen ist das Alte Rathaus mit der Astronomischen Uhr, die Besucher seit dem frühen 15. Jahrhundert fasziniert.',
    support: 'Erkunden Sie den Platz und seine Umgebung direkt auf der Europe-Explorer-Karte.',
    cta: 'Den Platz auf der Karte entdecken',
    storyTitle: 'Ein Marktplatz, ein Schauplatz der Geschichte und die Heimat der Astronomischen Uhr',
    story: 'Der Altstädter Ring entwickelte sich bereits im Mittelalter als Marktplatz an der Kreuzung wichtiger Handelswege. Über Jahrhunderte kamen Händler, Handwerker und Einwohner Prags hierher; rund um den Markt entstanden bedeutende Häuser, Kirchen und Palais. Im Jahr 1338 erhielten die Bürger von König Johann von Luxemburg die Erlaubnis, ein eigenes Rathaus zu errichten. Es wurde zum Zentrum der städtischen Selbstverwaltung. Der Platz erlebte Königswahlen und dramatische Ereignisse: Am 21. Juni 1621 wurden hier 27 böhmische Aufständische hingerichtet. Sein berühmtestes technisches Denkmal ist die Astronomische Uhr, deren Uhrwerk 1410 vom Uhrmacher Mikuláš aus Kadaň geschaffen wurde. Das astronomische Zifferblatt zeigt verschiedene Zeitangaben; zur vollen Stunde öffnen sich die Fenster und die zwölf Apostel ziehen vorbei. Heute säumen gotische, Renaissance- und Barockbauten den Platz, darunter die Teynkirche, das Palais Kinský und die St.-Nikolaus-Kirche. An diesem Ort begegnen sich viele Jahrhunderte Prager Geschichte.',
    factLabel: 'Schon gewusst?',
    fact: 'Die Astronomische Uhr ist seit 1410 belegt. Ihr ursprüngliches Uhrwerk wird dem Uhrmacher Mikuláš aus Kadaň zugeschrieben.',
    imageAlt: 'Altstädter Ring mit dem historischen Alten Rathaus und der Astronomischen Uhr',
    back: 'Zurück nach Prag'
  },
  en: {
    locale: 'en_US',
    title: 'Old Town Square and Astronomical Clock – the historic heart of Prague | Europe Explorer',
    description: 'Discover Prague’s Old Town Square, its medieval history, the Old Town Hall and the famous Astronomical Clock dating from 1410.',
    kicker: 'The historic heart of Prague',
    lead: 'Old Town Square is one of the most distinctive places in historic Prague. For centuries, trade, civic life and defining moments in Czech history have met here. Its best-known landmark is the Old Town Hall with its Astronomical Clock, which has fascinated visitors since the early 15th century.',
    support: 'Explore the square and its surroundings directly on the Europe Explorer map.',
    cta: 'Explore the square on the map',
    storyTitle: 'A marketplace, a stage for history and the home of the famous clock',
    story: 'Old Town Square began taking shape in the Middle Ages as a marketplace at the crossroads of major trade routes. For centuries, merchants, craftspeople and Prague residents gathered here, while important houses, churches and palaces gradually grew around the market. In 1338, King John of Bohemia granted the townspeople permission to establish the Old Town Hall, which became the centre of municipal government. The square witnessed royal elections and dramatic events: on 21 June 1621, twenty-seven Bohemian leaders were executed here. Its most famous piece of historic technology is the Astronomical Clock, whose mechanism was made in 1410 by clockmaker Mikuláš of Kadaň. Its astronomical dial displays several ways of measuring time, and at the turn of each hour the windows open for the procession of the twelve apostles. Today, Gothic, Renaissance and Baroque buildings frame the square, including the Týn Church, Kinský Palace and St Nicholas Church. It is a place where centuries of Prague’s history meet in one remarkable setting.',
    factLabel: 'Did you know?',
    fact: 'The Astronomical Clock is documented from 1410, and its original mechanism is associated with clockmaker Mikuláš of Kadaň.',
    imageAlt: 'Old Town Square with Prague’s historic Old Town Hall and Astronomical Clock',
    back: 'Back to Prague'
  },
  es: {
    locale: 'es_ES',
    title: 'Plaza de la Ciudad Vieja y reloj astronómico – el corazón histórico de Praga | Europe Explorer',
    description: 'Descubre la Plaza de la Ciudad Vieja de Praga, su historia medieval, el Ayuntamiento Viejo y el famoso reloj astronómico de 1410.',
    kicker: 'El corazón histórico de Praga',
    lead: 'La Plaza de la Ciudad Vieja es uno de los lugares más emblemáticos de la Praga histórica. Durante siglos ha reunido el comercio, la vida urbana y momentos decisivos de la historia checa. Su símbolo más conocido es el Ayuntamiento Viejo con su reloj astronómico, que fascina a los visitantes desde comienzos del siglo XV.',
    support: 'Explora la plaza y sus alrededores directamente en el mapa de Europe Explorer.',
    cta: 'Explorar la plaza en el mapa',
    storyTitle: 'Un mercado, escenario de la historia y hogar del famoso reloj',
    story: 'La Plaza de la Ciudad Vieja empezó a tomar forma en la Edad Media como mercado situado en el cruce de importantes rutas comerciales. Durante siglos acudieron aquí comerciantes, artesanos y habitantes de Praga, mientras alrededor del mercado surgían casas, iglesias y palacios destacados. En 1338, el rey Juan de Luxemburgo autorizó a los ciudadanos a establecer el Ayuntamiento Viejo, que se convirtió en el centro del gobierno municipal. La plaza fue escenario de elecciones reales y de acontecimientos dramáticos: el 21 de junio de 1621 fueron ejecutados aquí veintisiete representantes de los estamentos bohemios. Su monumento técnico más famoso es el reloj astronómico, cuyo mecanismo fue construido en 1410 por el relojero Mikuláš de Kadaň. Su esfera astronómica muestra distintas formas de medir el tiempo y, al dar la hora, se abren las ventanas para el desfile de los doce apóstoles. Hoy la plaza está rodeada de edificios góticos, renacentistas y barrocos, entre ellos la iglesia de Týn, el palacio Kinský y la iglesia de San Nicolás. Es un lugar donde se encuentran siglos de historia de Praga.',
    factLabel: '¿Sabías que…?',
    fact: 'El reloj astronómico está documentado desde 1410 y su mecanismo original se relaciona con el relojero Mikuláš de Kadaň.',
    imageAlt: 'Plaza de la Ciudad Vieja con el histórico Ayuntamiento Viejo y el reloj astronómico',
    back: 'Volver a Praga'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Place de la Vieille-Ville et horloge astronomique – le cœur historique de Prague | Europe Explorer',
    description: 'Découvrez la place de la Vieille-Ville de Prague, son histoire médiévale, l’ancien hôtel de ville et la célèbre horloge astronomique de 1410.',
    kicker: 'Le cœur historique de Prague',
    lead: 'La place de la Vieille-Ville est l’un des lieux les plus remarquables de la Prague historique. Depuis des siècles, commerce, vie urbaine et grands événements de l’histoire tchèque s’y rencontrent. Son monument le plus célèbre est l’ancien hôtel de ville et son horloge astronomique, qui fascine les visiteurs depuis le début du XVe siècle.',
    support: 'Explorez la place et ses environs directement sur la carte Europe Explorer.',
    cta: 'Explorer la place sur la carte',
    storyTitle: 'Un marché, un témoin de l’histoire et le foyer de la célèbre horloge',
    story: 'La place de la Vieille-Ville s’est formée dès le Moyen Âge comme marché au croisement d’importantes routes commerciales. Pendant des siècles, marchands, artisans et habitants de Prague s’y sont retrouvés, tandis que des maisons, églises et palais remarquables se construisaient autour du marché. En 1338, le roi Jean de Luxembourg autorisa les habitants à établir l’hôtel de ville, devenu le centre de l’administration municipale. La place fut le théâtre d’élections royales et d’événements dramatiques : le 21 juin 1621, vingt-sept représentants des États de Bohême y furent exécutés. Son monument technique le plus célèbre est l’horloge astronomique, dont le mécanisme fut réalisé en 1410 par l’horloger Mikuláš de Kadaň. Son cadran astronomique présente plusieurs façons de lire le temps et, à chaque heure, les fenêtres s’ouvrent pour le défilé des douze apôtres. Aujourd’hui, des édifices gothiques, Renaissance et baroques entourent la place, dont l’église Notre-Dame du Týn, le palais Kinský et l’église Saint-Nicolas. Ici, plusieurs siècles d’histoire de Prague se rejoignent dans un même lieu.',
    factLabel: 'Le saviez-vous ?',
    fact: 'L’horloge astronomique est attestée depuis 1410 et son mécanisme d’origine est associé à l’horloger Mikuláš de Kadaň.',
    imageAlt: 'Place de la Vieille-Ville avec l’ancien hôtel de ville et son horloge astronomique',
    back: 'Retour à Prague'
  },
  it: {
    locale: 'it_IT',
    title: 'Piazza della Città Vecchia e orologio astronomico – il cuore storico di Praga | Europe Explorer',
    description: 'Scopri la Piazza della Città Vecchia di Praga, la sua storia medievale, il Municipio Vecchio e il celebre orologio astronomico del 1410.',
    kicker: 'Il cuore storico di Praga',
    lead: 'La Piazza della Città Vecchia è uno dei luoghi più caratteristici della Praga storica. Da secoli qui si incontrano commercio, vita cittadina e momenti decisivi della storia ceca. Il suo simbolo più famoso è il Municipio Vecchio con l’orologio astronomico, che affascina i visitatori dall’inizio del XV secolo.',
    support: 'Esplora la piazza e i suoi dintorni direttamente sulla mappa di Europe Explorer.',
    cta: 'Esplora la piazza sulla mappa',
    storyTitle: 'Un mercato, teatro della storia e casa del celebre orologio',
    story: 'La Piazza della Città Vecchia iniziò a formarsi nel Medioevo come mercato all’incrocio di importanti vie commerciali. Per secoli vi si incontrarono mercanti, artigiani e abitanti di Praga, mentre intorno al mercato sorsero case, chiese e palazzi di rilievo. Nel 1338 il re Giovanni di Lussemburgo autorizzò i cittadini a istituire il Municipio Vecchio, che divenne il centro dell’amministrazione cittadina. La piazza fu teatro di elezioni reali e di eventi drammatici: il 21 giugno 1621 vi furono giustiziati ventisette rappresentanti degli Stati boemi. Il suo monumento tecnico più famoso è l’orologio astronomico, il cui meccanismo fu realizzato nel 1410 dall’orologiaio Mikuláš di Kadaň. Il quadrante astronomico mostra diversi modi di misurare il tempo e, allo scoccare di ogni ora, le finestrelle si aprono per la processione dei dodici apostoli. Oggi la piazza è circondata da edifici gotici, rinascimentali e barocchi, tra cui la chiesa di Týn, il palazzo Kinský e la chiesa di San Nicola. È un luogo in cui si incontrano secoli di storia di Praga.',
    factLabel: 'Lo sapevi?',
    fact: 'L’orologio astronomico è documentato dal 1410 e il suo meccanismo originale è legato all’orologiaio Mikuláš di Kadaň.',
    imageAlt: 'Piazza della Città Vecchia con il Municipio Vecchio e il suo orologio astronomico',
    back: 'Torna a Praga'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Oudestadsplein en astronomisch uurwerk – het historische hart van Praag | Europe Explorer',
    description: 'Ontdek het Oudestadsplein in Praag, de middeleeuwse geschiedenis, het Oude Stadhuis en het beroemde astronomische uurwerk uit 1410.',
    kicker: 'Het historische hart van Praag',
    lead: 'Het Oudestadsplein is een van de meest markante plekken van het historische Praag. Al eeuwenlang komen handel, stadsleven en belangrijke momenten uit de Tsjechische geschiedenis hier samen. Het bekendste herkenningspunt is het Oude Stadhuis met het astronomische uurwerk, dat bezoekers sinds het begin van de vijftiende eeuw fascineert.',
    support: 'Verken het plein en de omgeving rechtstreeks op de kaart van Europe Explorer.',
    cta: 'Ontdek het plein op de kaart',
    storyTitle: 'Een marktplein, toneel van de geschiedenis en thuisbasis van de beroemde klok',
    story: 'Het Oudestadsplein ontwikkelde zich in de middeleeuwen als markt op het kruispunt van belangrijke handelsroutes. Eeuwenlang kwamen hier kooplieden, ambachtslieden en inwoners van Praag samen; rond de markt verrezen bijzondere huizen, kerken en paleizen. In 1338 gaf koning Jan van Luxemburg toestemming voor de bouw van het Oude Stadhuis, dat het centrum van het stadsbestuur werd. Het plein was getuige van koninklijke verkiezingen en dramatische gebeurtenissen: op 21 juni 1621 werden hier zevenentwintig Boheemse opstandelingen terechtgesteld. Het bekendste technische monument is het astronomische uurwerk, waarvan het mechanisme in 1410 werd gemaakt door klokkenmaker Mikuláš uit Kadaň. De astronomische wijzerplaat toont verschillende manieren om de tijd af te lezen; op het hele uur openen de vensters voor de optocht van de twaalf apostelen. Tegenwoordig wordt het plein omringd door gotische, renaissance- en barokgebouwen, waaronder de Týnkerk, het Kinský-paleis en de Sint-Nicolaaskerk. Op deze plek komen eeuwen Praagse geschiedenis samen.',
    factLabel: 'Wist je dat?',
    fact: 'Het astronomische uurwerk is vanaf 1410 gedocumenteerd; het oorspronkelijke mechanisme wordt verbonden met klokkenmaker Mikuláš uit Kadaň.',
    imageAlt: 'Oudestadsplein met het historische Oude Stadhuis en het astronomische uurwerk',
    back: 'Terug naar Praag'
  }
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: CITY[lang], item: SITE + '/' + lang + '/places/czechia/prague' },
    { '@type': 'ListItem', position: 3, name: NAME, item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'TouristAttraction', name: NAME, alternateName: ['Old Town Square', 'Altstädter Ring', 'Plaza de la Ciudad Vieja'], containedInPlace: { '@type': 'City', name: 'Prague' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: CENTER.lat, longitude: CENTER.lon } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:42px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#29485e 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(38px,5.5vw,68px)/1.08 Manrope,sans-serif;letter-spacing:-2.6px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}
.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:cover;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:35px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:30px 22px 36px}.hero h1{letter-spacing:-1.6px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span>›</span><a href="/${lang}/places/czechia/prague">${escapeHtml(CITY[lang])}</a><span>›</span><span aria-current="page">${escapeHtml(NAME)}</span></nav><div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>${escapeHtml(NAME)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span>↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="951" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia/prague">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
