import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bruck-an-der-mur'
const DESTINATION_ID = 'at-bruck-an-der-mur'
const CENTER = { lat: '47.410511', lon: '15.269728', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/1/13/Bruck_an_der_Mur_Hauptplatz_mit_Kornmesserhaus.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Bruck_an_der_Mur_Hauptplatz_mit_Kornmesserhaus.jpg",
  "author": "Marion Schneider & Christoph Aistleitner",
  "license": "CC BY-SA 2.5",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
  "width": 2816,
  "height": 2112
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Bruck an der Mur – gotický Kornmesserhaus a historické centrum Štýrska | Europe Explorer",
    "description": "Objevte Bruck an der Mur na soutoku Muru a Mürzu: pozdně gotický Kornmesserhaus, historické náměstí, Železnou kašnu a Schlossberg.",
    "kicker": "Město na soutoku řek s benátskou gotikou",
    "lead": "Bruck an der Mur vyrostl na soutoku Muru a Mürzu v důležitou obchodní křižovatku. Jeho historickému centru vévodí pozdně gotický Kornmesserhaus a nad střechami se zvedá Schlossberg s hodinovou věží.",
    "support": "Prozkoumejte historické náměstí, Kornmesserhaus i okolní krajinu Horního Štýrska na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bruck an der Mur na mapě",
    "storyTitle": "Město, které vyrostlo z obchodu na soutoku řek",
    "factLabel": "Věděli jste?",
    "fact": "Bruck an der Mur získal městský status roku 1263 a dodnes si uchoval půdorys tehdy plánovaného centra.",
    "imageAlt": "Hlavní náměstí Bruck an der Mur s pozdně gotickým Kornmesserhausem, Železnou kašnou a Schlossbergem.",
    "story": "Bruck an der Mur leží na soutoku Muru a Mürzu, který z něj po staletí činil křižovatku obchodu a cest. Archeologické nálezy připomínají dobu bronzovou; za Římanů zde při cestě údolím Muru leželo Poedicum. Jméno „prucca“ je doloženo roku 860. Roku 1263 zde král Přemysl Otakar II. založil pravidelně plánované město, jehož půdorys je v centru dodnes čitelný. Obchod se solí a železem přinesl bohatství rodinám Kornmeßů a Pöglů. Jejich dobu připomíná pozdně gotický Kornmesserhaus z let 1495–1505 s arkádami a lodžií inspirovanou Benátkami. Po požáru roku 1792 se centrum obnovovalo a železnice v 19. století posílila průmyslový i dopravní význam města. Dnešní Hauptplatz, Železná kašna a hodinová věž na Schlossbergu spojují tuto historii s živým městem mezi dvěma řekami."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Bruck an der Mur – Kornmesserhaus, Altstadt und Schlossberg | Europe Explorer",
    "description": "Entdecken Sie Bruck an der Mur am Zusammenfluss von Mur und Mürz: das spätgotische Kornmesserhaus, den Hauptplatz und den Schlossberg.",
    "kicker": "Eine Handelsstadt zwischen zwei Flüssen",
    "lead": "Am Zusammenfluss von Mur und Mürz entwickelte sich Bruck an der Mur zu einem bedeutenden Handelsort. Das spätgotische Kornmesserhaus prägt den Hauptplatz, darüber erhebt sich der Schlossberg mit seinem Uhrturm.",
    "support": "Entdecken Sie Hauptplatz, Kornmesserhaus und die Landschaft der Hochsteiermark auf der Europe-Explorer-Karte.",
    "cta": "Bruck an der Mur auf der Karte entdecken",
    "storyTitle": "Eine Stadt, geprägt von Handel und Flusslage",
    "factLabel": "Schon gewusst?",
    "fact": "Bruck wurde 1263 als Stadt bezeichnet; der planmäßige mittelalterliche Grundriss ist im Zentrum noch heute erkennbar.",
    "imageAlt": "Hauptplatz von Bruck an der Mur mit Kornmesserhaus, Eiserner Brunnen und Schlossberg.",
    "story": "Bruck an der Mur liegt am Zusammenfluss von Mur und Mürz. Zur Römerzeit lag hier Poedicum an der Straße durch das Murtal. „Prucca“ wird 860 erstmals urkundlich erwähnt. 1263 gründete König Ottokar II. von Böhmen eine planmäßig angelegte Stadt, deren Grundriss das Zentrum bis heute prägt. Salzhandel und Eisenwirtschaft brachten den Familien Kornmeß und Pögl Wohlstand. Das spätgotische Kornmesserhaus von 1495–1505 erinnert mit Arkaden und venezianisch inspirierter Loggia an diese Blüte. Der Stadtbrand von 1792 zerstörte große Teile Brucks; die Eisenbahn stärkte im 19. Jahrhundert seine Bedeutung. Hauptplatz, Eiserner Brunnen und Uhrturm am Schlossberg verbinden diese Geschichte mit dem Leben zwischen zwei Flüssen."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Bruck an der Mur – Gothic Kornmesserhaus and historic Styria | Europe Explorer",
    "description": "Discover Bruck an der Mur where the Mur and Mürz meet, with its late-Gothic Kornmesserhaus, historic square and Schlossberg clock tower.",
    "kicker": "A historic trading town where two rivers meet",
    "lead": "Bruck an der Mur grew into a trading crossroads where the Mur meets the Mürz. Its late-Gothic Kornmesserhaus anchors the historic square, while the clock tower on Schlossberg watches over the rooftops.",
    "support": "Explore the historic square, Kornmesserhaus and the landscapes of Upper Styria on the Europe Explorer map.",
    "cta": "Explore Bruck an der Mur on the map",
    "storyTitle": "A town shaped by trade and two rivers",
    "factLabel": "Did you know?",
    "fact": "Bruck was recognised as a town in 1263, and the planned medieval street pattern is still visible in its centre.",
    "imageAlt": "Bruck an der Mur main square with the late-Gothic Kornmesserhaus, Iron Fountain and Schlossberg.",
    "story": "Bruck an der Mur stands where the Mürz joins the Mur, a location that made it a crossroads for trade and travel. Finds point to Bronze Age activity; in Roman times, Poedicum lay beside the route through the Mur valley. “Prucca” first appears in a document from 860. In 1263, King Ottokar II of Bohemia founded a planned town whose street pattern still shapes the centre. Salt and iron trade brought wealth to families such as the Kornmeß and Pögl. The late-Gothic Kornmesserhaus, built in 1495–1505, recalls their influence with arcades and a Venetian-inspired loggia. A major fire devastated Bruck in 1792; the railway later strengthened its industrial and transport role. Today, the Hauptplatz, Iron Fountain and Schlossberg clock tower connect this history with life between two rivers."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Bruck an der Mur – Kornmesserhaus gótico y casco histórico | Europe Explorer",
    "description": "Descubre Bruck an der Mur, en la confluencia del Mur y el Mürz: Kornmesserhaus, plaza histórica y torre del Schlossberg.",
    "kicker": "Una ciudad comercial entre dos ríos",
    "lead": "Bruck an der Mur creció como cruce comercial en la confluencia del Mur y el Mürz. El Kornmesserhaus gótico tardío domina su plaza histórica y la torre del Schlossberg destaca sobre los tejados.",
    "support": "Explora la plaza histórica, el Kornmesserhaus y los paisajes de la Alta Estiria en el mapa de Europe Explorer.",
    "cta": "Explorar Bruck an der Mur en el mapa",
    "storyTitle": "Una ciudad forjada por el comercio y los ríos",
    "factLabel": "¿Sabías que…?",
    "fact": "Bruck fue reconocida como ciudad en 1263 y aún conserva el trazado urbano planificado en la Edad Media.",
    "imageAlt": "Plaza principal de Bruck an der Mur con el Kornmesserhaus gótico, la Fuente de Hierro y el Schlossberg.",
    "story": "Bruck an der Mur se encuentra donde el Mürz desemboca en el Mur, un lugar que convirtió la ciudad en cruce de comercio y transportes. En época romana, Poedicum se situaba junto a la ruta del valle del Mur. «Prucca» aparece por primera vez en un documento de 860. En 1263, el rey Otakar II de Bohemia fundó una ciudad planificada cuyo trazado aún define el centro. El comercio de sal y hierro enriqueció a familias como los Kornmeß y los Pögl. El Kornmesserhaus, construido entre 1495 y 1505, recuerda su influencia con arcadas y una logia inspirada en Venecia. Un incendio devastó Bruck en 1792; el ferrocarril reforzó después su papel industrial y de comunicaciones. Hoy, la plaza principal, la Fuente de Hierro y la torre del Schlossberg enlazan esa historia con la vida entre dos ríos."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Bruck an der Mur – Kornmesserhaus gothique et vieille ville | Europe Explorer",
    "description": "Découvrez Bruck an der Mur, au confluent de la Mur et de la Mürz : Kornmesserhaus, place historique et tour du Schlossberg.",
    "kicker": "Une ville marchande au confluent de deux rivières",
    "lead": "Bruck an der Mur s’est développée au confluent de la Mur et de la Mürz, carrefour des échanges. Le Kornmesserhaus gothique domine la place historique, tandis que la tour du Schlossberg se détache au-dessus des toits.",
    "support": "Explorez la place historique, le Kornmesserhaus et les paysages de Haute-Styrie sur la carte Europe Explorer.",
    "cta": "Explorer Bruck an der Mur sur la carte",
    "storyTitle": "Une ville façonnée par le commerce et les rivières",
    "factLabel": "Le saviez-vous ?",
    "fact": "Bruck obtint le statut de ville en 1263 et conserve encore le tracé régulier de son centre médiéval.",
    "imageAlt": "Place principale de Bruck an der Mur avec le Kornmesserhaus gothique, la fontaine de fer et le Schlossberg.",
    "story": "Bruck an der Mur se trouve au confluent de la Mürz et de la Mur, une position qui en fit un carrefour commercial. À l’époque romaine, Poedicum se trouvait sur la route de la vallée de la Mur. « Prucca » apparaît dans un document de 860. En 1263, le roi Ottokar II de Bohême fonda une ville au plan régulier, encore lisible dans le centre. Le commerce du sel et du fer enrichit les familles Kornmeß et Pögl. Le Kornmesserhaus, construit entre 1495 et 1505, évoque cette prospérité avec ses arcades et sa loggia inspirée de Venise. Un incendie détruisit une grande partie de Bruck en 1792 ; le chemin de fer renforça ensuite son rôle régional. Aujourd’hui, la place principale, la fontaine de fer et la tour du Schlossberg relient ce passé à la vie entre deux rivières."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Bruck an der Mur – Kornmesserhaus gotica e centro storico | Europe Explorer",
    "description": "Scopri Bruck an der Mur alla confluenza di Mur e Mürz: il Kornmesserhaus tardogotico, la piazza storica e la torre dello Schlossberg.",
    "kicker": "Una città mercantile tra due fiumi",
    "lead": "Bruck an der Mur è cresciuta come crocevia commerciale alla confluenza della Mur e della Mürz. Il Kornmesserhaus tardogotico caratterizza la piazza storica, mentre la torre dello Schlossberg domina i tetti.",
    "support": "Esplora la piazza storica, il Kornmesserhaus e i paesaggi dell’Alta Stiria sulla mappa Europe Explorer.",
    "cta": "Esplora Bruck an der Mur sulla mappa",
    "storyTitle": "Una città plasmata dal commercio e dai fiumi",
    "factLabel": "Lo sapevi?",
    "fact": "Bruck fu riconosciuta come città nel 1263 e conserva ancora il tracciato regolare del centro medievale.",
    "imageAlt": "Piazza principale di Bruck an der Mur con il Kornmesserhaus tardogotico, la Fontana di Ferro e lo Schlossberg.",
    "story": "Bruck an der Mur sorge alla confluenza della Mürz e della Mur, una posizione che ne fece un crocevia commerciale. In epoca romana qui si trovava Poedicum, lungo la strada della valle della Mur. «Prucca» compare in un documento dell’860. Nel 1263 Ottocaro II di Boemia fondò una città dal tracciato regolare, ancora leggibile nel centro. Il commercio del sale e del ferro arricchì famiglie come i Kornmeß e i Pögl. Il Kornmesserhaus, costruito tra il 1495 e il 1505, ricorda quell’epoca con arcate e loggia ispirata a Venezia. Un incendio devastò gran parte di Bruck nel 1792; la ferrovia rafforzò poi il ruolo della città. Oggi la piazza principale, la Fontana di Ferro e la torre sullo Schlossberg uniscono questa storia alla vita tra due fiumi."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Bruck an der Mur – gotisch Kornmesserhaus en historische binnenstad | Europe Explorer",
    "description": "Ontdek Bruck an der Mur bij de samenvloeiing van Mur en Mürz, met het laatgotische Kornmesserhaus, het historische plein en de Schlossberg.",
    "kicker": "Een handelsstad tussen twee rivieren",
    "lead": "Bruck an der Mur groeide uit tot een handelsknooppunt waar de Mur en de Mürz samenkomen. Het laatgotische Kornmesserhaus bepaalt het historische plein; boven de daken staat de klokkentoren op de Schlossberg.",
    "support": "Ontdek het historische plein, het Kornmesserhaus en het landschap van Opper-Stiermarken op de Europe Explorer-kaart.",
    "cta": "Ontdek Bruck an der Mur op de kaart",
    "storyTitle": "Een stad gevormd door handel en rivieren",
    "factLabel": "Wist je dat?",
    "fact": "Bruck kreeg in 1263 stadsrechten en het middeleeuwse, planmatige stratenpatroon is nog altijd zichtbaar.",
    "imageAlt": "Het centrale plein van Bruck an der Mur met het laatgotische Kornmesserhaus, de IJzeren Fontein en de Schlossberg.",
    "story": "Bruck an der Mur ligt waar de Mürz in de Mur uitmondt. Die ligging maakte de stad tot een kruispunt van handel en verkeer. In de Romeinse tijd lag hier Poedicum aan de route door het Murdal. ‘Prucca’ wordt vermeld in een oorkonde uit 860. In 1263 stichtte koning Ottokar II van Bohemen een planmatige stad, waarvan het stratenpatroon het centrum bepaalt. De handel in zout en ijzer bracht families als de Kornmeß en Pögl welvaart. Het Kornmesserhaus uit 1495–1505 herinnert met arcaden en een Venetiaans geïnspireerde loggia aan die bloeiperiode. Een grote brand verwoestte in 1792 een groot deel van Bruck; later versterkte de spoorweg haar regionale rol. Vandaag verbinden het Hauptplatz, de IJzeren Fontein en de toren op de Schlossberg dit verleden met het leven tussen twee rivieren."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bruck an der Mur</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bruck an der Mur', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.410511, longitude: 15.269728 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bruck an der Mur', item: canonical }
    ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta property="og:image:type" content="image/jpeg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bruck an der Mur</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2747" height="1737" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
