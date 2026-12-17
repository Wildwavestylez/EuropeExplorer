import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/matrei-in-osttirol'
const DESTINATION_ID = 'at-matrei-in-osttirol'
const CENTER = { lat: '47.0006', lon: '12.5408', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Matrei_-_Schloss_Wei%C3%9Fenstein_2025_a.jpg?width=1280",
  "filePage": "https://commons.wikimedia.org/wiki/File:Matrei_-_Schloss_Wei%C3%9Fenstein_2025_a.jpg",
  "author": "Michael Kranewitter",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 1280,
  "height": 837
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Tyrolsko",
    "title": "Matrei in Osttirol – historické městečko pod Vysokými Taurami | Europe Explorer",
    "description": "Objevte Matrei in Osttirol: historické centrum, farní kostel sv. Albana, hrad Schloss Weißenstein a bránu do Národního parku Vysoké Taury.",
    "kicker": "Historické městečko pod štíty Vysokých Taur",
    "lead": "Matrei in Osttirol leží v široké horské kotlině pod Vysokými Taurami. Historické centrum s farním kostelem sv. Albana doplňuje hrad Schloss Weißenstein na skalním výběžku nad městem.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum, kostel, Schloss Weißenstein i okolní alpskou krajinu.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Tržní městečko mezi kostelem a středověkým hradem",
    "imageAlt": "Schloss Weißenstein na skalním výběžku nad Matrei in Osttirol a horskou kotlinou",
    "factLabel": "Věděli jste?",
    "fact": "Matrei je doloženo jako tržní městečko už roku 1280 pod názvem „forum de Matrei“.",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Matrei in Osttirol leží v široké kotlině na soutoku Iselu a Tauernbachu, pod severními svahy Vysokých Taur. Tržní městečko je písemně doloženo roku 1280 jako „forum de Matrei“ a kdysi patřilo pod salcburské arcibiskupství. Dnešní centrum charakterizuje farní kostel sv. Albana, klasicistní stavba z let 1777–1783 s freskami a oltářem, kterou Osttirol Tourismus označuje za největší venkovský kostel Tyrolska. Nad městem na skalním výběžku stojí Schloss Weißenstein, středověký hrad starý přibližně devět století; dnešní jméno používá od 14. století. Je v soukromém vlastnictví a interiéry nejsou přístupné, ale z okolí i parku je působivou dominantou. Matrei spojuje historické centrum s nástupem do Národního parku Vysoké Taury."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Tirol",
    "title": "Matrei in Osttirol – historischer Marktort unter den Hohen Tauern | Europe Explorer",
    "description": "Entdecken Sie Matrei in Osttirol mit historischem Ortskern, Pfarrkirche St. Alban, Schloss Weißenstein und dem Zugang zum Nationalpark Hohe Tauern.",
    "kicker": "Historischer Marktort unter den Gipfeln der Hohen Tauern",
    "lead": "Matrei in Osttirol liegt in einem weiten Talkessel am Fuß der Hohen Tauern. Der historische Ortskern mit der Pfarrkirche St. Alban wird vom Schloss Weißenstein auf einem Felsvorsprung überragt.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie den Ortskern, die Kirche, Schloss Weißenstein und die umliegende Alpenlandschaft.",
    "cta": "Auf der Karte erkunden",
    "storyTitle": "Marktort zwischen Pfarrkirche und mittelalterlicher Burg",
    "imageAlt": "Schloss Weißenstein auf dem Felsvorsprung über Matrei in Osttirol und dem Talkessel",
    "factLabel": "Schon gewusst?",
    "fact": "Matrei ist 1280 erstmals als Marktort unter dem Namen „forum de Matrei“ urkundlich erwähnt.",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Matrei in Osttirol liegt in einem weiten Talkessel am Zusammenfluss von Isel und Tauernbach, unter den Nordhängen der Hohen Tauern. Als Marktort ist Matrei 1280 erstmals unter dem Namen „forum de Matrei“ urkundlich erwähnt. Das heutige Zentrum prägt die Pfarrkirche St. Alban, ein klassizistischer Bau von 1777 bis 1783 mit Fresken und Hochaltar. Osttirol Tourismus bezeichnet sie als größte Landkirche Tirols. Auf einem Felsvorsprung thront Schloss Weißenstein, eine mittelalterliche Burg rund neunhundert Jahre alt, die seit dem 14. Jahrhundert ihren heutigen Namen trägt. Das Schloss ist privat und innen nicht zu besichtigen, bildet aber aus dem Umfeld und vom Park aus eine eindrucksvolle Kulisse. Matrei verbindet den historischen Ortskern mit dem Zugang zum Nationalpark Hohe Tauern."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Tyrol",
    "title": "Matrei in Osttirol – historic market town beneath the High Tauern | Europe Explorer",
    "description": "Explore Matrei in Osttirol: its historic centre, St Alban parish church, Schloss Weißenstein castle and gateway to the High Tauern National Park.",
    "kicker": "Historic market town beneath the High Tauern peaks",
    "lead": "Matrei in Osttirol lies in a broad mountain basin beneath the High Tauern. Its historic centre and St Alban parish church are overlooked by Schloss Weißenstein, perched on a rocky spur above the town.",
    "support": "Explore the historic centre, parish church, Schloss Weißenstein and surrounding Alpine scenery on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A market town between its parish church and medieval castle",
    "imageAlt": "Schloss Weißenstein perched on a rocky spur above Matrei in Osttirol and its mountain basin",
    "factLabel": "Did you know?",
    "fact": "Matrei was recorded as a market town in 1280 under the name “forum de Matrei”.",
    "back": "Back to the Austria guide",
    "story": "Matrei in Osttirol sits in a broad valley basin where the Isel and Tauernbach meet, beneath the northern slopes of the High Tauern. The market town was first recorded in 1280 as “forum de Matrei” and once belonged to the Archbishopric of Salzburg. Its centre is shaped by the parish church of St Alban, a Neoclassical building from 1777–1783 with frescoes and a high altar. Osttirol Tourism describes it as Tyrol’s largest rural church. Above the town, Schloss Weißenstein stands on a rocky spur: a medieval castle around nine centuries old, known by its current name since the 14th century. Privately owned, it is not open inside, yet the castle and park make a memorable landmark from nearby viewpoints. Matrei combines a historic centre with a gateway to the Hohe Tauern National Park."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Tirol",
    "title": "Matrei in Osttirol – villa histórica bajo los Altos Tauern | Europe Explorer",
    "description": "Descubre Matrei in Osttirol: su centro histórico, la iglesia de San Albano, el castillo Schloss Weißenstein y la entrada al Parque Nacional de los Altos Tauern.",
    "kicker": "Villa histórica bajo las cumbres de los Altos Tauern",
    "lead": "Matrei in Osttirol se encuentra en una amplia cuenca alpina bajo los Altos Tauern. Su centro histórico y la iglesia de San Albano están dominados por Schloss Weißenstein, un castillo sobre un espolón rocoso.",
    "support": "Explora en el mapa de Europe Explorer el centro histórico, la iglesia, Schloss Weißenstein y el paisaje alpino cercano.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una villa de mercado entre la iglesia y el castillo medieval",
    "imageAlt": "Schloss Weißenstein sobre un espolón rocoso que domina Matrei in Osttirol y su cuenca alpina",
    "factLabel": "¿Sabías que…?",
    "fact": "Matrei aparece documentada como villa de mercado en 1280 con el nombre «forum de Matrei».",
    "back": "Volver a la guía de Austria",
    "story": "Matrei in Osttirol se encuentra en una amplia cuenca donde confluyen los ríos Isel y Tauernbach, bajo las laderas septentrionales de los Altos Tauern. Matrei aparece documentada en 1280 como «forum de Matrei». El centro actual está marcado por la iglesia parroquial de San Albano, un edificio neoclásico de 1777–1783 con frescos y altar mayor. Osttirol Tourism la considera la iglesia rural más grande del Tirol. Sobre el pueblo, Schloss Weißenstein se alza en un espolón rocoso: un castillo medieval de unos nueve siglos cuyo nombre actual se utiliza desde el siglo XIV. Es de propiedad privada y no se visita por dentro, pero el castillo y su parque forman una silueta memorable desde los alrededores. Matrei combina un centro histórico con la entrada al Parque Nacional de los Altos Tauern."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Tyrol",
    "title": "Matrei in Osttirol – bourg historique au pied des Hohe Tauern | Europe Explorer",
    "description": "Découvrez Matrei in Osttirol : son centre historique, l’église Saint-Alban, le château de Weißenstein et l’accès au parc national des Hohe Tauern.",
    "kicker": "Bourg historique sous les sommets des Hohe Tauern",
    "lead": "Matrei in Osttirol se niche dans une large cuvette alpine au pied des Hohe Tauern. Son centre historique et l’église Saint-Alban sont dominés par le château de Weißenstein, perché sur un éperon rocheux.",
    "support": "Explorez sur la carte Europe Explorer le centre historique, l’église, le château de Weißenstein et les paysages alpins environnants.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Un bourg marchand entre église paroissiale et château médiéval",
    "imageAlt": "Le château de Weißenstein perché sur un éperon rocheux au-dessus de Matrei in Osttirol",
    "factLabel": "Le saviez-vous ?",
    "fact": "Matrei est attesté comme bourg marchand en 1280 sous le nom de « forum de Matrei ».",
    "back": "Retour au guide de l’Autriche",
    "story": "Matrei in Osttirol se trouve dans une large cuvette où se rejoignent l’Isel et le Tauernbach, au pied des versants nord des Hohe Tauern. Le bourg marchand est attesté en 1280 sous le nom de « forum de Matrei ». Le centre actuel est dominé par l’église paroissiale Saint-Alban, un édifice néoclassique construit entre 1777 et 1783, avec fresques et maître-autel. Osttirol Tourismus la présente comme la plus grande église rurale du Tyrol. Au-dessus du bourg, le château de Weißenstein se dresse sur un éperon rocheux : une forteresse médiévale vieille de neuf siècles, connue sous son nom actuel depuis le XIVe siècle. Privé, il ne se visite pas à l’intérieur, mais son parc et ses abords offrent une silhouette impressionnante. Matrei associe un centre historique à l’accès au parc national des Hohe Tauern."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Tirolo",
    "title": "Matrei in Osttirol – borgo storico ai piedi degli Alti Tauri | Europe Explorer",
    "description": "Scopri Matrei in Osttirol: il centro storico, la parrocchiale di Sant’Albano, il castello Schloss Weißenstein e l’accesso al Parco Nazionale degli Alti Tauri.",
    "kicker": "Borgo storico sotto le vette degli Alti Tauri",
    "lead": "Matrei in Osttirol si trova in un’ampia conca alpina ai piedi degli Alti Tauri. Il centro storico e la parrocchiale di Sant’Albano sono dominati da Schloss Weißenstein, castello arroccato su uno sperone roccioso.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico, la chiesa, Schloss Weißenstein e il paesaggio alpino circostante.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Un borgo di mercato tra la parrocchiale e il castello medievale",
    "imageAlt": "Schloss Weißenstein arroccato su uno sperone roccioso sopra Matrei in Osttirol e la sua conca alpina",
    "factLabel": "Lo sapevi?",
    "fact": "Matrei è documentata come borgo di mercato nel 1280 con il nome «forum de Matrei».",
    "back": "Torna alla guida dell’Austria",
    "story": "Matrei in Osttirol sorge in un’ampia conca dove si incontrano i fiumi Isel e Tauernbach, sotto i versanti settentrionali degli Alti Tauri. Il borgo di mercato è documentato nel 1280 come «forum de Matrei». Il centro attuale è caratterizzato dalla parrocchiale di Sant’Albano, edificio neoclassico del 1777–1783 con affreschi e altare maggiore. Osttirol Tourismus la definisce la più grande chiesa rurale del Tirolo. Sopra il paese, Schloss Weißenstein si erge su uno sperone roccioso: un castello medievale di circa nove secoli, chiamato con il nome attuale dal XIV secolo. È proprietà privata e gli interni non sono visitabili, ma il castello e il parco formano un punto notevole nel paesaggio. Matrei unisce il centro storico alla porta d’accesso al Parco Nazionale degli Alti Tauri."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Tirol",
    "title": "Matrei in Osttirol – historisch marktstadje onder de Hoge Tauern | Europe Explorer",
    "description": "Ontdek Matrei in Osttirol met het historische centrum, de parochiekerk Sint-Albanus, Schloss Weißenstein en de toegang tot Nationaal Park Hohe Tauern.",
    "kicker": "Historisch marktstadje onder de toppen van de Hoge Tauern",
    "lead": "Matrei in Osttirol ligt in een brede bergkom aan de voet van de Hoge Tauern. Het historische centrum met de parochiekerk Sint-Albanus wordt overheerst door Schloss Weißenstein, een kasteel op een rotsuitloper boven het stadje.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum, de kerk, Schloss Weißenstein en het omliggende Alpenlandschap.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een marktstadje tussen parochiekerk en middeleeuws kasteel",
    "imageAlt": "Schloss Weißenstein op een rotsuitloper boven Matrei in Osttirol en het bergdal",
    "factLabel": "Wist je dat?",
    "fact": "Matrei werd in 1280 voor het eerst als marktstadje vermeld onder de naam „forum de Matrei”.",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Matrei in Osttirol ligt in een brede dalbekken waar de Isel en Tauernbach samenkomen, onder de noordelijke hellingen van de Hoge Tauern. Het marktstadje werd in 1280 voor het eerst vermeld als „forum de Matrei”. Het huidige centrum wordt gekenmerkt door de parochiekerk Sint-Albanus, een neoklassiek gebouw uit 1777–1783 met fresco’s en een hoogaltaar. Volgens Osttirol Tourismus is dit de grootste landelijke kerk van Tirol. Boven het stadje staat Schloss Weißenstein op een rotsuitloper: een middeleeuws kasteel van ongeveer negen eeuwen oud, dat sinds de 14e eeuw zijn huidige naam draagt. Het is privébezit en niet van binnen te bezoeken, maar kasteel en park vormen vanaf de omgeving een opvallend herkenningspunt. Matrei combineert een historisch centrum met de toegang tot Nationaal Park Hohe Tauern."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon,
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
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">Matrei in Osttirol</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Matrei in Osttirol', containedInPlace: { '@type': 'AdministrativeArea', name: 'Salzburg, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.0006, longitude: 12.5408 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: 'Matrei in Osttirol', item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Matrei in Osttirol</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="677" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
