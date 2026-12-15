import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/breitenbrunn-am-neusiedler-see'
const DESTINATION_ID = 'at-breitenbrunn-am-neusiedler-see'
const CENTER = {"lat":"47.945460","lon":"16.733216","zoom":"17"}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const REGION_PATH = '/places/austria/burgenland'
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Wehrturm_in_Breitenbrunn_%283%29.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Wehrturm_in_Breitenbrunn_%283%29.jpg",
  "author": "Krzysztof Golik",
  "license": "CC BY-SA 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "width": 2520,
  "height": 5063
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Burgenlandsko",
    "title": "Breitenbrunn am Neusiedler See – historická strážní věž a pannon­ská krajina | Europe Explorer",
    "description": "Poznejte Breitenbrunn u Neziderského jezera: středověkou Wehrturm s muzeem, pannon­ské dvory, vinné sklepy a příběh tržní obce.",
    "kicker": "Pannon­ská obec pod strážní věží u Neziderského jezera",
    "lead": "Breitenbrunn spojuje středověkou obrannou věž, staré vinné sklepy a pannon­ské dvory s krajinou Neziderského jezera. Jeho příběh začíná u studny, která dala obci jméno.",
    "support": "Na mapě Europe Exploreru prozkoumáte historické centrum kolem Wehrturm i cestu k jezeru.",
    "cta": "Prozkoumat Breitenbrunn na mapě",
    "storyTitle": "Věž, která střeží příběh obce",
    "factLabel": "Věděli jste?",
    "fact": "Wehrturm pochází ze 13. století a od roku 1969 v ní sídlí muzeum s nejstarším dochovaným věžním hodinovým strojem v Burgenlandsku.",
    "imageAlt": "Historická obranná věž Wehrturm v obci Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See vyrostlo kolem studny, která dala obci jméno. První písemná zmínka o místě zvaném Praittnprun pochází z roku 1257. Jeho dějiny nebyly vždy klidné: mezi lety 1597 a 1748 vesnice čtyřikrát vyhořela, přesto si uchovala výrazné stopy pannon­ské lidové architektury – uzavřené dvory, měšťanské domy, kamenné detaily a historické vinné sklepy. Roku 1689 získala tržní právo. Nejvýraznější dominantou je Wehrturm, původně obytná věž ze 13. století, později přestavěná na obrannou stavbu. Dnes v ní sídlí třípatrové muzeum založené roku 1969. Uchovává mimo jiné stroj nejstarších dochovaných věžních hodin v Burgenlandsku a kostru jeskynního medvěda z nedalekého Windenu. K příběhu místa patří také barokní kostel svaté Kunhuty z roku 1675 a starý opevněný hřbitov."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – Wehrturm, Weinkeller und pannonisches Erbe | Europe Explorer",
    "description": "Entdecken Sie Breitenbrunn im Burgenland: den historischen Wehrturm mit Museum, pannonische Höfe, Weinkeller und die Geschichte des Marktortes.",
    "kicker": "Pannonischer Marktort im Schatten des Wehrturms",
    "lead": "Breitenbrunn verbindet einen mittelalterlichen Wehrturm, historische Weinkeller und pannonische Hofanlagen mit der Landschaft des Neusiedler Sees. Seine Geschichte beginnt an jenem Brunnen, der dem Ort den Namen gab.",
    "support": "Auf der Europe-Explorer-Karte erkunden Sie den historischen Ortskern rund um den Wehrturm und den Weg zum See.",
    "cta": "Breitenbrunn auf der Karte entdecken",
    "storyTitle": "Ein Turm bewahrt die Geschichte des Ortes",
    "factLabel": "Schon gewusst?",
    "fact": "Der Wehrturm geht auf das 13. Jahrhundert zurück und beherbergt seit 1969 ein Museum mit dem ältesten erhaltenen Turmuhrwerk des Burgenlands.",
    "imageAlt": "Der historische Wehrturm in Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See entstand rund um einen Brunnen, der dem Ort seinen Namen gab. Erstmals erwähnt wurde „Praittnprun“ 1257. Zwischen 1597 und 1748 brannte das Dorf viermal nieder. Dennoch blieben Spuren pannonischer Baukultur erhalten: geschlossene Höfe, Bürgerhäuser, steinerne Details und alte Weinkeller. 1689 erhielt Breitenbrunn das Marktrecht. Wahrzeichen ist der Wehrturm, ein Wohnturm aus dem 13. Jahrhundert, der später befestigt wurde. Seit 1969 beherbergt er ein dreistöckiges Museum. Zu sehen sind das Werk des ältesten erhaltenen Turmuhrwerks im Burgenland und das Skelett eines Höhlenbären aus Winden. Auch die 1675 errichtete barocke Pfarrkirche zur heiligen Kunigunde und ihr befestigter Kirchhof erzählen von der Vergangenheit des Ortes."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – historic tower and Pannonian heritage | Europe Explorer",
    "description": "Discover Breitenbrunn in Burgenland: its medieval fortified tower museum, Pannonian courtyards, historic wine cellars and lakeside setting.",
    "kicker": "A Pannonian market village beneath its watchtower",
    "lead": "Breitenbrunn brings together a medieval fortified tower, old wine cellars and Pannonian courtyards beside the landscape of Lake Neusiedl. Its story begins at the village well that gave the place its name.",
    "support": "Explore the historic centre around the Wehrturm and the route towards the lake on the Europe Explorer map.",
    "cta": "Explore Breitenbrunn on the map",
    "storyTitle": "A tower that keeps the village’s story",
    "factLabel": "Did you know?",
    "fact": "The Wehrturm dates back to the 13th century and has housed a museum since 1969, including the oldest surviving tower-clock mechanism in Burgenland.",
    "imageAlt": "The historic Wehrturm fortified tower in Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See grew around the village well that gave the settlement its name. It was first recorded as “Praittnprun” in 1257. Between 1597 and 1748, fires destroyed the village four times. It nevertheless retains Pannonian features: enclosed courtyards, historic houses, stone details and old wine cellars. Market rights followed in 1689. The landmark is the Wehrturm, a 13th-century residential tower later adapted for defence. Since 1969 it has housed a three-storey museum. Exhibits include the mechanism of Burgenland’s oldest surviving tower clock and a cave-bear skeleton found near Winden. The Baroque parish church of St Cunigunde, built in 1675, and its fortified churchyard add another layer to the village’s story."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – torre histórica y legado panónico | Europe Explorer",
    "description": "Descubre Breitenbrunn, en Burgenland: su torre fortificada con museo, patios panónicos, antiguas bodegas y su paisaje junto al lago Neusiedl.",
    "kicker": "Una villa panónica a la sombra de su torre defensiva",
    "lead": "Breitenbrunn reúne una torre medieval, antiguas bodegas y patios panónicos junto al paisaje del lago Neusiedl. Su historia comienza en el pozo que dio nombre a la localidad.",
    "support": "Explora en el mapa de Europe Explorer el casco histórico en torno al Wehrturm y el camino hacia el lago.",
    "cta": "Explorar Breitenbrunn en el mapa",
    "storyTitle": "La torre que guarda la memoria del pueblo",
    "factLabel": "¿Sabías que…?",
    "fact": "El Wehrturm se remonta al siglo XIII y alberga un museo desde 1969, con el mecanismo del reloj de torre más antiguo conservado de Burgenland.",
    "imageAlt": "La histórica torre fortificada Wehrturm en Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See creció alrededor del pozo que dio nombre a la localidad. La primera mención como «Praittnprun» data de 1257. Entre 1597 y 1748, cuatro incendios destruyeron el pueblo. Aun así, conserva huellas de la arquitectura panónica: patios cerrados, casas históricas, detalles de piedra y antiguas bodegas. En 1689 obtuvo el derecho de mercado. Su emblema es el Wehrturm, una torre residencial del siglo XIII transformada después en estructura defensiva. Desde 1969 alberga un museo de tres plantas. Entre sus piezas destacan el mecanismo del reloj de torre más antiguo conservado en Burgenland y el esqueleto de un oso cavernario hallado cerca de Winden. La iglesia barroca de Santa Cunegunda, construida en 1675, y su antiguo recinto fortificado completan la memoria del lugar."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – tour fortifiée et héritage pannonien | Europe Explorer",
    "description": "Découvrez Breitenbrunn dans le Burgenland : sa tour fortifiée et son musée, ses cours pannoniennes, ses caves à vin et son cadre au bord du lac.",
    "kicker": "Un village pannonien dominé par sa tour défensive",
    "lead": "Breitenbrunn associe une tour médiévale, d’anciennes caves à vin et des cours pannoniennes au paysage du lac de Neusiedl. Son histoire commence autour du puits qui a donné son nom au village.",
    "support": "Explorez sur la carte Europe Explorer le centre historique autour du Wehrturm et le chemin vers le lac.",
    "cta": "Explorer Breitenbrunn sur la carte",
    "storyTitle": "Une tour gardienne de la mémoire du village",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Wehrturm remonte au XIIIe siècle et abrite depuis 1969 un musée qui conserve le plus ancien mécanisme d’horloge de tour du Burgenland.",
    "imageAlt": "La tour fortifiée historique Wehrturm à Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See s’est développé autour du puits qui a donné son nom au village. La première mention, « Praittnprun », date de 1257. Le village brûla quatre fois entre 1597 et 1748. Il a pourtant conservé des traces de l’architecture pannonienne : cours fermées, maisons anciennes, détails de pierre et caves. Breitenbrunn obtint le droit de tenir marché en 1689. Son emblème est le Wehrturm, une tour résidentielle du XIIIe siècle transformée ensuite en ouvrage défensif. Depuis 1969, elle abrite un musée sur trois niveaux. On y découvre le mécanisme de la plus ancienne horloge de tour conservée du Burgenland et le squelette d’un ours des cavernes trouvé près de Winden. L’église baroque Sainte-Cunégonde, bâtie en 1675, et son cimetière fortifié complètent cette histoire."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – torre storica e cultura pannonica | Europe Explorer",
    "description": "Scopri Breitenbrunn nel Burgenland: la torre fortificata con museo, i cortili pannonici, le antiche cantine e il paesaggio del lago di Neusiedl.",
    "kicker": "Un borgo pannonico ai piedi della torre difensiva",
    "lead": "Breitenbrunn unisce una torre medievale, antiche cantine vinicole e cortili pannonici al paesaggio del lago di Neusiedl. La sua storia comincia dal pozzo che diede il nome al paese.",
    "support": "Esplora sulla mappa Europe Explorer il centro storico attorno al Wehrturm e il percorso verso il lago.",
    "cta": "Esplora Breitenbrunn sulla mappa",
    "storyTitle": "La torre che custodisce la memoria del paese",
    "factLabel": "Lo sapevi?",
    "fact": "Il Wehrturm risale al XIII secolo e dal 1969 ospita un museo con il più antico meccanismo di orologio da torre conservato nel Burgenland.",
    "imageAlt": "La storica torre fortificata Wehrturm a Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See si sviluppò attorno al pozzo che diede il nome al paese. La prima menzione come «Praittnprun» risale al 1257. Tra il 1597 e il 1748 il borgo fu distrutto dagli incendi quattro volte. Conserva tracce dell’architettura pannonica: cortili chiusi, case storiche, dettagli in pietra e cantine vinicole. Nel 1689 ottenne il diritto di mercato. Il simbolo del paese è il Wehrturm, una torre residenziale del XIII secolo poi trasformata in struttura difensiva. Dal 1969 ospita un museo su tre piani. Tra i reperti figurano il meccanismo del più antico orologio da torre conservato nel Burgenland e lo scheletro di un orso delle caverne trovato vicino a Winden. La chiesa barocca di Santa Cunegonda, costruita nel 1675, e il sagrato fortificato completano la storia."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Burgenland",
    "title": "Breitenbrunn am Neusiedler See – historische verdedigingstoren en Pannonisch erfgoed | Europe Explorer",
    "description": "Ontdek Breitenbrunn in Burgenland: de middeleeuwse verdedigingstoren met museum, Pannonische erven, oude wijnkelders en het landschap aan het meer.",
    "kicker": "Een Pannonisch marktdorp onder zijn historische toren",
    "lead": "Breitenbrunn verbindt een middeleeuwse verdedigingstoren, oude wijnkelders en Pannonische erven met het landschap van de Neusiedler See. Het verhaal begint bij de dorpsbron waaraan de plaats haar naam dankt.",
    "support": "Verken op de Europe Explorer-kaart het historische centrum rond de Wehrturm en de route naar het meer.",
    "cta": "Ontdek Breitenbrunn op de kaart",
    "storyTitle": "Een toren die het dorpsverhaal bewaart",
    "factLabel": "Wist je dat?",
    "fact": "De Wehrturm stamt uit de 13e eeuw en huisvest sinds 1969 een museum met het oudste bewaard gebleven torenklokmechanisme van Burgenland.",
    "imageAlt": "De historische verdedigingstoren Wehrturm in Breitenbrunn am Neusiedler See.",
    "story": "Breitenbrunn am Neusiedler See ontstond rond de dorpsbron waaraan de plaats haar naam dankt. De eerste vermelding als ‘Praittnprun’ dateert uit 1257. Tussen 1597 en 1748 werd het dorp vier keer door brand verwoest. Toch zijn sporen van de Pannonische bouwcultuur bewaard: gesloten erven, historische huizen, stenen details en oude wijnkelders. In 1689 kreeg Breitenbrunn marktrecht. Het herkenningsteken is de Wehrturm, een woontoren uit de 13e eeuw die later werd versterkt. Sinds 1969 is er een museum met drie verdiepingen gevestigd. Stukken zijn het uurwerk van de oudste bewaard gebleven torenklok van Burgenland en het skelet van een holenbeer uit Winden. Ook de barokke parochiekerk van de heilige Cunegonde uit 1675 en het oude versterkte kerkhof vertellen het verhaal van het dorp."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Breitenbrunn am Neusiedler See</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Breitenbrunn am Neusiedler See', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Breitenbrunn am Neusiedler See', item: canonical }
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
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Breitenbrunn am Neusiedler See</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="2520" height="5063" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
