import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/telc'
const CENTER = { lat: '49.183808', lon: '15.454158', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Tel%C4%8D_N%C3%A1m%C4%9Bst%C3%AD_Zachari%C3%A1%C5%A1e_z_Hradce.jpg/1280px-Tel%C4%8D_N%C3%A1m%C4%9Bst%C3%AD_Zachari%C3%A1%C5%A1e_z_Hradce.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Tel%C4%8D_N%C3%A1m%C4%9Bst%C3%AD_Zachari%C3%A1%C5%A1e_z_Hradce.jpg',
  author: 'Eliška Jindříšková',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const REGION = { cs: 'Vysočina', de: 'Vysočina', en: 'Vysočina', es: 'Vysočina', fr: 'Vysočina', it: 'Vysočina', nl: 'Vysočina' }
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia',
  es: 'Chequia', fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}

const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Telč – renesanční klenot na seznamu UNESCO | Europe Explorer",
    "description": "Objevte Telč: náměstí Zachariáše z Hradce, renesanční zámek, malebná podloubí a historické centrum UNESCO.",
    "kicker": "Renesanční město mezi rybníky",
    "lead": "Barevné štíty, podloubí a renesanční zámek dávají Telči podobu, kterou poznáte na první pohled. Historické centrum patří od roku 1992 na seznam světového dědictví UNESCO.",
    "support": "Prozkoumejte historické centrum Telče i zajímavá místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat na mapě",
    "storyTitle": "Město, které si zachovalo renesanční tvář",
    "factLabel": "Věděli jste?",
    "fact": "Historické centrum Telče bylo zapsáno na seznam světového dědictví UNESCO v roce 1992 podle kritérií (i) a (iv).",
    "imageAlt": "Barevné renesanční a barokní domy s podloubími na náměstí Zachariáše z Hradce v Telči.",
    "back": "Zpět na Europe Explorer",
    "story": "Telč se v písemných pramenech objevuje ve 14. století, ale její dnešní podoba se zrodila především v době Zachariáše z Hradce. Ten po návratu z Itálie proměnil někdejší gotický hrad v renesanční sídlo a podpořil přestavbu měšťanských domů kolem protáhlého trojúhelníkového náměstí. Barevné štíty, sgrafita a souvislá podloubí vytvářejí celek, který nemá v českých městech mnoho obdoby. Historické jádro obklopují rybníky, jež kdysi posilovaly obranu města a dnes dotvářejí jeho nezaměnitelnou siluetu. Právě spojení renesanční architektury, dochovaného půdorysu a vodní krajiny přineslo Telči roku 1992 zápis na Seznam světového dědictví UNESCO. Procházka městem tak není jen obdivováním krásných fasád, ale i čtením příběhu promyšleně vystavěného renesančního města."
  },
  "de": {
    "locale": "de_DE",
    "title": "Telč – Renaissancejuwel und UNESCO-Welterbe | Europe Explorer",
    "description": "Entdecken Sie Telč mit dem Zachariáš-von-Hradec-Platz, dem Renaissance-Schloss und der UNESCO-Altstadt.",
    "kicker": "Renaissance zwischen Teichen",
    "lead": "Bunte Giebel, Arkaden und ein Renaissance-Schloss prägen Telčs unverwechselbares Bild. Das historische Zentrum gehört seit 1992 zum UNESCO-Welterbe.",
    "support": "Entdecken Sie die Altstadt von Telč und interessante Orte in der Umgebung auf der Europe-Explorer-Karte.",
    "cta": "Auf der Karte entdecken",
    "storyTitle": "Eine Stadt mit bewahrtem Renaissancegesicht",
    "factLabel": "Schon gewusst?",
    "fact": "Das historische Zentrum von Telč wurde 1992 nach den UNESCO-Kriterien (i) und (iv) in die Welterbeliste aufgenommen.",
    "imageAlt": "Bunte Renaissance- und Barockhäuser mit Arkaden am Zachariáš-von-Hradec-Platz in Telč.",
    "back": "Zurück zu Europe Explorer",
    "story": "Telč wird im 14. Jahrhundert erstmals erwähnt; sein heutiges Gesicht entstand vor allem unter Zachariáš von Hradec. Nach einer Italienreise ließ er die gotische Burg zum Renaissance-Schloss umbauen und prägte die Bürgerhäuser rund um den dreieckigen Marktplatz. Bunte Giebel, Sgraffiti und durchgehende Arkaden bilden ein geschlossenes Ensemble. Teiche umgeben die Altstadt: Einst dienten sie der Verteidigung, heute rahmen sie die Silhouette. Das Zusammenspiel aus Renaissancearchitektur, bewahrtem Stadtgrundriss und Wasserlandschaft führte 1992 zur Aufnahme des historischen Zentrums in die UNESCO-Welterbeliste. Ein Spaziergang durch Telč erzählt von einer Stadt, deren Erscheinungsbild über Jahrhunderte erstaunlich authentisch geblieben ist."
  },
  "en": {
    "locale": "en_US",
    "title": "Telč – a Renaissance jewel and UNESCO World Heritage town | Europe Explorer",
    "description": "Discover Telč, its arcaded Zachariáš of Hradec Square, Renaissance chateau and UNESCO-listed historic centre.",
    "kicker": "Renaissance charm beside the ponds",
    "lead": "Colourful gables, arcades and a Renaissance chateau give Telč its instantly recognisable character. Its historic centre has been a UNESCO World Heritage Site since 1992.",
    "support": "Explore Telč’s historic centre and nearby places on the Europe Explorer map.",
    "cta": "Explore on the map",
    "storyTitle": "A town that kept its Renaissance character",
    "factLabel": "Did you know?",
    "fact": "Telč’s historic centre was inscribed on the UNESCO World Heritage List in 1992 under criteria (i) and (iv).",
    "imageAlt": "Colourful Renaissance and Baroque houses with arcades on Zachariáš of Hradec Square in Telč.",
    "back": "Back to Europe Explorer",
    "story": "Telč appears in written records in the fourteenth century, but its character took shape mainly under Zachariáš of Hradec. After travelling to Italy, he transformed the Gothic castle into a Renaissance residence and helped shape the houses around the triangular square. Colourful gables, sgraffito and continuous arcades create a coherent ensemble. Ponds surround the historic centre; once part of its defences, they now frame the town’s skyline. This combination of Renaissance architecture, a preserved urban layout and a waterside setting earned Telč a place on the UNESCO World Heritage List in 1992. Walking through the town reveals the story of a carefully planned Renaissance place whose character has endured."
  },
  "es": {
    "locale": "es_ES",
    "title": "Telč – joya renacentista y Patrimonio Mundial de la UNESCO | Europe Explorer",
    "description": "Descubre Telč, la plaza Zachariáš de Hradec, el castillo renacentista y su centro histórico UNESCO.",
    "kicker": "Renacimiento entre estanques",
    "lead": "Frontones de colores, soportales y un castillo renacentista definen la imagen inconfundible de Telč. Su centro histórico forma parte del Patrimonio Mundial de la UNESCO desde 1992.",
    "support": "Explora el centro histórico de Telč y los lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar en el mapa",
    "storyTitle": "Una ciudad que conserva su rostro renacentista",
    "factLabel": "¿Sabías que…?",
    "fact": "El centro histórico de Telč ingresó en la Lista del Patrimonio Mundial de la UNESCO en 1992, según los criterios (i) y (iv).",
    "imageAlt": "Casas renacentistas y barrocas de colores con soportales en la plaza Zachariáš de Hradec de Telč.",
    "back": "Volver a Europe Explorer",
    "story": "Telč aparece en documentos del siglo XIV, pero su carácter actual se formó sobre todo bajo Zachariáš de Hradec. Tras viajar a Italia, transformó el antiguo castillo gótico en una residencia renacentista e impulsó la renovación de las casas alrededor de la alargada plaza triangular. Sus frontones de colores, esgrafiados y soportales forman un conjunto armonioso. Los estanques que rodean el centro histórico reforzaban antiguamente la defensa y hoy enmarcan la silueta de la ciudad. La combinación de arquitectura renacentista, trazado urbano conservado y paisaje acuático llevó al centro histórico de Telč a la Lista del Patrimonio Mundial de la UNESCO en 1992. Pasear por Telč revela la historia de una ciudad renacentista concebida como un conjunto."
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Telč – joyau Renaissance inscrit au patrimoine mondial de l’UNESCO | Europe Explorer",
    "description": "Découvrez Telč, sa place à arcades, son château Renaissance et son centre historique classé par l’UNESCO.",
    "kicker": "La Renaissance au bord des étangs",
    "lead": "Pignons colorés, arcades et château Renaissance donnent à Telč son visage reconnaissable. Son centre historique est inscrit au patrimoine mondial de l’UNESCO depuis 1992.",
    "support": "Explorez le centre historique de Telč et les lieux voisins sur la carte Europe Explorer.",
    "cta": "Explorer sur la carte",
    "storyTitle": "Une ville au visage Renaissance préservé",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le centre historique de Telč a été inscrit au patrimoine mondial de l’UNESCO en 1992 selon les critères (i) et (iv).",
    "imageAlt": "Maisons Renaissance et baroques colorées avec arcades sur la place Zachariáš de Hradec à Telč.",
    "back": "Retour à Europe Explorer",
    "story": "Telč apparaît dans les sources au XIVe siècle, mais son visage actuel s’est formé surtout sous Zachariáš de Hradec. Après un voyage en Italie, il transforma le château gothique en résidence Renaissance et encouragea la reconstruction des maisons autour de la place triangulaire. Leurs pignons colorés, leurs sgraffites et leurs arcades composent un ensemble harmonieux. Des étangs entourent le centre historique : ils renforçaient autrefois la défense et dessinent aujourd’hui un paysage singulier. Cette alliance entre architecture Renaissance, plan urbain préservé et environnement aquatique valut au centre historique son inscription au patrimoine mondial de l’UNESCO en 1992. Se promener à Telč, c’est découvrir l’histoire d’une ville pensée comme un ensemble cohérent."
  },
  "it": {
    "locale": "it_IT",
    "title": "Telč – gioiello rinascimentale patrimonio UNESCO | Europe Explorer",
    "description": "Scopri Telč, piazza Zachariáš di Hradec, il castello rinascimentale e il centro storico UNESCO.",
    "kicker": "Rinascimento tra gli stagni",
    "lead": "Frontoni colorati, portici e un castello rinascimentale danno a Telč un volto inconfondibile. Il suo centro storico è patrimonio mondiale UNESCO dal 1992.",
    "support": "Esplora il centro storico di Telč e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora sulla mappa",
    "storyTitle": "Una città che conserva il volto rinascimentale",
    "factLabel": "Lo sapevi?",
    "fact": "Il centro storico di Telč è stato inserito nella Lista del Patrimonio Mondiale UNESCO nel 1992 secondo i criteri (i) e (iv).",
    "imageAlt": "Case rinascimentali e barocche colorate con portici in piazza Zachariáš di Hradec a Telč.",
    "back": "Torna a Europe Explorer",
    "story": "Telč compare nelle fonti scritte nel XIV secolo, ma il suo carattere attuale si formò soprattutto sotto Zachariáš di Hradec. Dopo un viaggio in Italia, trasformò il castello gotico in una residenza rinascimentale e promosse il rinnovamento delle case intorno alla lunga piazza triangolare. Frontoni colorati, sgraffiti e portici continui creano un insieme armonioso. Gli stagni che circondano il centro storico un tempo rafforzavano le difese; oggi ne incorniciano il profilo. L’incontro tra architettura rinascimentale, impianto urbano conservato e paesaggio d’acqua portò il centro storico di Telč nella Lista del Patrimonio Mondiale UNESCO nel 1992. Passeggiare qui significa andare oltre le belle facciate e scoprire la storia di una città rinascimentale progettata come un insieme unitario."
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Telč – renaissancejuweel op de UNESCO-Werelderfgoedlijst | Europe Explorer",
    "description": "Ontdek Telč, het plein met arcades, het renaissancekasteel en het historische UNESCO-centrum.",
    "kicker": "Renaissance tussen de vijvers",
    "lead": "Kleurrijke geveltoppen, arcades en een renaissancekasteel geven Telč zijn herkenbare uitstraling. Het historische centrum staat sinds 1992 op de UNESCO-Werelderfgoedlijst.",
    "support": "Ontdek het historische centrum van Telč en nabijgelegen plaatsen op de Europe Explorer-kaart.",
    "cta": "Ontdek op de kaart",
    "storyTitle": "Een stad met een bewaard renaissancekarakter",
    "factLabel": "Wist je dat?",
    "fact": "Het historische centrum van Telč werd in 1992 volgens UNESCO-criteria (i) en (iv) op de Werelderfgoedlijst geplaatst.",
    "imageAlt": "Kleurrijke renaissance- en barokhuizen met arcades aan het Zachariáš van Hradecplein in Telč.",
    "back": "Terug naar Europe Explorer",
    "story": "Telč wordt in schriftelijke bronnen voor het eerst in de veertiende eeuw genoemd, maar zijn karakter ontstond vooral onder Zachariáš van Hradec. Na een reis naar Italië liet hij het gotische kasteel veranderen in een renaissanceverblijf en gaf hij richting aan de huizen rond het driehoekige plein. Kleurrijke geveltoppen, sgraffito en arcades vormen een harmonieus geheel. Vijvers omringen het historische centrum. Ooit versterkten ze de verdediging; tegenwoordig omlijsten ze de skyline. De combinatie van renaissancearchitectuur, een bewaard stadsplan en het waterrijke landschap leidde in 1992 tot de inschrijving van het historische centrum op de UNESCO-Werelderfgoedlijst. Een wandeling door Telč vertelt het verhaal van een zorgvuldig vormgegeven renaissancestad."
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

  const region = regionRegistry.regions.find(item => item.id === 'cz-vysocina')
  if (!region || region.record_status !== 'active' || !['source_implemented', 'published'].includes(region.publication_status)) {
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  }

  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = SITE + '/' + lang + region.route
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
    { '@type': 'ListItem', position: 2, name: REGION[lang], item: regionUrl },
    { '@type': 'ListItem', position: 3, name: 'Telč', item: canonical }
  ]
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Telč', alternateName: ['Telc'], description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 49.183808, longitude: 15.454158 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems }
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
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style>
</head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main>
<section class="hero"><nav class="crumb" aria-label="Breadcrumb"><a href="/${lang}/places/czechia">${escapeHtml(COUNTRY[lang])}</a><span aria-hidden="true">›</span><a href="/${lang}${region.route}">${escapeHtml(REGION[lang])}</a><span aria-hidden="true">›</span><span aria-current="page">Telč</span></nav>
<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Telč</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="833" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
</main>
<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/czechia">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
