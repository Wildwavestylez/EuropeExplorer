import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/seckau'
const DESTINATION_ID = 'at-seckau'
const CENTER = { lat: '47.274635', lon: '14.787885', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/steiermark'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Abtei_Seckau_NW-Ansicht_01.jpg/960px-Abtei_Seckau_NW-Ansicht_01.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Abtei_Seckau_NW-Ansicht_01.jpg',
  author: 'Uoaei1',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 960,
  height: 640
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Štýrsko",
    "title": "Seckau – štýrská klášterní obec pod Seckauskými Alpami | Europe Explorer",
    "description": "Poznejte Seckau ve Štýrsku: benediktinské opatství, románskou baziliku, habsburské mauzoleum a horskou krajinu Murtalu.",
    "kicker": "Klášterní dědictví na horské plošině Murtalu",
    "lead": "Seckau je malá štýrská obec, jejíž siluetu i dějiny určuje rozsáhlé benediktinské opatství. Románská bazilika, renesanční klášterní nádvoří a horské okolí vytvářejí mimořádně osobité místo.",
    "support": "Prozkoumejte opatství, historické jádro Seckau i okolní krajinu na mapě Europe Exploreru.",
    "cta": "Prozkoumat Seckau na mapě",
    "storyTitle": "Od augustiniánského kláštera k benediktinské obnově",
    "factLabel": "Věděli jste?",
    "fact": "Seckau bylo v letech 1218–1782 sídlem samostatné diecéze a jeho bazilika proto sloužila jako katedrála.",
    "imageAlt": "Benediktinské opatství Seckau s románskou bazilikou a dvojicí věží v podhůří Alp.",
    "back": "Zpět do Štýrska",
    "story": "Seckau leží na vyvýšené plošině pod Seckauskými Alpami a jeho dějiny utvářelo zdejší opatství. Adalram z Waldecku založil roku 1140 v nedalekém Sankt Mareinu první štýrský klášter augustiniánských kanovníků; komunita se v letech 1142–1143 přesunula do Seckau. Románská bazilika byla vysvěcena 16. září 1164 a roku 1218 se stala katedrálou diecéze. V 17. století získal klášter rozsáhlý renesanční trakt s dlouhým arkádovým nádvořím. V bazilice vzniklo mauzoleum arcivévody Karla II., pohřbeného zde roku 1590. Josef II. opatství roku 1782 zrušil, benediktini z Beuronu se však vrátili roku 1883. Nacistický režim je v roce 1940 vyhnal; komunitu obnovili roku 1945. Dnešní Seckau spojuje klášterní dědictví, živou duchovní tradici a horskou krajinu Murtalu."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Steiermark",
    "title": "Seckau – Klosterort unter den Seckauer Alpen | Europe Explorer",
    "description": "Entdecken Sie Seckau in der Steiermark: Benediktinerabtei, romanische Basilika, Habsburger-Mausoleum und die Berglandschaft des Murtals.",
    "kicker": "Klostergeschichte auf einer Hochfläche im Murtal",
    "lead": "Seckau ist ein kleiner steirischer Markt, dessen Ortsbild und Geschichte von der großen Benediktinerabtei geprägt werden. Romanische Basilika, Renaissancehof und alpine Umgebung verleihen dem Ort seinen besonderen Charakter.",
    "support": "Entdecken Sie die Abtei, den historischen Ortskern und die Landschaft rund um Seckau auf der Europe-Explorer-Karte.",
    "cta": "Seckau auf der Karte entdecken",
    "storyTitle": "Vom Augustiner-Chorherrenstift zur benediktinischen Erneuerung",
    "factLabel": "Schon gewusst?",
    "fact": "Von 1218 bis 1782 war Seckau Sitz eines eigenen Bistums; die Stiftskirche diente deshalb als Kathedrale.",
    "imageAlt": "Die Benediktinerabtei Seckau mit romanischer Basilika und zwei Türmen vor der Alpenlandschaft.",
    "back": "Zurück in die Steiermark",
    "story": "Seckau liegt auf einer Hochfläche am Fuß der Seckauer Alpen. Die Abtei prägte das religiöse Leben der Obersteiermark. Adalram von Waldeck gründete 1140 in Sankt Marein ein Augustiner-Chorherrenstift; 1142/43 zog die Gemeinschaft nach Seckau. Die romanische Stiftskirche wurde 1164 geweiht. 1218 entstand das Bistum Seckau und die Kirche wurde zur Kathedrale. Im 17. Jahrhundert erhielt das Kloster einen Renaissancebau mit einem fast hundert Meter langen Arkadengang. Die Basilika birgt das Mausoleum Erzherzog Karls II. Kaiser Joseph II. hob das Stift 1782 auf. Benediktiner aus Beuron kehrten 1883 zurück, wurden 1940 vom NS-Regime vertrieben und konnten 1945 wiederkommen. Heute verbinden sich in Seckau klösterliches Erbe, Spiritualität und die Berglandschaft des Murtals."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Styria",
    "title": "Seckau – a Styrian abbey town beneath the Seckau Alps | Europe Explorer",
    "description": "Discover Seckau in Styria: its Benedictine abbey, Romanesque basilica, Habsburg mausoleum and the mountain landscape of the Murtal.",
    "kicker": "Monastic heritage on a high plateau above the Murtal",
    "lead": "Seckau is a small Styrian market town whose skyline and history are shaped by its Benedictine abbey. A Romanesque basilica, Renaissance cloister buildings and an Alpine setting give the place a distinctive character.",
    "support": "Explore the abbey, Seckau’s historic centre and the surrounding mountain landscape on the Europe Explorer map.",
    "cta": "Explore Seckau on the map",
    "storyTitle": "From Augustinian monastery to Benedictine renewal",
    "factLabel": "Did you know?",
    "fact": "From 1218 to 1782, Seckau was the seat of its own diocese, and the abbey church served as its cathedral.",
    "imageAlt": "Seckau Benedictine Abbey, with its Romanesque basilica and twin towers beneath the Alps.",
    "back": "Back to Styria",
    "story": "Seckau stands on a high plateau beneath the Seckau Alps. The abbey shaped Upper Styria’s religious and cultural life. Adalram of Waldeck founded an Augustinian canons’ monastery at nearby Sankt Marein in 1140; the community moved to Seckau in 1142–43. The Romanesque abbey church was consecrated in 1164. In 1218, the Diocese of Seckau was established and the church became its cathedral. A Renaissance complex with a long arcade was added in the 17th century. The basilica holds Archduke Charles II’s mausoleum. Emperor Joseph II dissolved the abbey in 1782. Benedictines from Beuron returned in 1883, but the Nazi regime expelled them in 1940; the community was restored in 1945. Today Seckau brings together monastic heritage, spiritual life and the mountain landscape of the Murtal."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Estiria",
    "title": "Seckau – abadía histórica a los pies de los Alpes de Seckau | Europe Explorer",
    "description": "Descubre Seckau, en Estiria: su abadía benedictina, la basílica románica, el mausoleo de los Habsburgo y el valle del Murtal.",
    "kicker": "Patrimonio monástico en una meseta alpina",
    "lead": "Seckau es una pequeña localidad estiria cuyo perfil y cuya historia están marcados por la abadía benedictina. La basílica románica, los edificios renacentistas del monasterio y el paisaje alpino le dan un carácter singular.",
    "support": "Explora la abadía, el centro histórico y las montañas del entorno en el mapa de Europe Explorer.",
    "cta": "Explorar Seckau en el mapa",
    "storyTitle": "Del monasterio agustino a la renovación benedictina",
    "factLabel": "¿Sabías que…?",
    "fact": "Entre 1218 y 1782 Seckau fue sede de una diócesis propia y su iglesia abacial funcionó como catedral.",
    "imageAlt": "La abadía benedictina de Seckau con su basílica románica y sus dos torres ante los Alpes.",
    "back": "Volver a Estiria",
    "story": "Seckau se extiende sobre una meseta a los pies de los Alpes de Seckau. La abadía marcó durante siglos la vida de la Alta Estiria. Adalram de Waldeck fundó en 1140 un monasterio de canónigos agustinos en la cercana Sankt Marein; la comunidad se trasladó a Seckau en 1142–1143. La iglesia románica fue consagrada en 1164. En 1218 se creó la diócesis de Seckau y el templo pasó a ser su catedral. En el siglo XVII se levantó un conjunto renacentista con una galería porticada. La basílica conserva el mausoleo del archiduque Carlos II. José II suprimió la abadía en 1782. Los benedictinos de Beuron regresaron en 1883, pero el régimen nazi los expulsó en 1940; la comunidad volvió en 1945. Hoy Seckau reúne patrimonio monástico, tradición espiritual y paisaje alpino del valle del Murtal."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Styrie",
    "title": "Seckau – abbaye historique au pied des Alpes de Seckau | Europe Explorer",
    "description": "Découvrez Seckau en Styrie : son abbaye bénédictine, sa basilique romane, le mausolée des Habsbourg et les paysages de la Murtal.",
    "kicker": "Un héritage monastique sur un haut plateau alpin",
    "lead": "Seckau est un petit bourg styrien dont le paysage et l’histoire sont dominés par son abbaye bénédictine. Basilique romane, bâtiments Renaissance et cadre alpin lui donnent une identité singulière.",
    "support": "Explorez l’abbaye, le centre historique et les montagnes autour de Seckau sur la carte Europe Explorer.",
    "cta": "Explorer Seckau sur la carte",
    "storyTitle": "Du monastère des chanoines augustins au renouveau bénédictin",
    "factLabel": "Le saviez-vous ?",
    "fact": "De 1218 à 1782, Seckau fut le siège d’un diocèse propre et son église abbatiale servit de cathédrale.",
    "imageAlt": "L’abbaye bénédictine de Seckau, sa basilique romane et ses deux tours au pied des Alpes.",
    "back": "Retour en Styrie",
    "story": "Seckau s’étend sur un haut plateau au pied des Alpes de Seckau. L’abbaye a marqué la Haute-Styrie. Adalram de Waldeck fonda en 1140 un monastère de chanoines augustins à Sankt Marein ; la communauté fut transférée à Seckau en 1142–1143. L’église abbatiale romane fut consacrée en 1164. En 1218, le diocèse de Seckau fut créé et l’église devint cathédrale. Au XVIIe siècle, un ensemble Renaissance fut construit autour d’une longue galerie d’arcades. La basilique abrite le mausolée de l’archiduc Charles II. Joseph II supprima l’abbaye en 1782. Des bénédictins de Beuron revinrent en 1883, avant d’être expulsés par le régime nazi en 1940 ; la communauté fut rétablie en 1945. Seckau associe aujourd’hui héritage monastique, vie spirituelle et paysages alpins de la vallée de la Murtal."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Stiria",
    "title": "Seckau – abbazia storica ai piedi delle Alpi di Seckau | Europe Explorer",
    "description": "Scopri Seckau in Stiria: l’abbazia benedettina, la basilica romanica, il mausoleo asburgico e i paesaggi della valle della Murtal.",
    "kicker": "Patrimonio monastico su un altopiano alpino",
    "lead": "Seckau è un piccolo centro della Stiria il cui profilo e la cui storia sono segnati dall’abbazia benedettina. La basilica romanica, gli edifici rinascimentali del monastero e il paesaggio alpino gli danno un carattere particolare.",
    "support": "Esplora l’abbazia, il centro storico e le montagne intorno a Seckau sulla mappa di Europe Explorer.",
    "cta": "Esplora Seckau sulla mappa",
    "storyTitle": "Dal monastero agostiniano alla rinascita benedettina",
    "factLabel": "Lo sapevi?",
    "fact": "Dal 1218 al 1782 Seckau fu sede di una diocesi propria e la chiesa abbaziale ebbe funzione di cattedrale.",
    "imageAlt": "L’abbazia benedettina di Seckau con la basilica romanica e le due torri ai piedi delle Alpi.",
    "back": "Torna in Stiria",
    "story": "Seckau sorge su un altopiano ai piedi delle Alpi di Seckau. L’abbazia ha segnato l’Alta Stiria. Nel 1140 Adalram von Waldeck fondò un monastero di canonici agostiniani a Sankt Marein; la comunità fu trasferita a Seckau nel 1142–1143. La chiesa abbaziale romanica venne consacrata nel 1164. Nel 1218 fu istituita la diocesi di Seckau e la chiesa divenne cattedrale. Nel XVII secolo sorse un complesso rinascimentale con un lungo porticato. La basilica custodisce il mausoleo dell’arciduca Carlo II. Giuseppe II soppresse l’abbazia nel 1782. I benedettini di Beuron tornarono nel 1883, ma il regime nazista li espulse nel 1940; la comunità fu ricostituita nel 1945. Oggi Seckau unisce patrimonio monastico, tradizione spirituale e paesaggio montano della valle della Murtal."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Stiermarken",
    "title": "Seckau – historische abdijplaats aan de voet van de Seckauer Alpen | Europe Explorer",
    "description": "Ontdek Seckau in Stiermarken: de benedictijnerabdij, romaanse basiliek, Habsburgse mausoleum en het berglandschap van het Murtal.",
    "kicker": "Kloostererfgoed op een hoogvlakte boven het Murtal",
    "lead": "Seckau is een klein marktstadje in Stiermarken waarvan het aanzicht en de geschiedenis worden bepaald door de benedictijnerabdij. De romaanse basiliek, renaissancegebouwen en alpiene omgeving geven de plaats een eigen karakter.",
    "support": "Ontdek de abdij, de historische dorpskern en het berglandschap rond Seckau op de Europe Explorer-kaart.",
    "cta": "Ontdek Seckau op de kaart",
    "storyTitle": "Van augustijner klooster tot benedictijnse herleving",
    "factLabel": "Wist je dat?",
    "fact": "Van 1218 tot 1782 was Seckau de zetel van een eigen bisdom en diende de abdijkerk als kathedraal.",
    "imageAlt": "De benedictijnerabdij van Seckau met de romaanse basiliek en twee torens aan de voet van de Alpen.",
    "back": "Terug naar Stiermarken",
    "story": "Seckau ligt op een hoogvlakte aan de voet van de Seckauer Alpen. De abdij bepaalde eeuwenlang het religieuze leven van Opper-Stiermarken. Adalram van Waldeck stichtte in 1140 een klooster van augustijner koorheren in het nabijgelegen Sankt Marein; in 1142–1143 verhuisde de gemeenschap naar Seckau. De romaanse kerk werd in 1164 ingewijd. In 1218 werd Seckau een bisdom en de kerk een kathedraal. In de zeventiende eeuw kwam er een renaissancecomplex met arcaden. De basiliek bevat het mausoleum van aartshertog Karel II. Keizer Jozef II hief de abdij in 1782 op. Benedictijnen uit Beuron keerden in 1883 terug, maar werden in 1940 door het naziregime verdreven; in 1945 werd de gemeenschap hersteld. Seckau verbindt kloostererfgoed, spiritualiteit en het berglandschap van het Murtal samen."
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
    '<span aria-hidden="true">›</span><span aria-current="page">Seckau</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'Seckau',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 47.274635, longitude: 14.787885 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'Seckau', item: canonical }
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
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>Seckau</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="640" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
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
