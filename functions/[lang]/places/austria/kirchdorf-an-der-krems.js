import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/kirchdorf-an-der-krems'
// Included in the shared seven-locale destination page contract.
const DESTINATION_ID = 'at-kirchdorf-an-der-krems'
const CENTER = { lat: '47.905901', lon: '14.123402', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Stadtpfarrkirche_Kirchdorf_an_der_Krems.jpg/960px-Stadtpfarrkirche_Kirchdorf_an_der_Krems.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Stadtpfarrkirche_Kirchdorf_an_der_Krems.jpg",
  "author": "Christoph Waghubinger (Lewenstein)",
  "license": "CC BY-SA 3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "width": 960,
  "height": 1678
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "Kirchdorf an der Krems – historické město v srdci Kremstalu | Europe Explorer",
    "description": "Objevte Kirchdorf an der Krems: kostel sv. Řehoře, historické náměstí a více než tisíciletý příběh města pod Alpami.",
    "kicker": "Město s tisíciletou historií na úpatí Alp",
    "lead": "Kirchdorf an der Krems vyrostlo kolem kostela sv. Řehoře v horním Kremstalu. Dnes spojuje historické náměstí, zámek Neupernstein a roli živého správního centra pod alpskými vrcholy.",
    "support": "Prozkoumejte historické centrum Kirchdorfu a okolní krajinu Kremstalu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Kirchdorf na mapě",
    "storyTitle": "Od staré farnosti k městu pod Alpami",
    "factLabel": "Věděli jste?",
    "fact": "Kirchdorf získal městská práva až v roce 1975, přestože jeho příběh sahá nejméně do roku 903.",
    "imageAlt": "Městský farní kostel svatého Řehoře v Kirchdorfu an der Krems",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Kirchdorf an der Krems leží v horním údolí řeky Krems, kde se podhůří Alp otevírá směrem k Pyhrnskému průsmyku. Nejstarší písemná zmínka z roku 903 se vztahuje k širší kotlině Kirchdorf–Micheldorf a k někdejšímu centru na Georgenbergu. Roku 1119 byl v údolí vysvěcen kostel svatého Řehoře, kolem něhož postupně vzniklo sídelní a tržní jádro. Biskup z Bamberku udělil Kirchdorfu roku 1437 pečeť a znak a povýšil jej na takzvaný kvazitrh. Svobodným trhem se místo stalo roku 1795, okresním správním centrem v roce 1868 a městem teprve roku 1975. Dnešní centrum připomíná tuto dlouhou cestu: kostel sv. Řehoře, hlavní náměstí i zámek Neupernstein vyprávějí příběh místa, které spojuje dědictví Kremstalu s alpským zázemím."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "Kirchdorf an der Krems – historische Stadt im oberen Kremstal | Europe Explorer",
    "description": "Entdecken Sie Kirchdorf an der Krems mit der Stadtpfarrkirche St. Gregor, dem Hauptplatz und seiner über tausendjährigen Geschichte.",
    "kicker": "Eine Stadt mit langer Geschichte am Alpenrand",
    "lead": "Kirchdorf an der Krems entstand rund um die Kirche St. Gregor im oberen Kremstal. Heute prägen der historische Hauptplatz und Schloss Neupernstein das Bezirkszentrum vor der Alpenkulisse.",
    "support": "Entdecken Sie Kirchdorfs historisches Zentrum und die Landschaft des Kremstals auf der Europe-Explorer-Karte.",
    "cta": "Kirchdorf auf der Karte entdecken",
    "storyTitle": "Von der alten Pfarre zur Stadt am Alpenrand",
    "factLabel": "Schon gewusst?",
    "fact": "Kirchdorf erhielt das Stadtrecht erst 1975 – seine dokumentierte Geschichte reicht bis 903 zurück.",
    "imageAlt": "Stadtpfarrkirche St. Gregor im Zentrum von Kirchdorf an der Krems",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Kirchdorf an der Krems liegt im oberen Kremstal, wo sich das Alpenvorland zum Pyhrnpass öffnet. Die erste urkundliche Erwähnung von 903 bezieht sich auf das Becken von Kirchdorf und Micheldorf sowie auf das frühere Zentrum am Georgenberg. 1119 wurde im Tal die Kirche St. Gregor geweiht; um sie entstand allmählich ein Siedlungs- und Marktzentrum. 1437 verlieh der Bamberger Bischof Kirchdorf Siegelrecht und Siegelstempel und erhob den Ort zum Quasimarkt. Zum freien Markt wurde Kirchdorf 1795, zum Verwaltungszentrum des Bezirks 1868 und erst 1975 zur Stadt. Heute erzählen die Stadtpfarrkirche St. Gregor, der Hauptplatz und Schloss Neupernstein von dieser langen Entwicklung. Kirchdorf verbindet die Geschichte des Kremstals mit der Landschaft am Alpenrand."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "Kirchdorf an der Krems – a historic town in the Krems Valley | Europe Explorer",
    "description": "Discover Kirchdorf an der Krems, its St Gregory parish church, historic square and more than a thousand years of history.",
    "kicker": "A historic town on the edge of the Alps",
    "lead": "Kirchdorf an der Krems grew around the church of St Gregory in the upper Krems Valley. Its historic square and Schloss Neupernstein give character to this district centre beneath the Alps.",
    "support": "Explore Kirchdorf’s historic centre and the surrounding Krems Valley on the Europe Explorer map.",
    "cta": "Explore Kirchdorf on the map",
    "storyTitle": "From an ancient parish to an Alpine town",
    "factLabel": "Did you know?",
    "fact": "Kirchdorf became a town only in 1975, although its documented history reaches back to 903.",
    "imageAlt": "Parish church of St Gregory in the historic centre of Kirchdorf an der Krems",
    "back": "Back to the Upper Austria guide",
    "story": "Kirchdorf an der Krems lies in the upper Krems Valley, where the Alpine foothills open towards the Pyhrn Pass. The earliest written reference, from 903, concerns the Kirchdorf–Micheldorf basin and the former centre on Georgenberg. In 1119 a church dedicated to St Gregory was consecrated in the valley; a settlement and market gradually grew around it. In 1437 the Bishop of Bamberg granted Kirchdorf the right to use a seal and its own seal matrix, raising it to quasi-market status. It became a free market in 1795, the district’s administrative centre in 1868, and a town in 1975. Today the parish church of St Gregory, the Hauptplatz and Schloss Neupernstein trace this history. Kirchdorf brings together the heritage of the Krems Valley and the Alpine foothills."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Kirchdorf an der Krems – ciudad histórica del valle del Krems | Europe Explorer",
    "description": "Descubre Kirchdorf an der Krems, su iglesia de San Gregorio, la plaza histórica y más de mil años de historia.",
    "kicker": "Una ciudad histórica al pie de los Alpes",
    "lead": "Kirchdorf an der Krems creció alrededor de la iglesia de San Gregorio, en el alto valle del Krems. Su plaza histórica y el castillo de Neupernstein dan carácter a este centro comarcal alpino.",
    "support": "Explora el centro histórico de Kirchdorf y el paisaje del valle del Krems en el mapa de Europe Explorer.",
    "cta": "Explorar Kirchdorf en el mapa",
    "storyTitle": "De antigua parroquia a ciudad alpina",
    "factLabel": "¿Sabías que…?",
    "fact": "Kirchdorf obtuvo el título de ciudad en 1975, aunque su historia documentada se remonta a 903.",
    "imageAlt": "Iglesia parroquial de San Gregorio en el centro histórico de Kirchdorf an der Krems",
    "back": "Volver a la guía de Alta Austria",
    "story": "Kirchdorf an der Krems se encuentra en el valle del Krems, donde las estribaciones alpinas se abren hacia el paso de Pyhrn. La primera referencia escrita, de 903, alude a la cuenca de Kirchdorf y Micheldorf y al centro de Georgenberg. En 1119 se consagró en el valle una iglesia dedicada a san Gregorio; a su alrededor creció un núcleo de población y mercado. En 1437, el obispo de Bamberg concedió a Kirchdorf el derecho a usar sello y matriz propia, elevándolo a la categoría de cuasimercado. Se convirtió en mercado libre en 1795, en centro administrativo del distrito en 1868 y obtuvo el título de ciudad en 1975. Hoy, la iglesia parroquial de San Gregorio, la Hauptplatz y el castillo de Neupernstein evocan esa evolución. Kirchdorf une la historia del valle del Krems con el paisaje alpino."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "Kirchdorf an der Krems – ville historique de la vallée de la Krems | Europe Explorer",
    "description": "Découvrez Kirchdorf an der Krems, son église Saint-Grégoire, sa place historique et plus de mille ans d’histoire.",
    "kicker": "Une ville historique au pied des Alpes",
    "lead": "Kirchdorf an der Krems s’est développé autour de l’église Saint-Grégoire, dans la haute vallée de la Krems. Sa place historique et le château de Neupernstein donnent son caractère à ce centre de district alpin.",
    "support": "Explorez le centre historique de Kirchdorf et les paysages de la vallée de la Krems sur la carte Europe Explorer.",
    "cta": "Explorer Kirchdorf sur la carte",
    "storyTitle": "D’une ancienne paroisse à une ville alpine",
    "factLabel": "Le saviez-vous ?",
    "fact": "Kirchdorf n’a obtenu le statut de ville qu’en 1975, alors que son histoire écrite remonte à 903.",
    "imageAlt": "Église paroissiale Saint-Grégoire dans le centre historique de Kirchdorf an der Krems",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Kirchdorf an der Krems se trouve dans la haute vallée de la Krems, là où les Préalpes s’ouvrent vers le col du Pyhrn. La première mention écrite, en 903, concerne le bassin de Kirchdorf et Micheldorf ainsi que l’ancien centre du Georgenberg. En 1119, une église dédiée à saint Grégoire est consacrée dans la vallée ; un noyau d’habitat et de marché se développe autour d’elle. En 1437, l’évêque de Bamberg accorde à Kirchdorf le droit d’utiliser un sceau et sa matrice, élevant le lieu au rang de quasi-marché. Kirchdorf devient marché libre en 1795, centre administratif du district en 1868, puis ville en 1975. Aujourd’hui, l’église Saint-Grégoire, la Hauptplatz et le château de Neupernstein racontent cette évolution. La ville relie l’histoire de la vallée aux paysages alpins."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "Kirchdorf an der Krems – città storica nell’alta valle della Krems | Europe Explorer",
    "description": "Scopri Kirchdorf an der Krems, la chiesa di San Gregorio, la piazza storica e oltre mille anni di storia.",
    "kicker": "Una città storica ai piedi delle Alpi",
    "lead": "Kirchdorf an der Krems si sviluppò attorno alla chiesa di San Gregorio nell’alta valle della Krems. La piazza storica e il castello di Neupernstein caratterizzano questo centro distrettuale ai margini delle Alpi.",
    "support": "Esplora il centro storico di Kirchdorf e il paesaggio della valle della Krems sulla mappa di Europe Explorer.",
    "cta": "Esplora Kirchdorf sulla mappa",
    "storyTitle": "Da antica parrocchia a città alpina",
    "factLabel": "Lo sapevi?",
    "fact": "Kirchdorf ottenne il titolo di città soltanto nel 1975, ma la sua storia documentata risale al 903.",
    "imageAlt": "Chiesa parrocchiale di San Gregorio nel centro storico di Kirchdorf an der Krems",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Kirchdorf an der Krems sorge nell’alta valle della Krems, dove le Prealpi si aprono verso il passo del Pyhrn. La prima menzione scritta, del 903, riguarda il bacino di Kirchdorf e Micheldorf e l’antico centro signorile sul Georgenberg. Nel 1119 fu consacrata nella valle una chiesa dedicata a san Gregorio; attorno ad essa crebbe un insediamento con funzioni di mercato. Nel 1437 il vescovo di Bamberga concesse a Kirchdorf il diritto di usare un sigillo e il relativo punzone, elevandola al rango di quasi-mercato. Divenne mercato libero nel 1795, centro amministrativo del distretto nel 1868 e città nel 1975. Oggi la chiesa di San Gregorio, la Hauptplatz e il castello di Neupernstein raccontano questa evoluzione. Kirchdorf unisce la storia della valle al paesaggio alpino."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "Kirchdorf an der Krems – historische stad in het Kremstal | Europe Explorer",
    "description": "Ontdek Kirchdorf an der Krems, de Sint-Gregoriuskerk, het historische plein en meer dan duizend jaar geschiedenis.",
    "kicker": "Een historische stad aan de voet van de Alpen",
    "lead": "Kirchdorf an der Krems groeide rond de Sint-Gregoriuskerk in het bovenste Kremstal. Het historische plein en Schloss Neupernstein geven karakter aan dit districtcentrum aan de Alpenrand.",
    "support": "Ontdek het historische centrum van Kirchdorf en het landschap van het Kremstal op de kaart van Europe Explorer.",
    "cta": "Ontdek Kirchdorf op de kaart",
    "storyTitle": "Van oude parochie tot Alpenstad",
    "factLabel": "Wist je dat?",
    "fact": "Kirchdorf kreeg pas in 1975 stadsrechten, hoewel de geschreven geschiedenis teruggaat tot 903.",
    "imageAlt": "Parochiekerk van Sint-Gregorius in het historische centrum van Kirchdorf an der Krems",
    "back": "Terug naar de gids voor Opper-Oostenrijk",
    "story": "Kirchdorf an der Krems ligt in het bovenste dal van de Krems, waar het Alpenvoorland zich opent richting de Pyhrnpas. De eerste schriftelijke vermelding uit 903 betreft het bekken van Kirchdorf en Micheldorf en het vroegere centrum op de Georgenberg. In 1119 werd in het dal een kerk gewijd aan Sint-Gregorius; daaromheen groeide een nederzetting met een marktfunctie. In 1437 verleende de bisschop van Bamberg Kirchdorf het recht op een eigen zegel en zegelstempel en verhief de plaats tot quasi-markt. In 1795 werd het een vrije markt, in 1868 het bestuurlijke centrum van het district en pas in 1975 kreeg het stadsrechten. De Sint-Gregoriuskerk, de Hauptplatz en Schloss Neupernstein vertellen dit verhaal. Kirchdorf verbindt de geschiedenis van het Kremstal met het landschap aan de Alpenrand."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Kirchdorf an der Krems</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Kirchdorf an der Krems',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.23426, longitude: 13.83127 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Kirchdorf an der Krems', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap;margin-bottom:26px}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Kirchdorf an der Krems</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="1678" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
