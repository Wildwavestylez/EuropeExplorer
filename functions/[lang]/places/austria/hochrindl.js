import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/hochrindl'
const DESTINATION_ID = 'at-hochrindl'
const CENTER = { lat: '46.860000', lon: '13.994200', zoom: '14' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const PHOTO = {
  src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Hochrindl%2C_Hoish%C3%BCtte%2C_Gurktaler_Alpen%2C_K%C3%A4rnten.jpg/1280px-Hochrindl%2C_Hoish%C3%BCtte%2C_Gurktaler_Alpen%2C_K%C3%A4rnten.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Hochrindl,_Hoish%C3%BCtte,_Gurktaler_Alpen,_K%C3%A4rnten.jpg',
  author: 'Naturpuur',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  width: 1280,
  height: 823
}
const COUNTRY = {
  cs: 'Rakousko', de: 'Österreich', en: 'Austria',
  es: 'Austria', fr: 'Autriche', it: 'Austria', nl: 'Oostenrijk'
}
const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "title": "Hochrindl – alpské pastviny a horské výhledy v Korutanech | Europe Explorer",
    "description": "Poznejte Hochrindl v korutanských Nockberge: tradiční almy, horské stezky, kapli z roku 1987 a zimní krajinu Gurktalských Alp.",
    "h1": "Hochrindl",
    "kicker": "Alpské pastviny a výhledy v srdci Nockberge",
    "lead": "Na horském sedle v Korutanech se otevírá krajina zaoblených vrcholů, starých lesů a živých alpských pastvin, kde tradice letního salašnictví pokračuje dodnes.",
    "support": "Na mapě Europe Exploreru prozkoumáte horské sedlo Hochrindl, okolní stezky i krajinu Gurktalských Alp.",
    "cta": "Prozkoumat Hochrindl na mapě",
    "storyTitle": "Krajina, kterou utváří almy i společná práce",
    "factLabel": "Věděli jste?",
    "fact": "Místní obyvatelé postavili horskou kapli Hochrindl společnými silami v roce 1987.",
    "imageAlt": "Zasněžená horská chata Hoishütte na turistické stezce Hochrindl v Gurktalských Alpách.",
    "back": "Zpět na Europe Explorer",
    "story": "Hochrindl leží na horském sedle v Gurktalských Alpách, v krajině korutanských Nockberge, kde se lesy střídají s otevřenými pastvinami a zaoblenými vrcholy. Dlouhá tradice zdejšího života se odvíjí od letního vyhánění dobytka na almy; hospodaření na horských loukách pokračuje dodnes a dává krajině její kulturní rytmus. Stezky vedou k Bílému kříži, na Lattersteig i k vrcholům Speikkofel a Bretthöhe, odkud se otevírají široké výhledy přes Korutany. Zastavení v horských chatách připomíná, že zdejší turistika vyrůstá z živé alpské tradice, nikoli z kulis vytvořených jen pro návštěvníky. V zimě se oblast proměňuje v menší rodinné středisko se sjezdovkami, běžeckými trasami a cestami pro pěší. Výrazným místním symbolem je také horská kaple: obyvatelé ji společným úsilím postavili roku 1987 jako místo klidu, modlitby a setkávání. Hochrindl tak spojuje každodenní práci na almu, přírodu a komunitní život v jednom horském prostoru."
  },
  "de": {
    "locale": "de_AT",
    "title": "Hochrindl – Almwiesen und Bergblicke in Kärnten | Europe Explorer",
    "description": "Entdecken Sie Hochrindl in den Kärntner Nockbergen: Almwirtschaft, Wanderwege, die 1987 errichtete Bergkapelle und alpine Winterlandschaften.",
    "h1": "Hochrindl",
    "kicker": "Almwiesen und Weitblicke im Herzen der Nockberge",
    "lead": "Auf einem Kärntner Bergsattel öffnet sich eine Landschaft aus sanften Gipfeln, alten Wäldern und bewirtschafteten Almen, auf denen die sommerliche Weidewirtschaft bis heute lebendig ist.",
    "support": "Entdecken Sie auf der Europe-Explorer-Karte den Sattel Hochrindl, die Wanderwege und die Landschaft der Gurktaler Alpen.",
    "cta": "Hochrindl auf der Karte entdecken",
    "storyTitle": "Eine Landschaft aus Almen und Gemeinschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Die Einwohner errichteten die Bergkapelle Hochrindl 1987 gemeinsam.",
    "imageAlt": "Die verschneite Hoishütte am Wanderweg auf der Hochrindl in den Gurktaler Alpen.",
    "back": "Zurück zu Europe Explorer",
    "story": "Die Hochrindl liegt auf einem Bergsattel in den Gurktaler Alpen, mitten in der Kärntner Nockberge-Landschaft. Hier wechseln sich Zirben- und Lärchenwälder mit offenen Almwiesen und sanft gerundeten Gipfeln ab. Seit Jahrhunderten treiben Bauern ihr Vieh im Sommer auf die Hochrindler Almen; diese Bewirtschaftung prägt die Landschaft bis heute und hält eine lebendige alpine Tradition aufrecht. Wanderwege führen zum Weißen Kreuz, über den Lattersteig und weiter in Richtung Speikkofel und Bretthöhe. Von den Höhen öffnet sich der Blick weit über Kärnten. Die urigen Hütten gehören ebenso zum Erlebnis wie die Wege selbst: Sie erzählen von einer Kulturlandschaft, die nicht nur Kulisse für Gäste ist, sondern weiterhin genutzt und gepflegt wird. Im Winter verwandelt sich das Gebiet in ein überschaubares Familien-Skigebiet mit Abfahrten, Langlaufloipen und geräumten Winterwanderwegen. Ein besonderer Ort ist die Bergkapelle Hochrindl, die Einheimische 1987 gemeinsam errichteten. Sie steht für Zusammenhalt und bietet Raum für stille Einkehr, Gebet und Begegnung. So verbindet die Hochrindl Almwirtschaft, Natur und Gemeinschaft auf einem Hochplateau."
  },
  "en": {
    "locale": "en_AT",
    "title": "Hochrindl – Alpine pastures and mountain views in Carinthia | Europe Explorer",
    "description": "Discover Hochrindl in the Carinthian Nockberge: traditional alpine pastures, hiking trails, a community-built chapel and mountain scenery.",
    "h1": "Hochrindl",
    "kicker": "Alpine pastures and wide views in the Nockberge",
    "lead": "On a Carinthian mountain pass, rounded peaks, old forests and working alpine pastures create a landscape where summer grazing traditions are still part of everyday life.",
    "support": "Explore the Hochrindl pass, surrounding trails and the Gurktal Alps on the Europe Explorer map.",
    "cta": "Explore Hochrindl on the map",
    "storyTitle": "A landscape shaped by pastures and community",
    "factLabel": "Did you know?",
    "fact": "Hochrindl residents built their mountain chapel together in 1987.",
    "imageAlt": "The snow-covered Hoishütte mountain hut on a hiking trail in the Gurktal Alps at Hochrindl.",
    "back": "Back to Europe Explorer",
    "story": "Hochrindl sits on a mountain pass in the Gurktal Alps, amid the rounded peaks and open pastures of Carinthia’s Nockberge. Stone pines and larches frame the alpine meadows, while trails lead towards the White Cross, Lattersteig, Speikkofel and Bretthöhe, opening wide views across the region. The landscape is shaped by more than scenery: farmers have brought cattle to the high pastures for summer grazing for generations, and the tradition continues today. Rustic mountain huts remain part of this working alpine world, offering places to pause along the paths. In winter, the plateau becomes a small-scale family resort with ski slopes, cross-country trails and cleared routes for winter walkers. A particularly local landmark is the Bergkapelle, a modest mountain chapel built collectively by Hochrindl residents in 1987. Their shared effort created a place for prayer, quiet reflection and community gatherings, rather than a monument to a distant past. The chapel reflects the close ties between people and place that still shape life on the mountain. Hochrindl’s appeal lies in this balance: an accessible mountain landscape where traditional pasture farming, outdoor recreation and everyday community life continue side by side through the seasons."
  },
  "es": {
    "locale": "es_AT",
    "title": "Hochrindl – pastos alpinos y panoramas de Carintia | Europe Explorer",
    "description": "Descubre Hochrindl, en los Nockberge de Carintia: pastos tradicionales, rutas de montaña y una capilla construida por la comunidad.",
    "h1": "Hochrindl",
    "kicker": "Pastos alpinos y amplios horizontes en los Nockberge",
    "lead": "En un collado de Carintia, las cumbres suaves, los bosques antiguos y los pastos alpinos mantienen viva una tradición de verano que sigue formando parte de la vida local.",
    "support": "Explora en el mapa de Europe Explorer el collado de Hochrindl, sus senderos y el paisaje de los Alpes de Gurktal.",
    "cta": "Explorar Hochrindl en el mapa",
    "storyTitle": "Un paisaje modelado por los pastos y la comunidad",
    "factLabel": "¿Sabías que…?",
    "fact": "Los habitantes de Hochrindl construyeron juntos su capilla de montaña en 1987.",
    "imageAlt": "La cabaña alpina Hoishütte cubierta de nieve junto a un sendero de Hochrindl, en los Alpes de Gurktal.",
    "back": "Volver a Europe Explorer",
    "story": "Hochrindl se encuentra en un collado de los Alpes de Gurktal, en el paisaje de cumbres suaves y pastos abiertos de los Nockberge de Carintia. Los bosques de pinos cembros y alerces alternan con praderas alpinas, mientras los senderos conducen hacia la Cruz Blanca, Lattersteig, Speikkofel y Bretthöhe, desde donde se contemplan amplias vistas de la región. El paisaje no es solo un escenario natural: durante generaciones, los agricultores han subido el ganado a los pastos de altura durante el verano, una tradición que continúa viva. Las cabañas de montaña forman parte de este territorio trabajado y ofrecen lugares para descansar durante las excursiones. En invierno, la meseta se convierte en una estación familiar de dimensiones moderadas, con pistas de esquí, recorridos de esquí de fondo y caminos acondicionados para pasear sobre la nieve. Un símbolo especialmente local es la capilla de montaña Bergkapelle, construida en 1987 gracias al esfuerzo conjunto de los habitantes de Hochrindl. La pequeña capilla ofrece un lugar para la oración, el recogimiento y los encuentros comunitarios. Su historia expresa el vínculo entre la población y el paisaje. Hochrindl reúne así pastoreo alpino, naturaleza y vida comunitaria en un entorno que cambia con cada estación."
  },
  "fr": {
    "locale": "fr_AT",
    "title": "Hochrindl – alpages et panoramas de Carinthie | Europe Explorer",
    "description": "Découvrez Hochrindl dans les Nockberge de Carinthie : alpages traditionnels, sentiers de montagne et chapelle construite par les habitants.",
    "h1": "Hochrindl",
    "kicker": "Alpages et grands panoramas au cœur des Nockberge",
    "lead": "Sur un col de Carinthie, sommets arrondis, forêts anciennes et pâturages d’altitude composent un paysage où l’estive reste une tradition vivante.",
    "support": "Explorez sur la carte Europe Explorer le col de Hochrindl, ses sentiers et les paysages des Alpes de Gurktal.",
    "cta": "Explorer Hochrindl sur la carte",
    "storyTitle": "Un paysage façonné par les alpages et la communauté",
    "factLabel": "Le saviez-vous ?",
    "fact": "Les habitants de Hochrindl ont construit ensemble leur chapelle de montagne en 1987.",
    "imageAlt": "Le refuge Hoishütte enneigé le long d’un sentier de randonnée à Hochrindl, dans les Alpes de Gurktal.",
    "back": "Retour à Europe Explorer",
    "story": "Hochrindl occupe un col de montagne dans les Alpes de Gurktal, au cœur des sommets arrondis et des pâturages des Nockberge, en Carinthie. Les forêts de pins cembro et de mélèzes alternent avec les prairies d’altitude. Des sentiers conduisent vers la Croix blanche, le Lattersteig, le Speikkofel et la Bretthöhe, d’où les panoramas s’ouvrent largement sur la région. Ce paysage n’est pas seulement naturel : depuis des générations, les agriculteurs y conduisent leurs troupeaux pour l’estive, une pratique qui se poursuit aujourd’hui. Les refuges traditionnels font partie de cet espace pastoral vivant et accueillent les randonneurs le long des chemins. En hiver, le plateau devient une petite station familiale avec pistes de ski, itinéraires de ski de fond et chemins déneigés pour la marche. Un symbole local singulier est la Bergkapelle, une chapelle construite collectivement par les habitants de Hochrindl en 1987. Elle offre un lieu de prière, de recueillement et de rencontre, et témoigne de l’attachement de la communauté à son territoire. Hochrindl associe ainsi la tradition des alpages, les activités de plein air et la vie locale dans un paysage qui se renouvelle au fil des saisons."
  },
  "it": {
    "locale": "it_AT",
    "title": "Hochrindl – alpeggi e panorami montani in Carinzia | Europe Explorer",
    "description": "Scopri Hochrindl nei Nockberge carinziani: alpeggi tradizionali, sentieri, boschi e una cappella costruita dalla comunità.",
    "h1": "Hochrindl",
    "kicker": "Alpeggi e ampi panorami nel cuore dei Nockberge",
    "lead": "Su un valico della Carinzia, cime arrotondate, antichi boschi e pascoli alpini raccontano una tradizione estiva che continua a vivere nella quotidianità.",
    "support": "Esplora sulla mappa Europe Explorer il valico di Hochrindl, i sentieri e il paesaggio delle Alpi di Gurktal.",
    "cta": "Esplora Hochrindl sulla mappa",
    "storyTitle": "Un paesaggio plasmato dagli alpeggi e dalla comunità",
    "factLabel": "Lo sapevi?",
    "fact": "Gli abitanti di Hochrindl costruirono insieme la cappella alpina nel 1987.",
    "imageAlt": "Il rifugio Hoishütte innevato lungo un sentiero escursionistico a Hochrindl, nelle Alpi di Gurktal.",
    "back": "Torna a Europe Explorer",
    "story": "Hochrindl sorge su un valico montano delle Alpi di Gurktal, tra le cime arrotondate e i pascoli aperti dei Nockberge, in Carinzia. I boschi di pino cembro e larice si alternano ai prati alpini; i sentieri conducono verso la Croce Bianca, il Lattersteig, lo Speikkofel e la Bretthöhe, da cui lo sguardo spazia sulla regione. Il paesaggio non è soltanto uno scenario: da generazioni gli agricoltori portano il bestiame sugli alpeggi durante l’estate, e questa tradizione è ancora viva. I rifugi rustici fanno parte di un territorio pastorale ancora utilizzato e offrono soste lungo i percorsi. In inverno l’altopiano si trasforma in una piccola località per famiglie, con piste da sci, tracciati per lo sci di fondo e sentieri battuti per le passeggiate sulla neve. Un simbolo particolare è la Bergkapelle, una cappella alpina costruita nel 1987 grazie all’impegno comune degli abitanti di Hochrindl. È un luogo di preghiera, raccoglimento e incontro, e racconta il legame tra la comunità e la montagna. Hochrindl unisce così l’antica cultura degli alpeggi, la natura e la vita collettiva in un paesaggio che cambia con le stagioni."
  },
  "nl": {
    "locale": "nl_AT",
    "title": "Hochrindl – alpenweiden en bergpanorama in Karinthië | Europe Explorer",
    "description": "Ontdek Hochrindl in de Karinthische Nockberge: traditionele almweiden, wandelpaden, bossen en een gezamenlijk gebouwde bergkapel.",
    "h1": "Hochrindl",
    "kicker": "Alpenweiden en weidse uitzichten in de Nockberge",
    "lead": "Op een Karinthische bergpas vormen ronde toppen, oude bossen en gebruikte almweiden een landschap waar de traditie van zomerbegrazing nog altijd voortleeft.",
    "support": "Verken op de Europe Explorer-kaart de pas van Hochrindl, de wandelpaden en het landschap van de Gurktaler Alpen.",
    "cta": "Hochrindl op de kaart ontdekken",
    "storyTitle": "Een landschap gevormd door almweiden en gemeenschap",
    "factLabel": "Wist je dat?",
    "fact": "De inwoners van Hochrindl bouwden hun bergkapel in 1987 samen.",
    "imageAlt": "De besneeuwde berghut Hoishütte langs een wandelpad op Hochrindl in de Gurktaler Alpen.",
    "back": "Terug naar Europe Explorer",
    "story": "Hochrindl ligt op een bergpas in de Gurktaler Alpen, tussen de ronde toppen en open alpenweiden van de Karinthische Nockberge. Bossen met alpendennen en lariksen wisselen af met bergweiden. Wandelpaden voeren naar het Witte Kruis, over de Lattersteig en richting Speikkofel en Bretthöhe, waar brede uitzichten over Karinthië wachten. Het landschap is niet alleen natuur: boeren brengen hier al generaties lang hun vee in de zomer naar de almweiden, en die traditie leeft nog steeds voort. De rustieke berghutten horen bij dit gebruikte cultuurlandschap en bieden wandelaars onderweg een plek om uit te rusten. In de winter verandert het hoogplateau in een kleinschalig familiewintersportgebied met skipistes, langlaufroutes en geruimde winterwandelpaden. Een bijzonder plaatselijk herkenningspunt is de Bergkapelle, een bergkapel die de inwoners van Hochrindl in 1987 gezamenlijk bouwden. Ze biedt ruimte voor gebed, stilte en ontmoetingen en laat zien hoe sterk de gemeenschap met deze berg verbonden is. Zo brengt Hochrindl alpenlandbouw, natuurbeleving en lokaal gemeenschapsleven samen in een landschap dat met de seizoenen verandert."
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view: 'map', country: 'AT', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang }).toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(COUNTRY[lang]) + '</a><span aria-hidden="true">›</span><span aria-current="page">Hochrindl</span></nav>'
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } })
  const t = LANGS[lang]
  const canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: 'Hochrindl',
      alternateName: ['Turracherhöhe', 'Hochrindl Pass', 'Turracher Pass', 'Turracher See'],
      containedInPlace: { '@type': 'Country', name: COUNTRY[lang] },
      geo: { '@type': 'GeoCoordinates', latitude: 46.915861, longitude: 13.880556 },
      description: t.description,
      url: canonical,
      image: PHOTO.src,
      sameAs: [
        'https://www.turracherhoehe.at/',
        'https://www.visitcarinthia.at/destinations/places/turracher-hoehe/',
        'https://www.bmluk.gv.at/im-fokus/bildung/lehrpfade/kaernten/dreiseenrundweg-turracher-hoehe.html',
        'https://www.steirischemuseen.at/m/Museum/223/class=%22link%22',
        'https://commons.wikimedia.org/wiki/Hochrindl'
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: 'Hochrindl', item: canonical }
      ]
    }
  ]
  const discovery = await destinationDiscoveryHtml(lang, DESTINATION_ID)
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '"><meta property="og:image:width" content="' + PHOTO.width + '"><meta property="og:image:height" content="' + PHOTO.height + '"><meta property="og:image:type" content="image/jpeg">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '"><meta name="twitter:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>',
    '<style>',
    '@import url(https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap);',
    ':root{font-family:DM Sans,sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}',
    '.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px DM Mono,monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}',
    '.hero{padding:52px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.breadcrumb{margin-bottom:28px}.eyebrow,.kicker,.footer{font:10px DM Mono,monospace;letter-spacing:1.2px;text-transform:uppercase}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow a:hover,.eyebrow a:focus-visible{color:#fff;border-color:#fff}.eyebrow a:focus-visible{outline:2px solid #f2a65a;outline-offset:4px}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:0}.hero-action{margin-top:24px}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:52px;transition:background .15s,transform .15s}.cta:hover{background:#ffc17d;transform:translateY(-2px)}.cta:focus-visible{outline:3px solid #fff;outline-offset:3px}.cta span{font-size:19px}',
    '.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.photo-credit a:hover{text-decoration:underline}',
    '.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}',
    '.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px DM Mono,monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}.foot a:hover{color:#f2a65a}',
    '@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}',
    '</style></head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main><section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>' + escapeHtml(t.h1) + '</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + escapeHtml(mapUrl(lang)) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="1280" height="776" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p class="story-text">' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
