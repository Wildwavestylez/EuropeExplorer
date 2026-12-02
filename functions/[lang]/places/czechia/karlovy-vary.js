import { westBohemiaBreadcrumb, westBohemiaRelated, westBohemiaBreadcrumbSchema } from '../../../_lib/west-bohemia-navigation.js'
const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/karlovy-vary'
const CENTER = { lat: '50.22386', lon: '12.88249', zoom: '16' }
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Karlovy Vary – světové lázně, kolonády a termální prameny | Europe Explorer',
    description: 'Poznejte Karlovy Vary, slavné lázeňské město s termálními prameny, ikonickými kolonádami a památkami zapsanými na seznamu UNESCO.',
    eyebrow: 'ZÁPADNÍ ČECHY · ČESKO',
    kicker: 'Lázeňská elegance v údolí řeky Teplé',
    hook: "Karlovy Vary se zrodily z pramenů v hlubokém údolí řeky Teplé, kde se lázeňská architektura postupně přizpůsobila strmým svahům i lesům nad městem. Podle známé pověsti objevil horký pramen při lovu doprovod císaře Karla IV.; historické jádro města se začalo formovat ve 14. století a roku 1370 získalo městská privilegia. Dnešní podobu centra však výrazně utvářel především rozkvět 18. a 19. století: kolonády, lázeňské domy, divadlo i reprezentativní hotely vytvořily jedinečné prostředí pro léčebné pobyty a společenský život. Karlovy Vary jsou od roku 2021 součástí sériové památky UNESCO Slavná lázeňská města Evropy.",
    support: 'Projděte se kolem Vřídla, historických kolonád i méně známých míst a příběhů, které utvářejí zdejší lázeňskou tradici.',
    cta: "Prozkoumat na mapě",
    tagline: 'Místa, příběhy a nečekané objevy'
  },
  de: {
    locale: 'de_DE',
    title: 'Karlsbad – UNESCO-Kurstadt mit Kolonnaden und Thermalquellen | Europe Explorer',
    description: 'Entdecke Karlsbad mit seinen heißen Mineralquellen, prachtvollen Kolonnaden und dem UNESCO-Welterbe der europäischen Kurstädte.',
    eyebrow: 'WESTBÖHMEN · TSCHECHIEN',
    kicker: 'Elegante Kurarchitektur im Tal der Teplá',
    hook: "Karlsbad entstand aus den heißen Quellen im tief eingeschnittenen Tal der Teplá, wo sich die Kurarchitektur nach und nach an steile Hänge und die bewaldeten Höhen über der Stadt anpasste. Der Überlieferung nach entdeckte das Gefolge Kaiser Karls IV. die Quelle während einer Jagd; der Ort entwickelte sich im 14. Jahrhundert und erhielt 1370 Stadtrechte. Sein heutiges Erscheinungsbild wurde jedoch vor allem von der Blütezeit des 18. und 19. Jahrhunderts geprägt. Kolonnaden, Kurhäuser, Theater und repräsentative Hotels schufen eine besondere Bühne für Heilaufenthalte und gesellschaftliches Leben. Seit 2021 gehört Karlsbad zur seriellen UNESCO-Welterbestätte Great Spa Towns of Europe.",
    support: 'Entdecke die Sprudelquelle, historische Kolonnaden und weniger bekannte Orte und Geschichten, die Karlsbads Kurtradition prägen.',
    cta: "Auf der Karte entdecken",
    tagline: 'Orte, Geschichten und unerwartete Entdeckungen'
  },
  en: {
    locale: 'en_US',
    title: 'Karlovy Vary – UNESCO spa heritage, colonnades and hot springs | Europe Explorer',
    description: 'Explore Karlovy Vary, the celebrated Czech spa town known for its thermal springs, elegant colonnades and UNESCO-listed spa heritage.',
    eyebrow: 'WEST BOHEMIA · CZECHIA',
    kicker: 'Spa elegance in the valley of the Teplá',
    hook: "Karlovy Vary grew from hot springs in the steep-sided valley of the Teplá River, where spa architecture gradually adapted to the slopes and the wooded heights above the town. According to the familiar legend, members of Emperor Charles IV’s hunting party discovered the spring; the settlement took shape in the 14th century and received town privileges in 1370. Much of the centre’s present character, however, dates from the prosperous 18th and 19th centuries. Colonnades, spa houses, a theatre and grand hotels created a distinctive setting for treatment, leisure and social life. Since 2021, Karlovy Vary has formed part of the UNESCO World Heritage property Great Spa Towns of Europe.",
    support: 'Explore the Hot Spring, historic colonnades and quieter places and stories that reveal the town’s remarkable spa heritage.',
    cta: "Explore on the map",
    tagline: 'Places, stories and unexpected discoveries'
  },
  es: {
    locale: 'es_ES',
    title: 'Karlovy Vary – balneario UNESCO, columnatas y fuentes termales | Europe Explorer',
    description: 'Descubre Karlovy Vary, la célebre ciudad balneario checa de aguas termales, elegantes columnatas y patrimonio reconocido por la UNESCO.',
    eyebrow: 'BOHEMIA OCCIDENTAL · CHEQUIA',
    kicker: 'Elegancia termal en el valle del río Teplá',
    hook: "Karlovy Vary nació alrededor de fuentes termales en el profundo valle del río Teplá, donde la arquitectura balnearia se adaptó poco a poco a las laderas y a los bosques que dominan la ciudad. Según la conocida leyenda, miembros del séquito de Carlos IV descubrieron el manantial durante una cacería; el asentamiento tomó forma en el siglo XIV y recibió privilegios urbanos en 1370. Sin embargo, buena parte del aspecto actual del centro procede del auge de los siglos XVIII y XIX. Columnatas, casas de baños, un teatro y hoteles monumentales crearon un escenario singular para los tratamientos, el ocio y la vida social. Desde 2021, Karlovy Vary forma parte del conjunto Patrimonio Mundial de la UNESCO Great Spa Towns of Europe.",
    support: 'Explora el géiser Vřídlo, las históricas columnatas y rincones e historias menos conocidos que revelan la tradición balnearia de la ciudad.',
    cta: "Explorar en el mapa",
    tagline: 'Lugares, historias y descubrimientos inesperados'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Karlovy Vary – ville thermale UNESCO, colonnades et sources chaudes | Europe Explorer',
    description: 'Explorez Karlovy Vary, célèbre ville thermale tchèque, connue pour ses sources chaudes, ses élégantes colonnades et son patrimoine UNESCO.',
    eyebrow: 'BOHÊME DE L’OUEST · TCHÉQUIE',
    kicker: 'L’élégance thermale dans la vallée de la Teplá',
    hook: "Karlovy Vary s’est développée autour de sources chaudes dans la vallée encaissée de la Teplá, où l’architecture thermale s’est progressivement adaptée aux pentes et aux forêts qui dominent la ville. Selon la légende bien connue, des membres de la suite de Charles IV découvrirent la source lors d’une chasse ; la localité prit forme au XIVe siècle et reçut des privilèges urbains en 1370. Le visage actuel du centre doit toutefois beaucoup à l’essor des XVIIIe et XIXe siècles. Colonnades, établissements thermaux, théâtre et grands hôtels composèrent un décor singulier pour les cures, les loisirs et la vie mondaine. Depuis 2021, Karlovy Vary fait partie du bien en série Great Spa Towns of Europe inscrit au patrimoine mondial de l’UNESCO.",
    support: 'Partez à la découverte du geyser Vřídlo, des colonnades historiques et de lieux et récits plus discrets qui racontent la tradition thermale de la ville.',
    cta: "Explorer sur la carte",
    tagline: 'Lieux, histoires et découvertes inattendues'
  },
  it: {
    locale: 'it_IT',
    title: 'Karlovy Vary – terme UNESCO, colonnati e sorgenti termali | Europe Explorer',
    description: 'Esplora Karlovy Vary, celebre città termale ceca con sorgenti calde, eleganti colonnati e un patrimonio riconosciuto dall’UNESCO.',
    eyebrow: 'BOEMIA OCCIDENTALE · CECHIA',
    kicker: 'Eleganza termale nella valle del fiume Teplá',
    hook: "Karlovy Vary nacque attorno alle sorgenti calde nella profonda valle del fiume Teplá, dove l’architettura termale si adattò gradualmente ai pendii e ai boschi che sovrastano la città. Secondo la nota leggenda, alcuni membri del seguito di Carlo IV scoprirono la sorgente durante una battuta di caccia; l’abitato prese forma nel XIV secolo e ottenne i privilegi cittadini nel 1370. L’aspetto attuale del centro, tuttavia, deve molto soprattutto al periodo di prosperità del XVIII e XIX secolo. Colonnati, edifici termali, un teatro e grandi alberghi crearono uno scenario particolare per le cure, il tempo libero e la vita sociale. Dal 2021 Karlovy Vary fa parte del sito seriale UNESCO Great Spa Towns of Europe.",
    support: 'Scopri il geyser Vřídlo, gli storici colonnati e luoghi e storie meno conosciuti che raccontano la tradizione termale della città.',
    cta: "Esplora sulla mappa",
    tagline: 'Luoghi, storie e scoperte inaspettate'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Karlovy Vary – UNESCO-kuuroord met colonnades en warmwaterbronnen | Europe Explorer',
    description: 'Ontdek Karlovy Vary, de beroemde Tsjechische kuurstad met thermale bronnen, elegante colonnades en UNESCO-werelderfgoed.',
    eyebrow: 'WEST-BOHEMEN · TSJECHIË',
    kicker: 'Kuuroordallure in het dal van de Teplá',
    hook: "Karlovy Vary ontstond rond warme bronnen in het diepe dal van de Teplá, waar de kuurarchitectuur zich geleidelijk aanpaste aan de hellingen en de beboste hoogten boven de stad. Volgens de bekende overlevering ontdekten leden van het gevolg van keizer Karel IV de bron tijdens een jachtpartij; de nederzetting kreeg in de 14e eeuw vorm en ontving in 1370 stadsrechten. Het huidige aanzien van het centrum werd vooral bepaald door de bloeiperiode in de 18e en 19e eeuw. Colonnades, kuurgebouwen, een theater en statige hotels vormden een bijzonder decor voor behandelingen, ontspanning en sociaal leven. Sinds 2021 maakt Karlovy Vary deel uit van het UNESCO-werelderfgoed Great Spa Towns of Europe.",
    support: 'Ontdek de geiser Vřídlo, historische colonnades en minder bekende plekken en verhalen die de kuurtraditie van de stad laten zien.',
    cta: "Verken op de kaart",
    tagline: 'Plekken, verhalen en onverwachte ontdekkingen'
  }
}
const SUPPORTED = Object.keys(LANGS)

