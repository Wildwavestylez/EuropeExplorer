import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

// Map focus: Alter Markt and St Nicholas Church in Potsdam’s historic centre.
// Seven localized editorial versions, a verified landmark photo, and global nearest-eight discovery.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/germany/potsdam'
const DESTINATION_ID = 'de-potsdam'
const CENTER = { lat: '52.4009', lon: '13.0590', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/germany'
const REGION_PATH = '/places/germany/brandenburg'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Sanssouci%20Palace%2C%20Potsdam.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Sanssouci_Palace,_Potsdam.jpg",
  "author": "Beko",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 960,
  "height": 744
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_DE",
    "country": "Německo",
    "region": "Braniborsko",
    "title": "Potsdam – pruské paláce, zahrady UNESCO a filmová historie | Europe Explorer",
    "description": "Objevte Potsdam, hlavní město Braniborska: palác Sanssouci, zahrady UNESCO, Holandskou čtvrť, Cecilienhof i filmovou čtvrť Babelsberg.",
    "kicker": "Hlavní město Braniborska · město paláců a zahrad",
    "lead": "Potsdam spojuje pruské královské dědictví, rozlehlé parky a jezera Havoly s živou kulturou, vědou a více než stoletou filmovou tradicí.",
    "support": "Prozkoumejte Sanssouci, historický Alter Markt, Holandskou čtvrť, Cecilienhof a břehy Havoly na mapě Europe Exploreru.",
    "cta": "Prozkoumat Potsdam na mapě",
    "storyTitle": "Královské sídlo, světové dědictví a filmové město",
    "factLabel": "Věděli jste?",
    "fact": "Paláce a parky Potsdamu a Berlína jsou zapsány na seznamu UNESCO od roku 1990.",
    "imageAlt": "Palác Sanssouci v Potsdamu obklopený historickými zahradami",
    "back": "Zpět na průvodce Braniborskem",
    "story": "Potsdam leží jihozápadně od Berlína na řece Havole a je hlavním městem Braniborska. Jeho podobu po staletí utvářeli prusští kurfiřti a králové, kteří zde budovali rezidence, paláce a rozsáhlé zahradní areály. Nejznámější Sanssouci vzniklo jako letní sídlo Fridricha II.; k významným památkám patří také Nový palác a Cecilienhof, kde se roku 1945 konala Potsdamská konference. Historické centrum kolem Alter Markt doplňuje Holandská čtvrť s cihlovými domy a ruská kolonie Alexandrowka. Potsdam je zároveň UNESCO Kreativním městem filmu: filmová studia Babelsberg patří k nejstarším významným produkčním místům v Evropě. Jezera a zelené parky město propojují s okolní krajinou."
  },
  "de": {
    "locale": "de_DE",
    "country": "Deutschland",
    "region": "Brandenburg",
    "title": "Potsdam – preußische Schlösser, UNESCO-Gärten und Filmgeschichte | Europe Explorer",
    "description": "Entdecken Sie Potsdam, Brandenburgs Landeshauptstadt: Schloss Sanssouci, UNESCO-Parks, das Holländische Viertel, Cecilienhof und Babelsbergs Filmgeschichte.",
    "kicker": "Brandenburgs Landeshauptstadt · Stadt der Schlösser und Gärten",
    "lead": "Potsdam verbindet preußisches Kulturerbe, weitläufige Parks und Havelseen mit lebendiger Kultur, Wissenschaft und einer über hundertjährigen Filmtradition.",
    "support": "Entdecken Sie Sanssouci, den historischen Alten Markt, das Holländische Viertel, Cecilienhof und die Havelufer auf der Europe-Explorer-Karte.",
    "cta": "Potsdam auf der Karte entdecken",
    "storyTitle": "Königliche Residenz, UNESCO-Welterbe und Filmstadt",
    "factLabel": "Schon gewusst?",
    "fact": "Die Schlösser und Parks von Potsdam und Berlin gehören seit 1990 zum UNESCO-Welterbe.",
    "imageAlt": "Schloss Sanssouci in Potsdam mit seinen historischen Gartenanlagen",
    "back": "Zurück zum Brandenburg-Guide",
    "story": "Potsdam liegt südwestlich von Berlin an der Havel und ist die Landeshauptstadt Brandenburgs. Über Jahrhunderte prägten preußische Kurfürsten und Könige die Stadt mit Residenzen, Schlössern und weitläufigen Gartenanlagen. Das berühmte Sanssouci wurde als Sommerresidenz Friedrichs II. errichtet; zu den bedeutenden Bauwerken zählen auch das Neue Palais und Schloss Cecilienhof, wo 1945 die Potsdamer Konferenz stattfand. Die historische Mitte rund um den Alten Markt wird durch das Holländische Viertel mit seinen roten Backsteinhäusern und die russische Kolonie Alexandrowka ergänzt. Potsdam ist außerdem UNESCO Creative City of Film: Die Filmstudios Babelsberg zählen zu Europas traditionsreichsten Produktionsstandorten. Seen und grüne Parks verbinden die Stadt mit der umliegenden Landschaft."
  },
  "en": {
    "locale": "en_DE",
    "country": "Germany",
    "region": "Brandenburg",
    "title": "Potsdam – Prussian palaces, UNESCO gardens and film heritage | Europe Explorer",
    "description": "Explore Potsdam, Brandenburg’s capital: Sanssouci Palace, UNESCO gardens, the Dutch Quarter, Cecilienhof and Babelsberg’s film heritage.",
    "kicker": "Brandenburg’s capital · city of palaces and gardens",
    "lead": "Potsdam brings together Prussian royal heritage, expansive parks and Havel lakes with a vibrant cultural, scientific and film scene spanning more than a century.",
    "support": "Explore Sanssouci, historic Alter Markt, the Dutch Quarter, Cecilienhof and the Havel waterfront on the Europe Explorer map.",
    "cta": "Explore Potsdam on the map",
    "storyTitle": "Royal residence, UNESCO heritage and a city of cinema",
    "factLabel": "Did you know?",
    "fact": "The palaces and parks of Potsdam and Berlin have been part of the UNESCO World Heritage since 1990.",
    "imageAlt": "Sanssouci Palace in Potsdam surrounded by historic gardens",
    "back": "Back to the Brandenburg guide",
    "story": "Potsdam lies southwest of Berlin on the River Havel and is the capital of Brandenburg. For centuries, Prussian electors and kings shaped the city with residences, palaces and extensive landscaped gardens. The best-known Sanssouci was built as Frederick II’s summer retreat; other landmarks include the New Palace and Cecilienhof, where the Potsdam Conference took place in 1945. The historic centre around Alter Markt is complemented by the Dutch Quarter with its red-brick houses and the Russian colony of Alexandrowka. Potsdam is also a UNESCO Creative City of Film: Babelsberg Studios are among Europe’s oldest renowned film production centres. Lakes and green parks connect the city to its surrounding landscape."
  },
  "es": {
    "locale": "es_DE",
    "country": "Alemania",
    "region": "Brandeburgo",
    "title": "Potsdam – palacios prusianos, jardines UNESCO e historia del cine | Europe Explorer",
    "description": "Descubre Potsdam, capital de Brandeburgo: el palacio Sanssouci, jardines UNESCO, el Barrio Holandés, Cecilienhof y la historia cinematográfica de Babelsberg.",
    "kicker": "Capital de Brandeburgo · ciudad de palacios y jardines",
    "lead": "Potsdam combina el legado real prusiano, amplios parques y lagos del Havel con una intensa vida cultural, científica y cinematográfica de más de un siglo.",
    "support": "Explora Sanssouci, el histórico Alter Markt, el Barrio Holandés, Cecilienhof y las orillas del Havel en el mapa de Europe Explorer.",
    "cta": "Explorar Potsdam en el mapa",
    "storyTitle": "Residencia real, patrimonio UNESCO y ciudad del cine",
    "factLabel": "¿Sabías que…?",
    "fact": "Los palacios y parques de Potsdam y Berlín forman parte del Patrimonio Mundial de la UNESCO desde 1990.",
    "imageAlt": "Palacio Sanssouci en Potsdam rodeado de jardines históricos",
    "back": "Volver a la guía de Brandeburgo",
    "story": "Potsdam se encuentra al suroeste de Berlín, junto al río Havel, y es la capital de Brandeburgo. Durante siglos, los electores y reyes prusianos dieron forma a la ciudad con residencias, palacios y extensos jardines. El famoso Sanssouci fue construido como residencia de verano de Federico II; también destacan el Palacio Nuevo y Cecilienhof, donde se celebró la Conferencia de Potsdam en 1945. El centro histórico en torno a Alter Markt se complementa con el Barrio Holandés, de casas de ladrillo rojo, y la colonia rusa Alexandrowka. Potsdam es además Ciudad Creativa del Cine de la UNESCO: los estudios Babelsberg se cuentan entre los centros de producción cinematográfica más antiguos de Europa. Lagos y parques verdes enlazan la ciudad con su paisaje."
  },
  "fr": {
    "locale": "fr_DE",
    "country": "Allemagne",
    "region": "Brandebourg",
    "title": "Potsdam – palais prussiens, jardins UNESCO et histoire du cinéma | Europe Explorer",
    "description": "Découvrez Potsdam, capitale du Brandebourg : le palais de Sanssouci, les jardins UNESCO, le quartier hollandais, Cecilienhof et l’histoire du cinéma à Babelsberg.",
    "kicker": "Capitale du Brandebourg · ville des palais et des jardins",
    "lead": "Potsdam associe l’héritage royal prussien, de vastes parcs et les lacs de la Havel à une vie culturelle et scientifique dynamique et à plus d’un siècle de cinéma.",
    "support": "Explorez Sanssouci, l’Alter Markt historique, le quartier hollandais, Cecilienhof et les rives de la Havel sur la carte Europe Explorer.",
    "cta": "Explorer Potsdam sur la carte",
    "storyTitle": "Résidence royale, patrimoine UNESCO et ville du cinéma",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les palais et parcs de Potsdam et Berlin sont inscrits au patrimoine mondial de l’UNESCO depuis 1990.",
    "imageAlt": "Palais de Sanssouci à Potsdam au milieu de ses jardins historiques",
    "back": "Retour au guide du Brandebourg",
    "story": "Potsdam se situe au sud-ouest de Berlin, sur la Havel, et est la capitale du Brandebourg. Pendant des siècles, les électeurs et rois de Prusse ont façonné la ville avec des résidences, des palais et de vastes jardins paysagers. Le célèbre Sanssouci fut construit comme résidence d’été de Frédéric II ; le Nouveau Palais et Cecilienhof comptent également parmi les sites majeurs. La conférence de Potsdam s’est tenue à Cecilienhof en 1945. Le centre historique autour de l’Alter Markt est complété par le quartier hollandais aux maisons de briques rouges et la colonie russe Alexandrowka. Potsdam est aussi une Ville créative de cinéma de l’UNESCO : les studios Babelsberg figurent parmi les plus anciens centres de production cinématographique d’Europe. Lacs et parcs relient la ville à son paysage."
  },
  "it": {
    "locale": "it_DE",
    "country": "Germania",
    "region": "Brandeburgo",
    "title": "Potsdam – palazzi prussiani, giardini UNESCO e storia del cinema | Europe Explorer",
    "description": "Scopri Potsdam, capitale del Brandeburgo: il palazzo Sanssouci, i giardini UNESCO, il Quartiere Olandese, Cecilienhof e la storia cinematografica di Babelsberg.",
    "kicker": "Capitale del Brandeburgo · città di palazzi e giardini",
    "lead": "Potsdam unisce il patrimonio reale prussiano, ampi parchi e laghi dell’Havel a una vivace scena culturale e scientifica e a oltre un secolo di cinema.",
    "support": "Esplora Sanssouci, l’Alter Markt storico, il Quartiere Olandese, Cecilienhof e le rive dell’Havel sulla mappa Europe Explorer.",
    "cta": "Esplora Potsdam sulla mappa",
    "storyTitle": "Residenza reale, patrimonio UNESCO e città del cinema",
    "factLabel": "Lo sapevi?",
    "fact": "I palazzi e i parchi di Potsdam e Berlino fanno parte del Patrimonio mondiale UNESCO dal 1990.",
    "imageAlt": "Palazzo Sanssouci a Potsdam circondato dai giardini storici",
    "back": "Torna alla guida del Brandeburgo",
    "story": "Potsdam si trova a sud-ovest di Berlino, lungo il fiume Havel, ed è la capitale del Brandeburgo. Per secoli gli elettori e i re prussiani hanno plasmato la città con residenze, palazzi e vasti giardini paesaggistici. Il celebre Sanssouci fu costruito come residenza estiva di Federico II; tra gli altri luoghi importanti figurano il Neues Palais e Cecilienhof, dove nel 1945 si svolse la Conferenza di Potsdam. Il centro storico intorno all’Alter Markt è affiancato dal Quartiere Olandese, con case in mattoni rossi, e dalla colonia russa Alexandrowka. Potsdam è anche Città creativa UNESCO per il cinema: gli studi Babelsberg sono tra i più antichi centri di produzione cinematografica d’Europa. Laghi e parchi verdi collegano la città al paesaggio circostante."
  },
  "nl": {
    "locale": "nl_DE",
    "country": "Duitsland",
    "region": "Brandenburg",
    "title": "Potsdam – Pruisische paleizen, UNESCO-tuinen en filmgeschiedenis | Europe Explorer",
    "description": "Ontdek Potsdam, de hoofdstad van Brandenburg: Sanssouci, UNESCO-tuinen, de Hollandse wijk, Cecilienhof en de filmgeschiedenis van Babelsberg.",
    "kicker": "Hoofdstad van Brandenburg · stad van paleizen en tuinen",
    "lead": "Potsdam verenigt Pruisisch koninklijk erfgoed, uitgestrekte parken en Havelmeren met een bruisend cultureel en wetenschappelijk leven en ruim een eeuw filmgeschiedenis.",
    "support": "Verken Sanssouci, de historische Alter Markt, de Hollandse wijk, Cecilienhof en de oevers van de Havel op de Europe Explorer-kaart.",
    "cta": "Potsdam op de kaart ontdekken",
    "storyTitle": "Koninklijke residentie, UNESCO-erfgoed en filmstad",
    "factLabel": "Wist je dat?",
    "fact": "De paleizen en parken van Potsdam en Berlijn staan sinds 1990 op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Slot Sanssouci in Potsdam omringd door historische tuinen",
    "back": "Terug naar de gids voor Brandenburg",
    "story": "Potsdam ligt ten zuidwesten van Berlijn aan de rivier de Havel en is de hoofdstad van Brandenburg. Eeuwenlang gaven Pruisische keurvorsten en koningen de stad vorm met residenties, paleizen en uitgestrekte tuinen. Het beroemde Sanssouci werd gebouwd als zomerverblijf van Frederik II; ook het Neues Palais en Cecilienhof zijn belangrijke bezienswaardigheden. In 1945 vond in Cecilienhof de Conferentie van Potsdam plaats. Het historische centrum rond de Alter Markt wordt aangevuld door de Hollandse wijk met rode bakstenen huizen en de Russische kolonie Alexandrowka. Potsdam is ook UNESCO Creative City of Film: de Babelsberg-studio’s behoren tot Europa’s oudste bekende filmproductielocaties. Meren en groene parken verbinden de stad met het omliggende landschap."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({
    view: 'map', country: 'DE', lat: CENTER.lat, lon: CENTER.lon,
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Potsdam</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Potsdam',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 52.4009, longitude: 13.0590 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Potsdam', item: canonical }
      ]
    }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Potsdam</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${REGION_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
