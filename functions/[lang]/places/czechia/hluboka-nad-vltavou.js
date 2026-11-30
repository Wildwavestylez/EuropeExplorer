const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/hluboka-nad-vltavou'
const CENTER = { lat: '49.0508480', lon: '14.4390453', zoom: '16' }
const NAME = 'Hluboká nad Vltavou'
const LANGS = {
  cs: {
    locale: 'cs_CZ',
    title: 'Hluboká nad Vltavou – novogotický zámek a příběhy Vltavy | Europe Explorer',
    description: 'Poznejte Hlubokou nad Vltavou: romantický zámek inspirovaný Windsorem, anglický park, lovecký zámek Ohrada i příběh Záviše z Falkenštejna.',
    eyebrow: 'JIŽNÍ ČECHY · ČESKO',
    kicker: 'Zámek nad Vltavou s příběhy sahajícími do středověku',
    hook: 'Nad Vltavou se tyčí zámek Hluboká, původně královský hrad ze 13. století, který Schwarzenbergové v letech 1839–1871 přestavěli v romantickém novogotickém stylu podle anglického Windsoru. K místní historii patří také poprava Záviše z Falkenštejna roku 1290 i barokní lovecký zámek Ohrada.',
    support: 'Objevujte zámecký areál, historické památky, muzejní místa i méně známé příběhy města a okolní vltavské krajiny.',
    cta: 'Prozkoumat město',
    back: 'Zpět na Europe Explorer',
    tag: 'MAPA OBJEVŮ',
    tagline: 'Zámecká silueta a příběhy ukryté kolem Vltavy'
  },
  de: {
    locale: 'de_CZ',
    title: 'Hluboká nad Vltavou – neugotisches Schloss an der Moldau | Europe Explorer',
    description: 'Entdecken Sie Hluboká nad Vltavou: das romantische, von Windsor inspirierte Schloss, den englischen Park, das Jagdschloss Ohrada und die Geschichte von Zawisch von Falkenstein.',
    eyebrow: 'SÜDBÖHMEN · TSCHECHIEN',
    kicker: 'Ein Schloss über der Moldau mit mittelalterlichen Geschichten',
    hook: 'Hoch über der Moldau erhebt sich Schloss Hluboká, ursprünglich eine königliche Burg aus dem 13. Jahrhundert. Die Schwarzenberger ließen sie zwischen 1839 und 1871 im romantischen neugotischen Stil nach dem Vorbild von Windsor umbauen. Zur Geschichte des Ortes gehören auch die Hinrichtung Zawischs von Falkenstein im Jahr 1290 und das barocke Jagdschloss Ohrada.',
    support: 'Entdecken Sie das Schlossensemble, historische Denkmäler, Museen und weniger bekannte Geschichten der Stadt und der Moldaulandschaft.',
    cta: 'Stadt erkunden',
    back: 'Zurück zu Europe Explorer',
    tag: 'ENTDECKUNGSKARTE',
    tagline: 'Die Silhouette des Schlosses und Geschichten an der Moldau'
  },
  en: {
    locale: 'en_US',
    title: 'Hluboká nad Vltavou – the Gothic Revival château by the Vltava | Europe Explorer',
    description: 'Explore Hluboká nad Vltavou, its Windsor-inspired château, landscaped park, Ohrada hunting lodge and the story of Záviš of Falkenstein.',
    eyebrow: 'SOUTH BOHEMIA · CZECHIA',
    kicker: 'A château above the Vltava with medieval stories',
    hook: 'Rising above the Vltava, Hluboká Château began as a royal castle in the 13th century. The Schwarzenberg family transformed it between 1839 and 1871 into a romantic Gothic Revival residence inspired by Windsor Castle. The town’s past also includes the execution of Záviš of Falkenstein in 1290 and the Baroque hunting lodge of Ohrada.',
    support: 'Discover the château grounds, historic landmarks, museums and lesser-known stories of the town and the Vltava landscape.',
    cta: 'Explore the city',
    back: 'Back to Europe Explorer',
    tag: 'DISCOVERY MAP',
    tagline: 'A château skyline and stories along the Vltava'
  },
  es: {
    locale: 'es_ES',
    title: 'Hluboká nad Vltavou – castillo neogótico junto al Moldava | Europe Explorer',
    description: 'Descubre Hluboká nad Vltavou: su castillo inspirado en Windsor, el parque inglés, el palacio de caza Ohrada y la historia de Záviš de Falkenstein.',
    eyebrow: 'BOHEMIA DEL SUR · CHEQUIA',
    kicker: 'Un castillo sobre el Moldava y relatos medievales',
    hook: 'Sobre el río Moldava se alza el castillo de Hluboká, antigua fortaleza real del siglo XIII. Entre 1839 y 1871, la familia Schwarzenberg lo transformó en una residencia romántica neogótica inspirada en Windsor. La historia local también recuerda la ejecución de Záviš de Falkenstein en 1290 y el palacio barroco de caza de Ohrada.',
    support: 'Explora el conjunto del castillo, los monumentos históricos, los museos y las historias menos conocidas de la ciudad y del paisaje del Moldava.',
    cta: 'Explorar la ciudad',
    back: 'Volver a Europe Explorer',
    tag: 'MAPA DE DESCUBRIMIENTOS',
    tagline: 'La silueta del castillo y las historias del Moldava'
  },
  fr: {
    locale: 'fr_FR',
    title: 'Hluboká nad Vltavou – château néogothique sur la Vltava | Europe Explorer',
    description: 'Découvrez Hluboká nad Vltavou, son château inspiré de Windsor, son parc paysager, le pavillon de chasse d’Ohrada et l’histoire de Záviš de Falkenstein.',
    eyebrow: 'BOHÊME DU SUD · TCHÉQUIE',
    kicker: 'Un château au-dessus de la Vltava et des récits médiévaux',
    hook: 'Au-dessus de la Vltava se dresse le château de Hluboká, à l’origine une forteresse royale du XIIIe siècle. Entre 1839 et 1871, la famille Schwarzenberg l’a transformé en une résidence romantique néogothique inspirée de Windsor. L’histoire locale évoque aussi l’exécution de Záviš de Falkenstein en 1290 et le pavillon de chasse baroque d’Ohrada.',
    support: 'Explorez le domaine du château, les monuments historiques, les musées et les récits moins connus de la ville et des paysages de la Vltava.',
    cta: 'Explorer la ville',
    back: 'Retour à Europe Explorer',
    tag: 'CARTE DES DÉCOUVERTES',
    tagline: 'La silhouette du château et les histoires de la Vltava'
  },
  it: {
    locale: 'it_IT',
    title: 'Hluboká nad Vltavou – il castello neogotico sulla Moldava | Europe Explorer',
    description: 'Scopri Hluboká nad Vltavou: il castello ispirato a Windsor, il parco all’inglese, il castello di caccia Ohrada e la storia di Záviš di Falkenstein.',
    eyebrow: 'BOEMIA MERIDIONALE · CECHIA',
    kicker: 'Un castello sulla Moldava e storie medievali',
    hook: 'Sopra la Moldava si erge il castello di Hluboká, nato come fortezza reale nel XIII secolo. Tra il 1839 e il 1871 la famiglia Schwarzenberg lo trasformò in una romantica residenza neogotica ispirata a Windsor. La storia locale ricorda anche l’esecuzione di Záviš di Falkenstein nel 1290 e il castello barocco di caccia Ohrada.',
    support: 'Esplora il complesso del castello, i monumenti storici, i musei e le storie meno conosciute della città e del paesaggio della Moldava.',
    cta: 'Esplora la città',
    back: 'Torna a Europe Explorer',
    tag: 'MAPPA DELLE SCOPERTE',
    tagline: 'La sagoma del castello e le storie lungo la Moldava'
  },
  nl: {
    locale: 'nl_NL',
    title: 'Hluboká nad Vltavou – neogotisch kasteel aan de Moldau | Europe Explorer',
    description: 'Ontdek Hluboká nad Vltavou: het door Windsor geïnspireerde kasteel, het Engelse park, jachtslot Ohrada en het verhaal van Záviš van Falkenstein.',
    eyebrow: 'ZUID-BOHEMEN · TSJECHIË',
    kicker: 'Een kasteel boven de Moldau met middeleeuwse verhalen',
    hook: 'Boven de Moldau verheft zich kasteel Hluboká, oorspronkelijk een koninklijke burcht uit de 13e eeuw. De familie Schwarzenberg liet het tussen 1839 en 1871 verbouwen tot een romantisch neogotisch paleis, geïnspireerd op Windsor Castle. De lokale geschiedenis omvat ook de terechtstelling van Záviš van Falkenstein in 1290 en het barokke jachtslot Ohrada.',
    support: 'Ontdek het kasteelterrein, historische monumenten, musea en minder bekende verhalen van de stad en het Moldaulandschap.',
    cta: 'Verken de stad',
    back: 'Terug naar Europe Explorer',
    tag: 'ONTDEKKINGSKAART',
    tagline: 'De kasteelsilhouet en verhalen langs de Moldau'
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
  const jsonLd = { '@context': 'https://schema.org', '@type': 'City', name: NAME, alternateName: 'Frauenberg', containedInPlace: { '@type': 'AdministrativeArea', name: 'South Bohemian Region, Czechia' }, description: t.description, url: canonical }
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
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{height:76px;padding:0 clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{position:relative;overflow:hidden;min-height:510px;padding:clamp(58px,9vw,112px) clamp(24px,10vw,160px);display:flex;align-items:center;background:radial-gradient(ellipse at 78% 45%,#1e3548 0,transparent 42%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.copy{max-width:820px;position:relative;z-index:2}.eyebrow,.kicker,.visual-label{font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow:before{content:'';width:25px;height:1px;background:#f2a65a}.kicker{margin-top:29px;color:#9aabb7}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:17px 0 20px}.hook{max-width:780px;color:#c3cdd3;font-size:clamp(16px,1.7vw,19px);line-height:1.8;margin:0}.hero-action{margin-top:24px;display:flex;justify-content:flex-start}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.art{position:absolute;right:7%;top:50%;transform:translateY(-50%);width:min(31vw,390px);height:300px;opacity:.92}.orb{position:absolute;inset:32px 50px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#42647a,#203b50 58%,#172a3b);box-shadow:inset -20px -12px 35px #0b1724,0 0 65px #294b6144}.grid{position:absolute;inset:0;border-radius:50%;background:repeating-linear-gradient(0deg,transparent 0 27px,#b1c1c51c 28px 29px),repeating-linear-gradient(90deg,transparent 0 27px,#b1c1c51c 28px 29px);transform:rotate(-18deg)}.orbit{position:absolute;left:14px;top:93px;width:360px;height:130px;border:1px solid #e3a35c66;border-radius:50%;transform:rotate(-28deg)}.orbit.two{transform:rotate(34deg);border-color:#8fa9b744}.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:#f2a65a;box-shadow:0 0 0 7px #f2a65a25}.pin.one{top:83px;left:166px}.pin.two{top:153px;left:243px}.pin.three{top:194px;left:112px}.visual-label{position:absolute;color:#d2a36f;font-size:9px}.visual-label.a{right:0;top:15px}.visual-label.b{left:0;bottom:13px}.explore{padding:52px clamp(24px,10vw,160px) 68px;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);gap:50px;align-items:center}.explore h2{font:600 clamp(22px,3vw,31px) Manrope,sans-serif;letter-spacing:-.7px;color:#f0eee8;margin:0 0 13px}.explore p{font-size:15px;line-height:1.8;color:#aab7c0;margin:0;max-width:760px}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}@media(max-width:850px){.art{right:-55px;opacity:.28}.hero{min-height:450px}.explore{grid-template-columns:1fr;gap:26px}}@media(max-width:520px){.topbar{height:auto;min-height:68px;padding:12px 18px;align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:48px 23px 48px}.hero h1{letter-spacing:-1.8px}.art{right:-155px;top:52%;opacity:.2}.cta{width:100%}.explore{padding:38px 23px 48px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">\${languageLinks}</nav></header>
<main><section class="hero"><div class="copy"><div class="eyebrow">\${escapeHtml(t.eyebrow)}</div><div class="kicker">\${escapeHtml(t.kicker)}</div><h1>\${NAME}</h1><p class="hook">\${escapeHtml(t.hook)}</p><div class="hero-action"><a class="cta" href="\${mapUrl(lang)}">\${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div><div class="art" aria-hidden="true"><div class="orb"><div class="grid"></div><i class="pin one"></i><i class="pin two"></i><i class="pin three"></i></div><div class="orbit"></div><div class="orbit two"></div><span class="visual-label a">\${escapeHtml(t.tag)}</span><span class="visual-label b">49.0508° N · 14.4390° E</span></div></section>
<section class="explore"><div><h2>\${escapeHtml(t.tagline)}</h2><p>\${escapeHtml(t.support)}</p></div></section></main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">\${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>\`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
