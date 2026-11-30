const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/usti-nad-labem'
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Ústí nad Labem – hrad Střekov, šikmá věž a Labské údolí | Europe Explorer',
    description: 'Objevte Ústí nad Labem: hrad Střekov nad Labem, šikmou věž kostela Nanebevzetí Panny Marie a výrazný Mariánský most.',
    eyebrow: 'SEVERNÍ ČECHY · ČESKO',
    kicker: 'Město nad Labem pod hradem Střekov',
    hook: 'Nad Labským údolím se zvedá hrad Střekov, zatímco v historickém centru přitahuje pozornost šikmá věž kostela Nanebevzetí Panny Marie. Moderní Mariánský most pak připomíná, že Ústí spojuje výrazné historické památky s odvážnou současnou architekturou.',
    support: 'Poznejte známé dominanty, příběhy města i zajímavá místa v okolní krajině prostřednictvím Europe Exploreru.',
    cta: 'Prozkoumat město',
    back: 'Zpět na Europe Explorer',
    tag: 'MAPA OBJEVŮ',
    tagline: 'Místa, příběhy a nečekané objevy'
  },
  de: {
    locale: 'de_DE',
    title: 'Ústí nad Labem – Burg Střekov, schiefer Turm und Elbtal | Europe Explorer',
    description: 'Entdecke Ústí nad Labem mit der Burg Střekov über der Elbe, dem schiefen Turm der Mariä-Himmelfahrt-Kirche und der markanten Marienbrücke.',
    eyebrow: 'NORD BÖHMEN · TSCHECHIEN',
    kicker: 'Die Stadt an der Elbe unterhalb der Burg Střekov',
    hook: 'Hoch über dem Elbtal thront die Burg Střekov. In der historischen Innenstadt fällt der schiefe Turm der Mariä-Himmelfahrt-Kirche ins Auge, während die moderne Marienbrücke einen spannenden Kontrast zu den historischen Wahrzeichen der Stadt bildet.',
    support: 'Entdecke bekannte Wahrzeichen, lokale Geschichten und interessante Orte in der umliegenden Landschaft mit Europe Explorer.',
    cta: 'Stadt erkunden',
    back: 'Zurück zu Europe Explorer',
    tag: 'ENTDECKUNGSKARTE',
    tagline: 'Orte, Geschichten und unerwartete Entdeckungen'
  },
  en: {
    locale: 'en_US',
    title: 'Ústí nad Labem – Střekov Castle, the leaning tower and the Elbe Valley | Europe Explorer',
    description: 'Explore Ústí nad Labem, from Střekov Castle above the Elbe to the leaning church tower and the striking Mariánský Bridge.',
    eyebrow: 'NORTH BOHEMIA · CZECHIA',
    kicker: 'A city on the Elbe beneath Střekov Castle',
    hook: 'Střekov Castle rises above the Elbe Valley, while the historic centre is marked by the leaning tower of the Church of the Assumption of the Virgin Mary. The modern Mariánský Bridge adds a bold architectural contrast to the city’s historic landmarks.',
    support: 'Discover the city’s best-known landmarks, local stories and interesting places in the surrounding landscape with Europe Explorer.',
    cta: 'Explore the city',
    back: 'Back to Europe Explorer',
    tag: 'DISCOVERY MAP',
    tagline: 'Places, stories and unexpected discoveries'
  },
  es: {
    locale: 'es_ES',
    title: 'Ústí nad Labem – el castillo de Střekov, la torre inclinada y el valle del Elba | Europe Explorer',
    description: 'Descubre Ústí nad Labem, con el castillo de Střekov sobre el Elba, la torre inclinada de la iglesia y el llamativo puente Mariánský.',
    eyebrow: 'BOHEMIA DEL NORTE · CHEQUIA',
    kicker: 'La ciudad del Elba a los pies del castillo de Střekov',
    hook: 'El castillo de Střekov domina el valle del Elba, mientras que en el centro histórico destaca la torre inclinada de la iglesia de la Asunción de la Virgen María. El moderno puente Mariánský aporta un marcado contraste arquitectónico a los monumentos históricos de la ciudad.',
    support: 'Descubre los monumentos más conocidos, las historias locales y los lugares interesantes del paisaje que rodea la ciudad con Europe Explorer.',
    cta: 'Explorar la ciudad',
    back: 'Volver a Europe Explorer',
    tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'Lugares, historias y descubrimientos inesperados'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Ústí nad Labem – le château de Střekov, la tour penchée et la vallée de l’Elbe | Europe Explorer',
    description: 'Découvrez Ústí nad Labem, du château de Střekov dominant l’Elbe à la tour penchée de l’église et au remarquable pont Mariánský.',
    eyebrow: 'BOHÊME DU NORD · TCHÉQUIE',
    kicker: 'La ville de l’Elbe au pied du château de Střekov',
    hook: 'Le château de Střekov domine la vallée de l’Elbe. Dans le centre historique, la tour penchée de l’église de l’Assomption de la Vierge Marie attire le regard, tandis que le pont moderne Mariánský crée un contraste architectural saisissant avec les monuments anciens.',
    support: 'Découvrez les monuments emblématiques, les histoires locales et les lieux intéressants des paysages environnants avec Europe Explorer.',
    cta: 'Explorer la ville',
    back: 'Retour à Europe Explorer',
    tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'Lieux, histoires et découvertes inattendues'
  },
  it: {
    locale: 'it_IT',
    title: 'Ústí nad Labem – il castello di Střekov, la torre pendente e la valle dell’Elba | Europe Explorer',
    description: 'Scopri Ústí nad Labem: il castello di Střekov sopra l’Elba, la torre pendente della chiesa dell’Assunzione e il ponte Mariánský.',
    eyebrow: 'BOEMIA SETTENTRIONALE · CECHIA',
    kicker: 'La città sull’Elba ai piedi del castello di Střekov',
    hook: 'Il castello di Střekov domina la valle dell’Elba, mentre nel centro storico spicca la torre pendente della chiesa dell’Assunzione della Vergine Maria. Il moderno ponte Mariánský crea un sorprendente contrasto architettonico con i monumenti storici della città.',
    support: 'Scopri i monumenti più noti, le storie locali e i luoghi interessanti del paesaggio circostante con Europe Explorer.',
    cta: 'Esplora la città',
    back: 'Torna a Europe Explorer',
    tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'Luoghi, storie e scoperte inaspettate'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Ústí nad Labem – kasteel Střekov, de scheve toren en het Elbedal | Europe Explorer',
    description: 'Ontdek Ústí nad Labem, met kasteel Střekov boven de Elbe, de scheve kerktoren en de opvallende Mariánský-brug.',
    eyebrow: 'NOORD-BOHEMEN · TSJECHIË',
    kicker: 'De stad aan de Elbe onder kasteel Střekov',
    hook: 'Hoog boven het Elbedal torent kasteel Střekov uit. In het historische centrum trekt de scheve toren van de Onze-Lieve-Vrouw-Hemelvaartkerk de aandacht, terwijl de moderne Mariánský-brug een opvallend architectonisch contrast vormt met de historische monumenten van de stad.',
    support: 'Ontdek bekende bezienswaardigheden, lokale verhalen en interessante plekken in het omliggende landschap met Europe Explorer.',
    cta: 'Verken de stad',
    back: 'Terug naar Europe Explorer',
    tag: 'ONTDEKKINGSKAART',
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen'
  }
}
const SUPPORTED = Object.keys(LANGS)

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: '50.66016', lon: '14.04105', zoom: '16', lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = SUPPORTED.includes(String(params.lang || '').toLowerCase()) ? String(params.lang).toLowerCase() : null
  if (!lang) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = { '@context': 'https://schema.org', '@type': 'City', name: 'Ústí nad Labem', containedInPlace: { '@type': 'AdministrativeArea', name: 'Ústí nad Labem Region, Czechia' }, description: t.description, url: canonical }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{height:76px;padding:0 clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:760px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:24px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:730px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.75;margin:0}.hero-action{margin-top:23px;display:flex;justify-content:flex-start}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.explore{padding:48px clamp(24px,10vw,160px) 64px;max-width:1050px}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{padding-top:38px}}@media(max-width:520px){.topbar{height:auto;min-height:68px;padding:12px 18px;align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:55px 23px 48px;min-height:0}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.cta{width:100%}.hero-action{margin-top:20px}.explore{padding:34px 23px 46px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><div class="eyebrow">${escapeHtml(t.eyebrow)}</div><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Ústí nad Labem</h1><p class="hook">${escapeHtml(t.hook)}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">50.6602° N · 14.0411° E</span></div></section>
<section class="explore"><h2>${escapeHtml(t.tagline)}</h2><p>${escapeHtml(t.support)}</p></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
