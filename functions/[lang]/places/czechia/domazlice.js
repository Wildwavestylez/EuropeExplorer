import { westBohemiaBreadcrumb, westBohemiaBreadcrumbSchema } from '../../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/domazlice'
const CENTER = { lat: '49.4405', lon: '12.9298', zoom: '17' }

const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Doma%C5%BElice%2C_n%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru%2C_kostel_Narozen%C3%AD_Panny_Marie_%288973%29.jpg/1280px-Doma%C5%BElice%2C_n%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru%2C_kostel_Narozen%C3%AD_Panny_Marie_%288973%29.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Doma%C5%BElice,_n%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru,_kostel_Narozen%C3%AD_Panny_Marie_(8973).jpg',
  author: 'Martin Strachoň',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Domažlice – šikmá věž, Chodsko a příběh českého pohraničí | Europe Explorer',
    description: 'Objevte Domažlice, královské město s podloubím, šikmou věží kostela Narození Panny Marie a živou kulturou Chodska.',
    kicker: 'Město, kde se středověká hranice proměnila v živou kulturu',
    lead: 'Pod válcovou věží vychýlenou o šedesát centimetrů se rozkládá město, jehož podobu po staletí formovala cesta do Bavorska a svébytný svět Chodů.',
    support: 'Na mapě Europe Exploreru můžete objevovat Domažlice i jejich okolí; mapové zajímavosti postupně doplňujeme.',
    cta: 'Prozkoumat na mapě',
    storyTitle: 'Na stráži české hranice',
    story: 'Domažlice vyrostly na místě, kde se potkávaly obchodní cesty z českého vnitrozemí směrem k Řeznu a Bavorsku. Písemně jsou připomínány už v roce 993, skutečnou podobu královského pohraničního města však získaly v 60. letech 13. století za Přemysla Otakara II. Hradby, příkopy a soustava věží měly chránit důležitou cestu i západní hranici království. Pod pravomoc královských purkrabí patřily svobodné chodské vsi. Jejich obyvatelé – Chodové – střežili hranici a bezpečnost stezek výměnou za zvláštní královská privilegia. Právě z tohoto pohraničního poslání vyrostla kultura, která se udržela v nářečí, krojích, dudácké hudbě i lidových slavnostech. Když Chodové o svá privilegia přišli, stal se symbolem jejich odporu Jan Sladký Kozina, popravený v Plzni roku 1695. Dnešní Domažlice ale nejsou jen připomínkou dávného konfliktu: jejich podloubí, měšťanské domy a výrazná městská věž spojují středověký původ s každodenním životem pohraničního města.',
    factLabel: 'Věděli jste?',
    fact: 'Věž kostela Narození Panny Marie je od svislé osy vychýlena přibližně o 60 cm. Vyhlídkový ochoz se nachází 56 metrů nad náměstím.',
    imageAlt: 'Kostel Narození Panny Marie s válcovou šikmou věží na náměstí Míru v Domažlicích',
    back: 'Zpět na Europe Explorer'
  },
  de: {
    locale: 'de_DE',
    title: 'Taus (Domažlice) – schiefer Turm und lebendige Kultur des Chodenlandes | Europe Explorer',
    description: 'Entdecken Sie Taus mit seinen Arkaden, dem geneigten Turm der Marienkirche und der bis heute lebendigen Kultur des Chodenlandes.',
    kicker: 'Eine Stadt, in der mittelalterlicher Grenzschutz zur lebendigen Kultur wurde',
    lead: 'Unter dem zylindrischen Kirchturm, der um sechzig Zentimeter aus dem Lot steht, liegt eine Stadt, deren Geschichte von der Straße nach Bayern und der eigenständigen Kultur der Choden geprägt wurde.',
    support: 'Entdecken Sie Taus und seine Umgebung auf der Europe-Explorer-Karte; die verfügbaren Sehenswürdigkeiten werden nach und nach ergänzt.',
    cta: 'Auf der Karte entdecken',
    storyTitle: 'Am westlichen Rand des Königreichs',
    story: 'Taus entstand an einem Knotenpunkt der Handelswege, die das böhmische Binnenland mit Regensburg und Bayern verbanden. Schriftlich ist der Ort bereits 993 belegt; den Charakter einer befestigten Königsstadt an der westlichen Grenze erhielt er jedoch in den 1260er-Jahren unter Přemysl Ottokar II. Mauern, Gräben und zahlreiche Türme sollten die wichtige Straße und die Grenze des Königreichs sichern. Unter der Verwaltung königlicher Burggrafen standen die freien Chodendörfer. Ihre Bewohner, die Choden, bewachten die Grenze und die Handelswege und erhielten dafür besondere königliche Privilegien. Aus dieser Aufgabe entwickelte sich eine eigenständige Kultur, die bis heute in Trachten, Mundart, Dudelsackmusik und Festen weiterlebt. Als die Choden ihre alten Rechte verloren, wurde Jan Sladký Kozina zum Symbol ihres Widerstands; 1695 wurde er in Pilsen hingerichtet. Das heutige Taus ist jedoch nicht nur ein Ort der Erinnerung an diesen Konflikt: Arkadengänge, Bürgerhäuser und der markante Stadtturm verbinden den mittelalterlichen Ursprung mit dem Alltag einer lebendigen Grenzstadt.',
    factLabel: 'Schon gewusst?',
    fact: 'Der Turm der Marienkirche weicht rund 60 Zentimeter von der Senkrechten ab. Sein Aussichtsumgang liegt 56 Meter über dem Marktplatz.',
    imageAlt: 'Marienkirche mit zylindrischem schiefem Turm am Friedensplatz in Taus',
    back: 'Zurück zu Europe Explorer'
  },
  en: {
    locale: 'en_US',
    title: 'Domažlice (Taus) – a leaning tower and the living culture of the Chod region | Europe Explorer',
    description: 'Discover Domažlice, a former royal border town with arcaded houses, a leaning church tower and the enduring traditions of the Chod people.',
    kicker: 'A medieval border town where duty became a living culture',
    lead: 'Below a cylindrical church tower that leans sixty centimetres from the vertical lies a town shaped by the old road to Bavaria and the distinctive world of the Chod people.',
    support: 'Explore Domažlice and its surroundings on the Europe Explorer map; available points of interest are being expanded over time.',
    cta: 'Explore on the map',
    storyTitle: 'Guardians of the Bohemian frontier',
    story: 'Domažlice grew where routes from inland Bohemia met the roads leading towards Regensburg and Bavaria. The settlement is recorded in writing as early as 993, but it took on the form of a fortified royal border town in the 1260s under King Ottokar II. Walls, ditches and a line of towers protected both the important trade route and the kingdom’s western frontier. The free Chod villages came under the authority of the royal burgraves. Their inhabitants, the Chod people, guarded the border and kept the roads safe in return for special royal privileges. That frontier role helped shape a distinctive culture, still heard in local speech and bagpipe music and seen in traditional dress and folk celebrations. When the Chods lost their old rights, Jan Sladký Kozina became a symbol of their resistance; he was executed in Plzeň in 1695. Modern Domažlice is more than a memorial to that struggle: its arcades, historic townhouses and unmistakable tower connect its medieval origins with the everyday life of a border town.',
    factLabel: 'Did you know?',
    fact: 'The tower of the Church of the Nativity of the Virgin Mary leans about 60 cm from the vertical. Its viewing gallery stands 56 metres above the square.',
    imageAlt: 'Church of the Nativity of the Virgin Mary and its cylindrical leaning tower on Peace Square in Domažlice',
    back: 'Back to Europe Explorer'
  },
  es: {
    locale: 'es_ES',
    title: 'Domažlice – torre inclinada y cultura viva de los chod | Europe Explorer',
    description: 'Descubre Domažlice, antigua ciudad real fronteriza con soportales, una torre inclinada y las tradiciones vivas del pueblo chod.',
    kicker: 'Una ciudad fronteriza medieval donde el deber se convirtió en cultura',
    lead: 'Bajo una torre cilíndrica que se desvía sesenta centímetros de la vertical se extiende una ciudad marcada por el antiguo camino hacia Baviera y por la cultura singular de los chod.',
    support: 'Explora Domažlice y sus alrededores en el mapa de Europe Explorer; los puntos de interés disponibles se amplían progresivamente.',
    cta: 'Explorar en el mapa',
    storyTitle: 'Guardianes de la frontera de Bohemia',
    story: 'Domažlice nació en un cruce de caminos que unía el interior de Bohemia con Ratisbona y Baviera. El asentamiento aparece en documentos ya en el año 993, aunque adquirió la forma de ciudad real fortificada en la frontera occidental durante la década de 1260, bajo el reinado de Přemysl Otakar II. Murallas, fosos y una serie de torres protegían tanto la importante ruta comercial como el límite occidental del reino. Las aldeas libres de los chod dependían de los burgraves reales. Sus habitantes, los chod, vigilaban la frontera y mantenían seguras las rutas a cambio de privilegios especiales concedidos por el monarca. De aquella misión fronteriza nació una cultura propia que aún pervive en el habla local, las gaitas, los trajes tradicionales y las fiestas populares. Cuando los chod perdieron sus antiguos derechos, Jan Sladký Kozina se convirtió en símbolo de su resistencia; fue ejecutado en Plzeň en 1695. La Domažlice actual es mucho más que el recuerdo de aquel conflicto: sus soportales, casas históricas y torre inconfundible enlazan el origen medieval con la vida cotidiana de una ciudad fronteriza.',
    factLabel: '¿Sabías que…?',
    fact: 'La torre de la iglesia de la Natividad de la Virgen María se desvía unos 60 cm de la vertical. Su mirador está a 56 metros sobre la plaza.',
    imageAlt: 'Iglesia de la Natividad de la Virgen María con su torre cilíndrica inclinada en la plaza de la Paz de Domažlice',
    back: 'Volver a Europe Explorer'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Domažlice – tour penchée et culture vivante des Chod | Europe Explorer',
    description: 'Découvrez Domažlice, ancienne ville royale frontalière aux arcades historiques, à la tour inclinée et aux traditions vivantes des Chod.',
    kicker: 'Une ville médiévale où la garde de la frontière est devenue une culture vivante',
    lead: 'Au pied d’une tour cylindrique inclinée de soixante centimètres se déploie une ville façonnée par l’ancienne route de Bavière et par la culture singulière des Chod.',
    support: 'Explorez Domažlice et ses environs sur la carte Europe Explorer ; les lieux d’intérêt disponibles sont enrichis progressivement.',
    cta: 'Explorer sur la carte',
    storyTitle: 'Aux confins occidentaux du royaume de Bohême',
    story: 'Domažlice s’est développée à la rencontre des routes reliant l’intérieur de la Bohême à Ratisbonne et à la Bavière. La localité est mentionnée par écrit dès 993, mais elle prend la forme d’une ville royale fortifiée à la frontière occidentale dans les années 1260, sous Přemysl Otakar II. Remparts, fossés et tours protégeaient à la fois cette importante voie commerciale et la limite occidentale du royaume. Les villages libres des Chod relevaient de l’autorité des burgraves royaux. Leurs habitants, les Chod, surveillaient la frontière et assuraient la sécurité des chemins en échange de privilèges accordés par le souverain. Cette mission a contribué à forger une culture particulière, toujours présente dans le parler local, les cornemuses, les costumes traditionnels et les fêtes populaires. Lorsque les Chod perdirent leurs anciens droits, Jan Sladký Kozina devint le symbole de leur résistance ; il fut exécuté à Plzeň en 1695. Domažlice ne se résume pourtant pas à cette histoire de révolte : ses arcades, ses maisons anciennes et sa tour emblématique relient les origines médiévales à la vie quotidienne d’une ville frontalière.',
    factLabel: 'Le saviez-vous ?',
    fact: 'La tour de l’église de la Nativité de la Vierge Marie est inclinée d’environ 60 cm par rapport à la verticale. Sa galerie se trouve à 56 mètres au-dessus de la place.',
    imageAlt: 'Église de la Nativité de la Vierge Marie et sa tour cylindrique penchée sur la place de la Paix à Domažlice',
    back: 'Retour à Europe Explorer'
  },
  it: {
    locale: 'it_IT',
    title: 'Domažlice – la torre pendente e la cultura viva dei Chod | Europe Explorer',
    description: 'Scopri Domažlice, antica città reale di confine con portici storici, una torre pendente e le tradizioni ancora vive dei Chod.',
    kicker: 'Una città di frontiera medievale in cui il dovere è diventato cultura',
    lead: 'Sotto una torre cilindrica inclinata di sessanta centimetri sorge una città segnata dall’antica strada verso la Baviera e dalla cultura particolare dei Chod.',
    support: 'Esplora Domažlice e i dintorni sulla mappa di Europe Explorer; i punti di interesse disponibili vengono ampliati progressivamente.',
    cta: 'Esplora sulla mappa',
    storyTitle: 'Custodi della frontiera boema',
    story: 'Domažlice si sviluppò nel punto in cui le vie dalla Boemia interna incontravano le strade dirette verso Ratisbona e la Baviera. L’insediamento è attestato per iscritto già nel 993, ma assunse la forma di città reale fortificata sul confine occidentale negli anni Sessanta del Duecento, sotto Přemysl Otakar II. Mura, fossati e una serie di torri proteggevano sia l’importante via commerciale sia il limite occidentale del regno. I villaggi liberi dei Chod dipendevano dall’autorità dei burgravi reali. I loro abitanti, i Chod, sorvegliavano la frontiera e garantivano la sicurezza delle strade in cambio di speciali privilegi concessi dal sovrano. Da questa funzione nacque una cultura distintiva, ancora presente nel dialetto locale, nelle cornamuse, nei costumi tradizionali e nelle feste popolari. Quando i Chod persero gli antichi diritti, Jan Sladký Kozina divenne il simbolo della loro resistenza; fu giustiziato a Plzeň nel 1695. Domažlice oggi è molto più del ricordo di quel conflitto: i portici, le case storiche e la torre inconfondibile legano le origini medievali alla vita quotidiana di una città di confine.',
    factLabel: 'Lo sapevi?',
    fact: 'La torre della chiesa della Natività della Vergine Maria è inclinata di circa 60 cm rispetto alla verticale. La terrazza panoramica si trova a 56 metri sopra la piazza.',
    imageAlt: 'Chiesa della Natività della Vergine Maria con la sua torre cilindrica pendente in piazza della Pace a Domažlice',
    back: 'Torna a Europe Explorer'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Domažlice (Taus) – scheve toren en levende cultuur van de Choden | Europe Explorer',
    description: 'Ontdek Domažlice, een voormalige koningsstad aan de grens met historische arcades, een scheve kerktoren en levende Chodentradities.',
    kicker: 'Een middeleeuwse grensstad waar plicht uitgroeide tot levende cultuur',
    lead: 'Onder een cilindervormige kerktoren die zestig centimeter uit het lood staat, ligt een stad die gevormd werd door de oude route naar Beieren en de eigen cultuur van de Choden.',
    support: 'Verken Domažlice en de omgeving op de Europe Explorer-kaart; de beschikbare bezienswaardigheden worden geleidelijk uitgebreid.',
    cta: 'Ontdek op de kaart',
    storyTitle: 'Bewakers van de Boheemse grens',
    story: 'Domažlice groeide op een kruispunt van routes die het binnenland van Bohemen verbonden met Regensburg en Beieren. De nederzetting wordt al in 993 schriftelijk vermeld, maar kreeg in de jaren 1260 onder Přemysl Otakar II de vorm van een versterkte koningsstad aan de westgrens. Stadsmuren, grachten en een reeks torens beschermden zowel de belangrijke handelsroute als de westelijke grens van het koninkrijk. De vrije Chodendorpen vielen onder het gezag van de koninklijke burggraaf. Hun inwoners, de Choden, bewaakten de grens en hielden de wegen veilig in ruil voor bijzondere koninklijke privileges. Uit die taak groeide een eigen cultuur, die nog altijd voortleeft in de plaatselijke taal, doedelzakmuziek, klederdracht en volksfeesten. Toen de Choden hun oude rechten verloren, werd Jan Sladký Kozina het symbool van hun verzet; in 1695 werd hij in Plzeň terechtgesteld. Het huidige Domažlice is echter meer dan een herinnering aan die strijd: de arcades, historische koopmanshuizen en markante toren verbinden de middeleeuwse oorsprong met het dagelijks leven van een grensstad.',
    factLabel: 'Wist je dat?',
    fact: 'De toren van de Maria-Geboortekerk helt ongeveer 60 cm uit het lood. Het uitzichtplatform ligt 56 meter boven het plein.',
    imageAlt: 'Kerk van de Geboorte van Maria met de cilindervormige scheve toren aan het Vredesplein in Domažlice',
    back: 'Terug naar Europe Explorer'
  }
}

