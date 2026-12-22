import { destinationDiscoveryHtml } from '../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/switzerland/silsersee-silvaplanersee'
const DESTINATION_ID = 'ch-silsersee-silvaplanersee'
const CENTER = { lat: '46.444', lon: '9.765', zoom: '12' }
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY_PATH = '/places/switzerland'
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Albula_Alps_and_Sils_im_Engadin.jpg?width=1280',
  filePage: 'https://commons.wikimedia.org/wiki/File:Albula_Alps_and_Sils_im_Engadin.jpg',
  author: 'Tiia Monto', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', width: 1280, height: 401
}
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char])
}
const LANGS = {
  "cs": {
    "country": "Švýcarsko",
    "title": "Silsersee a Silvaplanersee – dvě alpská jezera Horního Engadinu | Europe Explorer",
    "description": "Objevte Silsersee a Silvaplanersee v Horním Engadinu: průzračná alpská jezera, horské scenérie, vítr pro vodní sporty a klidné stezky podél břehů.",
    "kicker": "Dvě modré hladiny mezi vrcholy Engadinu",
    "lead": "Silsersee a Silvaplanersee tvoří působivou dvojici jezer v širokém údolí Horního Engadinu. Obklopují je horské svahy, vesnice Sils a Silvaplana i cesty vedoucí k výhledům a vodním aktivitám.",
    "support": "Mapa Europe Exploreru vám pomůže prozkoumat obě jezera, okolní obce a alpské výletní cíle.",
    "cta": "Prozkoumat jezera na mapě",
    "storyTitle": "Dvě jezera, jeden velkolepý alpský prostor",
    "factLabel": "Věděli jste?",
    "fact": "Silsersee leží přibližně 1 795 metrů nad mořem a patří k největším jezerům Horního Engadinu.",
    "imageAlt": "Silsersee a Silvaplanersee s horskou krajinou Horního Engadinu",
    "back": "Zpět na průvodce Švýcarskem",
    "photoLabel": "Jezera Horního Engadinu leží v širokém údolí Graubündenu, kde se horské vrcholy odrážejí v modré vodě a krajinu propojují tradiční obce i pěší trasy. Silsersee je známé svou rozlehlou hladinou, zalesněným poloostrovem Isola a výhledy směrem k Maloji. Jeho břehy inspirovaly také Friedricha Nietzscheho, který v nedalekém Sils Maria opakovaně pobýval. Silvaplanersee leží o něco níže v údolí a proslulo pravidelným malojským větrem, díky němuž je oblíbené mezi windsurfaři a kitesurfaři. Obě jezera nabízejí odlišnou atmosféru: jedno zve k poklidným procházkám a plavbě, druhé k dynamickým vodním sportům. Společně představují výraznou přírodní scenérii Engadinu."
  },
  "de": {
    "country": "Schweiz",
    "title": "Silsersee und Silvaplanersee – zwei Engadiner Alpenseen | Europe Explorer",
    "description": "Entdecke Silsersee und Silvaplanersee im Oberengadin: klare Bergseen, alpine Landschaften, Wind für Wassersport und ruhige Uferwege.",
    "kicker": "Zwei blaue Seen zwischen Engadiner Gipfeln",
    "lead": "Silsersee und Silvaplanersee bilden ein eindrucksvolles Seepaar im weiten Oberengadin. Bergflanken, die Dörfer Sils und Silvaplana sowie Wege zu Aussichtspunkten und Wassersport prägen die Umgebung.",
    "support": "Die Europe-Explorer-Karte hilft dir, beide Seen, die umliegenden Orte und alpine Ausflugsziele zu entdecken.",
    "cta": "Die Seen auf der Karte entdecken",
    "storyTitle": "Zwei Seen, eine beeindruckende Alpenlandschaft",
    "factLabel": "Schon gewusst?",
    "fact": "Der Silsersee liegt auf etwa 1.795 Metern und zählt zu den größten Seen des Oberengadins.",
    "imageAlt": "Silsersee und Silvaplanersee vor der Bergkulisse des Oberengadins",
    "back": "Zurück zum Schweiz-Reiseführer",
    "photoLabel": "Die Seen des Oberengadins liegen in einem weiten Tal Graubündens, in dem sich Berggipfel im Wasser spiegeln und Wege traditionelle Dörfer mit alpinen Aussichtspunkten verbinden. Der Silsersee beeindruckt durch seine große Wasserfläche, die bewaldete Halbinsel Isola und den Blick Richtung Maloja. Seine Ufer inspirierten auch Friedrich Nietzsche, der wiederholt im nahen Sils Maria lebte. Weiter talwärts liegt der Silvaplanersee, der für den regelmäßigen Malojawind bekannt ist. Dieser macht ihn zu einem beliebten Revier für Windsurfer und Kitesurfer. Die beiden Seen besitzen unterschiedliche Stimmungen: Der eine lädt zu stillen Spaziergängen und Bootsfahrten ein, der andere zu dynamischen Aktivitäten auf dem Wasser. Gemeinsam bilden sie eine der charakteristischen Naturkulissen des Engadins."
  },
  "en": {
    "country": "Switzerland",
    "title": "Lake Sils and Lake Silvaplana – two Alpine lakes in the Engadin | Europe Explorer",
    "description": "Explore Lake Sils and Lake Silvaplana in the Upper Engadin: clear mountain waters, Alpine scenery, winds for watersports and peaceful lakeside trails.",
    "kicker": "Two blue lakes among Engadin peaks",
    "lead": "Lake Sils and Lake Silvaplana form a striking pair in the broad Upper Engadin valley. Mountain slopes, the villages of Sils and Silvaplana, and trails to viewpoints and watersports shape their setting.",
    "support": "The Europe Explorer map helps you explore both lakes, nearby villages and Alpine places to visit.",
    "cta": "Explore the lakes on the map",
    "storyTitle": "Two lakes, one remarkable Alpine landscape",
    "factLabel": "Did you know?",
    "fact": "Lake Sils lies around 1,795 metres above sea level and is one of the largest lakes in the Upper Engadin.",
    "imageAlt": "Lake Sils and Lake Silvaplana beneath the Upper Engadin mountains",
    "back": "Back to the Switzerland guide",
    "photoLabel": "The lakes of the Upper Engadin sit in a broad Graubünden valley where mountain peaks reflect in blue water and paths connect traditional villages with Alpine viewpoints. Lake Sils is known for its expansive surface, the wooded peninsula of Isola and views towards Maloja. Its shores also inspired Friedrich Nietzsche, who repeatedly stayed in nearby Sils Maria. Farther down the valley lies Lake Silvaplana, famous for the regular Maloja wind that makes it a favourite among windsurfers and kitesurfers. The two lakes offer contrasting moods: one invites quiet walks and boat trips, the other brings lively watersports to the open water. Together they create one of the Engadin’s defining natural landscapes."
  },
  "es": {
    "country": "Suiza",
    "title": "Silsersee y Silvaplanersee – dos lagos alpinos del Engadina | Europe Explorer",
    "description": "Descubre Silsersee y Silvaplanersee en la Alta Engadina: aguas alpinas cristalinas, paisajes de montaña, viento para deportes acuáticos y senderos tranquilos.",
    "kicker": "Dos lagos azules entre las cumbres del Engadina",
    "lead": "Silsersee y Silvaplanersee forman una pareja espectacular de lagos en el amplio valle de la Alta Engadina. Las montañas, los pueblos de Sils y Silvaplana y los senderos panorámicos definen su entorno.",
    "support": "El mapa de Europe Explorer permite explorar ambos lagos, los pueblos cercanos y los destinos alpinos.",
    "cta": "Explorar los lagos en el mapa",
    "storyTitle": "Dos lagos, un paisaje alpino extraordinario",
    "factLabel": "¿Sabías que…?",
    "fact": "Silsersee se encuentra a unos 1.795 metros de altitud y es uno de los lagos más grandes de la Alta Engadina.",
    "imageAlt": "Silsersee y Silvaplanersee bajo las montañas de la Alta Engadina",
    "back": "Volver a la guía de Suiza",
    "photoLabel": "Los lagos de la Alta Engadina se encuentran en un amplio valle de los Grisones, donde las cumbres se reflejan en el agua y los caminos enlazan pueblos tradicionales con miradores alpinos. Silsersee destaca por su extensión, la península boscosa de Isola y las vistas hacia Maloja. Sus orillas también inspiraron a Friedrich Nietzsche, que se alojó repetidamente en la cercana Sils Maria. Más abajo en el valle se encuentra Silvaplanersee, famoso por el viento regular de Maloja, que lo convierte en un lugar ideal para windsurf y kitesurf. Los dos lagos ofrecen ambientes diferentes: uno invita a pasear tranquilamente y navegar, mientras el otro anima a practicar deportes acuáticos. Juntos forman uno de los paisajes naturales más característicos del Engadina."
  },
  "fr": {
    "country": "Suisse",
    "title": "Silsersee et Silvaplanersee – deux lacs alpins de l’Engadine | Europe Explorer",
    "description": "Découvrez le Silsersee et le Silvaplanersee en Haute-Engadine : eaux alpines limpides, paysages de montagne, vent pour les sports nautiques et sentiers paisibles.",
    "kicker": "Deux lacs bleus entre les sommets de l’Engadine",
    "lead": "Le Silsersee et le Silvaplanersee forment un duo remarquable dans la vaste vallée de Haute-Engadine. Versants alpins, villages de Sils et Silvaplana et chemins panoramiques composent leur décor.",
    "support": "La carte Europe Explorer permet de découvrir les deux lacs, les villages voisins et les sites alpins à visiter.",
    "cta": "Explorer les lacs sur la carte",
    "storyTitle": "Deux lacs, un paysage alpin grandiose",
    "factLabel": "Le saviez-vous ?",
    "fact": "Le Silsersee se situe à environ 1 795 mètres d’altitude et compte parmi les plus grands lacs de Haute-Engadine.",
    "imageAlt": "Silsersee et Silvaplanersee au pied des montagnes de Haute-Engadine",
    "back": "Retour au guide de la Suisse",
    "photoLabel": "Les lacs de Haute-Engadine se nichent dans une large vallée des Grisons, où les sommets se reflètent dans l’eau et les sentiers relient villages traditionnels et belvédères alpins. Le Silsersee séduit par son étendue, la péninsule boisée d’Isola et les vues vers Maloja. Ses rives ont aussi inspiré Friedrich Nietzsche, qui séjourna à plusieurs reprises dans le village voisin de Sils Maria. Plus bas dans la vallée se trouve le Silvaplanersee, réputé pour le vent régulier de Maloja qui attire véliplanchistes et kitesurfeurs. Les deux lacs offrent des ambiances différentes : l’un invite aux promenades paisibles et aux excursions en bateau, l’autre aux sports nautiques dynamiques. Ensemble, ils composent l’un des paysages naturels emblématiques de l’Engadine."
  },
  "it": {
    "country": "Svizzera",
    "title": "Silsersee e Silvaplanersee – due laghi alpini dell’Engadina | Europe Explorer",
    "description": "Scopri Silsersee e Silvaplanersee nell’Alta Engadina: acque alpine limpide, panorami montani, vento per gli sport acquatici e sentieri tranquilli.",
    "kicker": "Due laghi blu tra le cime dell’Engadina",
    "lead": "Silsersee e Silvaplanersee formano una splendida coppia di laghi nella vasta valle dell’Alta Engadina. Pendii alpini, i villaggi di Sils e Silvaplana e sentieri panoramici caratterizzano il paesaggio.",
    "support": "La mappa Europe Explorer aiuta a esplorare entrambi i laghi, i villaggi vicini e le mete alpine.",
    "cta": "Esplora i laghi sulla mappa",
    "storyTitle": "Due laghi, un paesaggio alpino straordinario",
    "factLabel": "Lo sapevi?",
    "fact": "Silsersee si trova a circa 1.795 metri di quota ed è uno dei laghi più grandi dell’Alta Engadina.",
    "imageAlt": "Silsersee e Silvaplanersee ai piedi delle montagne dell’Alta Engadina",
    "back": "Torna alla guida della Svizzera",
    "photoLabel": "I laghi dell’Alta Engadina si trovano in un’ampia valle dei Grigioni, dove le cime si riflettono nell’acqua e i sentieri collegano borghi tradizionali e belvedere alpini. Silsersee è noto per la sua ampia superficie, la penisola boscosa di Isola e i panorami verso Maloja. Le sue rive ispirarono anche Friedrich Nietzsche, che soggiornò più volte nella vicina Sils Maria. Più a valle si trova Silvaplanersee, famoso per il regolare vento di Maloja che lo rende una meta amata da windsurfisti e kitesurfer. I due laghi offrono atmosfere diverse: uno invita a passeggiate tranquille e gite in barca, l’altro agli sport acquatici più dinamici. Insieme formano uno dei paesaggi naturali simbolo dell’Engadina."
  },
  "nl": {
    "country": "Zwitserland",
    "title": "Silsersee en Silvaplanersee – twee Alpenmeren in het Engadin | Europe Explorer",
    "description": "Ontdek Silsersee en Silvaplanersee in het Oberengadin: helder bergwater, Alpenlandschap, wind voor watersport en rustige wandelpaden langs de oevers.",
    "kicker": "Twee blauwe meren tussen Engadin-toppen",
    "lead": "Silsersee en Silvaplanersee vormen een indrukwekkend merenpaar in het brede dal van het Oberengadin. Berghellingen, de dorpen Sils en Silvaplana en routes naar uitzichtpunten bepalen de omgeving.",
    "support": "Met de Europe Explorer-kaart ontdek je beide meren, omliggende dorpen en Alpenbestemmingen.",
    "cta": "Ontdek de meren op de kaart",
    "storyTitle": "Twee meren, één indrukwekkend Alpenlandschap",
    "factLabel": "Wist je dat?",
    "fact": "Silsersee ligt op ongeveer 1.795 meter hoogte en is een van de grootste meren van het Oberengadin.",
    "imageAlt": "Silsersee en Silvaplanersee onder de bergen van het Oberengadin",
    "back": "Terug naar de gids voor Zwitserland",
    "photoLabel": "De meren van het Oberengadin liggen in een breed dal in Graubünden, waar bergtoppen weerspiegelen in het water en wandelpaden traditionele dorpen verbinden met Alpenuitzichten. Silsersee staat bekend om zijn uitgestrekte wateroppervlak, het beboste schiereiland Isola en het uitzicht richting Maloja. De oevers inspireerden ook Friedrich Nietzsche, die herhaaldelijk in het nabijgelegen Sils Maria verbleef. Verderop in het dal ligt Silvaplanersee, beroemd om de regelmatige Maloja-wind die windsurfers en kitesurfers aantrekt. De twee meren hebben een verschillend karakter: het ene nodigt uit tot rustige wandelingen en boottochten, het andere tot actieve watersport. Samen vormen ze een van de kenmerkende natuurpanorama’s van het Engadin."
  }
}

