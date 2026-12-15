import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/bad-schoenau'
const DESTINATION_ID = 'at-bad-schoenau'
// Map focus and hero image both identify the historic fortified church and parish ensemble.
const CENTER = { lat: '47.494630', lon: '16.234320', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
// City guide: the fortified church is the defining local heritage site; this remains a town-level page.
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg/1280px-Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Bad_Sch%C3%B6nau_Pfarrkirche_und_Pfarrheim.jpg',
  author: 'Steindy',
  license: 'CC BY-SA 2.0 DE',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/de/deed.en'
}
const REGION_PATH = '/places/austria/lower-austria'
const COUNTRY_PATH = '/places/austria'

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Dolní Rakousko",
    "title": "Bad Schönau – opevněný kostel a lázeňská tradice v Bucklige Welt | Europe Explorer",
    "description": "Poznejte Bad Schönau v Dolním Rakousku: románský opevněný kostel, fresky ze 14. století a léčivý pramen, který dal obci lázeňskou pověst.",
    "kicker": "Středověká pevnost a léčivý pramen v krajině tisíce kopců",
    "lead": "V kopcovité krajině Bucklige Welt se nad lázeňskou obcí zvedá románský opevněný kostel, zatímco příběh zdejších pramenů proměnil někdejší Schönau im Gebirge v Bad Schönau.",
    "support": "Prozkoumejte opevněný kostel, historické centrum i okolní krajinu Bucklige Welt na mapě Europe Exploreru.",
    "cta": "Prozkoumat Bad Schönau na mapě",
    "storyTitle": "Od opevněného kostela k lázeňskému místu",
    "factLabel": "Věděli jste?",
    "fact": "Léčivý pramen byl objeven při vrtání v roce 1913 v hloubce 286 metrů.",
    "imageAlt": "Románský opevněný kostel svatých Petra a Pavla a historický farní dvůr v Bad Schönau.",
    "story": "Bad Schönau leží v kopcovité krajině Bucklige Welt, kde se středověké opevnění potkává s lázeňskou tradicí. Obec je doložena roku 1264, její nejvýraznější stavba je však starší: kostel svatých Petra a Pavla vznikl kolem roku 1120 jako opevněné útočiště. Trojitý val, obranné patro, střílny i studna v lodi připomínají, jak chránil obyvatele před vpády. Dochované fresky pocházejí z roku 1320 a znovu byly odkryty roku 1987. Druhá kapitola začala při hledání uhlí roku 1913, kdy vrt v hloubce 286 metrů narazil na pramen. Jeho minerální voda a volný oxid uhličitý daly vzniknout léčebné tradici. Pramen byl uznán léčivým roku 1953 a o rok později získala Schönau im Gebirge jméno Bad Schönau. Oficiálním lázeňským místem se obec stala roku 1973."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Niederösterreich",
    "title": "Bad Schönau – Wehrkirche und Kurtradition in der Buckligen Welt | Europe Explorer",
    "description": "Entdecken Sie Bad Schönau: die romanische Wehrkirche, Fresken aus dem 14. Jahrhundert und die Quelle, die den Ort zum Kurort machte.",
    "kicker": "Mittelalterliche Wehrkirche und Heilquelle im Land der tausend Hügel",
    "lead": "In der Hügellandschaft der Buckligen Welt erhebt sich über dem Kurort eine romanische Wehrkirche. Die Geschichte seiner Quelle machte aus Schönau im Gebirge das heutige Bad Schönau.",
    "support": "Entdecken Sie die Wehrkirche, den historischen Ortskern und die Landschaft der Buckligen Welt auf der Europe-Explorer-Karte.",
    "cta": "Bad Schönau auf der Karte entdecken",
    "storyTitle": "Von der Wehrkirche zum Kurort",
    "factLabel": "Schon gewusst?",
    "fact": "Die Heilquelle wurde 1913 bei einer Bohrung in 286 Metern Tiefe entdeckt.",
    "imageAlt": "Die romanische Wehrkirche St. Peter und Paul und der historische Pfarrhof in Bad Schönau.",
    "story": "Bad Schönau liegt in der Buckligen Welt, wo mittelalterliche Wehrarchitektur und Kurtradition zusammentreffen. Erstmals erwähnt wurde der Ort 1264, doch sein Wahrzeichen ist älter: Die Wehrkirche St. Peter und Paul entstand um 1120 als Schutzraum. Wallanlagen, Wehrgeschoss, Schießscharten und ein Brunnen im Kirchenschiff erinnern daran, dass sie der Bevölkerung Zuflucht bot. Die Fresken stammen aus dem Jahr 1320 und wurden 1987 wieder freigelegt. Ein neues Kapitel begann 1913 bei einer Kohlebohrung: In 286 Metern Tiefe stieß man auf eine Quelle. Ihr Mineralwasser und frei austretendes Kohlendioxid begründeten die Kurtradition. 1953 wurde die Quelle als Heilquelle anerkannt, ein Jahr später erhielt Schönau im Gebirge den Namen Bad Schönau. 1973 folgte die offizielle Anerkennung als Kurort."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Lower Austria",
    "title": "Bad Schönau – a fortified church and spa heritage in the Bucklige Welt | Europe Explorer",
    "description": "Discover Bad Schönau in Lower Austria: a Romanesque fortified church, 14th-century frescoes and the mineral spring behind its spa heritage.",
    "kicker": "A medieval stronghold and healing spring in the land of a thousand hills",
    "lead": "Above the spa village of Bad Schönau, a Romanesque fortified church rises over the rolling Bucklige Welt, while a mineral spring tells the story of its transformation into a health resort.",
    "support": "Explore the fortified church, the historic village centre and the Bucklige Welt landscape on the Europe Explorer map.",
    "cta": "Explore Bad Schönau on the map",
    "storyTitle": "From a fortified church to a spa town",
    "factLabel": "Did you know?",
    "fact": "The medicinal spring was first struck during drilling in 1913, 286 metres below ground.",
    "imageAlt": "The Romanesque fortified Church of Saints Peter and Paul beside the historic parish house in Bad Schönau.",
    "story": "Bad Schönau lies among the hills of the Bucklige Welt, where a medieval fortified church meets a later spa tradition. The village was first recorded in 1264, although its landmark church is older: Saints Peter and Paul was built around 1120 as a refuge. Its defensive walls, upper guard level, narrow openings and a well inside the nave show how it sheltered local people. Surviving frescoes date from 1320 and were uncovered again in 1987. A new chapter began during coal prospecting in 1913, when a borehole reached a spring 286 metres underground. Its mineral water and naturally escaping carbon dioxide later became the basis of the local spa. The spring was recognised as medicinal in 1953; in 1954, Schönau im Gebirge took the name Bad Schönau. Official spa-town status followed in 1973."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Baja Austria",
    "title": "Bad Schönau – iglesia fortificada y tradición termal en Bucklige Welt | Europe Explorer",
    "description": "Descubre Bad Schönau: una iglesia románica fortificada, frescos del siglo XIV y el manantial mineral que dio origen a su tradición termal.",
    "kicker": "Una fortaleza medieval y un manantial curativo entre mil colinas",
    "lead": "Sobre la localidad termal de Bad Schönau se alza una iglesia románica fortificada, en medio de las colinas de Bucklige Welt. Sus aguas minerales explican la transformación del antiguo Schönau im Gebirge.",
    "support": "Explora la iglesia fortificada, el centro histórico y el paisaje de Bucklige Welt en el mapa de Europe Explorer.",
    "cta": "Explorar Bad Schönau en el mapa",
    "storyTitle": "De iglesia fortificada a localidad termal",
    "factLabel": "¿Sabías que…?",
    "fact": "El manantial medicinal se encontró en 1913, durante una perforación a 286 metros de profundidad.",
    "imageAlt": "La iglesia románica fortificada de San Pedro y San Pablo junto al histórico edificio parroquial de Bad Schönau.",
    "story": "Bad Schönau se encuentra en las colinas de Bucklige Welt, donde una iglesia fortificada medieval convive con una tradición termal. La localidad aparece documentada en 1264, aunque su iglesia más emblemática es anterior: San Pedro y San Pablo se levantó hacia 1120 como refugio. Sus murallas, aspilleras y un pozo interior recuerdan su función protectora. Los frescos datan de 1320 y fueron redescubiertos en 1987. Otra historia comenzó en 1913, durante unas perforaciones en busca de carbón, cuando se encontró un manantial a 286 metros. Su agua mineral y el dióxido de carbono natural dieron origen a la actividad termal. La fuente fue reconocida como medicinal en 1953; un año después, Schönau im Gebirge adoptó el nombre de Bad Schönau. En 1973 obtuvo el reconocimiento como localidad balnearia."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Basse-Autriche",
    "title": "Bad Schönau – église fortifiée et tradition thermale dans la Bucklige Welt | Europe Explorer",
    "description": "Découvrez Bad Schönau : une église fortifiée romane, des fresques du XIVe siècle et la source minérale à l’origine de sa tradition thermale.",
    "kicker": "Une église fortifiée médiévale et une source bienfaisante au pays des mille collines",
    "lead": "Au-dessus de la station thermale de Bad Schönau, une église fortifiée romane domine les collines de la Bucklige Welt. Une source minérale raconte la transformation de l’ancien Schönau im Gebirge.",
    "support": "Explorez l’église fortifiée, le centre historique et les paysages de la Bucklige Welt sur la carte Europe Explorer.",
    "cta": "Explorer Bad Schönau sur la carte",
    "storyTitle": "De l’église fortifiée à la station thermale",
    "factLabel": "Le saviez-vous ?",
    "fact": "La source médicinale fut découverte en 1913 lors d’un forage à 286 mètres de profondeur.",
    "imageAlt": "L’église romane fortifiée Saints-Pierre-et-Paul et l’ancien presbytère historique de Bad Schönau.",
    "story": "Bad Schönau se niche dans les collines de la Bucklige Welt, où une église fortifiée médiévale côtoie une tradition thermale plus récente. Le village est mentionné en 1264, mais son église emblématique est plus ancienne : Saints-Pierre-et-Paul fut construite vers 1120 comme refuge. Ses remparts, ses meurtrières et le puits de la nef rappellent son rôle protecteur. Les fresques datent de 1320 et furent redécouvertes en 1987. Une autre histoire commence en 1913, lors de forages de recherche de charbon : une source fut atteinte à 286 mètres. Son eau minérale et le dioxyde de carbone naturellement libéré fondèrent la vocation thermale. Reconnue médicinale en 1953, la source donna son nom à Bad Schönau l’année suivante. La commune fut reconnue comme station thermale en 1973."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Bassa Austria",
    "title": "Bad Schönau – chiesa fortificata e tradizione termale nella Bucklige Welt | Europe Explorer",
    "description": "Scopri Bad Schönau: una chiesa romanica fortificata, affreschi del XIV secolo e la sorgente minerale all’origine della tradizione termale.",
    "kicker": "Una fortezza medievale e una sorgente curativa tra mille colline",
    "lead": "Sopra la località termale di Bad Schönau si erge una chiesa romanica fortificata, tra le colline della Bucklige Welt. La sorgente minerale racconta la trasformazione dell’antica Schönau im Gebirge.",
    "support": "Esplora la chiesa fortificata, il centro storico e il paesaggio della Bucklige Welt sulla mappa Europe Explorer.",
    "cta": "Esplora Bad Schönau sulla mappa",
    "storyTitle": "Dalla chiesa fortificata alla località termale",
    "factLabel": "Lo sapevi?",
    "fact": "La sorgente curativa fu intercettata nel 1913 durante una trivellazione a 286 metri di profondità.",
    "imageAlt": "La chiesa romanica fortificata dei Santi Pietro e Paolo accanto allo storico edificio parrocchiale di Bad Schönau.",
    "story": "Bad Schönau si trova tra le colline della Bucklige Welt, dove una chiesa fortificata medievale incontra una tradizione termale. Il paese è documentato nel 1264, ma la sua chiesa caratteristica è più antica: i Santi Pietro e Paolo furono costruiti intorno al 1120 come rifugio. Le mura difensive, le feritoie e il pozzo nella navata ricordano la protezione offerta agli abitanti. Gli affreschi risalgono al 1320 e furono riscoperti nel 1987. Un’altra storia iniziò nel 1913, durante le trivellazioni per cercare carbone, quando a 286 metri fu trovata una sorgente. L’acqua minerale e l’anidride carbonica naturale diedero origine alla vocazione termale. Riconosciuta curativa nel 1953, la sorgente diede il nome a Bad Schönau l’anno seguente. Nel 1973 arrivò il riconoscimento come località termale."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Neder-Oostenrijk",
    "title": "Bad Schönau – vestingkerk en kuurtraditie in de Bucklige Welt | Europe Explorer",
    "description": "Ontdek Bad Schönau: een romaanse vestingkerk, fresco’s uit de veertiende eeuw en de mineraalbron die de kuurtraditie begon.",
    "kicker": "Een middeleeuwse vesting en geneeskrachtige bron tussen duizend heuvels",
    "lead": "Boven het kuuroord Bad Schönau staat een romaanse vestingkerk tussen de glooiende heuvels van de Bucklige Welt. Een mineraalbron vertelt hoe het vroegere Schönau im Gebirge een kuuroord werd.",
    "support": "Ontdek de vestingkerk, het historische dorpscentrum en het landschap van de Bucklige Welt op de Europe Explorer-kaart.",
    "cta": "Ontdek Bad Schönau op de kaart",
    "storyTitle": "Van vestingkerk tot kuuroord",
    "factLabel": "Wist je dat?",
    "fact": "De geneeskrachtige bron werd in 1913 aangeboord tijdens een boring op 286 meter diepte.",
    "imageAlt": "De romaanse vestingkerk van Sint-Petrus en Sint-Paulus naast het historische parochiegebouw in Bad Schönau.",
    "story": "Bad Schönau ligt in de heuvels van de Bucklige Welt, waar een middeleeuwse vestingkerk samengaat met een jongere kuurtraditie. Het dorp wordt vermeld in 1264, maar de opvallendste kerk is ouder: Sint-Petrus en Sint-Paulus werd rond 1120 als schuilplaats gebouwd. De verdedigingsmuren, schietopeningen en een waterput in het schip herinneren aan haar beschermende functie. De fresco’s dateren uit 1320 en werden in 1987 blootgelegd. Een ander hoofdstuk begon in 1913, toen men bij boringen naar steenkool op 286 meter diepte een bron aanboorde. Het mineraalwater en het natuurlijk vrijkomende kooldioxide vormden de basis voor de kuurtraditie. De bron werd in 1953 geneeskrachtig erkend; een jaar later kreeg Schönau im Gebirge de naam Bad Schönau. In 1973 volgde de officiële erkenning als kuuroord."
  }
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav aria-label="Breadcrumb" class="eyebrow"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><a href="/' + lang + REGION_PATH + '">' + escapeHtml(t.region) + '</a><span aria-hidden="true">›</span><span aria-current="page">Bad Schönau</span></nav>'
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'City', name: 'Bad Schönau', containedInPlace: { '@type': 'AdministrativeArea', name: t.region }, description: t.description, url: canonical },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
      { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
      { '@type': 'ListItem', position: 3, name: 'Bad Schönau', item: canonical }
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
<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}">
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.hero-action{margin-top:25px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px}.photo-wrap{min-width:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}
.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.related-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;margin:22px 0}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}@media(max-width:620px){.related-grid{grid-template-columns:1fr}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head>
<body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero"><div class="crumb">${breadcrumb}</div><div class="hero-grid">
<div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Bad Schönau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><div class="hero-action"><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="1280" height="960" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure>
</div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
${discovery}
</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">${escapeHtml(lang === 'cs' ? 'Zpět na Europe Explorer' : lang === 'de' ? 'Zurück zu Europe Explorer' : lang === 'en' ? 'Back to Europe Explorer' : lang === 'es' ? 'Volver a Europe Explorer' : lang === 'fr' ? 'Retour à Europe Explorer' : lang === 'it' ? 'Torna a Europe Explorer' : 'Terug naar Europe Explorer')} ↗</a></footer>
</div></body></html>`
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