const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Domažlice', alternateName: ['Taus'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' }, description: t.description, url: canonical },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'cs' ? 'Česko' : lang === 'de' ? 'Tschechien' : lang === 'en' ? 'Czechia' : lang === 'es' ? 'Chequia' : lang === 'fr' ? 'Tchéquie' : lang === 'it' ? 'Cechia' : 'Tsjechië', item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: lang === 'cs' ? 'Západní Čechy' : lang === 'de' ? 'Westböhmen' : lang === 'en' ? 'West Bohemia' : lang === 'es' ? 'Bohemia Occidental' : lang === 'fr' ? 'Bohême occidentale' : lang === 'it' ? 'Boemia occidentale' : 'West-Bohemen', item: SITE + '/' + lang + '/places/czechia/west-bohemia' },
        { '@type': 'ListItem', position: 3, name: lang === 'de' ? 'Taus' : 'Domažlice', item: canonical }
      ]
    }
  ]
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow,.kicker{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;margin-top:22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:50px}.cta:hover{background:#ffc17d}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.hero-media{margin:0;min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.hero-media{width:100%}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:36px 22px 44px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><div class="crumb">${westBohemiaBreadcrumb(lang, 'cz-domazlice')}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Domažlice</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="hero-media"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${escapeHtml(PHOTO.license)}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
