import regionRegistry from '../../../../data/geography/regions.json' assert { type: 'json' }
import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/schlosspark-laxenburg'
// Global historic-area destination: the Habsburg landscape garden and palace grounds at Laxenburg.
// Seven localized variants are checked against the shared editorial contract.
// Each localized editorial story is kept within the 700–800 character target.
const DESTINATION_ID = 'at-schlosspark-laxenburg'
// Focus on Franzensburg and the central palace pond, the park's main visitor landmark.
const CENTER = { lat: '48.065821', lon: '16.371597', zoom: '15' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Schlosspark_Laxenburg,_Franzensburg_6.jpg?width=1800',
  filePage: 'https://commons.wikimedia.org/wiki/File:Schlosspark_Laxenburg,_Franzensburg_6.jpg',
  author: 'Anna Saini',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const COUNTRY = {
  "cs": "Rakousko",
  "de": "Österreich",
  "en": "Austria",
  "es": "Austria",
  "fr": "Autriche",
  "it": "Austria",
  "nl": "Oostenrijk"
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Schlosspark Laxenburg – císařská krajinářská zahrada a Franzensburg u Vídně | Europe Explorer",
    "description": "Objevte Schlosspark Laxenburg: historickou krajinářskou zahradu Habsburků, ostrovní Franzensburg, zámecký rybník a 250 hektarů parkové krajiny.",
    "kicker": "Císařská zahrada, kde se historie zrcadlí na hladině rybníka",
    "lead": "Rozsáhlý park jižně od Vídně spojuje romantickou krajinu, habsburské paláce a pohádkovou Franzensburg na ostrově. Schlosspark Laxenburg je jedním z nejvýznamnějších historických krajinářských areálů Rakouska.",
    "support": "Na mapě Europe Exploreru prozkoumáte Franzensburg, zámecký rybník, historické pavilony i rozlehlé cesty parku.",
    "cta": "Prozkoumat Schlosspark Laxenburg na mapě",
    "storyTitle": "Od habsburského loveckého sídla k veřejné krajinářské zahradě",
    "factLabel": "Věděli jste?",
    "fact": "Franzensburg vznikla jako muzeum a reprezentativní „rytířský hrad“ – císařská rodina v ní nikdy nebydlela.",
    "imageAlt": "Franzensburg na ostrově zámeckého rybníka obklopená historickým parkem v Laxenburgu",
    "back": "Zpět na Dolní Rakousko",
    "story": "Schlosspark Laxenburg vypráví příběh habsburské rezidence, která se proměnila v rozsáhlou krajinářskou zahradu. Laxenburg je doložen už roku 1217 a Habsburkové jej získali roku 1306. Albrecht III. od konce 14. století rozšiřoval původní vodní hrad a budoval rybníky i zvěřince. Za Josefa II. se barokní zahrada proměňovala podle anglického krajinářského stylu a kolem roku 1783 se park otevřel veřejnosti. Císař František II./I. pokračoval v přestavbě v letech 1798–1835. Na ostrově zámeckého rybníka vznikla Franzensburg, od počátku zamýšlená jako muzeum, nikoli císařské sídlo. V Blauer Hofu strávili roku 1854 líbánky František Josef a Alžběta. Dnes park zabírá přibližně 250 hektarů a propojuje louky, vodní plochy, staré aleje i historické zahradní stavby."
  },
  "de": {
    "locale": "de_AT",
    "title": "Schlosspark Laxenburg – kaiserlicher Landschaftsgarten und Franzensburg bei Wien | Europe Explorer",
    "description": "Entdecken Sie den Schlosspark Laxenburg mit Franzensburg, Schlossteich und 250 Hektar historischer Gartenlandschaft der Habsburger.",
    "kicker": "Kaiserliche Gartenkunst zwischen Wasser, Wiesen und Geschichte",
    "lead": "Südlich von Wien verbinden sich romantische Parklandschaft, habsburgische Schlösser und die märchenhafte Franzensburg auf einer Insel. Der Schlosspark Laxenburg zählt zu Österreichs bedeutendsten historischen Landschaftsgärten.",
    "support": "Entdecken Sie Franzensburg, Schlossteich, historische Gartenbauten und die weitläufigen Wege des Parks auf der Europe-Explorer-Karte.",
    "cta": "Schlosspark Laxenburg auf der Karte entdecken",
    "storyTitle": "Von der habsburgischen Jagdresidenz zum öffentlichen Landschaftsgarten",
    "factLabel": "Schon gewusst?",
    "fact": "Die Franzensburg wurde als Museum und repräsentative Schauburg errichtet – die kaiserliche Familie hat dort nie gewohnt.",
    "imageAlt": "Die Franzensburg auf einer Insel im Schlossteich, umgeben vom historischen Schlosspark Laxenburg",
    "back": "Zurück nach Niederösterreich",
    "story": "Der Schlosspark Laxenburg erzählt von einer Habsburgerresidenz, die zu einer weitläufigen Landschaftsgartenanlage wurde. Laxenburg ist 1217 urkundlich erwähnt; 1306 kam der Besitz an die Habsburger. Albrecht III. ließ ab dem späten 14. Jahrhundert die Wasserburg erweitern und Teiche sowie Tiergärten anlegen. Unter Joseph II. wandelte sich der Barockgarten nach englischem Vorbild und wurde um 1783 öffentlich zugänglich. Kaiser Franz II./I. setzte die Umgestaltung zwischen 1798 und 1835 fort. Auf einer Insel im Schlossteich entstand die Franzensburg, von Anfang an als Museum, nicht als kaiserlicher Wohnsitz. Im Blauen Hof verbrachten Franz Joseph und Elisabeth 1854 ihre Flitterwochen. Heute umfasst der geschützte Park rund 250 Hektar mit Wiesen, Teichen, Alleen und Gartenbauten."
  },
  "en": {
    "locale": "en_AT",
    "title": "Laxenburg Palace Park – imperial landscape garden and Franzensburg near Vienna | Europe Explorer",
    "description": "Discover Laxenburg Palace Park, a Habsburg landscape garden with island castle Franzensburg, a palace pond and 250 hectares of historic parkland.",
    "kicker": "Imperial garden design reflected across a castle lake",
    "lead": "Just south of Vienna, romantic parkland, Habsburg palaces and the storybook Franzensburg meet on an island in the lake. Laxenburg Palace Park is one of Austria’s most significant historic landscape gardens.",
    "support": "Explore Franzensburg, the palace pond, historic garden buildings and the park’s broad paths on the Europe Explorer map.",
    "cta": "Explore Laxenburg Palace Park on the map",
    "storyTitle": "From Habsburg hunting retreat to public landscape garden",
    "factLabel": "Did you know?",
    "fact": "Franzensburg was built as a museum and show castle; the imperial family never used it as a residence.",
    "imageAlt": "Franzensburg Castle on an island in the palace pond, surrounded by the historic park at Laxenburg",
    "back": "Back to Lower Austria",
    "story": "Laxenburg Palace Park tells the story of a Habsburg retreat transformed into an expansive landscape garden. Laxenburg is documented in 1217 and became Habsburg property in 1306. From the late 14th century, Albert III enlarged the original moated castle and created ponds and animal enclosures. Under Joseph II, the Baroque grounds took on an English landscape style and opened to the public around 1783. Emperor Francis II/I continued the transformation between 1798 and 1835. Franzensburg Castle, an island castle on the pond, was designed as a museum, never as a royal home. In 1854, Franz Joseph and Elisabeth (Sisi) spent their honeymoon at nearby Blauer Hof. Today, the protected park covers about 250 hectares of meadows, water, avenues and garden pavilions."
  },
  "es": {
    "locale": "es_AT",
    "title": "Parque palaciego de Laxenburg – jardín imperial y castillo Franzensburg | Europe Explorer",
    "description": "Descubre el parque de Laxenburg, jardín paisajístico de los Habsburgo con el castillo insular Franzensburg y 250 hectáreas de historia.",
    "kicker": "Un jardín imperial reflejado en las aguas del estanque",
    "lead": "Al sur de Viena, un paisaje romántico reúne palacios de los Habsburgo y el castillo de cuento Franzensburg, levantado en una isla. El parque de Laxenburg es uno de los jardines históricos más importantes de Austria.",
    "support": "Explora en el mapa de Europe Explorer Franzensburg, el estanque, los pabellones históricos y los caminos del parque.",
    "cta": "Explorar el parque de Laxenburg en el mapa",
    "storyTitle": "De residencia de caza de los Habsburgo a jardín público",
    "factLabel": "¿Sabías que…?",
    "fact": "Franzensburg se construyó como museo y castillo representativo; la familia imperial nunca vivió allí.",
    "imageAlt": "El castillo Franzensburg en una isla del estanque, rodeado por el parque histórico de Laxenburg",
    "back": "Volver a Baja Austria",
    "story": "El parque palaciego de Laxenburg cuenta la historia de una residencia de los Habsburgo convertida en un amplio jardín paisajístico. Laxenburg aparece documentado en 1217 y pasó a los Habsburgo en 1306. Desde finales del siglo XIV, Alberto III amplió el antiguo castillo rodeado de agua y creó estanques y jardines. Bajo José II, el jardín barroco adoptó el estilo paisajístico inglés y se abrió al público hacia 1783. Francisco II/I continuó la transformación entre 1798 y 1835. La Franzensburg, en una isla del estanque, se concibió como museo, no como residencia imperial. En 1854, Francisco José y Elisabeth (Sisi) pasaron su luna de miel en el cercano Blauer Hof. Hoy, el parque protegido abarca unas 250 hectáreas de praderas, agua, avenidas y pabellones."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Parc du château de Laxenburg – jardin impérial et Franzensburg près de Vienne | Europe Explorer",
    "description": "Découvrez le parc de Laxenburg, jardin paysager des Habsbourg avec le château insulaire de Franzensburg et 250 hectares de paysage historique.",
    "kicker": "Un jardin impérial qui se reflète dans l’étang du château",
    "lead": "Au sud de Vienne, un paysage romantique réunit palais des Habsbourg et Franzensburg, château de conte de fées posé sur une île. Le parc de Laxenburg compte parmi les grands jardins paysagers historiques d’Autriche.",
    "support": "Explorez sur la carte Europe Explorer la Franzensburg, l’étang, les pavillons historiques et les allées du parc.",
    "cta": "Explorer le parc de Laxenburg sur la carte",
    "storyTitle": "D’une résidence de chasse des Habsbourg à un jardin public",
    "factLabel": "Le saviez-vous ?",
    "fact": "La Franzensburg fut construite comme musée et château de représentation ; la famille impériale n’y a jamais résidé.",
    "imageAlt": "La Franzensburg sur une île de l’étang, au cœur du parc historique de Laxenburg",
    "back": "Retour en Basse-Autriche",
    "story": "Le parc du château de Laxenburg raconte l’évolution d’une résidence des Habsbourg en vaste jardin paysager. Laxenburg est mentionné dès 1217 et passe aux Habsbourg en 1306. À partir de la fin du XIVe siècle, Albert III agrandit l’ancien château entouré de douves et crée des étangs. Sous Joseph II, le jardin baroque s’inspire du modèle anglais et ouvre au public vers 1783. François II/I poursuit les travaux entre 1798 et 1835. La Franzensburg, sur une île de l’étang, fut conçue comme musée, non comme résidence impériale. En 1854, François-Joseph et Élisabeth (Sissi) passent leur lune de miel au Blauer Hof voisin. Aujourd’hui, le parc protégé couvre environ 250 hectares de prairies, d’eau, d’allées et de pavillons."
  },
  "it": {
    "locale": "it_AT",
    "title": "Parco del castello di Laxenburg – giardino imperiale e Franzensburg vicino a Vienna | Europe Explorer",
    "description": "Scopri il parco di Laxenburg, giardino paesaggistico asburgico con il castello insulare Franzensburg e 250 ettari di storia.",
    "kicker": "Un giardino imperiale riflesso nelle acque del lago",
    "lead": "A sud di Vienna, un paesaggio romantico riunisce palazzi asburgici e la fiabesca Franzensburg, costruita su un’isola dello stagno. Il parco di Laxenburg è uno dei giardini storici più importanti dell’Austria.",
    "support": "Esplora sulla mappa Europe Explorer la Franzensburg, lo stagno, i padiglioni storici e i viali del parco.",
    "cta": "Esplora il parco di Laxenburg sulla mappa",
    "storyTitle": "Da residenza di caccia asburgica a giardino pubblico",
    "factLabel": "Lo sapevi?",
    "fact": "La Franzensburg fu costruita come museo e castello di rappresentanza; la famiglia imperiale non vi abitò mai.",
    "imageAlt": "La Franzensburg su un’isola dello stagno, circondata dal parco storico di Laxenburg",
    "back": "Torna in Bassa Austria",
    "story": "Il parco del castello di Laxenburg racconta la trasformazione di una residenza asburgica in un vasto giardino paesaggistico. Laxenburg è documentata nel 1217 e nel 1306 passò agli Asburgo. Alberto III ampliò il castello e creò stagni. Giuseppe II lo trasformò secondo il modello inglese e lo aprì al pubblico intorno al 1783. Francesco II/I continuò i lavori dal 1798 al 1835. La Franzensburg, su un’isola dello stagno, nacque come museo e castello scenografico, non come residenza imperiale. Nel 1854 Francesco Giuseppe ed Elisabetta (Sissi) trascorsero la luna di miele al Blauer Hof. Oggi il parco tutelato si estende per circa 250 ettari tra prati, acqua, viali e padiglioni. Il paesaggio unisce spazi aperti, specchi d’acqua e scorci romantici."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Schlosspark Laxenburg – keizerlijke landschapstuin en Franzensburg bij Wenen | Europe Explorer",
    "description": "Ontdek Schlosspark Laxenburg: een Habsburgse landschapstuin met eilandkasteel Franzensburg, kasteelvijver en 250 hectare historisch groen.",
    "kicker": "Keizerlijke tuinkunst weerspiegeld in het kasteelmeer",
    "lead": "Ten zuiden van Wenen komen romantisch parklandschap, Habsburgse paleizen en het sprookjesachtige eilandkasteel Franzensburg samen. Schlosspark Laxenburg is een van de belangrijkste historische landschapstuinen van Oostenrijk.",
    "support": "Verken op de Europe Explorer-kaart Franzensburg, de kasteelvijver, historische tuinpaviljoens en de lanen van het park.",
    "cta": "Ontdek Schlosspark Laxenburg op de kaart",
    "storyTitle": "Van Habsburgs jachtverblijf tot openbaar landschapspark",
    "factLabel": "Wist je dat?",
    "fact": "Franzensburg werd gebouwd als museum en pronkkasteel; de keizerlijke familie heeft er nooit gewoond.",
    "imageAlt": "Franzensburg op een eiland in de kasteelvijver, omringd door het historische park van Laxenburg",
    "back": "Terug naar Neder-Oostenrijk",
    "story": "Schlosspark Laxenburg vertelt hoe een Habsburgse buitenresidentie veranderde in een uitgestrekte landschapstuin. Laxenburg wordt al in 1217 vermeld en kwam in 1306 in Habsburgs bezit. Albrecht III liet het waterkasteel uitbreiden en vijvers aanleggen. Onder Jozef II kreeg de baroktuin het karakter van een Engelse landschapstuin en rond 1783 opengesteld. Frans II/I zette de vernieuwing voort. De Franzensburg staat op een eiland in de kasteelvijver en was vanaf het begin bedoeld als museum en pronkkasteel, niet als keizerlijke woning. In 1854 brachten Frans Jozef en Elisabeth (Sisi) hun huwelijksreis door in het Blauer Hof. Het beschermde park beslaat circa 250 hectare met weiden, water en historische paviljoens. De afwisseling van open gazons en beschutte lanen maakt elke wandeling anders."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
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
  const region = (regionRegistry.regions || []).find(item =>
    item.id === 'at-lower-austria' &&
    item.record_status === 'active' &&
    ['source_implemented', 'published'].includes(item.publication_status) &&
    item.route && item.supported_languages?.includes(lang) &&
    item.destination_ids?.includes(DESTINATION_ID)
  )
  const regionName = region?.localized_names?.[lang] || 'Dolní Rakousko'
  const canonical = SITE + '/' + lang + SLUG
  const regionUrl = region ? SITE + '/' + lang + region.route : SITE + '/' + lang + '/places/austria'
  const alternates = SUPPORTED.map(code =>
    '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">'
  ).join('\n')
  const languageLinks = SUPPORTED.map(code =>
    '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' +
    (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>'
  ).join('')
  const breadcrumbHtml = '<nav class="crumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/austria">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    (region
      ? '<a href="/' + lang + region.route + '">' + escapeHtml(regionName) + '</a>'
      : '<span>' + escapeHtml(regionName) + '</span>') +
    '<span aria-hidden="true">›</span><span aria-current="page">Schlosspark Laxenburg</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Schlosspark Laxenburg',
      alternateName: ['Laxenburg Palace Park', 'Laxenburger Schlosspark', 'Schlosspark Laxenburg'],
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.065821, longitude: 16.371597 },
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Lower Austria, Austria' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/austria' },
        { '@type': 'ListItem', position: 2, name: regionName, item: regionUrl },
        { '@type': 'ListItem', position: 3, name: 'Schlosspark Laxenburg', item: canonical }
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
<main><section class="hero">${breadcrumbHtml}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Schlosspark Laxenburg</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${mapUrl(lang)}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="5184" height="3456" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${await destinationDiscoveryHtml(lang, DESTINATION_ID)}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${region?.route || '/places/austria'}">${escapeHtml(t.back)} ↗</a></footer>
</div></body></html>`
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=1800',
      'x-content-type-options': 'nosniff'
    }
  })
}
