
import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hall-in-tirol'
const DESTINATION_ID = 'at-hall-in-tirol'
const CENTER = { lat: '47.4866', lon: '11.5050', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/tirol-region'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Burg_Hasegg_Hall_in_Tirol.jpg?width=1400',
  filePage: 'https://commons.wikimedia.org/wiki/File:Burg_Hasegg_Hall_in_Tirol.jpg',
  author: 'Wikimedia Commons contributor',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Hall in Tirol – historické město, Burg Hasegg a Münzerturm | Europe Explorer",
    "description": "Objevte Hall in Tirol: středověké centrum, hrad Burg Hasegg s mincovní věží Münzerturm a gotický kostel sv. Mikuláše.",
    "kicker": "Město, kde se stříbro proměňovalo v moc a mince",
    "lead": "Hall in Tirol uchovává výjimečně souvislé středověké centrum, příběh tyrolské mincovny i mohutnou věž, která připomíná dobu, kdy se zde razily mince pro evropské panovníky.",
    "support": "Na mapě Europe Exploreru prozkoumejte historické uličky, Burg Hasegg, Münzerturm i kostel sv. Mikuláše podle dostupného mapového pokrytí.",
    "cta": "Prozkoumat Hall in Tirol na mapě",
    "storyTitle": "Město soli, mincí a středověkého obchodu",
    "factLabel": "Věděli jste?",
    "fact": "V Münzerturmu je umístěn jeden z největších volně zavěšených zvonů v Tyrolsku, známý jako Münzerturm-Glocke.",
    "imageAlt": "Münzerturm a historický areál Burg Hasegg v Hall in Tirol",
    "back": "Zpět na průvodce Rakouskem",
    "story": "Hall in Tirol leží v údolí Innu východně od Innsbrucku a jeho historické jádro si zachovalo středověkou strukturu, úzké uličky i reprezentativní měšťanské domy. Význam města souvisel se solí z Hallského údolí, která se zde obchodovala a přepravovala dál přes Alpy. Hrad Burg Hasegg vznikl ve 13. století jako součást obrany a správy solného obchodu; později se stal sídlem tyrolské mincovny. Právě zde arcivévoda Zikmund Tyrolský zavedl roku 1486 ražbu velké stříbrné mince – guldineru, předchůdce tolaru. Münzerturm, charakteristická mincovní věž, dodnes připomíná tuto hospodářskou éru. Nad městem se zvedá farní kostel sv. Mikuláše, jehož gotická stavba a pozdější výzdoba tvoří jednu z dominant starého centra. Hall tak spojuje obchodní dějiny Tyrolska s mimořádně zachovalou městskou architekturou.",
    "country": "Rakousko",
    "region": "Tyrolsko"
  },
  "de": {
    "locale": "de_AT",
    "title": "Hall in Tirol – historische Stadt, Burg Hasegg und Münzerturm | Europe Explorer",
    "description": "Entdecken Sie Hall in Tirol: mittelalterliche Altstadt, Burg Hasegg mit Münzerturm und die gotische Pfarrkirche St. Nikolaus.",
    "kicker": "Eine Stadt, in der Silber zu Geld und Macht wurde",
    "lead": "Hall in Tirol bewahrt eine außergewöhnlich geschlossene mittelalterliche Altstadt, die Geschichte der Tiroler Münzstätte und einen markanten Turm aus der Zeit, als hier Münzen für europäische Herrscher geprägt wurden.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte die Altstadtgassen, Burg Hasegg, den Münzerturm und die Pfarrkirche St. Nikolaus – je nach Kartenabdeckung.",
    "cta": "Hall in Tirol auf der Karte entdecken",
    "storyTitle": "Salzhandel, Münzen und mittelalterlicher Wohlstand",
    "factLabel": "Schon gewusst?",
    "fact": "Der Münzerturm ist ein Wahrzeichen von Hall und erinnert an die bedeutende Tiroler Münzprägung.",
    "imageAlt": "Münzerturm und historische Anlage der Burg Hasegg in Hall in Tirol",
    "back": "Zurück zum Österreich-Reiseführer",
    "story": "Hall in Tirol liegt im Inntal östlich von Innsbruck. Die Altstadt bewahrt ihren mittelalterlichen Grundriss, enge Gassen und repräsentative Bürgerhäuser. Die Bedeutung der Stadt beruhte unter anderem auf dem Salz aus dem Halltal, das hier gehandelt und über die Alpen weitertransportiert wurde. Burg Hasegg entstand im 13. Jahrhundert als Anlage zur Sicherung und Verwaltung des Salzhandels und wurde später zum Sitz der Tiroler Münzstätte. Erzherzog Sigismund ließ hier 1486 eine große Silbermünze, den Guldiner, prägen – einen Vorläufer des Talers. Der markante Münzerturm erinnert bis heute an diese wirtschaftliche Blüte. Über der Altstadt erhebt sich die Pfarrkirche St. Nikolaus mit gotischem Baukern und späterer Ausstattung. Hall verbindet so die Handelsgeschichte Tirols mit einem bemerkenswert gut erhaltenen historischen Stadtbild.",
    "country": "Österreich",
    "region": "Tirol"
  },
  "en": {
    "locale": "en_AT",
    "title": "Hall in Tirol – historic town, Hasegg Castle and Mint Tower | Europe Explorer",
    "description": "Discover Hall in Tirol: a medieval old town, Hasegg Castle with its Mint Tower, and the Gothic parish church of St Nicholas.",
    "kicker": "A town where silver became money and power",
    "lead": "Hall in Tirol preserves an unusually intact medieval centre, the story of Tyrol’s mint and a landmark tower from the age when coins were struck here for European rulers.",
    "support": "Explore the old lanes, Hasegg Castle, the Mint Tower and St Nicholas Church on the Europe Explorer map, subject to current coverage.",
    "cta": "Explore Hall in Tirol on the map",
    "storyTitle": "Salt, coinage and medieval commerce",
    "factLabel": "Did you know?",
    "fact": "Hall’s Mint Tower remains a landmark of the town’s historic Tyrolean coin-making tradition.",
    "imageAlt": "Mint Tower and historic Hasegg Castle complex in Hall in Tirol",
    "back": "Back to the Austria guide",
    "story": "Hall in Tirol lies in the Inn Valley east of Innsbruck and retains a remarkably coherent medieval core, with narrow lanes and grand merchant houses. Its importance was tied partly to salt from the Hall Valley, traded here and carried onward across the Alps. Hasegg Castle was established in the thirteenth century to protect and administer the salt trade; later it became the home of the Tyrolean mint. In 1486 Archduke Sigismund introduced the large silver Guldiner, an important predecessor of the thaler, at Hall. The distinctive Mint Tower still recalls this period of commercial and monetary influence. Above the old town stands the parish church of St Nicholas, whose Gothic structure and later decoration form one of the city’s defining landmarks. Hall brings together Tyrol’s trading history and a beautifully preserved historic urban landscape.",
    "country": "Austria",
    "region": "Tyrol"
  },
  "es": {
    "locale": "es_AT",
    "title": "Hall in Tirol – ciudad histórica, castillo Hasegg y torre de la Casa de la Moneda | Europe Explorer",
    "description": "Descubre Hall in Tirol: un casco medieval, el castillo Hasegg con su torre de la Casa de la Moneda y la iglesia gótica de San Nicolás.",
    "kicker": "La ciudad donde la plata se convirtió en moneda y poder",
    "lead": "Hall in Tirol conserva un centro medieval excepcional, la historia de la ceca tirolesa y una torre emblemática de la época en que aquí se acuñaban monedas para los gobernantes europeos.",
    "support": "Explora en el mapa de Europe Explorer las calles históricas, el castillo Hasegg, la torre de la ceca y la iglesia de San Nicolás, según la cobertura disponible.",
    "cta": "Explorar Hall in Tirol en el mapa",
    "storyTitle": "Sal, monedas y comercio medieval",
    "factLabel": "¿Sabías que…?",
    "fact": "La torre de la Casa de la Moneda es uno de los símbolos de Hall y recuerda su tradición de acuñación tirolesa.",
    "imageAlt": "Torre de la Casa de la Moneda y conjunto histórico del castillo Hasegg en Hall in Tirol",
    "back": "Volver a la guía de Austria",
    "story": "Hall in Tirol se encuentra en el valle del Inn, al este de Innsbruck, y conserva un casco medieval coherente, con callejuelas estrechas y casas de comerciantes. Su importancia estuvo ligada a la sal del valle de Hall, que se comerciaba aquí y cruzaba después los Alpes. El castillo Hasegg surgió en el siglo XIII para proteger y administrar ese comercio y más tarde se convirtió en sede de la ceca tirolesa. En 1486, el archiduque Segismundo impulsó aquí la acuñación del gran Guldiner de plata, precursor del tálero. La característica torre de la ceca recuerda aquella etapa de prosperidad monetaria. Sobre el centro histórico se alza la iglesia parroquial de San Nicolás, con estructura gótica y decoración posterior. Hall combina así la historia comercial del Tirol con un paisaje urbano histórico muy bien conservado.",
    "country": "Austria",
    "region": "Tirol"
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Hall in Tirol – ville historique, château de Hasegg et tour de la Monnaie | Europe Explorer",
    "description": "Découvrez Hall in Tirol : un centre médiéval, le château de Hasegg et sa tour de la Monnaie, ainsi que l’église gothique Saint-Nicolas.",
    "kicker": "La ville où l’argent devint monnaie et puissance",
    "lead": "Hall in Tirol conserve un centre médiéval remarquable, l’histoire de l’atelier monétaire tyrolien et une tour emblématique de l’époque où l’on frappait ici des pièces pour les souverains européens.",
    "support": "Explorez les ruelles historiques, le château de Hasegg, la tour de la Monnaie et l’église Saint-Nicolas sur la carte Europe Explorer, selon la couverture actuelle.",
    "cta": "Explorer Hall in Tirol sur la carte",
    "storyTitle": "Sel, monnaie et commerce médiéval",
    "factLabel": "Le saviez-vous ?",
    "fact": "La tour de la Monnaie est un symbole de Hall et rappelle la tradition monétaire du Tyrol.",
    "imageAlt": "Tour de la Monnaie et ensemble historique du château de Hasegg à Hall in Tirol",
    "back": "Retour au guide de l’Autriche",
    "story": "Hall in Tirol se trouve dans la vallée de l’Inn, à l’est d’Innsbruck, et conserve un centre médiéval remarquablement cohérent, avec ses ruelles étroites et ses maisons de marchands. Son importance était notamment liée au sel de la vallée de Hall, commercialisé ici puis transporté au-delà des Alpes. Le château de Hasegg fut créé au XIIIe siècle pour protéger et administrer ce commerce ; il devint ensuite le siège de l’atelier monétaire tyrolien. En 1486, l’archiduc Sigismond y fit frapper le grand Guldiner d’argent, précurseur du thaler. La tour de la Monnaie rappelle encore cette période d’influence économique. Au-dessus du centre se dresse l’église Saint-Nicolas, à structure gothique et décor plus tardif. Hall associe ainsi l’histoire commerciale du Tyrol à un patrimoine urbain médiéval exceptionnellement préservé.",
    "country": "Autriche",
    "region": "Tyrol"
  },
  "it": {
    "locale": "it_AT",
    "title": "Hall in Tirol – città storica, castello Hasegg e Torre della Zecca | Europe Explorer",
    "description": "Scopri Hall in Tirol: centro medievale, castello Hasegg con la Torre della Zecca e la chiesa gotica di San Nicola.",
    "kicker": "La città in cui l’argento diventò moneta e potere",
    "lead": "Hall in Tirol conserva un centro medievale straordinariamente intatto, la storia della zecca tirolese e una torre simbolo dell’epoca in cui qui si coniavano monete per i sovrani europei.",
    "support": "Esplora sulla mappa Europe Explorer le vie storiche, il castello Hasegg, la Torre della Zecca e la chiesa di San Nicola, secondo la copertura disponibile.",
    "cta": "Esplora Hall in Tirol sulla mappa",
    "storyTitle": "Sale, monete e commercio medievale",
    "factLabel": "Lo sapevi?",
    "fact": "La Torre della Zecca è uno dei simboli di Hall e ricorda la tradizione monetaria del Tirolo.",
    "imageAlt": "Torre della Zecca e complesso storico del castello Hasegg a Hall in Tirol",
    "back": "Torna alla guida dell’Austria",
    "story": "Hall in Tirol sorge nella valle dell’Inn, a est di Innsbruck, e conserva un centro medievale ben riconoscibile, con vicoli stretti e case di mercanti. La sua importanza era legata anche al sale della valle di Hall, commerciato qui e trasportato oltre le Alpi. Il castello Hasegg fu costruito nel XIII secolo per proteggere e amministrare il commercio del sale e in seguito divenne sede della zecca tirolese. Nel 1486 l’arciduca Sigismondo fece coniare qui il grande Guldiner d’argento, precursore del tallero. La caratteristica Torre della Zecca ricorda ancora quella stagione di influenza economica. Sopra il centro storico si trova la chiesa parrocchiale di San Nicola, con struttura gotica e decorazioni successive. Hall unisce così la storia commerciale del Tirolo a un patrimonio urbano medievale ben conservato.",
    "country": "Austria",
    "region": "Tirolo"
  },
  "nl": {
    "locale": "de_AT",
    "title": "Hall in Tirol – historische stad, kasteel Hasegg en Munttoren | Europe Explorer",
    "description": "Ontdek Hall in Tirol: een middeleeuwse binnenstad, kasteel Hasegg met de Munttoren en de gotische Sint-Nicolaaskerk.",
    "kicker": "De stad waar zilver geld en macht werd",
    "lead": "Hall in Tirol bewaart een uitzonderlijk gaaf middeleeuws centrum, de geschiedenis van de Tiroolse munt en een markante toren uit de tijd dat hier munten voor Europese vorsten werden geslagen.",
    "support": "Verken de historische straatjes, kasteel Hasegg, de Munttoren en de Sint-Nicolaaskerk op de Europe Explorer-kaart, afhankelijk van de huidige dekking.",
    "cta": "Ontdek Hall in Tirol op de kaart",
    "storyTitle": "Zout, munten en middeleeuwse handel",
    "factLabel": "Wist je dat?",
    "fact": "De Munttoren is een herkenbaar symbool van Hall en herinnert aan de Tiroolse muntgeschiedenis.",
    "imageAlt": "Munttoren en historische burcht Hasegg in Hall in Tirol",
    "back": "Terug naar de Oostenrijk-gids",
    "story": "Hall in Tirol ligt in het Inndal ten oosten van Innsbruck en heeft een opvallend gaaf middeleeuws centrum met smalle straatjes en statige koopmanshuizen. De betekenis van de stad hing mede samen met zout uit het Halltal, dat hier werd verhandeld en verder over de Alpen vervoerd. Kasteel Hasegg ontstond in de dertiende eeuw om de zout handel te beschermen en beheren en werd later de zetel van de Tiroolse munt. In 1486 liet aartshertog Sigismund hier de grote zilveren Guldiner slaan, een voorloper van de daalder. De karakteristieke Munttoren herinnert aan deze economische bloeitijd. Boven de oude stad staat de parochiekerk Sint-Nicolaas, met een gotische kern en latere decoratie. Hall verbindt zo de handelsgeschiedenis van Tirol met een uitzonderlijk goed bewaard stadsbeeld.",
    "country": "Oostenrijk",
    "region": "Tirol"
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
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hall in Tirol</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Hall in Tirol', containedInPlace: { '@type': 'AdministrativeArea', name: 'Tyrol, Austria' }, description: t.description, url: canonical, geo: { '@type': 'GeoCoordinates', latitude: 47.4866, longitude: 11.5050 } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [ { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH }, { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH }, { '@type': 'ListItem', position: 3, name: 'Hall in Tirol', item: canonical } ] }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = `<!doctype html><html lang="${lang}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}">
<link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>

@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}

</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hall in Tirol</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
