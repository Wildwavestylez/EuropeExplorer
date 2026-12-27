import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hallstatt'
const DESTINATION_ID = 'at-hallstatt'
const CENTER = { lat: '47.5622', lon: '13.6490', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  "src": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Hallstatt_village_and_mountain_reflections_on_Lake_Hallstatt%2C_Austria.jpg/960px-Hallstatt_village_and_mountain_reflections_on_Lake_Hallstatt%2C_Austria.jpg",
  "filePage": "https://commons.wikimedia.org/wiki/File:Hallstatt_village_and_mountain_reflections_on_Lake_Hallstatt,_Austria.jpg",
  "author": "Gopavasanth",
  "license": "CC BY 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
  "width": 960,
  "height": 720
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "locale": "cs_AT",
    "title": "Hallstatt – pravěké solné dědictví a vesnice nad jezerem | Europe Explorer",
    "description": "Objevte Hallstatt v Horním Rakousku: historické náměstí, evangelický kostel, pravěké solné doly a dědictví UNESCO.",
    "kicker": "Místo, které dalo jméno celé pravěké kultuře",
    "lead": "Hallstatt spojuje ikonickou jezerní siluetu s mimořádným archeologickým příběhem. Sůl ukrytá v hoře tu po tisíciletí utvářela život, obchod i podobu historické obce.",
    "support": "Prozkoumejte historické centrum, břeh Hallstätter See i další místa v okolí na mapě Europe Exploreru.",
    "cta": "Prozkoumat Hallstatt na mapě",
    "storyTitle": "Sůl, která dala jméno jedné epoše",
    "factLabel": "Věděli jste?",
    "fact": "Hallstatt-Dachstein / Salzkammergut byl zapsán na seznam světového dědictví UNESCO v roce 1997.",
    "imageAlt": "Historická obec Hallstatt s věží evangelického kostela a odrazem hor v jezeře",
    "back": "Zpět na průvodce Horním Rakouskem",
    "story": "Hallstatt leží mezi svahy Dachsteinu a hladinou Hallstätter See. Jeho jméno se stalo označením celé starší doby železné: nálezy z pohřebiště a sídliště, zejména z období 800–400 př. n. l., daly vzniknout pojmu hallstattská kultura. Bohatství obce po tisíciletí vyrůstalo ze soli ukryté v hoře. Těžba je doložena už v době bronzové, kolem roku 1500 př. n. l.; archeologové zde objevili také mimořádně zachované dřevěné schodiště v pravěkém dole. Historické centrum se vine v úzkém pásu mezi jezerem a skalní stěnou. Barevné domy obklopují náměstí a věž evangelického kostela vytváří známou siluetu nad vodou. Po požáru roku 1750 získala obec pozdně barokní podobu. Hallstatt je součástí kulturní krajiny Hallstatt-Dachstein / Salzkammergut, zapsané na seznam UNESCO v roce 1997."
  },
  "de": {
    "country": "Österreich",
    "region": "Oberösterreich",
    "locale": "de_AT",
    "title": "Hallstatt – prähistorisches Salzerbe am Hallstätter See | Europe Explorer",
    "description": "Entdecken Sie Hallstatt in Oberösterreich: den historischen Marktplatz, die evangelische Kirche, prähistorischen Salzbergbau und das UNESCO-Erbe.",
    "kicker": "Ein Ort, der einer ganzen Epoche den Namen gab",
    "lead": "Hallstatt verbindet eine unverwechselbare Seelage mit einer außergewöhnlichen archäologischen Geschichte. Das Salz im Berg prägte über Jahrtausende das Leben und den Wohlstand des Ortes.",
    "support": "Entdecken Sie den historischen Ortskern, das Ufer des Hallstätter Sees und weitere Orte auf der Europe-Explorer-Karte.",
    "cta": "Hallstatt auf der Karte entdecken",
    "storyTitle": "Das Salz, das einer Epoche ihren Namen gab",
    "factLabel": "Schon gewusst?",
    "fact": "Die Kulturlandschaft Hallstatt-Dachstein / Salzkammergut wurde 1997 in die UNESCO-Welterbeliste aufgenommen.",
    "imageAlt": "Historisches Hallstatt mit dem Turm der evangelischen Kirche und Bergspiegelungen im See",
    "back": "Zurück zum Reiseführer Oberösterreich",
    "story": "Hallstatt liegt zwischen Dachstein und Hallstätter See. Sein Name wurde zur Bezeichnung einer Epoche der älteren Eisenzeit: Funde aus Gräberfeld und Siedlung, besonders aus 800 bis 400 v. Chr., prägten den Begriff Hallstattkultur. Der Wohlstand des Ortes beruhte über Jahrtausende auf Salz im Berg. Bergbau ist um 1500 v. Chr. belegt; Archäologen fanden eine gut erhaltene hölzerne Stiege im prähistorischen Bergwerk. Der Ortskern zieht sich schmal zwischen See und Felswand entlang. Häuser umgeben den Marktplatz, der Turm der evangelischen Kirche prägt die Silhouette am Wasser. Nach einem Brand 1750 erhielt Hallstatt sein spätbarockes Erscheinungsbild. Der Ort gehört zur UNESCO-Welterbestätte Hallstatt-Dachstein / Salzkammergut, die 1997 eingetragen wurde."
  },
  "en": {
    "country": "Austria",
    "region": "Upper Austria",
    "locale": "en_AT",
    "title": "Hallstatt – prehistoric salt heritage on Lake Hallstatt | Europe Explorer",
    "description": "Discover Hallstatt in Upper Austria: its historic market square, lakeside church, prehistoric salt mines and UNESCO World Heritage setting.",
    "kicker": "The village that gave an era its name",
    "lead": "Hallstatt pairs an iconic lakeside setting with an extraordinary archaeological story. Salt hidden in the mountain shaped local life, trade and prosperity for thousands of years.",
    "support": "Explore the historic centre, the shore of Lake Hallstatt and nearby places on the Europe Explorer map.",
    "cta": "Explore Hallstatt on the map",
    "storyTitle": "Salt that gave an age its name",
    "factLabel": "Did you know?",
    "fact": "The Hallstatt-Dachstein / Salzkammergut Cultural Landscape was added to the UNESCO World Heritage List in 1997.",
    "imageAlt": "Historic Hallstatt with the Evangelical Church tower and mountain reflections on the lake",
    "back": "Back to the Upper Austria guide",
    "story": "Hallstatt stands between the Dachstein slopes and Lake Hallstatt. Its name became attached to a phase of early European history: finds from the cemetery, especially those dating from 800 to 400 BC, gave the Hallstatt culture its name. For millennia, local prosperity depended on salt in the mountain. Mining is documented around 1500 BC; archaeologists uncovered a well-preserved prehistoric wooden staircase. The historic centre occupies a narrow strip between lake and rock face. Colourful houses cluster around the market square, while the Evangelical Church’s tower forms the lakeside silhouette. A fire in 1750 led to rebuilding in a late Baroque style. Hallstatt belongs to the Hallstatt-Dachstein / Salzkammergut Cultural Landscape, inscribed on the UNESCO World Heritage List in 1997."
  },
  "es": {
    "country": "Austria",
    "region": "Alta Austria",
    "locale": "es_AT",
    "title": "Hallstatt – legado prehistórico de la sal junto al lago | Europe Explorer",
    "description": "Descubre Hallstatt, en Alta Austria: su plaza histórica, la iglesia evangélica, las antiguas minas de sal y el patrimonio de la UNESCO.",
    "kicker": "El pueblo que dio nombre a una cultura antigua",
    "lead": "Hallstatt une un paisaje lacustre inconfundible con una historia arqueológica excepcional. La sal escondida en la montaña marcó durante milenios la vida y la prosperidad local.",
    "support": "Explora el casco histórico, la orilla del Hallstätter See y otros lugares cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar Hallstatt en el mapa",
    "storyTitle": "La sal que dio nombre a una época",
    "factLabel": "¿Sabías que…?",
    "fact": "El paisaje cultural Hallstatt-Dachstein / Salzkammergut fue inscrito en la lista del Patrimonio Mundial de la UNESCO en 1997.",
    "imageAlt": "Hallstatt histórico con la torre de la iglesia evangélica y el reflejo de las montañas en el lago",
    "back": "Volver a la guía de Alta Austria",
    "story": "Hallstatt se encuentra entre el Dachstein y el lago Hallstätter See. Su nombre quedó ligado a una etapa de la historia europea: los hallazgos del cementerio, fechados entre 800 y 400 a. C., dieron nombre a la cultura de Hallstatt. Durante milenios, la prosperidad local dependió de la sal de la montaña. La minería está documentada hacia 1500 a. C.; los arqueólogos descubrieron una escalera de madera bien conservada. El casco histórico ocupa una franja entre el lago y la pared rocosa. Las casas rodean la plaza del mercado y la torre de la iglesia evangélica dibuja la silueta junto al agua. Tras un incendio en 1750, el pueblo fue reconstruido en estilo barroco tardío. Hallstatt forma parte del paisaje cultural Hallstatt-Dachstein / Salzkammergut, inscrito por la UNESCO en 1997."
  },
  "fr": {
    "country": "Autriche",
    "region": "Haute-Autriche",
    "locale": "fr_AT",
    "title": "Hallstatt – héritage préhistorique du sel au bord du lac | Europe Explorer",
    "description": "Découvrez Hallstatt en Haute-Autriche : sa place historique, son église évangélique, ses mines de sel préhistoriques et son patrimoine UNESCO.",
    "kicker": "Le village qui a donné son nom à une époque",
    "lead": "Hallstatt associe un cadre lacustre emblématique à une histoire archéologique exceptionnelle. Le sel caché dans la montagne a façonné la vie et la prospérité locales pendant des millénaires.",
    "support": "Explorez le centre historique, les rives du Hallstätter See et les environs sur la carte Europe Explorer.",
    "cta": "Explorer Hallstatt sur la carte",
    "storyTitle": "Le sel qui a donné son nom à une époque",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le paysage culturel Hallstatt-Dachstein / Salzkammergut a été inscrit au patrimoine mondial de l’UNESCO en 1997.",
    "imageAlt": "Hallstatt historique, avec le clocher de l’église évangélique et les montagnes reflétées dans le lac",
    "back": "Retour au guide de Haute-Autriche",
    "story": "Hallstatt se niche entre le Dachstein et le lac Hallstätter See. Son nom désigne aussi une période européenne : les découvertes de la nécropole, datées de 800 à 400 av. J.-C., ont fait connaître la culture de Hallstatt. La prospérité locale a longtemps reposé sur le sel de la montagne. L’exploitation minière est attestée vers 1500 av. J.-C. ; les archéologues y ont découvert un escalier en bois bien conservé. Le centre historique occupe une bande entre le lac et la paroi rocheuse. Des maisons entourent la place du marché ; la flèche de l’église évangélique dessine la silhouette au bord de l’eau. Après un incendie en 1750, Hallstatt fut reconstruit dans un style baroque tardif. Le village appartient au paysage culturel Hallstatt-Dachstein / Salzkammergut, inscrit à l’UNESCO en 1997."
  },
  "it": {
    "country": "Austria",
    "region": "Alta Austria",
    "locale": "it_AT",
    "title": "Hallstatt – l’eredità preistorica del sale sul lago | Europe Explorer",
    "description": "Scopri Hallstatt nell’Alta Austria: la piazza storica, la chiesa evangelica, le miniere preistoriche di sale e il patrimonio UNESCO.",
    "kicker": "Il borgo che ha dato il nome a un’epoca",
    "lead": "Hallstatt unisce un panorama lacustre inconfondibile a una storia archeologica straordinaria. Il sale nascosto nella montagna ha plasmato per millenni la vita e la prosperità del luogo.",
    "support": "Esplora il centro storico, le rive dell’Hallstätter See e i luoghi vicini sulla mappa di Europe Explorer.",
    "cta": "Esplora Hallstatt sulla mappa",
    "storyTitle": "Il sale che ha dato il nome a un’epoca",
    "factLabel": "Lo sapevi?",
    "fact": "Il paesaggio culturale Hallstatt-Dachstein / Salzkammergut è stato inserito nella lista del Patrimonio mondiale UNESCO nel 1997.",
    "imageAlt": "Hallstatt storico con la torre della chiesa evangelica e i riflessi delle montagne sul lago",
    "back": "Torna alla guida dell’Alta Austria",
    "story": "Hallstatt sorge tra il Dachstein e il lago Hallstätter See. Il suo nome è diventato quello di una fase della storia europea: i ritrovamenti della necropoli, datati tra l’800 e il 400 a.C., hanno dato il nome alla cultura di Hallstatt. Per millenni la prosperità locale è dipesa dal sale nella montagna. L’attività mineraria è attestata intorno al 1500 a.C.; gli archeologi hanno rinvenuto una scala lignea ben conservata. Il centro storico occupa una fascia tra il lago e la parete rocciosa. Case circondano la piazza del mercato e la torre della chiesa evangelica disegna il profilo del borgo sull’acqua. Dopo un incendio nel 1750, Hallstatt fu ricostruita in stile tardo barocco. Il paese fa parte del paesaggio culturale Hallstatt-Dachstein / Salzkammergut, inserito nella lista UNESCO nel 1997."
  },
  "nl": {
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "locale": "nl_AT",
    "title": "Hallstatt – prehistorisch zouterfgoed aan het meer | Europe Explorer",
    "description": "Ontdek Hallstatt in Opper-Oostenrijk: het historische marktplein, de evangelische kerk, prehistorische zoutmijnen en UNESCO-erfgoed.",
    "kicker": "Het dorp dat zijn naam aan een tijdperk gaf",
    "lead": "Hallstatt combineert een herkenbare ligging aan het meer met een uitzonderlijk archeologisch verhaal. Zout diep in de berg bepaalde duizenden jaren lang het leven en de welvaart.",
    "support": "Verken het historische centrum, de oever van de Hallstätter See en nabijgelegen plaatsen op de Europe Explorer-kaart.",
    "cta": "Ontdek Hallstatt op de kaart",
    "storyTitle": "Het zout dat een tijdperk zijn naam gaf",
    "factLabel": "Wist je dat?",
    "fact": "Het cultuurlandschap Hallstatt-Dachstein / Salzkammergut werd in 1997 opgenomen op de UNESCO-Werelderfgoedlijst.",
    "imageAlt": "Historisch Hallstatt met de toren van de evangelische kerk en bergreflecties in het meer",
    "back": "Terug naar de gids van Opper-Oostenrijk",
    "story": "Hallstatt ligt tussen het Dachsteinmassief en de Hallstätter See. De plaatsnaam werd verbonden met een periode uit de Europese voorgeschiedenis: vondsten uit de prehistorische begraafplaats, vooral uit 800 tot 400 v.Chr., gaven de Hallstattcultuur haar naam. Eeuwenlang was de welvaart gebaseerd op zout in de berg. Mijnbouw is rond 1500 v.Chr. aangetoond; archeologen vonden een goed bewaarde houten trap uit de prehistorische mijn. Het centrum ligt tussen het meer en de rotswand. Huizen staan rond het marktplein, terwijl de toren van de evangelische kerk het silhouet aan het water vormt. Na een brand in 1750 werd Hallstatt in laatbarokke stijl herbouwd. Het dorp maakt deel uit van het cultuurlandschap Hallstatt-Dachstein / Salzkammergut, dat in 1997 op de UNESCO-Werelderfgoedlijst kwam."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Hallstatt</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Hallstatt',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.5622, longitude: 13.6490 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Hallstatt', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Hallstatt</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="720" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
