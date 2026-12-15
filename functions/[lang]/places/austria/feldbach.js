import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/feldbach'
const DESTINATION_ID = 'at-feldbach'
const CENTER = { lat: '46.9545', lon: '15.88845', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Feldbach_-_Zentrum_mit_Villa_Hold_und_Kirche.JPG",
  "filePage": "https://commons.wikimedia.org/wiki/File:Feldbach_-_Zentrum_mit_Villa_Hold_und_Kirche.JPG",
  "author": "C.Stadler/Bwag",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 4720,
  "height": 2881
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Feldbach – historický Tabor, kamenná obilní míra a barevná věž | Europe Explorer",
    "description": "Poznejte Feldbach ve Štýrsku: středověký Tabor, Steinerner Metzen, farní kostel sv. Leonarda a historické centrum v údolí Raab.",
    "kicker": "Historické tržiště v srdci jihovýchodního Štýrska",
    "lead": "Feldbach vyrostl na křižovatce cest údolím Raab. Opevněný Tabor, kamenná obilní míra a výrazná barevná věž farního kostela dávají městu nezaměnitelnou tvář.",
    "support": "Prozkoumejte historické centrum, Tabor i okolí Feldbachu přímo v mapě Europe Exploreru.",
    "cta": "Prozkoumat Feldbach na mapě",
    "storyTitle": "Od středověkého tržiště k městu v údolí Raab",
    "factLabel": "Věděli jste?",
    "fact": "Feldbach získal definitivní městský status roku 1884; dřívější listinné zmínky sahají do roku 1188.",
    "imageAlt": "Pohled z centra Feldbachu na historickou vilu Hold, farní kostel sv. Leonarda a jeho barevnou samostatnou věž.",
    "story": "Feldbach leží v údolí řeky Raab na historické křižovatce cest mezi Štýrskem a Uhrami. Jméno Velwinbach se v listinách objevuje roku 1188 a roku 1265 je místo doloženo jako knížecí trhová osada. Po nájezdu Andrease Baumkirchera v roce 1469 vznikl opevněný Tabor jako útočiště obyvatel. Při vpádu hajduků roku 1605 byl trh zničen, Tabor však odolal; později přibylo opevnění se třemi branami. Před radnicí stojí Steinerner Metzen, kamenná obilní míra z 15. století, která sloužila jako vzor ve východním Štýrsku. Železnice dorazila roku 1873 a definitivní povýšení na město přišlo roku 1884. Siluetu centra utváří farní kostel sv. Leonarda s výraznou samostatnou věží, jejíž barevná podoba se stala symbolem Feldbachu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Feldbach – Tabor, Steinerner Metzen und der farbige Kirchturm | Europe Explorer",
    "description": "Entdecken Sie Feldbach in der Steiermark mit dem historischen Tabor, dem Steinernen Metzen und der Stadtpfarrkirche St. Leonhard.",
    "kicker": "Historischer Marktort im Herzen der Südoststeiermark",
    "lead": "Feldbach entwickelte sich am Kreuzungspunkt alter Wege im Raabtal. Der befestigte Tabor, der Steinerne Metzen und der farbige Kirchturm prägen das Stadtbild.",
    "support": "Entdecken Sie die Altstadt, den Tabor und die Umgebung Feldbachs auf der Europe-Explorer-Karte.",
    "cta": "Feldbach auf der Karte entdecken",
    "storyTitle": "Vom mittelalterlichen Markt zur Stadt im Raabtal",
    "factLabel": "Schon gewusst?",
    "fact": "Die endgültige Stadterhebung Feldbachs erfolgte 1884; die erste urkundliche Nennung stammt aus 1188.",
    "imageAlt": "Blick aus dem Zentrum Feldbachs auf die historische Villa Hold, die Stadtpfarrkirche St. Leonhard und ihren farbigen freistehenden Turm.",
    "story": "Feldbach liegt im Tal der Raab an einer historischen Kreuzung zwischen der Steiermark und Ungarn. 1188 erscheint der Ort erstmals als „Velwinbach“ in einer Urkunde; 1265 ist er als landesfürstlicher Markt belegt. Nach dem Überfall Andreas Baumkirchers 1469 entstand der befestigte Tabor als Zufluchtsort. Beim Einfall der Haiducken 1605 wurde der Markt zerstört, doch der Tabor hielt stand. Später erhielt der Ort eine Befestigung mit drei Toren. Vor dem Rathaus steht der Steinerne Metzen, ein steinernes Getreidemaß aus dem 15. Jahrhundert, das in der Oststeiermark als Maßstab diente. Die Ungarische Westbahn kam 1873; 1884 wurde Feldbach endgültig zur Stadt erhoben. Das Zentrum prägen die Stadtpfarrkirche zum heiligen Leonhard und ihr markanter, farbig gestalteter freistehender Turm."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Feldbach – the Tabor, a medieval grain measure and a colourful tower | Europe Explorer",
    "description": "Explore Feldbach in Styria: its fortified Tabor, the historic Steinerne Metzen, St Leonard’s Church and the Raab valley town centre.",
    "kicker": "A historic market town in the heart of southeastern Styria",
    "lead": "Feldbach grew where old routes met in the Raab valley. Its fortified Tabor, stone grain measure and distinctive colourful church tower give the town its character.",
    "support": "Explore Feldbach’s historic centre, Tabor and surrounding area on the Europe Explorer map.",
    "cta": "Explore Feldbach on the map",
    "storyTitle": "From medieval market to a town in the Raab valley",
    "factLabel": "Did you know?",
    "fact": "Feldbach received its definitive town status in 1884; its first recorded mention dates to 1188.",
    "imageAlt": "View from central Feldbach towards historic Villa Hold, St Leonard’s parish church and its colourful detached tower.",
    "story": "Feldbach lies in the Raab valley, at a historic crossroads between Styria and Hungary. The settlement was first recorded as “Velwinbach” in 1188 and documented as a princely market in 1265. After Andreas Baumkircher attacked the market in 1469, the fortified Tabor was built as a refuge. During the raid of 1605 the market was destroyed, but the Tabor held out; later, defensive works with three gates were added. In front of the town hall stands the Steinerne Metzen, a fifteenth-century stone grain measure once used as a standard across eastern Styria. The Hungarian Western Railway arrived in 1873, and Feldbach finally received town status in 1884. The historic centre is shaped by the parish church of St Leonard and its colourful detached tower, a local landmark."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Feldbach – el Tabor medieval, la medida de grano y la torre de colores | Europe Explorer",
    "description": "Descubre Feldbach, en Estiria: el Tabor fortificado, el histórico Steinerne Metzen, la iglesia de San Leonardo y el valle del Raab.",
    "kicker": "Una histórica villa de mercado en el corazón de Estiria oriental",
    "lead": "Feldbach creció donde se cruzaban antiguas rutas del valle del Raab. El Tabor fortificado, la medida pétrea de grano y la torre colorida definen su identidad.",
    "support": "Explora el centro histórico, el Tabor y los alrededores de Feldbach en el mapa de Europe Explorer.",
    "cta": "Explorar Feldbach en el mapa",
    "storyTitle": "De mercado medieval a ciudad del valle del Raab",
    "factLabel": "¿Sabías que…?",
    "fact": "Feldbach obtuvo definitivamente el título de ciudad en 1884; su primera mención documental data de 1188.",
    "imageAlt": "Vista desde el centro de Feldbach hacia la histórica Villa Hold, la iglesia de San Leonardo y su torre exenta de colores.",
    "story": "Feldbach se encuentra en el valle del río Raab, en un cruce histórico entre Estiria y Hungría. El asentamiento aparece como «Velwinbach» en un documento de 1188 y está registrado como mercado señorial en 1265. Tras el ataque de Andreas Baumkircher en 1469, se construyó el Tabor fortificado como refugio. Durante la incursión de 1605 el mercado fue destruido, pero el Tabor resistió; más tarde se levantaron defensas con tres puertas. Frente al ayuntamiento está el Steinerne Metzen, una medida pétrea de grano del siglo XV que sirvió como patrón en Estiria oriental. El Ferrocarril Occidental Húngaro llegó en 1873 y Feldbach obtuvo el título de ciudad en 1884. El centro también está marcado por la iglesia de San Leonardo y su llamativa torre exenta y colorida, símbolo local."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Feldbach – le Tabor médiéval, la mesure à grain et le clocher coloré | Europe Explorer",
    "description": "Découvrez Feldbach en Styrie : le Tabor fortifié, le Steinerne Metzen, l’église Saint-Léonard et le centre historique de la vallée de la Raab.",
    "kicker": "Une ancienne ville de marché au cœur de la Styrie orientale",
    "lead": "Feldbach s’est développée au croisement des routes de la vallée de la Raab. Le Tabor fortifié, la mesure à grain en pierre et le clocher coloré signent son identité.",
    "support": "Explorez le centre historique, le Tabor et les environs de Feldbach sur la carte Europe Explorer.",
    "cta": "Explorer Feldbach sur la carte",
    "storyTitle": "Du marché médiéval à la ville de la vallée de la Raab",
    "factLabel": "Le saviez-vous ?",
    "fact": "Feldbach fut définitivement élevée au rang de ville en 1884 ; sa première mention écrite date de 1188.",
    "imageAlt": "Vue du centre de Feldbach vers la Villa Hold historique, l’église Saint-Léonard et son clocher indépendant coloré.",
    "story": "Feldbach se situe dans la vallée de la Raab, au croisement de routes entre la Styrie et la Hongrie. Le lieu apparaît sous le nom de « Velwinbach » dans un document de 1188 et est attesté comme marché princier en 1265. Après l’attaque d’Andreas Baumkircher en 1469, le Tabor fortifié fut construit comme refuge. Lors de l’incursion de 1605, le marché fut détruit, mais le Tabor résista ; le bourg fut ensuite doté de défenses comprenant trois portes. Devant l’hôtel de ville se trouve le Steinerne Metzen, une mesure à grain du XVe siècle, étalon en Styrie orientale. Le chemin de fer occidental hongrois arriva en 1873 et Feldbach fut élevée au rang de ville en 1884. Le centre est marqué par l’église Saint-Léonard et son clocher indépendant aux couleurs vives, devenu emblématique."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Feldbach – il Tabor medievale, la misura per cereali e il campanile colorato | Europe Explorer",
    "description": "Scopri Feldbach in Stiria: il Tabor fortificato, lo Steinerne Metzen, la chiesa di San Leonardo e il centro storico nella valle della Raab.",
    "kicker": "Un’antica città di mercato nel cuore della Stiria sud-orientale",
    "lead": "Feldbach nacque all’incrocio di antiche vie nella valle della Raab. Il Tabor fortificato, la misura in pietra e il campanile colorato ne definiscono il carattere.",
    "support": "Esplora il centro storico di Feldbach, il Tabor e i dintorni sulla mappa Europe Explorer.",
    "cta": "Esplora Feldbach sulla mappa",
    "storyTitle": "Da mercato medievale a città nella valle della Raab",
    "factLabel": "Lo sapevi?",
    "fact": "Feldbach ottenne definitivamente il titolo di città nel 1884; la prima menzione documentaria risale al 1188.",
    "imageAlt": "Veduta dal centro di Feldbach verso la storica Villa Hold, la chiesa di San Leonardo e il suo campanile indipendente e colorato.",
    "story": "Feldbach sorge nella valle della Raab, all’incrocio di antiche vie tra la Stiria e l’Ungheria. Il luogo compare in un documento del 1188 con il nome «Velwinbach» e nel 1265 è attestato come mercato principesco. Dopo l’attacco di Andreas Baumkircher nel 1469 fu costruito il Tabor fortificato come rifugio. Durante l’incursione del 1605 il mercato venne distrutto, ma il Tabor resistette; in seguito furono aggiunte difese con tre porte. Davanti al municipio si trova lo Steinerne Metzen, una misura per cereali in pietra del XV secolo, usata come campione nella Stiria orientale. La Ferrovia Occidentale Ungherese arrivò nel 1873 e nel 1884 Feldbach ottenne il titolo di città. Il centro è caratterizzato dalla chiesa di San Leonardo e dal suo campanile isolato e colorato, simbolo cittadino."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Feldbach – de middeleeuwse Tabor, stenen graanmaat en kleurrijke kerktoren | Europe Explorer",
    "description": "Ontdek Feldbach in Stiermarken: de versterkte Tabor, de Steinerne Metzen, de kerk van Sint-Leonardus en het historische centrum in het Raabdal.",
    "kicker": "Een historische marktplaats in het hart van Zuidoost-Stiermarken",
    "lead": "Feldbach groeide op een kruispunt van oude routes in het Raabdal. De versterkte Tabor, de stenen graanmaat en de opvallend kleurrijke kerktoren bepalen het karakter.",
    "support": "Ontdek het historische centrum, de Tabor en de omgeving van Feldbach op de Europe Explorer-kaart.",
    "cta": "Ontdek Feldbach op de kaart",
    "storyTitle": "Van middeleeuwse markt tot stad in het Raabdal",
    "factLabel": "Wist je dat?",
    "fact": "Feldbach kreeg in 1884 definitief de status van stad; de eerste schriftelijke vermelding dateert uit 1188.",
    "imageAlt": "Uitzicht vanuit het centrum van Feldbach op de historische Villa Hold, de parochiekerk van Sint-Leonardus en haar kleurrijke vrijstaande toren.",
    "story": "Feldbach ligt in het dal van de Raab, op een historisch kruispunt tussen Stiermarken en Hongarije. De plaats wordt in 1188 voor het eerst vermeld als ‘Velwinbach’ en staat in 1265 beschreven als vorstelijke marktplaats. Na de aanval van Andreas Baumkircher in 1469 werd de versterkte Tabor gebouwd als toevluchtsoord. Tijdens de inval van 1605 werd de markt verwoest, maar de Tabor hield stand; later kreeg de plaats verdedigingswerken met drie poorten. Voor het stadhuis staat de Steinerne Metzen, een stenen graanmaat uit de vijftiende eeuw die in Oost-Stiermarken als standaard diende. De Hongaarse Westerspoorweg kwam in 1873 en in 1884 kreeg Feldbach stadsrechten. Het centrum wordt gekenmerkt door de kerk van Sint-Leonardus en haar vrijstaande, kleurrijk beschilderde toren."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Feldbach</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Feldbach', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 46.9545, longitude: 15.88845 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Feldbach', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Feldbach</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="4720" height="2881" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