const MAP_SUPPORT = {
  "cs": "Zajímavosti z města i okolí na mapě Europe Exploreru průběžně doplňujeme.",
  "de": "Die Einträge zu Stadt und Umgebung in der Europe-Explorer-Karte werden nach und nach ergänzt.",
  "en": "We are gradually adding more places of interest from the town and its surroundings to the Europe Explorer map.",
  "es": "Estamos incorporando progresivamente al mapa de Europe Explorer más lugares de interés de la ciudad y sus alrededores.",
  "fr": "Nous enrichissons progressivement la carte Europe Explorer avec de nouveaux lieux d’intérêt de la ville et de ses environs.",
  "it": "Stiamo arricchendo progressivamente la mappa Europe Explorer con nuovi luoghi d’interesse della città e dei dintorni.",
  "nl": "We voegen geleidelijk meer bezienswaardigheden uit de stad en omgeving toe aan de Europe Explorer-kaart."
}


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
  const eyebrowParts = t.eyebrow.split(' · ')
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = { '@context': 'https://schema.org', '@type': 'City', name: 'Karlovy Vary', alternateName: ["Karlsbad","Carlsbad"], containedInPlace: { '@type': 'AdministrativeArea', name: 'Karlovy Vary Region' }, description: t.description, url: canonical }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>${westBohemiaBreadcrumbSchema(lang, 'cz-karlovy-vary')}
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:790px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label,.footer{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66;transition:color .2s,border-color .2s}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero-action{margin-top:24px}.hero-action .cta{width:auto;min-width:230px;max-width:100%}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:750px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.map-support{max-width:720px;color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:28px;display:flex;justify-content:flex-start}.hero-action .cta{min-width:230px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.recommendations{padding:0 clamp(24px,10vw,160px) 76px}.recommendations h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.recommendations-intro{font-size:15px;line-height:1.8;color:#aab7c0;margin:0 0 28px;max-width:820px}.recommendation-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.recommendation{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:19px 18px;border:1px solid #2b4052;border-radius:4px;background:#142437;color:#f0eee8;text-decoration:none;transition:border-color .15s,transform .15s}.recommendation:hover{border-color:#f2a65a;transform:translateY(-2px)}.recommendation-name{font:600 15px Manrope,sans-serif}.recommendation-meta{margin-top:16px;color:#9aabb7;font:10px 'DM Mono',monospace}.recommendation-meta span{color:#f2a65a}@media(max-width:850px){.recommendation-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.recommendations{padding:0 23px 52px}.recommendation-grid{grid-template-columns:1fr}}\n.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:720px}.action{display:flex;justify-content:flex-end}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}.action{justify-content:flex-start}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:65px 23px 58px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.explore{padding:38px 23px 52px}.cta{width:100%}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="copy">${westBohemiaBreadcrumb(lang, 'cz-karlovy-vary')}<div class="kicker">${escapeHtml(t.kicker)}</div><h1>Karlovy Vary</h1><p class="hook">${escapeHtml(t.hook)}</p><p class="map-support">${escapeHtml(MAP_SUPPORT[lang])}</p><div class="hero-action"><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">${escapeHtml(t.tag)}</span><span class="visual-label b">${CENTER.lat}° N · ${CENTER.lon}° E</span></div></section>
${westBohemiaRelated(lang, 'cz-karlovy-vary')}</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
