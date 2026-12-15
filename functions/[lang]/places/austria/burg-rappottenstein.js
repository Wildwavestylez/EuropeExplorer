// Standalone landmark page; intentionally no parent town landing page.
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/burg-rappottenstein'
const DESTINATION_ID = 'at-burg-rappottenstein'
const CENTER = { lat: '48.512000', lon: '15.087890', zoom: '17' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Rappottenstein_-_Burg_%281%29.JPG/3840px-Rappottenstein_-_Burg_%281%29.JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:Rappottenstein_-_Burg_%281%29.JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 3914,
  height: 2521
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char])
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "name": "Hrad Rappottenstein",
    "title": "Hrad Rappottenstein – románská pevnost Waldviertelu | Europe Explorer",
    "description": "Objevte hrad Rappottenstein v Dolním Rakousku: středověkou pevnost Kuenringů s pěti nádvořími, osmi branami a vzácnými freskami.",
    "kicker": "Pevnost, kterou nedobyla ani staletí obléhání",
    "lead": "Nad údolím Malého Kampu stojí hrad, který propojuje románské základy, gotické opevnění a renesanční interiéry. Rappottenstein patří k nejvýraznějším historickým dominantám Waldviertelu.",
    "support": "Mapa Europe Exploreru ukazuje hrad na jeho skalním ostrohu i okolní krajinu Waldviertelu.",
    "cta": "Prozkoumat hrad na mapě",
    "storyTitle": "Osm bran k hradu, který nikdy nebyl dobyt",
    "factLabel": "Věděli jste?",
    "fact": "Obléhání roku 1597 i švédský útok roku 1645 skončily neúspěchem.",
    "imageAlt": "Jižní pohled na hrad Rappottenstein na skalním výběžku nad okolní krajinou.",
    "back": "Zpět do Dolního Rakouska",
    "story": "Na skalním výběžku nad údolím Malého Kampu se zvedá Burg Rappottenstein, pevnost, jejíž počátky sahají do 12. století. S její výstavbou jsou spojováni Kuenringové a Rapoto z Kuenringu, doložený v listinách z let 1157 a 1196. Hrad střežil starou cestu mezi Podunajím a českými zeměmi a stal se jedním z opěrných bodů panství Kuenringů. Jeho podoba vypráví o několika stavebních epochách: románské jádro doplnily gotické a renesanční části. Obranný systém tvoří pět nádvoří a osm bran, které postupně vedou k vlastnímu hradu. Ani obléhání během selského povstání roku 1597 a švédského tažení roku 1645 pevnost nedobylo. Od roku 1664 je spojena s rodem Abenspergů a Traunů. Prohlídka s průvodcem odhaluje arkádové nádvoří, historické interiéry, kapli i vzácné světské fresky 16. století."
  },
  "de": {
    "locale": "de_AT",
    "name": "Burg Rappottenstein",
    "title": "Burg Rappottenstein – mittelalterliche Festung im Waldviertel | Europe Explorer",
    "description": "Entdecken Sie Burg Rappottenstein in Niederösterreich: eine Kuenringer-Festung mit fünf Vorhöfen, acht Toren und seltenen Fresken.",
    "kicker": "Eine Festung, die keiner Belagerung nachgab",
    "lead": "Hoch über dem Tal des Kleinen Kamp verbindet Burg Rappottenstein romanische Ursprünge, gotische Wehrarchitektur und Renaissance-Interieurs. Sie zählt zu den markantesten historischen Wahrzeichen des Waldviertels.",
    "support": "Auf der Europe-Explorer-Karte sehen Sie die Burg auf ihrem Granitfelsen und die umliegende Landschaft des Waldviertels.",
    "cta": "Burg auf der Karte entdecken",
    "storyTitle": "Acht Tore zu einer niemals eroberten Burg",
    "factLabel": "Schon gewusst?",
    "fact": "Die Belagerungen von 1597 und 1645 scheiterten beide.",
    "imageAlt": "Südansicht der Burg Rappottenstein auf einem Granitfelsen über der Landschaft.",
    "back": "Zurück nach Niederösterreich",
    "story": "Auf einem steilen Granitfelsen über dem Tal des Kleinen Kamp erhebt sich Burg Rappottenstein, deren Anfänge in das 12. Jahrhundert zurückreichen. Rapoto von Kuenring wird 1157 und 1196 urkundlich genannt. Die Burg bewachte einen alten Weg zwischen dem Donautal und Böhmen. Ihre Architektur vereint mehrere Epochen: Ein romanischer Kern wurde gotisch und später im Stil der Renaissance erweitert. Das Verteidigungssystem umfasst fünf Vorhöfe und acht Tore. Weder die Belagerung während des Bauernaufstands von 1597 noch der schwedische Angriff von 1645 führte zur Einnahme. Seit 1664 ist die Anlage mit der Familie Abensperg und Traun verbunden. Führungen zeigen den Arkadenhof, historische Räume, die Burgkapelle und seltene profane Fresken aus dem 16. Jahrhundert."
  },
  "en": {
    "locale": "en_AT",
    "name": "Rappottenstein Castle",
    "title": "Rappottenstein Castle – a medieval stronghold in the Waldviertel | Europe Explorer",
    "description": "Discover Rappottenstein Castle in Lower Austria, a Kuenringer fortress with five courtyards, eight gates and rare historic frescoes.",
    "kicker": "A fortress that resisted every siege",
    "lead": "High above the Little Kamp valley, Rappottenstein Castle brings together Romanesque foundations, Gothic defences and Renaissance interiors. It is one of the Waldviertel’s most striking historic landmarks.",
    "support": "The Europe Explorer map locates the castle on its granite outcrop and shows the surrounding Waldviertel landscape.",
    "cta": "Explore the castle on the map",
    "storyTitle": "Eight gates to a castle never conquered",
    "factLabel": "Did you know?",
    "fact": "The sieges of 1597 and 1645 both failed to capture the fortress.",
    "imageAlt": "South view of Rappottenstein Castle standing on a granite outcrop above the landscape.",
    "back": "Back to Lower Austria",
    "story": "Rappottenstein Castle rises on a granite outcrop above the valley of the Little Kamp, with origins in the 12th century. Its foundation is associated with the Kuenringer family and Rapoto of Kuenring, named in documents from 1157 and 1196. The fortress guarded an old route between the Danube valley and Bohemia. Its architecture preserves several periods: a Romanesque core was enlarged with Gothic buildings and Renaissance features. The defences include five outer courtyards and eight gates. The stronghold withstood the peasant uprising’s siege in 1597 and a Swedish assault in 1645. It has been associated with the Abensperg and Traun family since 1664. Guided visits reveal the arcaded courtyard, historic rooms, the chapel and rare sixteenth-century secular frescoes."
  },
  "es": {
    "locale": "es_AT",
    "name": "Castillo de Rappottenstein",
    "title": "Castillo de Rappottenstein – fortaleza medieval del Waldviertel | Europe Explorer",
    "description": "Descubre el castillo de Rappottenstein, en Baja Austria: una fortaleza de los Kuenring con cinco patios, ocho puertas y frescos históricos.",
    "kicker": "Una fortaleza que resistió todos los asedios",
    "lead": "Sobre el valle del pequeño Kamp, el castillo de Rappottenstein reúne orígenes románicos, defensas góticas e interiores renacentistas. Es uno de los monumentos históricos más reconocibles del Waldviertel.",
    "support": "El mapa de Europe Explorer sitúa el castillo sobre su peñasco de granito y muestra el paisaje del Waldviertel.",
    "cta": "Explorar el castillo en el mapa",
    "storyTitle": "Ocho puertas hacia un castillo nunca conquistado",
    "factLabel": "¿Sabías que…?",
    "fact": "Los asedios de 1597 y 1645 no lograron tomar la fortaleza.",
    "imageAlt": "Vista sur del castillo de Rappottenstein sobre un promontorio de granito.",
    "back": "Volver a Baja Austria",
    "story": "El castillo de Rappottenstein se alza sobre un promontorio de granito, por encima del valle del pequeño Kamp, y sus orígenes se remontan al siglo XII. Su fundación se relaciona con la familia Kuenring y con Rapoto de Kuenring, mencionado en documentos de 1157 y 1196. La fortaleza vigilaba una antigua ruta entre el valle del Danubio y Bohemia. Su arquitectura conserva varias épocas: un núcleo románico fue ampliado con construcciones góticas y elementos renacentistas. El sistema defensivo cuenta con cinco patios y ocho puertas. Resistió el asedio de la revuelta campesina de 1597 y el ataque sueco de 1645. Desde 1664 está vinculada a la familia Abensperg y Traun. Las visitas guiadas permiten descubrir el patio porticado, las estancias históricas, la capilla y pinturas profanas del siglo XVI."
  },
  "fr": {
    "locale": "fr_AT",
    "name": "Château de Rappottenstein",
    "title": "Château de Rappottenstein – forteresse médiévale du Waldviertel | Europe Explorer",
    "description": "Découvrez le château de Rappottenstein en Basse-Autriche, une forteresse des Kuenring avec cinq cours, huit portes et des fresques rares.",
    "kicker": "Une forteresse qui résista à tous les sièges",
    "lead": "Au-dessus de la vallée du Petit Kamp, le château de Rappottenstein réunit des origines romanes, des défenses gothiques et des intérieurs Renaissance. C’est l’un des monuments historiques les plus marquants du Waldviertel.",
    "support": "La carte Europe Explorer situe le château sur son éperon de granit et présente le paysage environnant du Waldviertel.",
    "cta": "Explorer le château sur la carte",
    "storyTitle": "Huit portes vers un château jamais conquis",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les sièges de 1597 et de 1645 n’ont pas réussi à prendre la forteresse.",
    "imageAlt": "Vue sud du château de Rappottenstein dressé sur un éperon de granit.",
    "back": "Retour en Basse-Autriche",
    "story": "Le château de Rappottenstein domine la vallée du Petit Kamp depuis un éperon de granit ; ses origines remontent au XIIe siècle. Sa fondation est associée à la famille des Kuenring et à Rapoto de Kuenring, cité dans des documents de 1157 et 1196. La forteresse surveillait une ancienne voie entre la vallée du Danube et la Bohême. Son architecture conserve plusieurs périodes : un noyau roman fut agrandi par des constructions gothiques puis Renaissance. Le système défensif comprend cinq avant-cours et huit portes. La place forte résista au siège paysan de 1597 comme à l’assaut suédois de 1645. Elle est liée à la famille Abensperg et Traun depuis 1664. Les visites guidées dévoilent la cour à arcades, les salles historiques, la chapelle et de rares peintures profanes du XVIe siècle."
  },
  "it": {
    "locale": "it_AT",
    "name": "Castello di Rappottenstein",
    "title": "Castello di Rappottenstein – fortezza medievale nel Waldviertel | Europe Explorer",
    "description": "Scopri il castello di Rappottenstein, in Bassa Austria: una fortezza dei Kuenring con cinque cortili, otto porte e rari affreschi storici.",
    "kicker": "Una fortezza che resistette a ogni assedio",
    "lead": "Sopra la valle del Piccolo Kamp, il castello di Rappottenstein unisce origini romaniche, difese gotiche e ambienti rinascimentali. È uno dei monumenti storici più riconoscibili del Waldviertel.",
    "support": "La mappa Europe Explorer mostra il castello sul suo sperone di granito e il paesaggio circostante del Waldviertel.",
    "cta": "Esplora il castello sulla mappa",
    "storyTitle": "Otto porte per un castello mai conquistato",
    "factLabel": "Lo sapevi?",
    "fact": "Gli assedi del 1597 e del 1645 non riuscirono a conquistare la fortezza.",
    "imageAlt": "Veduta meridionale del castello di Rappottenstein su uno sperone di granito.",
    "back": "Torna in Bassa Austria",
    "story": "Il castello di Rappottenstein sorge su uno sperone di granito sopra la valle del Piccolo Kamp e risale al XII secolo. La sua fondazione è legata alla famiglia Kuenring e a Rapoto von Kuenring, citato in documenti del 1157 e del 1196. La fortezza sorvegliava un’antica via tra la valle del Danubio e la Boemia. L’architettura conserva diverse fasi: il nucleo romanico fu ampliato con edifici gotici e, in seguito, con elementi rinascimentali. Il sistema difensivo comprende cinque cortili e otto porte. La rocca resistette all’assedio contadino del 1597 e all’attacco svedese del 1645. Dal 1664 è legata alla famiglia Abensperg e Traun. Le visite guidate mostrano il cortile porticato, gli ambienti storici, la cappella e rari affreschi profani del XVI secolo."
  },
  "nl": {
    "locale": "nl_AT",
    "name": "Kasteel Rappottenstein",
    "title": "Kasteel Rappottenstein – middeleeuwse burcht in het Waldviertel | Europe Explorer",
    "description": "Ontdek kasteel Rappottenstein in Neder-Oostenrijk: een Kuenringse vesting met vijf voorhoven, acht poorten en bijzondere fresco’s.",
    "kicker": "Een vesting die elke belegering doorstond",
    "lead": "Hoog boven het dal van de Kleine Kamp verenigt kasteel Rappottenstein romaanse oorsprong, gotische verdedigingswerken en renaissance-interieurs. Het is een van de opvallendste historische monumenten van het Waldviertel.",
    "support": "De kaart van Europe Explorer toont het kasteel op zijn granieten rots en het omliggende landschap van het Waldviertel.",
    "cta": "Ontdek het kasteel op de kaart",
    "storyTitle": "Acht poorten naar een nooit veroverde burcht",
    "factLabel": "Wist je dat?",
    "fact": "De belegeringen van 1597 en 1645 slaagden er niet in de vesting in te nemen.",
    "imageAlt": "Zuidaanzicht van kasteel Rappottenstein op een granieten rots boven het landschap.",
    "back": "Terug naar Neder-Oostenrijk",
    "story": "Kasteel Rappottenstein staat op een granieten rots boven het dal van de Kleine Kamp en vindt zijn oorsprong in de twaalfde eeuw. De stichting wordt verbonden met de familie Kuenring en Rapoto von Kuenring, genoemd in oorkonden uit 1157 en 1196. Het kasteel bewaakte een oude route tussen het Donaugebied en Bohemen. De bouwgeschiedenis toont verschillende perioden: een romaans kerngebouw werd uitgebreid met gotische delen en renaissance-elementen. Het verdedigingssysteem telt vijf voorhoven en acht poorten. De vesting doorstond het beleg tijdens de boerenopstand van 1597 en de Zweedse aanval van 1645. Sinds 1664 is het kasteel verbonden met de familie Abensperg en Traun. Rondleidingen tonen de arcadenhof, historische vertrekken, de kapel en zeldzame profane fresco’s uit de zestiende eeuw."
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
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      name: 'Burg Rappottenstein',
      alternateName: ['Rappottenstein Castle', 'Burg Rappottenstein'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.512000, longitude: 15.087890 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Lower Austria' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
        { '@type': 'ListItem', position: 2, name: t.name, item: canonical }
      ]
    }
  ]
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}
<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}
.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb a:hover,.crumb a:focus-visible{color:#fff;border-color:#fff}.crumb a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.crumb [aria-current=page]{color:#aab7c0}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;margin-top:25px}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta span{font-size:19px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="3914" height="2521" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}/places/austria/lower-austria">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
