import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../../_lib/west-bohemia-navigation.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/domazlice'
const CENTER = { lat: '49.4405', lon: '12.9298', zoom: '16' }
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Domažlice – historické srdce Chodska | Europe Explorer',
    description: 'Poznejte Domažlice, královské město s Chodským hradem, šikmou věží a živou tradicí Chodska.',
    kicker: 'Město, kde se české pohraničí proměnilo v živou tradici',
    hook: 'Domažlice nejsou jen historickým městem na cestě k bavorské hranici. Po staletí byly správním a obchodním bodem na důležité trase mezi Čechami a Řeznem a zároveň centrem Chodska – kraje, jehož obyvatelé střežili zemskou hranici a uchovali si výraznou kulturní identitu. Přemysl Otakar II. povýšil město ve 13. století na královské a jeho středověký půdorys je dodnes čitelný v protáhlém náměstí, měšťanských domech i zbytcích opevnění. Nad střechami se zvedá válcová věž kostela Narození Panny Marie, jejíž nápadný sklon patří k charakteristickým siluetám města. Chodský hrad dnes hostí Muzeum Chodska a připomíná dobu, kdy Domažlice spravovaly okolní svobodné chodské vsi. Místní příběh ale nezůstal uzavřený v muzeu – dodnes ho oživují dudácká hudba, kroje a Chodské slavnosti.',
    support: 'V mapě Europe Exploreru můžete prozkoumávat Domažlice i jejich širší okolí; dostupné zajímavosti postupně rozšiřujeme.',
    cta: 'Prozkoumat na mapě',
    back: 'Zpět na Europe Explorer',
    tag: 'MAPA OBJEVŮ',
    tagline: 'Místa, příběhy a nečekané objevy',
    relatedIntro: 'Domažlicko propojuje středověké pohraniční dějiny s osobitou chodskou kulturou. Vydejte se dál k městům, lázeňským místům a památkám, které utvářejí západní Čechy.'
  },
  de: {
    locale: 'de_DE',
    title: 'Domažlice (Taus) – das historische Herz des Chodenlandes | Europe Explorer',
    description: 'Entdecken Sie Domažlice (Taus), eine Königsstadt mit Chodenburg, schiefem Kirchturm und lebendiger Grenzlandkultur.',
    kicker: 'Eine Stadt, in der das böhmische Grenzland lebendige Tradition blieb',
    hook: 'Domažlice ist weit mehr als eine historische Stadt auf dem Weg zur bayerischen Grenze. Über Jahrhunderte war sie ein Verwaltungs- und Handelsplatz an einer wichtigen Route zwischen Böhmen und Regensburg und zugleich das Zentrum des Chodenlandes – einer Region, deren Bewohner die Landesgrenze bewachten und eine ausgeprägte kulturelle Identität bewahrten. Im 13. Jahrhundert erhob Přemysl Ottokar II. den Ort zur Königsstadt. Der mittelalterliche Stadtgrundriss ist noch heute am lang gestreckten Marktplatz, an den Bürgerhäusern und an Resten der Befestigung ablesbar. Über den Dächern erhebt sich der zylindrische Turm der Mariä-Geburt-Kirche, dessen auffällige Neigung zu den markantesten Ansichten der Stadt gehört. Die Chodenburg beherbergt heute das Chodenmuseum und erinnert an die Zeit, als Domažlice die umliegenden freien Chodendörfer verwaltete. Die regionale Kultur lebt jedoch nicht nur im Museum weiter: Dudelsackmusik, Trachten und die Chodenfesttage halten sie bis heute präsent.',
    support: 'Entdecken Sie Domažlice und das weitere Umland auf der Europe-Explorer-Karte; die verfügbaren Sehenswürdigkeiten werden nach und nach ergänzt.',
    cta: 'Auf der Karte entdecken',
    back: 'Zurück zu Europe Explorer',
    tag: 'ENTDECKUNGSKARTE',
    tagline: 'Orte, Geschichten und unerwartete Entdeckungen',
    relatedIntro: 'Das Umland von Taus verbindet mittelalterliche Grenzgeschichte mit der eigenständigen Kultur der Choden. Entdecken Sie weitere Städte, Kurorte und Denkmäler, die Westböhmen prägen.'
  },
  en: {
    locale: 'en_US',
    title: 'Domažlice (Taus) – the historic heart of the Chod region | Europe Explorer',
    description: 'Explore Domažlice, a royal town known for Chod Castle, its leaning church tower and the living traditions of the Chod people.',
    kicker: 'A borderland town where tradition is still alive',
    hook: 'Domažlice is more than a historic town on the road to the Bavarian border. For centuries it served as an administrative and trading centre on an important route between Bohemia and Regensburg, while also becoming the heart of the Chod region. Its Chod inhabitants guarded the kingdom’s frontier and developed a distinctive cultural identity. In the 13th century, King Ottokar II elevated the town to royal status, and its medieval plan can still be read in the unusually elongated main square, historic townhouses and surviving traces of the fortifications. Above the rooftops rises the cylindrical tower of the Church of the Nativity of the Virgin Mary, whose pronounced lean has become one of the town’s defining silhouettes. Chod Castle now houses the Chodsko Museum and recalls the period when Domažlice administered the surrounding free Chod villages. Yet the region’s identity is not confined to museum displays: bagpipe music, traditional dress and the annual Chod festivities keep it part of everyday cultural memory.',
    support: 'Explore Domažlice and the surrounding area on the Europe Explorer map; available points of interest are being expanded over time.',
    cta: 'Explore on the map',
    back: 'Back to Europe Explorer',
    tag: 'DISCOVERY MAP',
    tagline: 'Places, stories and unexpected discoveries',
    relatedIntro: 'The Domažlice area brings together medieval border history and the distinctive culture of the Chod people. Continue to the towns, spa destinations and landmarks that shape western Bohemia.'
  },
  es: {
    locale: 'es_ES',
    title: 'Domažlice – el corazón histórico de la región de los chod | Europe Explorer',
    description: 'Descubre Domažlice, ciudad real con el castillo Chodský, una torre inclinada y las tradiciones vivas de los chod.',
    kicker: 'Una ciudad fronteriza donde la tradición sigue viva',
    hook: 'Domažlice es mucho más que una ciudad histórica en el camino hacia la frontera bávara. Durante siglos fue un centro administrativo y comercial en una importante ruta entre Bohemia y Ratisbona, y también el corazón de la región de los chod, cuyos habitantes protegían la frontera del reino y conservaron una identidad cultural muy marcada. En el siglo XIII, Přemysl Otakar II la elevó a ciudad real. Su trazado medieval todavía se reconoce en la larga plaza principal, las casas burguesas y los restos de las antiguas fortificaciones. Sobre los tejados destaca la torre cilíndrica de la iglesia de la Natividad de la Virgen María, cuya inclinación se ha convertido en una de las siluetas más características de la ciudad. El castillo Chodský alberga hoy el Museo de Chodsko y recuerda la época en que Domažlice administraba las aldeas libres de los chod. Pero la cultura local no vive solo en las vitrinas: las gaitas, los trajes tradicionales y las fiestas de los chod mantienen viva esta herencia.',
    support: 'Explora Domažlice y sus alrededores en el mapa de Europe Explorer; los puntos de interés disponibles se amplían progresivamente.',
    cta: 'Explorar en el mapa',
    back: 'Volver a Europe Explorer',
    tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'Lugares, historias y descubrimientos inesperados',
    relatedIntro: 'El entorno de Domažlice une la historia medieval de la frontera con la cultura singular de los chod. Sigue descubriendo ciudades, balnearios y monumentos de Bohemia occidental.'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Domažlice – le cœur historique du pays chod | Europe Explorer',
    description: 'Découvrez Domažlice, ville royale connue pour le château des Chod, sa tour penchée et les traditions vivantes du pays chod.',
    kicker: 'Une ville frontière où la tradition est toujours vivante',
    hook: 'Domažlice est bien davantage qu’une ville historique située sur la route de la frontière bavaroise. Pendant des siècles, elle fut un centre administratif et commercial sur un itinéraire important entre la Bohême et Ratisbonne, mais aussi le cœur du pays chod. Ses habitants, chargés de surveiller la frontière du royaume, ont préservé une identité culturelle singulière. Au XIIIe siècle, Přemysl Otakar II éleva la ville au rang de cité royale. Son plan médiéval se lit encore dans la longue place principale, les maisons bourgeoises et les vestiges des fortifications. Au-dessus des toits se dresse la tour cylindrique de l’église de la Nativité de la Vierge Marie, dont l’inclinaison est devenue l’une des silhouettes emblématiques de la ville. Le château des Chod abrite aujourd’hui le musée du Chodsko et rappelle l’époque où Domažlice administrait les villages libres des Chod. Cette culture ne vit pourtant pas seulement dans les collections : cornemuses, costumes traditionnels et fêtes des Chod la maintiennent bien présente.',
    support: 'Explorez Domažlice et ses environs sur la carte Europe Explorer ; les lieux d’intérêt disponibles sont enrichis progressivement.',
    cta: 'Explorer sur la carte',
    back: 'Retour à Europe Explorer',
    tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'Lieux, histoires et découvertes inattendues',
    relatedIntro: 'Les environs de Domažlice associent l’histoire médiévale des frontières à la culture singulière des Chod. Poursuivez vers les villes, stations thermales et monuments qui façonnent la Bohême occidentale.'
  },
  it: {
    locale: 'it_IT',
    title: 'Domažlice – il cuore storico della regione dei Chod | Europe Explorer',
    description: 'Scopri Domažlice, città reale con il castello dei Chod, la torre pendente e le vive tradizioni della regione.',
    kicker: 'Una città di confine dove la tradizione è ancora viva',
    hook: 'Domažlice è molto più di una città storica sulla strada verso il confine bavarese. Per secoli fu un centro amministrativo e commerciale lungo un’importante via tra la Boemia e Ratisbona, oltre a essere il cuore della regione dei Chod. I suoi abitanti sorvegliavano il confine del regno e conservarono un’identità culturale ben riconoscibile. Nel XIII secolo Přemysl Otakar II elevò la località al rango di città reale. La pianta medievale è ancora leggibile nella lunga piazza principale, nelle case borghesi e nei resti delle fortificazioni. Sopra i tetti si innalza la torre cilindrica della chiesa della Natività della Vergine Maria, la cui inclinazione è diventata una delle immagini simbolo della città. Il castello dei Chod ospita oggi il Museo del Chodsko e ricorda il periodo in cui Domažlice amministrava i villaggi liberi circostanti. La cultura locale, però, non vive soltanto nelle esposizioni: cornamuse, costumi tradizionali e feste dei Chod ne mantengono viva la presenza.',
    support: 'Esplora Domažlice e i dintorni sulla mappa di Europe Explorer; i punti di interesse disponibili vengono ampliati progressivamente.',
    cta: 'Esplora sulla mappa',
    back: 'Torna a Europe Explorer',
    tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'Luoghi, storie e scoperte inaspettate',
    relatedIntro: 'I dintorni di Domažlice uniscono la storia medievale della frontiera alla cultura particolare dei Chod. Continua verso città, località termali e monumenti della Boemia occidentale.'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Domažlice – het historische hart van het Chodenland | Europe Explorer',
    description: 'Ontdek Domažlice, een koningsstad met het Chodenkasteel, een scheve kerktoren en levende Chodentradities.',
    kicker: 'Een grensstad waar tradities nog altijd leven',
    hook: 'Domažlice is veel meer dan een historische stad op de route naar de Beierse grens. Eeuwenlang was het een bestuurlijk en handelscentrum aan een belangrijke verbinding tussen Bohemen en Regensburg, en tegelijk het hart van het Chodenland. De Choden bewaakten de landsgrens en behielden een uitgesproken culturele identiteit. In de dertiende eeuw verhief Přemysl Otakar II de plaats tot koningsstad. De middeleeuwse stadsstructuur is nog altijd herkenbaar aan het langgerekte marktplein, de historische koopmanshuizen en de overblijfselen van de stadsverdediging. Boven de daken rijst de cilindervormige toren van de Maria-Geboortekerk uit; de opvallende helling is een van de herkenbaarste silhouetten van de stad. In het Chodenkasteel is tegenwoordig het Chodsko Museum gevestigd, dat herinnert aan de tijd waarin Domažlice gezag uitoefende over de vrije Chodendorpen. De regionale cultuur leeft echter niet alleen in museumzalen: doedelzakmuziek, klederdracht en de Chodenfeesten houden haar springlevend.',
    support: 'Verken Domažlice en de omgeving op de Europe Explorer-kaart; de beschikbare bezienswaardigheden worden geleidelijk uitgebreid.',
    cta: 'Ontdek op de kaart',
    back: 'Terug naar Europe Explorer',
    tag: 'ONTDEKKINGSKAART',
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen',
    relatedIntro: 'Rond Domažlice komen middeleeuwse grensgeschiedenis en de eigen cultuur van de Choden samen. Ontdek verder de steden, kuuroorden en monumenten die West-Bohemen kenmerken.'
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'City',
    name: 'Domažlice',
    alternateName: ['Taus'],
    containedInPlace: { '@type': 'AdministrativeArea', name: 'Plzeň Region' },
    description: t.description,
    url: canonical
  }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-domazlice')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:790px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:750px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:720px;color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:24px;display:flex;justify-content:flex-start}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:50px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.explore{padding:46px clamp(24px,10vw,160px) 68px}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:820px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:56px 23px 54px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.cta{width:100%}.explore{padding:38px 23px 52px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy">${westBohemiaBreadcrumb(lang, 'cz-domazlice')}<div class="kicker">${escapeHtml(t.kicker)}</div><h1>Domažlice</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">49.4405° N · 12.9298° E</span></div></section>
${westBohemiaRelated(lang, 'cz-domazlice', t.relatedIntro)}
<section class="explore"><h2>${escapeHtml(t.tagline)}</h2><p>${escapeHtml(t.support)}</p></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
