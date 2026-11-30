const SITE = 'https://europe-explorer.org'
const SLUG = '/places/slovakia/bojnice-prievidza'
const CENTER = { lat: '48.7768', lon: '18.6028', zoom: '13' }
const LANGS = {
  cs: {
    locale: 'cs_SK',
    title: 'Bojnice a Prievidza – zámek, historie a Horní Nitra | Europe Explorer',
    description: 'Objevte Bojnice s romantickým zámkem, zoo a Prepoštskou jeskyní i nedalekou Prievidzu s piaristickým kostelem a příběhy Horní Nitry.',
    eyebrow: 'HORNÍ NITRA · SLOVENSKO',
    kicker: 'Dvě sousední města, jeden pestrý příběh',
    hook: 'Nad Bojnicemi se zvedá romantický zámek přestavěný na konci 19. století podle vzoru zámků na Loiře. Jen kousek od něj leží Prievidza se středověkým jádrem, monumentálním piaristickým kostelem a příběhy, jako bylo povstání místních žen v roce 1771.',
    support: 'Prozkoumejte společně známé památky, pravěké naleziště, lázeňskou tradici i méně známé příběhy Horní Nitry.',
    cta: 'Prozkoumat oblast',
    back: 'Zpět na Europe Explorer',
    tag: 'MAPA OBJEVŮ',
    tagline: 'Od pohádkového zámku k příběhům Horní Nitry'
  },
  de: {
    locale: 'de_SK',
    title: 'Bojnice und Prievidza – Schloss, Geschichte und Oberes Nitra-Tal | Europe Explorer',
    description: 'Entdecken Sie Schloss Bojnice, den Zoo und die Prepoštská-Höhle sowie das nahe Prievidza mit seiner Piaristenkirche und den Geschichten des oberen Nitra-Tals.',
    eyebrow: 'OBERES NITRA-TAL · SLOWAKEI',
    kicker: 'Zwei Nachbarstädte, eine vielfältige Geschichte',
    hook: 'Über Bojnice erhebt sich das romantische Schloss, das Ende des 19. Jahrhunderts nach dem Vorbild der Loire-Schlösser umgestaltet wurde. Nur wenige Kilometer entfernt liegt Prievidza mit mittelalterlichem Stadtkern, monumentaler Piaristenkirche und Geschichten wie dem Frauenaufstand von 1771.',
    support: 'Entdecken Sie berühmte Sehenswürdigkeiten, eine prähistorische Fundstätte, die Badetradition und weniger bekannte Geschichten des oberen Nitra-Tals.',
    cta: 'Region erkunden',
    back: 'Zurück zu Europe Explorer',
    tag: 'ENTDECKUNGSKARTE',
    tagline: 'Vom märchenhaften Schloss zu den Geschichten des oberen Nitra-Tals'
  },
  en: {
    locale: 'en_US',
    title: 'Bojnice and Prievidza – Castle, Heritage and Upper Nitra | Europe Explorer',
    description: 'Explore Bojnice Castle, the zoo and Prepoštská Cave, then discover nearby Prievidza, its Piarist church and the stories of the Upper Nitra region.',
    eyebrow: 'UPPER NITRA · SLOVAKIA',
    kicker: 'Two neighbouring towns, one rich story',
    hook: 'The romantic castle above Bojnice was remodelled in the late 19th century in the style of the Loire châteaux. Just a short distance away, Prievidza preserves a medieval core, a monumental Piarist church and stories such as the women’s uprising of 1771.',
    support: 'Explore celebrated landmarks, a prehistoric site, a long spa tradition and lesser-known stories from the Upper Nitra region.',
    cta: 'Explore the region',
    back: 'Back to Europe Explorer',
    tag: 'DISCOVERY MAP',
    tagline: 'From a storybook castle to the stories of Upper Nitra'
  },
  es: {
    locale: 'es_ES',
    title: 'Bojnice y Prievidza – castillo, patrimonio e historia del Alto Nitra | Europe Explorer',
    description: 'Descubre el castillo de Bojnice, su zoológico y la cueva de Prepoštská, además de la cercana Prievidza y sus historias del Alto Nitra.',
    eyebrow: 'ALTO NITRA · ESLOVAQUIA',
    kicker: 'Dos ciudades vecinas, una historia compartida',
    hook: 'Sobre Bojnice se alza un castillo romántico remodelado a finales del siglo XIX siguiendo el estilo de los castillos del Loira. A poca distancia, Prievidza conserva un núcleo medieval, una monumental iglesia escolapia y relatos como la revuelta de las mujeres de 1771.',
    support: 'Explora monumentos destacados, un yacimiento prehistórico, una larga tradición termal y las historias menos conocidas del Alto Nitra.',
    cta: 'Explorar la región',
    back: 'Volver a Europe Explorer',
    tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'De un castillo de cuento a las historias del Alto Nitra'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Bojnice et Prievidza – château, patrimoine et Haute-Nitra | Europe Explorer',
    description: 'Découvrez le château de Bojnice, son zoo et la grotte de Prepoštská, puis Prievidza toute proche et les récits de la Haute-Nitra.',
    eyebrow: 'HAUTE-NITRA · SLOVAQUIE',
    kicker: 'Deux villes voisines, une histoire riche',
    hook: 'Le château romantique qui domine Bojnice a été remanié à la fin du XIXe siècle dans le style des châteaux de la Loire. À quelques kilomètres, Prievidza conserve un cœur médiéval, une monumentale église piariste et des épisodes marquants comme la révolte des femmes de 1771.',
    support: 'Partez à la découverte de monuments remarquables, d’un site préhistorique, d’une longue tradition thermale et des histoires moins connues de la Haute-Nitra.',
    cta: 'Explorer la région',
    back: 'Retour à Europe Explorer',
    tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'Du château de conte de fées aux récits de la Haute-Nitra'
  },
  it: {
    locale: 'it_IT',
    title: 'Bojnice e Prievidza – castello, patrimonio e Alta Nitra | Europe Explorer',
    description: 'Scopri il castello di Bojnice, lo zoo e la grotta di Prepoštská, insieme alla vicina Prievidza e alle storie dell’Alta Nitra.',
    eyebrow: 'ALTA NITRA · SLOVACCHIA',
    kicker: 'Due città vicine, un’unica storia ricca',
    hook: 'Sopra Bojnice si erge il castello romantico, rinnovato alla fine del XIX secolo sul modello dei castelli della Loira. A poca distanza, Prievidza conserva un nucleo medievale, una monumentale chiesa degli scolopi e vicende come la rivolta delle donne del 1771.',
    support: 'Esplora monumenti celebri, un sito preistorico, una lunga tradizione termale e le storie meno conosciute dell’Alta Nitra.',
    cta: 'Esplora la regione',
    back: 'Torna a Europe Explorer',
    tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'Dal castello da fiaba alle storie dell’Alta Nitra'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Bojnice en Prievidza – kasteel, erfgoed en de Boven-Nitra | Europe Explorer',
    description: 'Ontdek het kasteel van Bojnice, de dierentuin en de Prepoštská-grot, en bezoek het nabijgelegen Prievidza met zijn piaristenkerk en lokale verhalen.',
    eyebrow: 'BOVEN-NITRA · SLOWAKIJE',
    kicker: 'Twee naburige steden, één rijk verhaal',
    hook: 'Boven Bojnice verrijst het romantische kasteel, dat aan het einde van de 19e eeuw werd verbouwd in de stijl van de kastelen aan de Loire. Op korte afstand ligt Prievidza met een middeleeuwse stadskern, een monumentale piaristenkerk en verhalen zoals de vrouwenopstand van 1771.',
    support: 'Ontdek bekende monumenten, een prehistorische vindplaats, een lange kuurtraditie en minder bekende verhalen uit de Boven-Nitra.',
    cta: 'Verken de regio',
    back: 'Terug naar Europe Explorer',
    tag: 'ONTDEKKINGSKAART',
    tagline: 'Van een sprookjeskasteel tot de verhalen van de Boven-Nitra'
  }
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'SK', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = { '@context': 'https://schema.org', '@type': 'TouristDestination', name: 'Bojnice and Prievidza', alternateName: ['Bojnice a Prievidza', 'Bojnice und Prievidza'], containedInPlace: { '@type': 'AdministrativeArea', name: 'Upper Nitra, Trenčín Region, Slovakia' }, description: t.description, url: canonical }
  const html = \`<!doctype html>
<html lang="\${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>\${escapeHtml(t.title)}</title><meta name="description" content="\${escapeHtml(t.description)}">
<link rel="canonical" href="\${canonical}"><link rel="alternate" hreflang="x-default" href="\${SITE}/en\${SLUG}">\${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="\${t.locale}"><meta property="og:title" content="\${escapeHtml(t.title)}"><meta property="og:description" content="\${escapeHtml(t.description)}"><meta property="og:url" content="\${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">\${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{height:76px;padding:0 clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:820px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:780px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.hero-action{margin-top:24px;display:flex;justify-content:flex-start}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}}@media(max-width:520px){.topbar{height:auto;min-height:68px;padding:12px 18px;align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:48px 23px 48px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.cta{width:100%}.explore{padding:38px 23px 48px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><div class="eyebrow">\${escapeHtml(t.eyebrow)}</div><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>Bojnice &amp; Prievidza</h1><p class="hook">\${escapeHtml(t.hook)}</p><div class="hero-action"><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">\${escapeHtml(t.tag)}</span><span class="visual-label b">48.7768° N · 18.6028° E</span></div></section>
<section class="explore"><div><h2>\${escapeHtml(t.tagline)}</h2><p>\${escapeHtml(t.support)}</p></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
