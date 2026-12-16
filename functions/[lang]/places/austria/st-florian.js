import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

// The map viewport is centred on Schloss St. Florian and the historic town centre.

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/austria/st-florian'
const DESTINATION_ID = 'at-st-florian'
const CENTER = { lat: '48.2062', lon: '14.3789', zoom: '16' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/austria'
const REGION_PATH = '/places/austria/upper-austria'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/St._Florian_-_Stift_(1).JPG',
  filePage: 'https://commons.wikimedia.org/wiki/File:St._Florian_-_Stift_(1).JPG',
  author: 'C.Stadler/Bwag',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  width: 4000,
  height: 2869
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

const LANGS = {
  "cs": {
    "locale": "cs_AT",
    "country": "Rakousko",
    "region": "Horní Rakousko",
    "title": "St. Florian – barokní klášter, Bruckner a hornorakouské dědictví | Europe Explorer",
    "description": "Objevte St. Florian jižně od Lince: augustiniánský klášter, Brucknerovy varhany, Schloss Hohenbrunn i muzeum Sumerauerhof.",
    "kicker": "Městečko, jehož příběh utváří klášter a hudba",
    "lead": "Jižně od Lince leží St. Florian, městečko spojené s monumentálním barokním klášterem, hudebním odkazem Antona Brucknera a živou tradicí hornorakouského venkova.",
    "support": "Prozkoumejte historické centrum, Stift St. Florian i okolní památky přímo na mapě Europe Exploreru.",
    "cta": "Prozkoumat St. Florian na mapě",
    "storyTitle": "Klášterní město s hudebním srdcem",
    "factLabel": "Věděli jste?",
    "fact": "Anton Bruckner působil v klášteře jako varhaník a jeho hrob se nachází v kryptě pod slavnými varhanami.",
    "imageAlt": "Letecký pohled na barokní klášter Stift St. Florian v Horním Rakousku",
    "back": "Zpět na Horní Rakousko",
    "story": "St. Florian vyrostl ve stínu jednoho z nejvýznamnějších klášterních areálů Horního Rakouska. Klášterní tradice je spojena s uctíváním svatého Floriána a písemné doklady o zdejší řeholní komunitě sahají do raného středověku. Roku 1071 byl klášter reformován a v dalších staletích se stal duchovním i hospodářským centrem širokého okolí. Jeho dnešní podobu určila velkorysá barokní přestavba, na níž se podíleli Carlo Antonio Carlone a Jakob Prandtauer. Monumentální bazilika, knihovna a reprezentační sály dodnes určují charakter městečka. St. Florian je zároveň neoddělitelně spojen s Antonem Brucknerem, který zde působil jako varhaník a jehož sarkofág spočívá pod varhanami. Nedaleko kláštera stojí také lovecké muzeum Schloss Hohenbrunn a venkovské dědictví představuje Sumerauerhof. Místní památky propojuje krajina mezi St. Florianem a Dunajem, která po staletí spojovala klášterní hospodářství, řemesla a obchodní cesty."
  },
  "de": {
    "locale": "de_AT",
    "country": "Österreich",
    "region": "Oberösterreich",
    "title": "St. Florian – Barockstift, Bruckner und oberösterreichisches Erbe | Europe Explorer",
    "description": "Entdecken Sie St. Florian südlich von Linz mit dem Augustiner-Chorherrenstift, Bruckners Orgel, Schloss Hohenbrunn und dem Sumerauerhof.",
    "kicker": "Ein Markt mit klösterlicher Geschichte und musikalischem Erbe",
    "lead": "Südlich von Linz liegt St. Florian, geprägt von einem monumentalen Barockstift, Anton Bruckners musikalischem Vermächtnis und der ländlichen Kultur Oberösterreichs.",
    "support": "Entdecken Sie den historischen Ortskern, das Stift St. Florian und die Umgebung direkt auf der Europe-Explorer-Karte.",
    "cta": "St. Florian auf der Karte entdecken",
    "storyTitle": "Ein Stiftsort mit musikalischem Herzen",
    "factLabel": "Schon gewusst?",
    "fact": "Anton Bruckner wirkte als Organist im Stift. Sein Sarkophag befindet sich in der Krypta unter der berühmten Orgel.",
    "imageAlt": "Luftaufnahme des barocken Stifts St. Florian in Oberösterreich",
    "back": "Zurück nach Oberösterreich",
    "story": "St. Florian entwickelte sich im Schatten einer der bedeutendsten Klosteranlagen Oberösterreichs. Die Klostertradition ist mit der Verehrung des heiligen Florian verbunden; schriftliche Zeugnisse einer geistlichen Gemeinschaft reichen bis ins frühe Mittelalter zurück. Im Jahr 1071 wurde das Stift reformiert und entwickelte sich in den folgenden Jahrhunderten zu einem geistlichen und wirtschaftlichen Mittelpunkt der Umgebung. Sein heutiges Erscheinungsbild prägt der großzügige barocke Neubau, an dem Carlo Antonio Carlone und Jakob Prandtauer beteiligt waren. Die monumentale Basilika, die Bibliothek und die repräsentativen Säle bestimmen bis heute den Charakter des Marktes. Untrennbar verbunden ist St. Florian mit Anton Bruckner, der hier als Organist wirkte und dessen Sarkophag unter der Orgel ruht. In der Nähe liegen außerdem das Jagdmuseum Schloss Hohenbrunn und der historische Vierkanthof Sumerauerhof. Die Umgebung zwischen St. Florian und Donau verbindet die drei Orte mit einer Landschaft, die über Jahrhunderte von Klosterwirtschaft, Handwerk und Handelswegen geprägt wurde."
  },
  "en": {
    "locale": "en_AT",
    "country": "Austria",
    "region": "Upper Austria",
    "title": "St. Florian – Baroque abbey, Bruckner and Upper Austrian heritage | Europe Explorer",
    "description": "Explore St. Florian south of Linz, from its Augustinian abbey and Bruckner organ to Schloss Hohenbrunn and the Sumerauerhof open-air museum.",
    "kicker": "A market town shaped by an abbey and its musical legacy",
    "lead": "South of Linz, St. Florian brings together a monumental Baroque abbey, the musical legacy of Anton Bruckner and the rural heritage of Upper Austria.",
    "support": "Explore the historic centre, St. Florian Abbey and nearby heritage sites on the Europe Explorer map.",
    "cta": "Explore St. Florian on the map",
    "storyTitle": "An abbey town with a musical heart",
    "factLabel": "Did you know?",
    "fact": "Anton Bruckner served as an organist at the abbey and his sarcophagus lies in the crypt beneath its famous organ.",
    "imageAlt": "Aerial view of the Baroque St. Florian Abbey in Upper Austria",
    "back": "Back to Upper Austria",
    "story": "St. Florian grew in the shadow of one of Upper Austria’s most important monastic complexes. Its religious tradition is linked to the veneration of Saint Florian, while written evidence of a monastic community here reaches back to the early Middle Ages. The abbey was reformed in 1071 and became a spiritual and economic centre for the surrounding countryside. Its present appearance was shaped by an ambitious Baroque rebuilding project involving Carlo Antonio Carlone and Jakob Prandtauer. The monumental basilica, library and ceremonial rooms still define the character of the town. St. Florian is also inseparable from Anton Bruckner, who worked here as an organist and whose sarcophagus rests beneath the organ. Nearby, Schloss Hohenbrunn houses a hunting museum, while the Sumerauerhof preserves the architectural and working heritage of a traditional Upper Austrian farm. The landscape between the St. Florian and Danube rivers links these sites with a region shaped for centuries by monastic estates, crafts and trade routes."
  },
  "es": {
    "locale": "es_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Florian – abadía barroca, Bruckner y patrimonio de Alta Austria | Europe Explorer",
    "description": "Descubre St. Florian, al sur de Linz: la abadía agustina, el órgano de Bruckner, Schloss Hohenbrunn y el museo al aire libre Sumerauerhof.",
    "kicker": "Una villa marcada por una abadía y su legado musical",
    "lead": "Al sur de Linz, St. Florian reúne una monumental abadía barroca, el legado musical de Anton Bruckner y la cultura rural de Alta Austria.",
    "support": "Explora el centro histórico, la abadía de St. Florian y los lugares patrimoniales cercanos en el mapa de Europe Explorer.",
    "cta": "Explorar St. Florian en el mapa",
    "storyTitle": "Una localidad abacial con corazón musical",
    "factLabel": "¿Sabías que…?",
    "fact": "Anton Bruckner fue organista de la abadía y su sarcófago se encuentra en la cripta bajo el famoso órgano.",
    "imageAlt": "Vista aérea de la abadía barroca de St. Florian en Alta Austria",
    "back": "Volver a Alta Austria",
    "story": "St. Florian creció a la sombra de uno de los conjuntos monásticos más importantes de Alta Austria. Su tradición religiosa está vinculada al culto de san Florián y los testimonios escritos de una comunidad monástica local se remontan a la Alta Edad Media. La abadía fue reformada en 1071 y durante los siglos siguientes se convirtió en un centro espiritual y económico para el territorio rural que la rodea. Su aspecto actual se debe a una ambiciosa reconstrucción barroca en la que participaron Carlo Antonio Carlone y Jakob Prandtauer. La basílica monumental, la biblioteca y las salas representativas siguen definiendo el carácter de la localidad. St. Florian también está unido para siempre a Anton Bruckner, que trabajó aquí como organista y cuyo sarcófago descansa bajo el órgano. Cerca se encuentran el museo de caza de Schloss Hohenbrunn y el histórico Sumerauerhof, que conserva la arquitectura rural. El paisaje entre los ríos St. Florian y Danubio une estos lugares con una región marcada durante siglos por las propiedades monásticas, los oficios y las rutas comerciales."
  },
  "fr": {
    "locale": "fr_AT",
    "country": "Autriche",
    "region": "Haute-Autriche",
    "title": "St. Florian – abbaye baroque, Bruckner et patrimoine de Haute-Autriche | Europe Explorer",
    "description": "Découvrez St. Florian au sud de Linz : son abbaye des chanoines augustins, l’orgue de Bruckner, Schloss Hohenbrunn et le musée Sumerauerhof.",
    "kicker": "Un bourg façonné par une abbaye et son héritage musical",
    "lead": "Au sud de Linz, St. Florian associe une abbaye baroque monumentale, l’héritage musical d’Anton Bruckner et les traditions rurales de Haute-Autriche.",
    "support": "Explorez le centre historique, l’abbaye de St. Florian et les sites patrimoniaux voisins sur la carte Europe Explorer.",
    "cta": "Explorer St. Florian sur la carte",
    "storyTitle": "Un bourg abbatial au cœur musical",
    "factLabel": "Le saviez-vous ?",
    "fact": "Anton Bruckner fut organiste de l’abbaye et son sarcophage repose dans la crypte sous le célèbre orgue.",
    "imageAlt": "Vue aérienne de l’abbaye baroque de St. Florian en Haute-Autriche",
    "back": "Retour en Haute-Autriche",
    "story": "St. Florian s’est développé à l’ombre de l’un des ensembles monastiques les plus importants de Haute-Autriche. Sa tradition religieuse est liée au culte de saint Florian et les témoignages écrits d’une communauté monastique remontent au haut Moyen Âge. Réformée en 1071, l’abbaye est devenue au fil des siècles un centre spirituel et économique pour la campagne environnante. Son apparence actuelle est marquée par une vaste reconstruction baroque à laquelle ont participé Carlo Antonio Carlone et Jakob Prandtauer. La basilique monumentale, la bibliothèque et les salles d’apparat définissent encore le caractère du bourg. St. Florian est aussi indissociable d’Anton Bruckner, qui y exerça comme organiste et dont le sarcophage repose sous l’orgue. À proximité, Schloss Hohenbrunn abrite un musée de la chasse et le Sumerauerhof préserve l’architecture et la mémoire d’une grande ferme traditionnelle. Le paysage entre la St. Florian et le Danube relie ces lieux à une région façonnée pendant des siècles par les domaines monastiques, l’artisanat et les routes commerciales."
  },
  "it": {
    "locale": "it_AT",
    "country": "Austria",
    "region": "Alta Austria",
    "title": "St. Florian – abbazia barocca, Bruckner e patrimonio dell’Alta Austria | Europe Explorer",
    "description": "Scopri St. Florian a sud di Linz: l’abbazia agostiniana, l’organo di Bruckner, Schloss Hohenbrunn e il museo all’aperto Sumerauerhof.",
    "kicker": "Un borgo plasmato da un’abbazia e dalla sua eredità musicale",
    "lead": "A sud di Linz, St. Florian unisce una monumentale abbazia barocca, l’eredità musicale di Anton Bruckner e le tradizioni rurali dell’Alta Austria.",
    "support": "Esplora il centro storico, l’abbazia di St. Florian e i luoghi del patrimonio locale sulla mappa Europe Explorer.",
    "cta": "Esplora St. Florian sulla mappa",
    "storyTitle": "Un borgo abbaziale dal cuore musicale",
    "factLabel": "Lo sapevi?",
    "fact": "Anton Bruckner fu organista dell’abbazia e il suo sarcofago si trova nella cripta sotto il celebre organo.",
    "imageAlt": "Veduta aerea dell’abbazia barocca di St. Florian in Alta Austria",
    "back": "Torna in Alta Austria",
    "story": "St. Florian si è sviluppata all’ombra di uno dei complessi monastici più importanti dell’Alta Austria. La sua tradizione religiosa è legata al culto di san Floriano e le testimonianze scritte di una comunità monastica risalgono all’alto Medioevo. Riformata nel 1071, l’abbazia divenne nei secoli un centro spirituale ed economico per la campagna circostante. L’aspetto attuale è frutto di una vasta ricostruzione barocca alla quale contribuirono Carlo Antonio Carlone e Jakob Prandtauer. La basilica monumentale, la biblioteca e le sale di rappresentanza definiscono ancora oggi il carattere del borgo. St. Florian è inoltre inseparabile da Anton Bruckner, che qui lavorò come organista e il cui sarcofago riposa sotto l’organo. Nelle vicinanze, Schloss Hohenbrunn ospita un museo della caccia e il Sumerauerhof conserva l’architettura e la memoria di una grande fattoria tradizionale. Il paesaggio tra i fiumi St. Florian e Danubio collega questi luoghi a una regione segnata per secoli da proprietà monastiche, mestieri e vie commerciali."
  },
  "nl": {
    "locale": "nl_AT",
    "country": "Oostenrijk",
    "region": "Opper-Oostenrijk",
    "title": "St. Florian – barokabdij, Bruckner en Opper-Oostenrijks erfgoed | Europe Explorer",
    "description": "Ontdek St. Florian ten zuiden van Linz: de augustijnerabdij, het orgel van Bruckner, Schloss Hohenbrunn en openluchtmuseum Sumerauerhof.",
    "kicker": "Een marktstad gevormd door een abdij en haar muzikale erfenis",
    "lead": "Ten zuiden van Linz brengt St. Florian een monumentale barokabdij, het muzikale erfgoed van Anton Bruckner en de landelijke cultuur van Opper-Oostenrijk samen.",
    "support": "Verken het historische centrum, Stift St. Florian en nabijgelegen erfgoedlocaties op de kaart van Europe Explorer.",
    "cta": "Ontdek St. Florian op de kaart",
    "storyTitle": "Een abdijplaats met een muzikaal hart",
    "factLabel": "Wist je dat?",
    "fact": "Anton Bruckner werkte als organist in de abdij. Zijn sarcofaag ligt in de crypte onder het beroemde orgel.",
    "imageAlt": "Luchtfoto van de barokke abdij Stift St. Florian in Opper-Oostenrijk",
    "back": "Terug naar Opper-Oostenrijk",
    "story": "St. Florian groeide in de schaduw van een van de belangrijkste kloostercomplexen van Opper-Oostenrijk. De religieuze traditie is verbonden met de verering van Sint-Florianus en schriftelijke bewijzen van een kloostergemeenschap gaan terug tot de vroege middeleeuwen. In 1071 werd de abdij hervormd en in de eeuwen daarna groeide zij uit tot een geestelijk en economisch centrum voor het omliggende platteland. Het huidige aanzien wordt bepaald door een grootschalige barokke verbouwing waaraan Carlo Antonio Carlone en Jakob Prandtauer meewerkten. De monumentale basiliek, bibliotheek en pronkzalen bepalen nog steeds het karakter van de plaats. St. Florian is ook onlosmakelijk verbonden met Anton Bruckner, die hier als organist werkte en wiens sarcofaag onder het orgel rust. Vlakbij herbergt Schloss Hohenbrunn een jachtmuseum en bewaart de Sumerauerhof de architectuur en herinnering van een grote traditionele boerderij. Het landschap tussen de rivieren St. Florian en Donau verbindt deze plekken met een streek die eeuwenlang werd gevormd door kloosterbezit, ambachten en handelsroutes."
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
    '<span aria-hidden="true">›</span><span aria-current="page">St. Florian</span></nav>'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'City',
      name: 'St. Florian',
      containedInPlace: { '@type': 'AdministrativeArea', name: t.region },
      description: t.description,
      url: canonical,
      geo: { '@type': 'GeoCoordinates', latitude: 48.2062, longitude: 14.3789 }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.country, item: SITE + '/' + lang + COUNTRY_PATH },
        { '@type': 'ListItem', position: 2, name: t.region, item: SITE + '/' + lang + REGION_PATH },
        { '@type': 'ListItem', position: 3, name: 'St. Florian', item: canonical }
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
.hero{padding:58px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{margin-bottom:26px}.eyebrow{display:flex;align-items:center;gap:10px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.eyebrow a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.eyebrow [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(340px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:220px;min-height:52px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 50px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story-text{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.story-link{margin:0 0 20px;font-size:14px;line-height:1.7}.story-link a{color:#f2a65a;text-decoration:none;border-bottom:1px solid #f2a65a66}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}
.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}
@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:30px}.hero{padding-top:42px}.story{padding:42px 24px 48px}}
@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:35px 22px 38px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}
</style></head><body><div class="shell">
<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header>
<main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><div class="kicker">${escapeHtml(t.kicker)}</div><h1>St. Florian</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div>
<figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="960" height="540" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section>
<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p class="story-text">${escapeHtml(t.story)}</p><p class="story-link"><a href="https://www.st-florian.at/kultur-events/kulturwanderwege" target="_blank" rel="noopener noreferrer">${escapeHtml(t.storyLink)} ↗</a></p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>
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
