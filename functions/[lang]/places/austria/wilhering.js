import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is centred on Wilhering's abbey and historic settlement.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/wilhering'
const DESTINATION_ID = 'at-wilhering'
const CENTER = { lat: '48.32333', lon: '14.18798', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wilhering_Stiftskirche_Fassade-3774.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Wilhering_Stiftskirche_Fassade-3774.jpg',
  author: 'Isiwal',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 7500,
  height: 5625
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Wilhering – cisterciácký klášter a dunajská krajina | Europe Explorer",
    "description": "Objevte Wilhering u Lince: klášter založený roku 1146, výjimečný rokokový kostel, historický park a stezky podél Dunaje.",
    "kicker": "Místo, kde se klášterní baroko setkává s Dunajem",
    "lead": "Kousek od Lince spojuje Wilhering cisterciácké dědictví, mimořádně zdobený rokokový kostel a klidnou krajinu na břehu Dunaje.",
    "support": "Prozkoumejte Stift Wilhering, historický klášterní park i okolní dunajskou krajinu přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat Wilhering na mapě",
    "storyTitle": "Klášterní příběh na břehu Dunaje",
    "factLabel": "Věděli jste?",
    "fact": "Cisterciácký klášter byl založen 30. září 1146; jeho dnešní kostel vznikl po požáru v roce 1733.",
    "imageAlt": "Průčelí rokokového klášterního kostela Stift Wilhering v Horním Rakousku.",
    "story": "Wilhering leží na severním břehu Dunaje několik kilometrů od Lince, mezi otevřenou říční krajinou a zalesněným hřbetem Kürnbergu. První písemná zmínka o obci pochází z roku 985, její dnešní kulturní tvář však zásadně utváří cisterciácké opatství založené 30. září 1146. Zakladatelé Ulrich a Cholo povolali mnichy ze štýrského Rein; ti později zahájili stavbu románského kostela. Po ničivém požáru roku 1733 získal klášterní areál novou podobu a kostel se proměnil v mimořádně bohatý příklad rakouského rokoka. Jeho barevné fresky, štuková výzdoba a plastiky vytvářejí téměř divadelní celek. K návštěvě patří také klášterní park a okolní dunajské stezky, které připomínají, že Wilhering není jen zastávkou za jednou památkou, ale krajinou propojenou s klášterním životem.",
    "back": "Zpět na Horní Rakousko",
    "storyLink": "Oficiální stránky klášterního kostela Stift Wilhering"
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Wilhering – Zisterzienserstift und Donauufer | Europe Explorer",
    "description": "Entdecken Sie Wilhering bei Linz: das 1146 gegründete Zisterzienserstift, die prachtvolle Rokokokirche, den Stiftspark und die Donauwege.",
    "kicker": "Wo Klosterbarock auf die Donau trifft",
    "lead": "Unweit von Linz verbindet Wilhering zisterziensisches Erbe, eine prachtvolle Rokokokirche und die ruhige Landschaft am Donauufer.",
    "support": "Entdecken Sie das Stift Wilhering, den historischen Stiftspark und die Donauumgebung direkt auf der Europe-Explorer-Karte.",
    "cta": "Wilhering auf der Karte entdecken",
    "storyTitle": "Klostergeschichte am Ufer der Donau",
    "factLabel": "Schon gewusst?",
    "fact": "Das Zisterzienserstift wurde am 30. September 1146 gegründet; seine heutige Kirche entstand nach dem Brand von 1733.",
    "imageAlt": "Fassade der Rokoko-Stiftskirche Wilhering in Oberösterreich.",
    "story": "Wilhering liegt an der Donau, nahe Linz, zwischen Flusslandschaft und bewaldetem Kürnberg. Erstmals erwähnt wurde der Ort 985; sein kulturelles Gesicht prägt vor allem das Zisterzienserstift, gegründet am 30. September 1146. Ulrich und Cholo beriefen Mönche aus dem steirischen Stift Rein. Nach dem Brand von 1733 erhielt die Anlage eine neue Gestalt. Die Stiftskirche wurde zu einem reichen Zeugnis des österreichischen Rokoko: Fresken, Stuck und Skulpturen verbinden sich zu einem beinahe theatralischen Gesamtkunstwerk. Der historische Stiftspark und Wege entlang der Donau ergänzen den Besuch. Sie zeigen, dass Wilhering mehr ist als ein Kirchenziel: Klosterkultur, Fluss und Landschaft bilden hier einen zusammenhängenden Erlebnisraum.",
    "back": "Zurück nach Oberösterreich",
    "storyLink": "Offizielle Website der Stiftskirche Wilhering"
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Wilhering – Cistercian abbey and Danube landscapes | Europe Explorer",
    "description": "Explore Wilhering near Linz: its Cistercian abbey founded in 1146, ornate Rococo church, historic park and Danube-side trails.",
    "kicker": "Where monastic Baroque meets the Danube",
    "lead": "Close to Linz, Wilhering brings together Cistercian heritage, an ornate Rococo church and the quiet landscapes along the Danube.",
    "support": "Explore Wilhering Abbey, its historic park and the surrounding Danube landscape on the Europe Explorer map.",
    "cta": "Explore Wilhering on the map",
    "storyTitle": "An abbey story beside the Danube",
    "factLabel": "Did you know?",
    "fact": "The Cistercian abbey was founded on 30 September 1146; its present church followed the fire of 1733.",
    "imageAlt": "Facade of Wilhering Abbey’s Rococo collegiate church in Upper Austria.",
    "story": "Wilhering lies beside the Danube, a few kilometres from Linz, between the river landscape and the wooded Kürnberg ridge. The place was first recorded in 985, but its identity is closely tied to the Cistercian abbey founded on 30 September 1146. Its founders, Ulrich and Cholo, invited monks from Rein Abbey in Styria. A devastating fire in 1733 transformed the complex. The abbey church was rebuilt as an exceptionally rich expression of Austrian Rococo: vivid frescoes, elaborate stucco and sculpture create an almost theatrical interior. The historic abbey park and paths beside the Danube add a quieter dimension to a visit. Together, they reveal a place shaped not by one monument alone, but by the long relationship between monastic life, the river and the surrounding landscape.",
    "back": "Back to Upper Austria",
    "storyLink": "Official website of Wilhering Abbey Church"
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Wilhering – abadía cisterciense y paisaje del Danubio | Europe Explorer",
    "description": "Descubre Wilhering, cerca de Linz: su abadía cisterciense de 1146, la iglesia rococó, el parque histórico y los caminos del Danubio.",
    "kicker": "Donde el barroco monástico se encuentra con el Danubio",
    "lead": "Cerca de Linz, Wilhering reúne patrimonio cisterciense, una iglesia rococó profusamente decorada y la calma del paisaje del Danubio.",
    "support": "Explora la abadía de Wilhering, su parque histórico y el entorno del Danubio en el mapa de Europe Explorer.",
    "cta": "Explorar Wilhering en el mapa",
    "storyTitle": "Una historia monástica junto al Danubio",
    "factLabel": "¿Sabías que…?",
    "fact": "La abadía cisterciense se fundó el 30 de septiembre de 1146; la iglesia actual se construyó tras el incendio de 1733.",
    "imageAlt": "Fachada de la iglesia rococó de la abadía de Wilhering, en Alta Austria.",
    "story": "Wilhering se encuentra junto al Danubio, cerca de Linz, entre el paisaje del río y la cresta boscosa del Kürnberg. La localidad aparece mencionada por primera vez en 985, aunque su identidad está marcada por la abadía cisterciense fundada el 30 de septiembre de 1146. Sus fundadores, Ulrich y Cholo, llamaron a monjes de la abadía de Rein, en Estiria. Un incendio en 1733 transformó el conjunto: la iglesia abacial fue reconstruida como una expresión excepcional del rococó austríaco. Frescos, estucos y esculturas forman un interior casi teatral. El parque histórico del monasterio y los caminos junto al Danubio completan la visita. Juntos muestran un lugar cuya historia une la vida monástica, el río y el paisaje rural de los alrededores.",
    "back": "Volver a Alta Austria",
    "storyLink": "Sitio web oficial de la iglesia abacial de Wilhering"
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Wilhering – abbaye cistercienne et paysages du Danube | Europe Explorer",
    "description": "Découvrez Wilhering près de Linz : son abbaye cistercienne fondée en 1146, son église rococo, son parc historique et les chemins du Danube.",
    "kicker": "Quand le baroque monastique rencontre le Danube",
    "lead": "Près de Linz, Wilhering associe héritage cistercien, église rococo richement décorée et paysages paisibles des rives du Danube.",
    "support": "Explorez l’abbaye de Wilhering, son parc historique et les environs du Danube sur la carte Europe Explorer.",
    "cta": "Explorer Wilhering sur la carte",
    "storyTitle": "Une histoire monastique au bord du Danube",
    "factLabel": "Le saviez-vous ?",
    "fact": "L’abbaye cistercienne fut fondée le 30 septembre 1146 ; l’église actuelle date de la reconstruction après l’incendie de 1733.",
    "imageAlt": "Façade de l’église abbatiale rococo de Wilhering en Haute-Autriche.",
    "story": "Wilhering se trouve au bord du Danube, près de Linz, entre les paysages du fleuve et les hauteurs boisées du Kürnberg. La localité est mentionnée pour la première fois en 985, mais son identité est liée à l’abbaye cistercienne fondée le 30 septembre 1146. Ses fondateurs, Ulrich et Cholo, firent venir des moines de l’abbaye de Rein, en Styrie. Un incendie en 1733 transforma l’ensemble : l’église abbatiale fut reconstruite dans un style rococo autrichien d’une grande richesse. Fresques, stucs et sculptures composent un intérieur presque théâtral. Le parc historique de l’abbaye et les chemins au bord du Danube donnent à la visite une dimension paisible. Ils révèlent un lieu façonné par le lien entre vie monastique, rivière et paysage rural.",
    "back": "Retour en Haute-Autriche",
    "storyLink": "Site officiel de l’église abbatiale de Wilhering"
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Wilhering – abbazia cistercense e paesaggi del Danubio | Europe Explorer",
    "description": "Scopri Wilhering vicino a Linz: l’abbazia cistercense del 1146, la chiesa rococò, il parco storico e i sentieri lungo il Danubio.",
    "kicker": "Dove il barocco monastico incontra il Danubio",
    "lead": "Vicino a Linz, Wilhering unisce il patrimonio cistercense, una ricca chiesa rococò e i paesaggi tranquilli lungo il Danubio.",
    "support": "Esplora l’abbazia di Wilhering, il parco storico e i dintorni del Danubio sulla mappa Europe Explorer.",
    "cta": "Esplora Wilhering sulla mappa",
    "storyTitle": "Una storia monastica sulle rive del Danubio",
    "factLabel": "Lo sapevi?",
    "fact": "L’abbazia cistercense fu fondata il 30 settembre 1146; la chiesa attuale risale alla ricostruzione dopo l’incendio del 1733.",
    "imageAlt": "Facciata della chiesa abbaziale rococò di Wilhering nell’Alta Austria.",
    "story": "Wilhering sorge lungo il Danubio, a pochi chilometri da Linz, tra il paesaggio del fiume e il crinale boscoso del Kürnberg. La località è attestata per la prima volta in un documento del 985, ma la sua identità è legata soprattutto all’abbazia cistercense fondata il 30 settembre 1146. I fondatori Ulrich e Cholo chiamarono monaci dall’abbazia di Rein, in Stiria. Un incendio nel 1733 trasformò il complesso: la chiesa abbaziale fu ricostruita come un’espressione eccezionalmente ricca del rococò austriaco. Affreschi vivaci, stucchi elaborati e sculture creano un interno quasi teatrale. Il parco storico dell’abbazia e i sentieri lungo il Danubio completano la visita. Raccontano un luogo plasmato dal rapporto tra vita monastica, fiume e paesaggio rurale.",
    "back": "Torna in Alta Austria",
    "storyLink": "Sito ufficiale della chiesa abbaziale di Wilhering"
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Wilhering – cisterciënzerabdij en Donau-landschap | Europe Explorer",
    "description": "Ontdek Wilhering bij Linz: de cisterciënzerabdij uit 1146, de rijk versierde rococokerk, het historische park en de Donau-paden.",
    "kicker": "Waar kloosterbarok de Donau ontmoet",
    "lead": "Vlak bij Linz brengt Wilhering cisterciënzererfgoed, een rijk versierde rococokerk en het rustige landschap langs de Donau samen.",
    "support": "Verken de abdij van Wilhering, het historische park en de omgeving van de Donau op de kaart van Europe Explorer.",
    "cta": "Ontdek Wilhering op de kaart",
    "storyTitle": "Een kloostergeschiedenis aan de Donau",
    "factLabel": "Wist je dat?",
    "fact": "De cisterciënzerabdij werd gesticht op 30 september 1146; de huidige kerk kwam tot stand na de brand van 1733.",
    "imageAlt": "Gevel van de rococo-abdijkerk van Wilhering in Opper-Oostenrijk.",
    "story": "Wilhering ligt aan de Donau, vlak bij Linz, tussen het rivierlandschap en de beboste heuvelrug van de Kürnberg. De plaats wordt voor het eerst vermeld in een oorkonde uit 985, maar haar identiteit is vooral verbonden met de cisterciënzerabdij die op 30 september 1146 werd gesticht. De stichters Ulrich en Cholo haalden monniken uit de abdij Rein in Stiermarken. Een brand in 1733 veranderde het complex: de abdijkerk werd herbouwd tot een rijk voorbeeld van de Oostenrijkse rococo. Kleurrijke fresco’s, stucwerk en beeldhouwwerken vormen een bijna theatrale ruimte. Het historische abdijpark en de paden langs de Donau maken het bezoek compleet. Ze tonen hoe kloosterleven, rivierlandschap en het landelijke achterland hier al eeuwen met elkaar verweven zijn.",
    "back": "Terug naar Opper-Oostenrijk",
    "storyLink": "Officiële website van de abdijkerk van Wilhering"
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
    '<span aria-hidden="true">›</span><span aria-current="page">Wilhering</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Wilhering',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.32333, longitude: 14.18798 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Wilhering', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Wilhering</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="7500" height="5625" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://stiftwilhering.at/kloster/stiftskirche/" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
