import { destinationDiscoveryHtml } from '../../../_lib/destination-discovery.js'

const SITE = 'https://europe-explorer.org'
const SLUG = '/places/czechia/bruntal'
const CENTER = { lat: '49.9903794', lon: '17.4647331', zoom: '17' }
const PHOTO = {
  src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Brunt%C3%A1l%2C_n%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru%2C_font%C3%A1na.jpg',
  filePage: 'https://commons.wikimedia.org/wiki/File:Brunt%C3%A1l,_n%C3%A1m%C4%9Bst%C3%AD_M%C3%ADru,_font%C3%A1na.jpg',
  author: 'Palickap',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/'
}
const SUPPORTED = ['cs', 'de', 'en', 'es', 'fr', 'it', 'nl']
const COUNTRY = {
  cs: 'Česká republika', de: 'Tschechien', en: 'Czechia', es: 'Chequia',
  fr: 'Tchéquie', it: 'Cechia', nl: 'Tsjechië'
}
const REGION = {
  cs: 'Severní Morava a Slezsko',
  de: 'Nordmähren und Schlesien',
  en: 'North Moravia and Silesia',
  es: 'Moravia del Norte y Silesia',
  fr: 'Moravie du Nord et Silésie',
  it: 'Moravia settentrionale e Slesia',
  nl: 'Noord-Moravië en Silezië'
}
const LANGS = {
  "cs": {
    "locale": "cs_CZ",
    "title": "Bruntál – historické hornické město Jeseníků | Europe Explorer",
    "description": "Poznejte Bruntál: jedno z nejstarších měst českých zemí, neobvyklý renesanční zámek a sopečný Uhlířský vrch.",
    "kicker": "Město s renesančním zámkem a sopkou na dohled",
    "lead": "Bruntál spojuje středověké kořeny hornického města, neobvyklý zámek a krajinu dávných sopek na úpatí Jeseníků.",
    "support": "Další zajímavosti z Bruntálu a okolí postupně doplňujeme na mapu Europe Exploreru.",
    "cta": "Prozkoumat Bruntál na mapě",
    "storyTitle": "Hornické město mezi zámkem a sopkami",
    "story": "Bruntál patří k nejstarším městům českých zemí. Jeho počátky se kladou přibližně do roku 1213; Uničovská listina z roku 1223 už dokládá jeho městská práva a magdeburské právo. Město vyrostlo jako hornické středisko v podhůří Jeseníků, kde okolní ložiska přinášela zlato a stříbro. Nejvýraznější památkou je zámek, který páni z Vrbna na konci 16. století proměnili z pozdně gotického hradu v renesanční sídlo s půdorysem kruhové výseče, arkádovým nádvořím a hodinovou věží. Řád německých rytířů mu později vtiskl barokní podobu. Zámecký park uchovává zbytky městského opevnění. Nad městem se zvedá Uhlířský vrch, vyhaslá sopka s poutním kostelem Panny Marie Pomocné. Bruntál tak spojuje hornickou minulost, šlechtickou architekturu i sopečnou krajinu Jeseníků.",
    "factLabel": "Věděli jste?",
    "fact": "Uničovská listina z roku 1223 dokládá bruntálská městská práva a jeho ranou vazbu na magdeburské právo.",
    "imageAlt": "Fontána na náměstí Míru v Bruntále",
    "back": "Zpět na Europe Explorer"
  },
  "de": {
    "locale": "de_DE",
    "title": "Bruntál – historische Bergbaustadt am Altvatergebirge | Europe Explorer",
    "description": "Entdecken Sie Bruntál mit seinem ungewöhnlichen Renaissance-Schloss, seiner Bergbaugeschichte und dem Vulkan Uhlířský vrch.",
    "kicker": "Eine alte Bergbaustadt zwischen Schloss und Vulkanlandschaft",
    "lead": "Bruntál verbindet mittelalterliche Bergbaugeschichte, ein ungewöhnlich geformtes Schloss und die Vulkanlandschaft am Fuß des Altvatergebirges.",
    "support": "Weitere Sehenswürdigkeiten in Bruntál und Umgebung ergänzen wir nach und nach auf der Europe-Explorer-Karte.",
    "cta": "Bruntál auf der Karte entdecken",
    "storyTitle": "Bergbaugeschichte zwischen Schloss und Vulkanen",
    "story": "Bruntál zählt zu den ältesten Städten der böhmischen Länder. Seine Anfänge werden auf etwa 1213 datiert; eine Urkunde von 1223 belegt Stadtrechte und die Verbindung zum Magdeburger Recht. Der Ort entwickelte sich als Bergbaustadt am Fuß des Altvatergebirges. Das prägende Bauwerk ist das Schloss: Die Herren von Würben wandelten die spätgotische Burg Ende des 16. Jahrhunderts in einen Renaissancebau mit kreissektorförmigem Grundriss, Arkadenhof und Uhrturm um. Der Deutsche Orden gab ihm später sein barockes Erscheinungsbild. Im Schlosspark sind Reste der Stadtbefestigung erhalten. Über der Stadt erhebt sich der Uhlířský vrch, ein erloschener Vulkan mit Wallfahrtskirche. Bruntál vereint die Geschichte des Bergbaus, adelige Architektur und die vulkanisch geprägte Landschaft des Altvatergebirges.",
    "factLabel": "Schon gewusst?",
    "fact": "Eine Urkunde von 1223 belegt Bruntáls Stadtrechte und die frühe Verbindung zum Magdeburger Recht.",
    "imageAlt": "Das Renaissance-Schloss Bruntál mit seinem Arkadenhof",
    "back": "Zurück zu Europe Explorer"
  },
  "en": {
    "locale": "en_US",
    "title": "Bruntál – a historic mining town in the Jeseníky foothills | Europe Explorer",
    "description": "Discover Bruntál, its distinctive Renaissance chateau, medieval mining heritage and the extinct volcano Uhlířský vrch.",
    "kicker": "A historic mining town beneath an ancient volcanic landscape",
    "lead": "Bruntál brings together medieval mining heritage, an unusual Renaissance chateau and the volcanic landscapes of the Jeseníky foothills.",
    "support": "We are gradually adding more places in Bruntál and its surroundings to the Europe Explorer map.",
    "cta": "Explore Bruntál on the map",
    "storyTitle": "A mining town between a chateau and extinct volcanoes",
    "story": "Bruntál is among the oldest towns in the Czech lands. Its origins are traditionally dated to around 1213, while a charter from 1223 records its town rights and its connection with Magdeburg law. The settlement grew as a mining centre in the foothills of the Jeseníky Mountains. Its most distinctive landmark is the chateau. At the end of the sixteenth century, the Lords of Vrbno transformed a late-Gothic castle into a Renaissance residence with a fan-shaped plan, an arcaded courtyard and a clock tower. The Teutonic Order later gave it a Baroque appearance. The chateau park preserves remnants of the old town walls. Above the town rises Uhlířský vrch, an extinct volcano crowned by a pilgrimage church. Bruntál brings together mining heritage, aristocratic architecture and the volcanic landscapes of the Jeseníky foothills.",
    "factLabel": "Did you know?",
    "fact": "A charter from 1223 records Bruntál’s town rights and its early connection with Magdeburg law.",
    "imageAlt": "Bruntál Renaissance chateau and its arcaded courtyard",
    "back": "Back to Europe Explorer"
  },
  "es": {
    "locale": "es_ES",
    "title": "Bruntál – ciudad minera histórica al pie de los Jeseníky | Europe Explorer",
    "description": "Descubre Bruntál, su singular castillo renacentista, su pasado minero y el volcán extinto Uhlířský vrch.",
    "kicker": "Una antigua ciudad minera entre un castillo y volcanes",
    "lead": "Bruntál reúne historia minera medieval, un castillo renacentista singular y el paisaje volcánico de las estribaciones de los Jeseníky.",
    "support": "Estamos incorporando poco a poco más lugares de Bruntál y sus alrededores al mapa de Europe Explorer.",
    "cta": "Explorar Bruntál en el mapa",
    "storyTitle": "Historia minera entre el castillo y los volcanes",
    "story": "Bruntál es una de las ciudades más antiguas de las tierras checas. Sus orígenes suelen situarse hacia 1213, mientras que un documento de 1223 acredita sus derechos urbanos y su relación con el derecho de Magdeburgo. Creció como centro minero al pie de los montes Jeseníky. Su monumento más característico es el castillo. A finales del siglo XVI, los señores de Vrbno transformaron la antigua fortaleza gótica en una residencia renacentista de planta singular, en forma de sector circular, con patio de arcadas y torre del reloj. Más tarde, la Orden Teutónica le dio su aspecto barroco. El parque conserva restos de las antiguas murallas. Sobre la ciudad se alza Uhlířský vrch, un volcán extinto con iglesia de peregrinación. Bruntál une memoria minera, arquitectura nobiliaria y paisaje volcánico de los Jeseníky.",
    "factLabel": "¿Sabías que…?",
    "fact": "Un documento de 1223 acredita los derechos urbanos de Bruntál y su temprana relación con el derecho de Magdeburgo.",
    "imageAlt": "El castillo renacentista de Bruntál y su patio porticado",
    "back": "Volver a Europe Explorer"
  },
  "fr": {
    "locale": "fr_FR",
    "title": "Bruntál – ancienne ville minière au pied des Jeseníky | Europe Explorer",
    "description": "Découvrez Bruntál, son château Renaissance singulier, son passé minier et le volcan éteint Uhlířský vrch.",
    "kicker": "Une ville minière historique entre château et volcans",
    "lead": "Bruntál associe un passé minier médiéval, un château Renaissance au plan original et les paysages volcaniques des monts Jeseníky.",
    "support": "Nous ajoutons progressivement d’autres lieux de Bruntál et de ses environs à la carte Europe Explorer.",
    "cta": "Explorer Bruntál sur la carte",
    "storyTitle": "Une histoire minière au pied des anciens volcans",
    "story": "Bruntál compte parmi les plus anciennes villes des terres tchèques. Ses origines sont situées vers 1213, tandis qu’un acte de 1223 atteste ses droits urbains et son lien avec le droit de Magdebourg. La ville s’est développée comme centre minier au pied des monts Jeseníky. Son monument majeur est le château. À la fin du XVIe siècle, les seigneurs de Vrbno transformèrent l’ancienne forteresse gothique en résidence Renaissance au plan original en secteur de cercle, avec cour à arcades et tour-horloge. L’ordre Teutonique lui donna ensuite son aspect baroque. Le parc conserve des vestiges des anciennes fortifications. Au-dessus de la ville se dresse Uhlířský vrch, un volcan éteint couronné d’une église de pèlerinage. Bruntál réunit mémoire minière, architecture seigneuriale et paysages volcaniques des Jeseníky.",
    "factLabel": "Le saviez-vous ?",
    "fact": "Un acte de 1223 atteste les droits urbains de Bruntál et son ancien lien avec le droit de Magdebourg.",
    "imageAlt": "Le château Renaissance de Bruntál et sa cour à arcades",
    "back": "Retour à Europe Explorer"
  },
  "it": {
    "locale": "it_IT",
    "title": "Bruntál – antica città mineraria ai piedi degli Jeseníky | Europe Explorer",
    "description": "Scopri Bruntál, il suo insolito castello rinascimentale, il passato minerario e il vulcano spento Uhlířský vrch.",
    "kicker": "Una città mineraria storica tra castelli e vulcani",
    "lead": "Bruntál unisce il passato minerario medievale, un castello rinascimentale dalla pianta insolita e il paesaggio vulcanico degli Jeseníky.",
    "support": "Stiamo aggiungendo gradualmente alla mappa di Europe Explorer altri luoghi di Bruntál e dei suoi dintorni.",
    "cta": "Esplora Bruntál sulla mappa",
    "storyTitle": "Storia mineraria tra castello e vulcani spenti",
    "story": "Bruntál è una delle città più antiche delle terre ceche. Le sue origini vengono collocate intorno al 1213; un documento del 1223 attesta i diritti cittadini e il legame con il diritto di Magdeburgo. Crebbe come centro minerario ai piedi dei monti Jeseníky. Il monumento più caratteristico è il castello. Alla fine del XVI secolo i signori di Vrbno trasformarono la fortezza tardogotica in una residenza rinascimentale dalla pianta insolita a settore circolare, con cortile porticato e torre dell’orologio. In seguito l’Ordine Teutonico le conferì l’aspetto barocco. Il parco conserva resti delle antiche mura. Sopra la città si innalza Uhlířský vrch, un vulcano spento con una chiesa di pellegrinaggio. Bruntál unisce memoria mineraria, architettura nobiliare e paesaggi vulcanici degli Jeseníky.",
    "factLabel": "Lo sapevi?",
    "fact": "Un documento del 1223 attesta i diritti cittadini di Bruntál e il suo antico legame con il diritto di Magdeburgo.",
    "imageAlt": "Il castello rinascimentale di Bruntál con il suo cortile porticato",
    "back": "Torna a Europe Explorer"
  },
  "nl": {
    "locale": "nl_NL",
    "title": "Bruntál – historische mijnstad aan de voet van het Jeseníkygebergte | Europe Explorer",
    "description": "Ontdek Bruntál met zijn bijzondere renaissancekasteel, mijnbouwverleden en de uitgedoofde vulkaan Uhlířský vrch.",
    "kicker": "Een oude mijnstad tussen een kasteel en vulkanen",
    "lead": "Bruntál combineert middeleeuwse mijnbouwgeschiedenis, een bijzonder renaissancekasteel en het vulkanische landschap van het Jeseníkygebergte.",
    "support": "We voegen geleidelijk meer plekken in Bruntál en omgeving toe aan de kaart van Europe Explorer.",
    "cta": "Ontdek Bruntál op de kaart",
    "storyTitle": "Een mijnstad tussen kasteel en uitgedoofde vulkanen",
    "story": "Bruntál behoort tot de oudste steden van de Tsjechische landen. De oorsprong wordt rond 1213 geplaatst; een oorkonde uit 1223 vermeldt stadsrechten en de band met het Maagdenburgse stadsrecht. De plaats groeide uit tot mijnbouwcentrum aan de voet van het Jeseníkygebergte. Het meest kenmerkende monument is het kasteel. Aan het einde van de zestiende eeuw verbouwden de heren van Vrbno de laatgotische burcht tot een renaissanceverblijf met een waaiervormige plattegrond, een binnenplaats met arcaden en een klokkentoren. Later gaf de Duitse Orde het gebouw zijn barokke aanzien. Het kasteelpark bewaart resten van de oude stadsmuren. Boven de stad ligt Uhlířský vrch, een uitgedoofde vulkaan met een bedevaartskerk. Bruntál verbindt mijnbouwgeschiedenis, adellijke architectuur en het vulkanische landschap van de Jeseníky.",
    "factLabel": "Wist je dat?",
    "fact": "Een oorkonde uit 1223 vermeldt de stadsrechten van Bruntál en de vroege band met het Maagdenburgse stadsrecht.",
    "imageAlt": "Het renaissancekasteel van Bruntál met zijn binnenplaats met arcaden",
    "back": "Terug naar Europe Explorer"
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
}

function mapUrl(lang) {
  const params = new URLSearchParams({ view: 'map', country: 'CZ', lat: CENTER.lat, lon: CENTER.lon, zoom: CENTER.zoom, lang })
  return '/?' + params.toString()
}

function breadcrumbHtml(lang) {
  return '<nav class="eyebrow breadcrumb" aria-label="Breadcrumb">' +
    '<a href="/' + lang + '/places/czechia">' + escapeHtml(COUNTRY[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<a href="/' + lang + '/places/czechia/north-moravia-silesia">' + escapeHtml(REGION[lang]) + '</a>' +
    '<span aria-hidden="true">›</span>' +
    '<span aria-current="page">Bruntál</span></nav>'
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
      '@type': 'City',
      name: 'Bruntál',
      alternateName: ['Freudenthal'],
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Moravian-Silesian Region' },
      geo: { '@type': 'GeoCoordinates', latitude: 49.9903794, longitude: 17.4647331 },
      description: t.description,
      url: canonical,
      image: PHOTO.src
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: COUNTRY[lang], item: SITE + '/' + lang + '/places/czechia' },
        { '@type': 'ListItem', position: 2, name: REGION[lang], item: SITE + '/' + lang + '/places/czechia/north-moravia-silesia' },
        { '@type': 'ListItem', position: 3, name: 'Bruntál', item: canonical }
      ]
    }
  ]

  const discovery = await destinationDiscoveryHtml(lang, 'cz-bruntal')
  const html = [
    '<!doctype html>',
    '<html lang="' + lang + '">',
    '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
    '<title>' + escapeHtml(t.title) + '</title><meta name="description" content="' + escapeHtml(t.description) + '">',
    '<link rel="canonical" href="' + canonical + '"><link rel="alternate" hreflang="x-default" href="' + SITE + '/en' + SLUG + '">' + alternates,
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<meta property="og:type" content="website"><meta property="og:site_name" content="Europe Explorer"><meta property="og:locale" content="' + t.locale + '"><meta property="og:title" content="' + escapeHtml(t.title) + '"><meta property="og:description" content="' + escapeHtml(t.description) + '"><meta property="og:url" content="' + canonical + '"><meta property="og:image" content="' + PHOTO.src + '"><meta property="og:image:alt" content="' + escapeHtml(t.imageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' + PHOTO.src + '">',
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
    '</style>',
    '</head>',
    '<body><div class="shell">',
    '<header class="topbar"><a class="brand" href="/"><span class="mark">✳</span><span>EUROPE EXPLORER<span class="brand-light"> / DISCOVER</span></span></a><nav class="languages" aria-label="Language">' + languageLinks + '</nav></header>',
    '<main>',
    '<section class="hero"><div class="crumb">' + breadcrumbHtml(lang) + '</div><div class="hero-grid">',
    '<div class="copy"><p class="kicker">' + escapeHtml(t.kicker) + '</p><h1>Bruntál</h1><p class="lead">' + escapeHtml(t.lead) + '</p><p class="map-support">' + escapeHtml(t.support) + '</p><div class="hero-action"><a class="cta" href="' + mapUrl(lang) + '">' + escapeHtml(t.cta) + ' <span aria-hidden="true">↗</span></a></div></div>',
    '<figure class="photo-wrap"><img class="hero-photo" src="' + PHOTO.src + '" width="4896" height="3672" alt="' + escapeHtml(t.imageAlt) + '" loading="eager" fetchpriority="high" decoding="async"><figcaption class="photo-credit">Photo: ' + PHOTO.author + ' · <a href="' + PHOTO.filePage + '" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a href="' + PHOTO.licenseUrl + '" target="_blank" rel="license noopener noreferrer">' + PHOTO.license + '</a></figcaption></figure>',
    '</div></section>',
    '<section class="story" aria-labelledby="story-title"><article><h2 id="story-title">' + escapeHtml(t.storyTitle) + '</h2><p>' + escapeHtml(t.story) + '</p><div class="fact"><strong>' + escapeHtml(t.factLabel) + '</strong> ' + escapeHtml(t.fact) + '</div></article></section>',
    discovery,
    '</main>',
    '<footer class="foot"><span>EUROPE EXPLORER · BUILT FOR THE CURIOUS</span><a href="/">' + escapeHtml(t.back) + ' ↗</a></footer>',
    '</div></body></html>'
  ].join('\n')

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300, s-maxage=1800', 'x-content-type-options': 'nosniff' } })
}