function mapUrl(lang) {
  return '/?' + new URLSearchParams({ view:'map', country:'CH', lat:CENTER.lat, lon:CENTER.lon, zoom:CENTER.zoom, lang }).toString()
}

export async function onRequestGet({ params }) {
  const lang = String(params.lang || '').toLowerCase()
  if (!SUPPORTED.includes(lang)) return new Response('Not found', { status:404, headers:{'content-type':'text/plain; charset=utf-8'} })
  const t = LANGS[lang], canonical = SITE + '/' + lang + SLUG
  const alternates = SUPPORTED.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + SITE + '/' + code + SLUG + '">').join('\n')
  const languageLinks = SUPPORTED.map(code => '<a href="/' + code + SLUG + '" hreflang="' + code + '" lang="' + code + '"' + (code === lang ? ' aria-current="page" class="active"' : '') + '>' + code.toUpperCase() + '</a>').join('')
  const breadcrumb = '<nav class="crumb" aria-label="Breadcrumb"><a href="/' + lang + COUNTRY_PATH + '">' + escapeHtml(t.country) + '</a><span aria-hidden="true">›</span><span aria-current="page">' + escapeHtml(t.name) + '</span></nav>'
  const jsonLd = [{ '@context':'https://schema.org', '@type':'Place', name:t.name, alternateName:['Caumasee','Lag la Cauma','Flims','Lake Cauma'], description:t.description, url:canonical, geo:{ '@type':'GeoCoordinates', latitude:46.820521, longitude:9.295508 }, containedInPlace:{ '@type':'AdministrativeArea', name:'Graubünden, Switzerland' }, image:PHOTO.src }, { '@context':'https://schema.org', '@type':'BreadcrumbList', itemListElement:[{ '@type':'ListItem',position:1,name:t.country,item:SITE+'/'+lang+COUNTRY_PATH },{ '@type':'ListItem',position:2,name:t.name,item:canonical }] }]
  const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#e9edf0;background:#101c2b;font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}body{margin:0;min-width:320px;background:#101c2b}.shell{max-width:1800px;margin:auto;min-height:100vh;background:#101c2b}.topbar{min-height:76px;padding:12px clamp(22px,5.5vw,90px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #263647;gap:18px}.brand{display:flex;align-items:center;gap:11px;color:#f4f1e9;text-decoration:none;font:800 13px Manrope,sans-serif;letter-spacing:2px;white-space:nowrap}.mark{width:34px;height:34px;border:1px solid #496071;border-radius:50%;display:grid;place-items:center;color:#f2a65a;font-size:19px}.brand-light{font-weight:500;color:#9aabb7;margin-left:4px}.languages{display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.languages a{padding:7px 8px;color:#81919d;text-decoration:none;font:10px 'DM Mono',monospace;border-radius:4px}.languages a:hover,.languages a.active{color:#f2a65a;background:#263647}.hero{padding:48px clamp(24px,8vw,130px) 48px;background:radial-gradient(ellipse at 75% 35%,#20394d 0,transparent 45%),linear-gradient(115deg,#142334,#172b3e 65%,#101c2b)}.crumb{display:flex;align-items:center;gap:10px;margin-bottom:26px;color:#f2a65a;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase;flex-wrap:wrap}.crumb a{color:inherit;text-decoration:none;border-bottom:1px solid #f2a65a66}.crumb [aria-current=page]{color:#aab7c0}.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);gap:clamp(34px,5vw,76px);align-items:center}.copy{max-width:760px}.kicker{color:#9aabb7;margin:0 0 18px;font:10px 'DM Mono',monospace;letter-spacing:1.2px;text-transform:uppercase}.hero h1{font:600 clamp(42px,6vw,76px)/1.05 Manrope,sans-serif;letter-spacing:-3px;color:#f4f1e9;margin:0 0 20px}.lead{color:#e6edf0;font-size:clamp(17px,1.8vw,20px);line-height:1.7;margin:0 0 18px}.map-support{color:#e3ad72;font-size:14px;line-height:1.65;margin:18px 0 0}.cta{display:inline-flex;align-items:center;justify-content:center;gap:18px;padding:16px 22px;background:#f2a65a;color:#172536;text-decoration:none;font:700 13px Manrope,sans-serif;border-radius:3px;min-width:230px;min-height:54px;margin-top:25px}.photo-wrap{min-width:0;margin:0}.hero-photo{display:block;width:100%;height:auto;object-fit:contain;border:1px solid #40576a;background:#142437}.photo-credit{margin:10px 0 0;color:#91a2ae;font-size:11px;line-height:1.6}.photo-credit a{color:#d8b080;text-decoration:none}.story{max-width:1180px;margin:0 auto;padding:58px 28px 66px}.story h2{font:650 clamp(23px,3vw,34px)/1.2 Manrope,sans-serif;color:#f4f1e9;margin:0 0 17px}.story p{font-size:15px;line-height:1.9;color:#b9c6cf;margin:0 0 17px}.fact{margin-top:28px;padding:18px 22px;border-left:2px solid #f2a65a;background:#172b3e;color:#e8c69f;font-size:14px;line-height:1.7}.foot{padding:20px clamp(22px,5.5vw,90px);border-top:1px solid #293b4c;display:flex;justify-content:space-between;gap:20px;align-items:center;color:#81919d;font:10px 'DM Mono',monospace;letter-spacing:.7px;text-transform:uppercase}.foot a{color:#c4d0d7;text-decoration:none}@media(max-width:850px){.hero-grid{grid-template-columns:1fr;gap:28px}.hero{padding-top:38px}.story{padding:42px 24px 48px}}@media(max-width:520px){.topbar{align-items:flex-start;flex-direction:column}.languages{justify-content:flex-start}.hero{padding:32px 22px 36px}.hero h1{letter-spacing:-1.8px}.lead{font-size:16px;line-height:1.65}.cta{width:100%}.story{padding:34px 22px 42px}.foot{align-items:flex-start;flex-direction:column}}`
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t.title)}</title><meta name="description" content="${escapeHtml(t.description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${SLUG}">${alternates}<meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${escapeHtml(t.title)}"><meta property="og:description" content="${escapeHtml(t.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${PHOTO.src}"><meta property="og:image:alt" content="${escapeHtml(t.imageAlt)}"><meta property="og:image:width" content="${PHOTO.width}"><meta property="og:image:height" content="${PHOTO.height}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${PHOTO.src}"><meta name="twitter:image:alt" content="${escapeHtml(t.imageAlt)}"><script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g,'\\\\u003c')}</script><style>${styles}</style></head><body><div class="shell"><header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">${languageLinks}</nav></header><main><section class="hero">${breadcrumb}<div class="hero-grid"><div class="copy"><p class="kicker">${escapeHtml(t.kicker)}</p><h1>${escapeHtml(t.name)}</h1><p class="lead">${escapeHtml(t.lead)}</p><p class="map-support">${escapeHtml(t.support)}</p><a class="cta" href="${escapeHtml(mapUrl(lang))}">${escapeHtml(t.cta)} <span aria-hidden="true">↗</span></a></div><figure class="photo-wrap"><img class="hero-photo" src="${PHOTO.src}" width="${PHOTO.width}" height="${PHOTO.height}" alt="${escapeHtml(t.imageAlt)}" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">${escapeHtml(t.photoLabel)}: ${PHOTO.author} · <a href="${PHOTO.filePage}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="${PHOTO.licenseUrl}" target="_blank" rel="license noopener noreferrer">${PHOTO.license}</a></figcaption></figure></div></section><section class="story" aria-labelledby="story-title"><article><h2 id="story-title">${escapeHtml(t.storyTitle)}</h2><p>${escapeHtml(t.story)}</p><div class="fact"><strong>${escapeHtml(t.factLabel)}</strong> ${escapeHtml(t.fact)}</div></article></section>${await destinationDiscoveryHtml(lang, DESTINATION_ID)}</main><footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/${lang}${COUNTRY_PATH}">${escapeHtml(t.back)} ↗</a></footer></div></body></html>`
  return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300, s-maxage=1800','x-content-type-options':'nosniff'}})
}
