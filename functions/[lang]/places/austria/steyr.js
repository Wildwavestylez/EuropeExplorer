import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/steyr'
const DESTINATION_ID = 'at-steyr'
const CENTER = { lat: '48.0391', lon: '14.4191', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Steyrer_Stadtplatz.jpg/1280px-Steyrer_Stadtplatz.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Steyrer_Stadtplatz.jpg',
  author: 'Christoph Waghubinger (Lewenstein)',
  license: 'CC BY-SA 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  width: 1280,
  height: 853
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Steyr – historické město na soutoku řek v Horním Rakousku | Europe Explorer",
    "description": "Objevte Steyr: historické náměstí Stadtplatz, gotický Bummerlhaus, zámek Lamberg a příběh města spojeného s obchodem se železem.",
    "kicker": "Město železa na soutoku dvou řek",
    "lead": "Steyr spojuje mimořádně zachovalé historické centrum s příběhem alpského železa. Na soutoku řek Steyr a Enns se nad náměstím Stadtplatz zvedá zámek Lamberg a mezi měšťanskými domy vyniká gotický Bummerlhaus.",
    "support": "Prozkoumejte Stadtplatz, staré čtvrti i soutok řek na mapě Europe Exploreru.",
    "cta": "Prozkoumat Steyr na mapě",
    "storyTitle": "Železo, obchod a město na dvou řekách",
    "factLabel": "Věděli jste?",
    "fact": "Bummerlhaus je doložen už roku 1450; jeho pozdně gotické průčelí nese letopočet 1497.",
    "imageAlt": "Historické náměstí Stadtplatz ve Steyru s řadami měšťanských domů a věží radnice",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Steyr se rozvinul u soutoku řek Steyr a Enns, kde středověké obchodní cesty spojovaly alpské železo s trhy podél Dunaje. První písemná zmínka o hradu Styraburg pochází z roku 980. Roku 1287 získalo město Velké privilegium, které posílilo jeho městská práva i postavení v obchodu se železem. Bohatství železářských kupců se otisklo do dlouhého náměstí Stadtplatz, lemovaného domy od gotiky po baroko. Jeho symbolem je Bummerlhaus: pozdně gotický měšťanský dům doložený roku 1450, s průčelím datovaným do roku 1497. Nad soutokem stojí zámek Lamberg, přestavěný po požáru roku 1727. Ve čtvrti Wehrgraben dodnes kanály a dílny připomínají někdejší řemeslnou výrobu. Steyr vypráví příběh města, které vyrostlo ze železa, vody a obchodu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Steyr – historische Eisenstadt am Zusammenfluss von Enns und Steyr | Europe Explorer",
    "description": "Entdecken Sie Steyr mit Stadtplatz, spätgotischem Bummerlhaus, Schloss Lamberg und der Geschichte des mittelalterlichen Eisenhandels.",
    "kicker": "Eine Eisenstadt am Zusammenfluss zweier Flüsse",
    "lead": "Steyr verbindet eine bemerkenswert gut erhaltene Altstadt mit der Geschichte des alpinen Eisenhandels. Am Zusammenfluss von Steyr und Enns erhebt sich Schloss Lamberg über dem Stadtplatz; zwischen den Bürgerhäusern fällt das spätgotische Bummerlhaus auf.",
    "support": "Entdecken Sie Stadtplatz, historische Viertel und den Zusammenfluss auf der Europe-Explorer-Karte.",
    "cta": "Steyr auf der Karte entdecken",
    "storyTitle": "Eisen, Handel und eine Stadt an zwei Flüssen",
    "factLabel": "Schon gewusst?",
    "fact": "Das Bummerlhaus ist seit 1450 urkundlich belegt; seine spätgotische Fassade trägt die Jahreszahl 1497.",
    "imageAlt": "Der historische Stadtplatz in Steyr mit Bürgerhäusern und dem Rathausturm",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Steyr entstand am Zusammenfluss von Steyr und Enns, wo Handelswege das Eisen der Alpen mit den Märkten an der Donau verbanden. Die Burg Styraburg wird erstmals 980 erwähnt. 1287 erhielt die Stadt das Große Privileg, das ihre Stadtrechte und ihre Stellung im Eisenhandel stärkte. Der Wohlstand der Eisenhändler prägt bis heute den Stadtplatz mit Bürgerhäusern aus Gotik, Renaissance und Barock. Sein Wahrzeichen ist das Bummerlhaus: ein spätgotisches Bürgerhaus, 1450 erstmals erwähnt, dessen Fassade auf 1497 datiert wird. Über dem Zusammenfluss erhebt sich Schloss Lamberg, das nach dem Stadtbrand von 1727 seine heutige barocke Gestalt erhielt. Im Wehrgraben erinnern Kanäle und Werkstätten an das alte Handwerk. Steyr erzählt von Eisen, Wasser und Handel."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Steyr – historic iron town at the meeting of two rivers | Europe Explorer",
    "description": "Discover Steyr: the historic Stadtplatz, late-Gothic Bummerlhaus, Lamberg Castle and the town’s medieval iron-trading heritage.",
    "kicker": "An iron town where two rivers meet",
    "lead": "Steyr pairs a remarkably preserved historic centre with the story of Alpine iron. At the meeting of the Steyr and Enns rivers, Lamberg Castle rises above the Stadtplatz, where the late-Gothic Bummerlhaus stands among the old merchant houses.",
    "support": "Explore the Stadtplatz, historic quarters and river confluence on the Europe Explorer map.",
    "cta": "Explore Steyr on the map",
    "storyTitle": "Iron, trade and a town shaped by two rivers",
    "factLabel": "Did you know?",
    "fact": "The Bummerlhaus is documented in 1450, and its late-Gothic façade is dated to 1497.",
    "imageAlt": "Steyr’s historic Stadtplatz lined with burgher houses and the town hall tower",
    "back": "Back to the Upper Austria guide",
    "story": "Steyr grew where the Steyr and Enns rivers meet, at the crossroads of medieval routes carrying Alpine iron towards the Danube. The castle of Styraburg is first recorded in 980. In 1287, the town received the Great Privilege, strengthening its civic rights and its role in the iron trade. The wealth of iron merchants shaped the long Stadtplatz, lined with burgher houses in Gothic, Renaissance and Baroque styles. Its best-known emblem is the Bummerlhaus, a late-Gothic townhouse first documented in 1450, with a façade dated to 1497. Above the rivers stands Lamberg Castle, rebuilt in Baroque form after the town fire of 1727. In Wehrgraben, canals and workshops recall the town’s craft traditions. Steyr’s story is one of iron, water and trade."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Steyr – ciudad histórica del hierro entre dos ríos | Europe Explorer",
    "description": "Descubre Steyr: la plaza Stadtplatz, la casa gótica Bummerlhaus, el castillo Lamberg y la historia medieval del comercio del hierro.",
    "kicker": "La ciudad del hierro donde se encuentran dos ríos",
    "lead": "Steyr combina un casco histórico excepcionalmente conservado con la historia del hierro alpino. En la confluencia de los ríos Steyr y Enns, el castillo Lamberg domina la Stadtplatz, donde destaca la casa tardogótica Bummerlhaus.",
    "support": "Explora la Stadtplatz, los barrios históricos y la confluencia en el mapa de Europe Explorer.",
    "cta": "Explorar Steyr en el mapa",
    "storyTitle": "Hierro, comercio y una ciudad entre dos ríos",
    "factLabel": "¿Sabías que…?",
    "fact": "El Bummerlhaus aparece documentado en 1450 y su fachada tardogótica está fechada en 1497.",
    "imageAlt": "La histórica plaza Stadtplatz de Steyr, flanqueada por casas burguesas y la torre del ayuntamiento",
    "back": "Volver a la guía de Alta Austria",
    "story": "Steyr creció donde confluyen los ríos Steyr y Enns, en rutas medievales que conectaban el hierro alpino con los mercados del Danubio. El castillo de Styraburg aparece por primera vez en un documento de 980. En 1287 la ciudad recibió el Gran Privilegio, que reforzó sus derechos urbanos y su papel en el comercio del hierro. La riqueza de los comerciantes se refleja en la larga plaza Stadtplatz, flanqueada por casas góticas, renacentistas y barrocas. Su símbolo es el Bummerlhaus, una casa tardogótica documentada en 1450 cuya fachada está fechada en 1497. Sobre la confluencia se alza el castillo Lamberg, reconstruido en estilo barroco tras el incendio de 1727. En Wehrgraben, canales y talleres recuerdan los antiguos oficios. Steyr cuenta una historia de hierro, agua y comercio."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Steyr – cité historique du fer au confluent de deux rivières | Europe Explorer",
    "description": "Découvrez Steyr : la Stadtplatz, la maison gothique Bummerlhaus, le château de Lamberg et l’histoire du commerce médiéval du fer.",
    "kicker": "Une cité du fer au confluent de deux rivières",
    "lead": "Steyr associe un centre historique remarquablement préservé à l’histoire du fer alpin. Au confluent de la Steyr et de l’Enns, le château de Lamberg domine la Stadtplatz, où se distingue la demeure gothique tardive du Bummerlhaus.",
    "support": "Explorez la Stadtplatz, les vieux quartiers et le confluent sur la carte Europe Explorer.",
    "cta": "Explorer Steyr sur la carte",
    "storyTitle": "Le fer, le commerce et une ville entre deux rivières",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Bummerlhaus est attesté dès 1450 ; sa façade gothique tardive porte la date de 1497.",
    "imageAlt": "La place historique Stadtplatz de Steyr bordée de maisons bourgeoises et dominée par la tour de l’hôtel de ville",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Steyr s’est développée au confluent de la Steyr et de l’Enns, sur des routes médiévales reliant le fer des Alpes aux marchés du Danube. Le château de Styraburg est mentionné en 980. En 1287, la ville obtient le Grand Privilège, qui renforce ses droits urbains et sa place dans le commerce du fer. La richesse des marchands se lit encore sur la longue Stadtplatz, bordée de maisons gothiques, Renaissance et baroques. Son emblème est le Bummerlhaus, demeure bourgeoise de style gothique tardif attestée en 1450 et dotée d’une façade datée de 1497. Au-dessus du confluent se dresse le château de Lamberg, reconstruit dans sa forme baroque après l’incendie de 1727. À Wehrgraben, canaux et ateliers rappellent les anciens métiers. Steyr raconte une histoire de fer, d’eau et de commerce."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Steyr – città storica del ferro alla confluenza di due fiumi | Europe Explorer",
    "description": "Scopri Steyr: la piazza Stadtplatz, la casa tardogotica Bummerlhaus, il castello Lamberg e la storia medievale del commercio del ferro.",
    "kicker": "La città del ferro alla confluenza di due fiumi",
    "lead": "Steyr unisce un centro storico eccezionalmente conservato alla storia del ferro alpino. Alla confluenza dei fiumi Steyr ed Enns, il castello Lamberg domina la Stadtplatz, dove spicca la casa tardogotica Bummerlhaus.",
    "support": "Esplora la Stadtplatz, i quartieri storici e la confluenza sulla mappa di Europe Explorer.",
    "cta": "Esplora Steyr sulla mappa",
    "storyTitle": "Ferro, commercio e una città tra due fiumi",
    "factLabel": "Lo sapevi?",
    "fact": "Il Bummerlhaus è documentato dal 1450 e la sua facciata tardogotica reca la data 1497.",
    "imageAlt": "La storica piazza Stadtplatz di Steyr con le case borghesi e la torre del municipio",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Steyr si sviluppò alla confluenza dei fiumi Steyr ed Enns, lungo vie commerciali medievali che collegavano il ferro alpino ai mercati del Danubio. Il castello di Styraburg è citato per la prima volta nel 980. Nel 1287 la città ottenne il Grande Privilegio, che rafforzò i diritti urbani e il ruolo nel commercio del ferro. La ricchezza dei mercanti si riflette nella lunga Stadtplatz, fiancheggiata da case gotiche, rinascimentali e barocche. Il simbolo è il Bummerlhaus, edificio tardogotico documentato nel 1450 con una facciata datata 1497. Sopra la confluenza sorge il castello Lamberg, ricostruito in forme barocche dopo l’incendio del 1727. Nel quartiere Wehrgraben, canali e laboratori ricordano gli antichi mestieri. Steyr racconta una storia di ferro, acqua e commercio."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Steyr – historische ijzerstad aan de samenvloeiing van twee rivieren | Europe Explorer",
    "description": "Ontdek Steyr: het historische Stadtplatz, het laatgotische Bummerlhaus, Schloss Lamberg en de middeleeuwse geschiedenis van de ijzerhandel.",
    "kicker": "Een ijzerstad waar twee rivieren samenkomen",
    "lead": "Steyr combineert een uitzonderlijk goed bewaard historisch centrum met het verhaal van Alpenijzer. Bij de samenvloeiing van de rivieren Steyr en Enns torent Schloss Lamberg boven het Stadtplatz uit, met het laatgotische Bummerlhaus tussen de oude koopmanshuizen.",
    "support": "Ontdek het Stadtplatz, de historische wijken en de samenvloeiing op de Europe Explorer-kaart.",
    "cta": "Ontdek Steyr op de kaart",
    "storyTitle": "IJzer, handel en een stad tussen twee rivieren",
    "factLabel": "Wist je dat?",
    "fact": "Het Bummerlhaus wordt al in 1450 vermeld; de laatgotische gevel dateert uit 1497.",
    "imageAlt": "Het historische Stadtplatz in Steyr met burgerhuizen en de toren van het stadhuis",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Steyr groeide bij de samenvloeiing van de rivieren Steyr en Enns, waar middeleeuwse handelsroutes Alpenijzer verbonden met markten langs de Donau. De burcht Styraburg wordt voor het eerst vermeld in 980. In 1287 kreeg de stad het Grote Privilege, dat haar stadsrechten en rol in de ijzerhandel versterkte. De rijkdom van de handelaren is zichtbaar aan het lange Stadtplatz, met burgerhuizen uit de gotiek, renaissance en barok. Het bekendste herkenningsteken is het Bummerlhaus: een laatgotisch stadshuis dat in 1450 wordt genoemd en waarvan de gevel uit 1497 dateert. Boven de samenvloeiing staat Schloss Lamberg, na de stadsbrand van 1727 in barokke vorm herbouwd. In Wehrgraben herinneren kanalen en werkplaatsen aan het oude ambacht. Steyr vertelt een verhaal van ijzer, water en handel."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow">' +
    '<a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a>' +
    '<span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">Steyr</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Steyr',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.0391, longitude: 14.4191 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Steyr', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Steyr</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="853" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
