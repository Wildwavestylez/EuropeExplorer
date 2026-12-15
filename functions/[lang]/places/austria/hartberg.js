import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hartberg'
const DESTINATION_ID = 'at-hartberg'
const CENTER = { lat: '47.280460', lon: '15.969690', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Hartberg_-_Karner_und_Stadtpfarrkirche.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hartberg_-_Karner_und_Stadtpfarrkirche.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 5280,
  height: 3961
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Hartberg – románský karner, renesanční zámek a keltský Ringkogel | Europe Explorer",
    "description": "Objevte Hartberg ve východním Štýrsku: románskou kostnici s freskami, zámek Hartberg a keltské stopy na Ringkogelu.",
    "kicker": "Historické město, kde se potkává středověk s keltskou minulostí",
    "lead": "Hartberg patří k nejpůsobivějším historickým městům východního Štýrska. Jeho románský karner, renesanční zámek a nedaleký Ringkogel vyprávějí příběh sahající od keltského osídlení až k městským privilegiím středověku.",
    "support": "Prozkoumejte historické centrum Hartbergu, jeho památky i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Hartberg na mapě",
    "storyTitle": "Od keltského Ringkogelu k městu Traungauů",
    "factLabel": "Věděli jste?",
    "fact": "Hartberg se v roce 2009 připojil k mezinárodní síti Cittàslow, která sdružuje města podporující kvalitu života a místní tradice.",
    "imageAlt": "Pozdně románský karner v Hartbergu s věží a střechou městského farního kostela svatého Martina v pozadí.",
    "story": "Hartberg má kořeny v pravěké krajině kolem Ringkogelu, kde později vzniklo významné keltské hradiště. Kolem roku 1122 zde markrabě Leopold I. ze Steyru založil falc rodu Traungauů s hradem, kaplí, dvorem a mlýnem. Pod sídlem se rozvíjel trh, doložený roku 1128, a Hartberg se stal správním i soudním centrem Štýrska. Roku 1286 je označen jako civitas a roku 1310 získal městská práva. V historickém jádru vyniká pozdně románský karner, dvoupodlažní kostnice z druhé poloviny 12. století s cennými freskami. Nad střechami stojí zámek Hartberg, původní hrad Traungauů přestavěný v 16. a 17. století na renesanční sídlo. Spolu s keltským opevněním na Ringkogelu připomínají tyto památky hluboké dějiny východního Štýrska."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Hartberg – romanischer Karner, Schloss und keltischer Ringkogel | Europe Explorer",
    "description": "Entdecken Sie Hartberg in der Oststeiermark: den romanischen Karner mit Fresken, Schloss Hartberg und die keltischen Spuren am Ringkogel.",
    "kicker": "Eine historische Stadt zwischen Mittelalter und keltischer Vergangenheit",
    "lead": "Hartberg zählt zu den reizvollsten historischen Städten der Oststeiermark. Der romanische Karner, Schloss Hartberg und der nahe Ringkogel erzählen eine Geschichte, die von keltischen Siedlungen bis zu mittelalterlichen Stadtrechten reicht.",
    "support": "Entdecken Sie die Altstadt von Hartberg, ihre Bauwerke und die umliegende Landschaft auf der Europe-Explorer-Karte.",
    "cta": "Hartberg auf der Karte entdecken",
    "storyTitle": "Vom keltischen Ringkogel zur Stadt der Traungauer",
    "factLabel": "Schon gewusst?",
    "fact": "Hartberg trat 2009 dem internationalen Cittàslow-Netzwerk bei, das lebenswerte Städte und die Pflege lokaler Traditionen auszeichnet.",
    "imageAlt": "Der spätromanische Karner in Hartberg mit dem Turm und Dach der Stadtpfarrkirche St. Martin im Hintergrund.",
    "story": "Hartbergs Geschichte reicht bis zur vorgeschichtlichen Siedlung am Ringkogel zurück, wo später die Kelten ihre Spuren hinterließen. Um 1122 gründete Markgraf Leopold I. aus dem Geschlecht der Traungauer hier eine Pfalz. Der Markt am Fuß der Anlage ist 1128 erstmals belegt; Hartberg war Verwaltungs- und Gerichtsort der Steiermark. 1286 erscheint es als civitas, 1310 erhielt es das Stadtrecht. In der Altstadt fällt der spätromanische Karner auf, ein zweigeschossiger Rundbau aus der zweiten Hälfte des 12. Jahrhunderts mit bedeutenden Fresken. Über den Gassen erhebt sich Schloss Hartberg, die ehemalige Burg der Traungauer, die im 16. und 17. Jahrhundert zum Renaissanceschloss umgestaltet wurde. Karner, Schloss und Ringkogel erzählen von der langen Geschichte der Oststeiermark."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Hartberg – Romanesque ossuary, castle and Celtic Ringkogel | Europe Explorer",
    "description": "Explore Hartberg in eastern Styria, from its Romanesque ossuary and Renaissance castle to the Celtic hillfort on the nearby Ringkogel.",
    "kicker": "A historic Styrian town shaped by Celtic and medieval heritage",
    "lead": "Hartberg is one of eastern Styria’s most characterful historic towns. Its Romanesque ossuary, Renaissance castle and nearby Ringkogel connect a medieval town story with a much older Celtic past.",
    "support": "Explore Hartberg’s historic centre, landmarks and surrounding countryside on the Europe Explorer map.",
    "cta": "Explore Hartberg on the map",
    "storyTitle": "From Celtic hillfort to Traungau stronghold",
    "factLabel": "Did you know?",
    "fact": "In 2009, Hartberg joined the international Cittàslow network, which recognises towns committed to quality of life and local traditions.",
    "imageAlt": "Hartberg’s late-Romanesque ossuary with the tower and roof of St Martin’s parish church behind it.",
    "story": "Hartberg’s story reaches back to the prehistoric landscape around the Ringkogel, later fortified by Celtic communities. Around 1122, Margrave Leopold I of the Traungau dynasty founded a palatinate here. The market below was recorded in 1128, and Hartberg was an administrative and judicial centre of Styria. A document of 1286 calls it a civitas; town rights followed in 1310. In the old town, the late-Romanesque Karner stands out: a two-storey ossuary from the second half of the twelfth century, known for its frescoes. Above the historic streets rises Schloss Hartberg, once the Traungau stronghold and remodelled as a Renaissance residence in the sixteenth and seventeenth centuries. The Karner, castle and Ringkogel reveal eastern Styria’s deep history."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Hartberg – osario románico, castillo y legado celta del Ringkogel | Europe Explorer",
    "description": "Descubre Hartberg, en Estiria oriental: su osario románico con frescos, el castillo renacentista y los restos celtas del Ringkogel.",
    "kicker": "Una ciudad histórica entre el legado celta y la Edad Media",
    "lead": "Hartberg es una de las ciudades históricas más interesantes de Estiria oriental. Su osario románico, el castillo renacentista y el cercano Ringkogel enlazan la historia medieval con un pasado celta mucho más antiguo.",
    "support": "Explora el casco histórico de Hartberg, sus monumentos y el paisaje de los alrededores en el mapa de Europe Explorer.",
    "cta": "Explorar Hartberg en el mapa",
    "storyTitle": "Del poblado celta a la ciudad de los Traungauer",
    "factLabel": "¿Sabías que…?",
    "fact": "En 2009 Hartberg se incorporó a la red internacional Cittàslow, que distingue a las ciudades comprometidas con la calidad de vida y las tradiciones locales.",
    "imageAlt": "El osario tardorrománico de Hartberg con la torre y el tejado de la iglesia parroquial de San Martín al fondo.",
    "story": "La historia de Hartberg se remonta al paisaje prehistórico del Ringkogel, donde los celtas levantaron un poblado fortificado. Hacia 1122, el margrave Leopoldo I de los Traungauer fundó aquí una residencia palatina. El mercado a sus pies aparece documentado en 1128 y Hartberg fue centro administrativo y judicial de Estiria. Un documento de 1286 lo denomina civitas; en 1310 obtuvo derechos municipales. En el casco antiguo destaca el osario tardorrománico, un edificio circular de dos plantas de la segunda mitad del siglo XII, conocido por sus frescos. Sobre las calles se alza el castillo de Hartberg, antigua fortaleza de los Traungauer transformada en residencia renacentista en los siglos XVI y XVII. El Karner, el castillo y el Ringkogel revelan la historia de Estiria oriental."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Hartberg – ossuaire roman, château et héritage celte du Ringkogel | Europe Explorer",
    "description": "Découvrez Hartberg en Styrie orientale : son ossuaire roman et ses fresques, son château Renaissance et les traces celtes du Ringkogel.",
    "kicker": "Une ville historique entre héritage celte et Moyen Âge",
    "lead": "Hartberg compte parmi les villes historiques les plus attachantes de Styrie orientale. Son karner roman, son château Renaissance et le Ringkogel voisin relient l’histoire médiévale à un passé celte bien plus ancien.",
    "support": "Explorez le centre historique de Hartberg, ses monuments et les paysages environnants sur la carte Europe Explorer.",
    "cta": "Explorer Hartberg sur la carte",
    "storyTitle": "Du Ringkogel celte à la ville des Traungauer",
    "factLabel": "Le saviez-vous ?",
    "fact": "En 2009, Hartberg a rejoint le réseau international Cittàslow, qui distingue les villes attachées à la qualité de vie et aux traditions locales.",
    "imageAlt": "Le karner roman tardif de Hartberg avec, à l’arrière-plan, la tour et le toit de l’église paroissiale Saint-Martin.",
    "story": "L’histoire de Hartberg remonte au paysage préhistorique du Ringkogel, où les Celtes établirent un habitat fortifié. Vers 1122, le margrave Léopold Ier des Traungauer fonda ici une résidence palatine. Le marché en contrebas est attesté en 1128 et Hartberg devint un centre administratif de la Styrie. Un document de 1286 la désigne comme civitas ; elle obtint ses droits de ville en 1310. Dans le centre ancien se distingue le karner roman tardif, un ossuaire circulaire à deux niveaux de la seconde moitié du XIIe siècle, réputé pour ses fresques. Au-dessus des rues se dresse le château de Hartberg, ancienne forteresse des Traungauer transformée en résidence Renaissance aux XVIe et XVIIe siècles. Le karner, le château et le Ringkogel racontent l’histoire de la Styrie orientale."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Hartberg – ossario romanico, castello e tracce celtiche sul Ringkogel | Europe Explorer",
    "description": "Scopri Hartberg nella Stiria orientale: il karner romanico con affreschi, il castello rinascimentale e le tracce celtiche del Ringkogel.",
    "kicker": "Una città storica tra eredità celtica e Medioevo",
    "lead": "Hartberg è una delle città storiche più suggestive della Stiria orientale. Il karner romanico, il castello rinascimentale e il vicino Ringkogel collegano la storia medievale a un passato celtico molto più antico.",
    "support": "Esplora il centro storico di Hartberg, i suoi monumenti e il paesaggio circostante sulla mappa di Europe Explorer.",
    "cta": "Esplora Hartberg sulla mappa",
    "storyTitle": "Dal Ringkogel celtico alla città dei Traungauer",
    "factLabel": "Lo sapevi?",
    "fact": "Nel 2009 Hartberg è entrata nella rete internazionale Cittàslow, che valorizza la qualità della vita e le tradizioni locali.",
    "imageAlt": "Il karner tardoromanico di Hartberg con sullo sfondo la torre e il tetto della chiesa parrocchiale di San Martino.",
    "story": "La storia di Hartberg risale al paesaggio preistorico del vicino Ringkogel, dove i Celti costruirono un insediamento fortificato. Intorno al 1122 il margravio Leopoldo I dei Traungauer fondò qui una residenza palatina. Il mercato ai suoi piedi è documentato nel 1128 e Hartberg fu un centro amministrativo della Stiria. Un documento del 1286 la definisce civitas; nel 1310 ottenne i diritti cittadini. Nel centro storico spicca il karner tardoromanico, un ossario circolare a due piani della seconda metà del XII secolo, noto per gli affreschi. Sopra le vie antiche si erge il castello di Hartberg, fortezza dei Traungauer trasformata in residenza rinascimentale tra XVI e XVII secolo. Con i resti delle mura celtiche sul Ringkogel, questi monumenti raccontano la storia della Stiria orientale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Hartberg – romaans knekelhuis, kasteel en Keltisch erfgoed van de Ringkogel | Europe Explorer",
    "description": "Ontdek Hartberg in Oost-Stiermarken: het romaanse knekelhuis met fresco’s, Schloss Hartberg en de Keltische sporen op de Ringkogel.",
    "kicker": "Een historische stad tussen Keltisch erfgoed en de middeleeuwen",
    "lead": "Hartberg is een van de meest karakteristieke historische steden van Oost-Stiermarken. Het romaanse knekelhuis, het renaissancekasteel en de nabijgelegen Ringkogel verbinden de middeleeuwse stadsgeschiedenis met een veel ouder Keltisch verleden.",
    "support": "Verken de historische binnenstad van Hartberg, de monumenten en het omliggende landschap op de kaart van Europe Explorer.",
    "cta": "Ontdek Hartberg op de kaart",
    "storyTitle": "Van Keltische Ringkogel tot stad van de Traungauer",
    "factLabel": "Wist je dat?",
    "fact": "Hartberg trad in 2009 toe tot het internationale Cittàslow-netwerk, dat steden waardeert om hun leefkwaliteit en lokale tradities.",
    "imageAlt": "Het laatromaanse knekelhuis van Hartberg met op de achtergrond de toren en het dak van de Sint-Martinusparochiekerk.",
    "story": "De geschiedenis van Hartberg voert terug naar het prehistorische landschap rond de Ringkogel, waar de Kelten later een versterkte nederzetting bouwden. Rond 1122 stichtte markgraaf Leopold I hier een palts. De markt aan de voet ervan wordt in 1128 vermeld; Hartberg werd een bestuurlijk centrum van Stiermarken. Een oorkonde uit 1286 noemt de plaats civitas; in 1310 kreeg zij stadsrechten. In de binnenstad valt het laatromaanse knekelhuis op, een rond gebouw met twee verdiepingen uit de tweede helft van de twaalfde eeuw, bekend om zijn fresco’s. Boven de oude straten staat Schloss Hartberg, ooit de burcht van de Traungauer en in de zestiende en zeventiende eeuw verbouwd tot renaissancekasteel. Het knekelhuis, het kasteel en de Ringkogel vertellen de geschiedenis van Oost-Stiermarken."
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
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hartberg</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hartberg', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.280460, longitude: 15.969690 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Hartberg', item: canonical }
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
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hartberg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
